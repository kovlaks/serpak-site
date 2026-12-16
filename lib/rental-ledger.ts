import "server-only";

import type { RentalEvents, RentalTenancy } from "./rental-data";
import { isVariableCategory, requiresStatement, variableCategories, type VariableCategory, type VariablePayment } from "./rental-payments";
import { invalidWorkbook, isRentalRecordId, readDate, readMoney, readText, readTimestamp, validateRentalText } from "./rental-values";

type Row = Record<string, unknown>;
type StatementLink = (url: unknown) => string | undefined;
type Transaction = { action: "declare" | "confirm"; at: string; amountGrosz: number };
export type RentalPayment = {
  id: string;
  description: string;
  category: VariableCategory | "rent" | "deposit";
  dueOn: string;
  amountGrosz: number;
  declaredGrosz: number;
  confirmedGrosz: number;
  pendingGrosz: number;
  transactions: Transaction[];
  hasTransactions: boolean;
  version: string;
  variable?: VariablePayment;
  cancelled?: boolean;
};

export function parseVariable(row: Row, statement: StatementLink, tenancy?: RentalTenancy): VariablePayment | null {
  const { kind, category, periodFrom } = row;
  const periodTo = row.periodTo ?? "";
  if (!isVariableCategory(category) || (kind !== "charge" && kind !== "supplement" && kind !== "credit") ||
      typeof periodFrom !== "string" || typeof periodTo !== "string") return null;
  const firstMonth = category === "administrative" && kind !== "charge" ? tenancy?.utilitiesFrom : tenancy?.startsOn;
  if (periodFrom.startsWith("0000-")) return null;
  if (category === "electricity") {
    if (!readDate(periodFrom) || !readDate(periodTo) || periodTo < periodFrom ||
        (tenancy?.utilitiesFrom && periodFrom < tenancy.utilitiesFrom) ||
        (tenancy?.endsOn && periodTo > tenancy.endsOn)) return null;
  } else if (periodTo || !readDate(`${periodFrom}-01`) ||
      (firstMonth && periodFrom < firstMonth.slice(0, 7)) ||
      (tenancy?.endsOn && periodFrom > tenancy.endsOn.slice(0, 7))) return null;

  const documentUrl = statement(row.documentUrl);
  const reference = validateRentalText(row.reference, 80) ?? undefined;
  // A later Drive configuration conflict must hide the link without losing the ledger.
  if ((tenancy && !documentUrl && (row.documentUrl || requiresStatement(category, kind))) ||
      (!reference && (row.reference || kind !== "charge"))) return null;
  return { kind, periodFrom, periodTo, documentUrl, reference };
}

export function duplicateBill(payments: RentalPayment[], id: string, category: VariableCategory, bill: VariablePayment) {
  return payments.some((payment) => {
    if (payment.id === id || payment.cancelled || payment.category !== category) return false;
    const existing = payment.variable;
    // Legacy administrative rows have no billing period. Use their contractual due month.
    if (!existing) return bill.kind === "charge" && payment.dueOn.slice(0, 7) === bill.periodFrom;
    if (existing.kind !== bill.kind) return false;
    if (bill.documentUrl && existing.documentUrl?.split("?")[0] === bill.documentUrl.split("?")[0]) return true;
    if (bill.kind !== "charge") return existing.reference?.toLowerCase() === bill.reference?.toLowerCase();
    return bill.periodFrom <= (existing.periodTo || existing.periodFrom) &&
      existing.periodFrom <= (bill.periodTo || bill.periodFrom);
  });
}

export function missingStatement({ category, variable }: RentalPayment) {
  return variable && requiresStatement(category, variable.kind) && !variable.documentUrl;
}

export function availableAmount(payment: RentalPayment, declaration: boolean) {
  const { amountGrosz, confirmedGrosz, pendingGrosz } = payment;
  if (payment.cancelled || payment.variable?.kind === "credit" || confirmedGrosz === amountGrosz) return 0;
  return declaration ? amountGrosz - confirmedGrosz - pendingGrosz : pendingGrosz;
}

