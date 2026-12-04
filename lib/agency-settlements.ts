import "server-only";

import { cookies } from "next/headers";
import { getOwnerSessionScope, ownerSessionCookie } from "./owner-access";
import { isOwnerPinProtectionActive } from "./owner-pin-protection";
import { getActiveProperty } from "./property-catalog";
import { canonicalOfferIdFromRoute } from "./property-catalog-schema";
import { parsePropertyIdentifier } from "./property-identifier";
import {
  invalidWorkbook, isRentalRecordId, readDate, readMoney, readOptional, readText, rentalToday, tableRows,
} from "./rental-data";
import { connectRentalSheet, type RentalRows } from "./rental-sheet";

export type AgencySettlement = {
  id: string;
  agreementId?: string;
  description: string;
  installment?: string;
  dueOn: string;
  amountGrosz: number;
  status: "pending" | "overdue" | "paid";
  receivedOn?: string;
  note?: string;
  recipient?: string;
  bankAccount?: string;
  transferReference?: string;
};

type AgencySettlementSummary = {
  totalGrosz: number;
  receivedGrosz: number;
  remainingGrosz: number;
  upcoming?: AgencySettlement;
};

export type AgencySettlementResult =
  | { kind: "unauthorized" | "unconfigured" | "unavailable" }
  | {
    kind: "ready";
    records: AgencySettlement[];
    summary: AgencySettlementSummary;
  };

function readInstallment(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const identifier = String(value);
  const parts = /^([1-9][0-9]{0,3})(?:\/([1-9][0-9]{0,3}))?$/.exec(identifier);
  if (!parts || (parts[2] && Number(parts[1]) > Number(parts[2]))) return null;
  return identifier;
}

function readBankAccount(value: unknown) {
  const account = readText(value, 60);
  if (!account) return null;
  const compact = account.replace(/ /g, "").toUpperCase();
  if (/^(?:PL)?[0-9]{26}$/.test(compact)) return account;
  return !compact.startsWith("PL") && /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(compact) ? account : null;
}

export function parseAgencySettlements(rows: RentalRows, propertyId: string, today = rentalToday()) {
  const ids = new Set<string>();
  const records = tableRows(rows, "AgencySettlements")
    .filter((row) => parsePropertyIdentifier(row.propertyId) === propertyId)
    .map((row): AgencySettlement => {
      const { settlementId: id, status } = row;
      const dueOn = readDate(row.dueOn);
      const amountGrosz = readMoney(row.amountPln);
      const description = readText(row.description, 240);
      const receivedOn = readOptional(row.receivedOn, readDate);
      if (!isRentalRecordId(id) || ids.has(id) || !dueOn || amountGrosz === null || !description ||
        (status !== "pending" && status !== "paid") || (receivedOn && (status !== "paid" || receivedOn > today))) {
        throw invalidWorkbook();
      }
      ids.add(id);
      return {
        id,
        agreementId: readOptional(row.agreementId, (value) => isRentalRecordId(value) ? value : null),
        description,
        installment: readOptional(row.installment, readInstallment),
        dueOn,
        amountGrosz,
        status: status === "pending" && dueOn < today ? "overdue" : status,
        receivedOn,
        note: readOptional(row.note, (value) => readText(value, 800, true)),
        recipient: readOptional(row.recipient, (value) => readText(value, 160)),
        bankAccount: readOptional(row.bankAccount, readBankAccount),
        transferReference: readOptional(row.transferReference, (value) => readText(value, 160)),
      };
    })
    .sort((left, right) => left.dueOn.localeCompare(right.dueOn) || left.id.localeCompare(right.id));

  return { records, summary: summarizeAgencySettlements(records) };
}

// Records arrive in due-date order from the parser, including when filtered by agreement.
export function summarizeAgencySettlements(records: AgencySettlement[]): AgencySettlementSummary {
  let totalGrosz = 0;
  let receivedGrosz = 0;
  for (const record of records) {
    totalGrosz += record.amountGrosz;
    if (record.status === "paid") receivedGrosz += record.amountGrosz;
  }
  if (!Number.isSafeInteger(totalGrosz)) throw invalidWorkbook();

  return {
    totalGrosz,
    receivedGrosz,
    remainingGrosz: totalGrosz - receivedGrosz,
    upcoming: records.find(({ status }) => status === "pending"),
  };
}

export async function readAgencySettlements(offerId: string): Promise<AgencySettlementResult> {
  if (!canonicalOfferIdFromRoute(offerId)) return { kind: "unauthorized" };
  const scope = getOwnerSessionScope(offerId, (await cookies()).get(ownerSessionCookie)?.value);
  if (!scope || scope !== (process.env.OWNER_REPORTS_MODE ?? "demo")) return { kind: "unauthorized" };

  try {
    if (!await getActiveProperty(offerId)) return { kind: "unauthorized" };
    if (!process.env.RENTAL_SHEET_ID && !process.env.RENTAL_GOOGLE_CREDENTIALS) return { kind: "unconfigured" };
    if (!await isOwnerPinProtectionActive(offerId)) return { kind: "unavailable" };
    const sheet = await connectRentalSheet();
    if (!sheet) return { kind: "unconfigured" };
    const rows = await sheet.read(["AgencySettlements"]);
    return { kind: "ready", ...parseAgencySettlements(rows, offerId) };
  } catch {
    return { kind: "unavailable" };
  }
}