function applyEvent(payment: RentalPayment, event: RentalEvents["PaymentEvents"]) {
  if (payment.cancelled || payment.variable?.kind === "credit") throw invalidWorkbook();
  const { action, amountGrosz, at } = event;
  if (action === "clear-declaration" || action === "clear-confirmation") {
    const declaration = action === "clear-declaration";
    payment.transactions = payment.transactions.filter((item) => item.action !== (declaration ? "declare" : "confirm"));
    // Clearing declarations leaves receipts intact. New declarations can only
    // cover the outstanding balance, even when the cleared receipt was partial.
    if (declaration) {
      payment.declaredGrosz = 0;
      payment.pendingGrosz = 0;
    } else {
      payment.confirmedGrosz = 0;
      payment.pendingGrosz = payment.declaredGrosz;
    }
  } else {
    payment.hasTransactions = true;
    const field = action === "declare" ? "declaredGrosz" : "confirmedGrosz";
    if (amountGrosz === undefined) {
      // Historical actions meant "in full", independently for each role, even on repeated rows.
      if (payment.variable) throw invalidWorkbook();
      if (!payment[field]) {
        payment[field] = payment.amountGrosz;
        payment.pendingGrosz = Math.max(0, payment.declaredGrosz - payment.confirmedGrosz);
        payment.transactions.push({ action, amountGrosz: payment.amountGrosz, at });
      }
    } else {
      if (event.version !== payment.version || amountGrosz > availableAmount(payment, action === "declare")) {
        throw invalidWorkbook();
      }
      payment[field] += amountGrosz;
      payment.pendingGrosz += action === "declare" ? amountGrosz : -amountGrosz;
      payment.transactions.push({ action, amountGrosz, at });
    }
  }
  payment.version = event.eventId;
}

export function readPayments(rows: Row[], events: RentalEvents["PaymentEvents"][], statement: StatementLink) {
  const payments = new Map<string, RentalPayment>();
  const writes = new Map<string, Row>();
  for (const row of rows) {
    const { paymentId: id, category, changeId, action } = row;
    const description = readText(row.description, 160);
    const dueOn = readDate(row.dueOn);
    const amountGrosz = readMoney(row.amountPln);
    if (!isRentalRecordId(id) || !description || !dueOn || amountGrosz === null ||
        (category !== "rent" && category !== "deposit" && !isVariableCategory(category))) throw invalidWorkbook();

    const previous = payments.get(id);
    const payment: RentalPayment = {
      id, description, category, dueOn, amountGrosz, version: id,
      declaredGrosz: 0, confirmedGrosz: 0, pendingGrosz: 0, transactions: [], hasTransactions: false,
    };
    if (changeId === undefined || changeId === "") {
      if (previous || row.kind || action || row.role || row.documentUrl ||
          category === "internet" || category === "electricity") throw invalidWorkbook();
    } else {
      const variable = parseVariable(row, statement);
      if (!isVariableCategory(category) || !variable || !amountGrosz || !isRentalRecordId(changeId) ||
          row.role !== "owner" || !readTimestamp(row.at) || description !== variableCategories[category]) throw invalidWorkbook();
      if (writes.has(changeId)) {
        if (JSON.stringify(writes.get(changeId)) !== JSON.stringify(row)) throw invalidWorkbook();
        continue;
      }
      if (action === "create") {
        if (previous || id !== changeId || row.previousVersion) throw invalidWorkbook();
      } else if ((action !== "edit" && action !== "cancel") || !previous?.variable || previous.cancelled ||
          previous.version !== row.previousVersion || !validateRentalText(row.reason, 300)) throw invalidWorkbook();
      payment.variable = variable;
      payment.version = changeId;
      payment.cancelled = action === "cancel";
      writes.set(changeId, row);
    }
    payments.set(id, payment);
  }

  for (const event of events) {
    if (writes.has(event.eventId)) throw invalidWorkbook();
    writes.set(event.eventId, event);
    const payment = payments.get(event.paymentId);
    if (payment) applyEvent(payment, event);
  }
  const ordered = [...payments.values()].sort((a, b) => a.dueOn.localeCompare(b.dueOn));
  const confirmedGrosz = ordered.reduce((total, item) => total + item.confirmedGrosz, 0);
  if (!Number.isSafeInteger(confirmedGrosz)) throw invalidWorkbook();
  return { payments: ordered, writes, confirmedGrosz };
}
