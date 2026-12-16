import "server-only";

import { getActiveTenancy, readPaymentBook, type RentalRole, type RentalTenancy } from "./rental-data";
import { availableAmount, duplicateBill, missingStatement, parseVariable } from "./rental-ledger";
import { reservePaymentWrite } from "./rental-mutation";
import { isVariableCategory, variableCategories } from "./rental-payments";
import { RejectedRentalAppend } from "./rental-sheet";
import { readDate, readMoney, validateRentalText } from "./rental-values";

const stale = { error: "Harmonogram uległ zmianie. Odśwież stronę i sprawdź płatność." };
const invalidAmount = { error: "Wpisz prawidłową kwotę w PLN z dokładnością do grosza." };

function money(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  return readMoney(value.trim().replace(",", "."));
}

function decimal(grosz: number) {
  const digits = String(grosz).padStart(3, "0");
  return `${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

// Only called after authentication and re-authorization inside withRentalMutation.
export async function changePayment(
  expected: RentalTenancy, role: RentalRole, intent: string, id: string, fields: FormData,
) {
  const declaration = intent === "declare-payment";
  const transaction = declaration || intent === "confirm-payment";
  const create = intent === "create-payment";
  const cancel = intent === "cancel-payment";
  if (role !== (declaration ? "tenant" : "owner") ||
      (!transaction && !create && !cancel && intent !== "edit-payment")) return stale;

  const { tenancy, payments, writes, files, sheet, enabled } = await readPaymentBook(expected);
  const paymentId = create ? id : fields.get("recordId");
  if (typeof paymentId !== "string") return stale;
  const previous = writes.get(id);
  const payment = payments.find((item) => item.id === paymentId);
  const version = fields.get("version");
  const amount = money(fields.get("amountPln"));

  async function append(tab: "Payments" | "PaymentEvents", row: string[]) {
    const active = await getActiveTenancy(tenancy.propertyId);
    if (active?.id !== tenancy.id || active.tenantPinHash !== tenancy.tenantPinHash) return stale;
    const release = await reservePaymentWrite(tenancy, writes, id);
    try {
      await sheet.append(tab, row);
      return { ok: true };
    } catch (error) {
      // Only a definitive rejection can release the reservation before a read-back.
      if (!(error instanceof RejectedRentalAppend)) throw error;
      await release();
      return { error: "Arkusz odrzucił zapis. Spróbuj ponownie później lub skontaktuj się z agencją." };
    }
  }

  const { propertyId, id: tenancyId } = tenancy;
  const at = new Date().toISOString();
  if (transaction) {
    const action = declaration ? "declare" : "confirm";
    if (!payment || payment.cancelled || payment.variable?.kind === "credit") return stale;
    if (previous) {
      return previous.paymentId === paymentId && previous.action === action &&
        (previous.amountGrosz === undefined || (previous.amountGrosz === amount && previous.version === version))
        ? { ok: true } : stale;
    }
    if (declaration && missingStatement(payment)) return stale;
    const row = [id, propertyId, tenancyId, paymentId, role, action, at, ""];
    if (enabled) {
      if (payment.version !== version) return stale;
      if (!amount || amount > availableAmount(payment, declaration)) {
        return { error: "Kwota musi być dodatnia i nie może przekraczać dostępnej kwoty tej płatności." };
      }
      row.push(decimal(amount), payment.version);
    } else {
      // Unmigrated workbooks support the original independent full-payment actions.
      if (payment.variable || version !== null) return stale;
      if (declaration ? payment.declaredGrosz : payment.confirmedGrosz) return { ok: true };
    }
    return append("PaymentEvents", row);
  }

  if (!enabled) return stale;
  const action = create ? "create" : cancel ? "cancel" : "edit";
  const reason = create ? "" : validateRentalText(fields.get("reason"), 300);
  if (reason === null) return { error: "Podaj powód korekty lub anulowania." };
  if (!previous && create && payment) return stale;
  if (!previous && !create && (!payment?.variable || payment.cancelled || payment.hasTransactions ||
      payment.version !== version)) return stale;

  const category = cancel ? payment?.category : fields.get("category");
  if (!isVariableCategory(category)) return { error: "Wybierz rodzaj dodatkowej płatności." };
  if (!cancel && (category === "internet" || category === "other") && fields.get("agreed") !== "yes") {
    return { error: "Potwierdź, że strony uzgodniły tę opłatę." };
  }
  const amountGrosz = cancel ? payment?.amountGrosz : amount;
  if (!amountGrosz) return invalidAmount;
  const dueOn = cancel ? payment?.dueOn : readDate(fields.get("dueOn"));
  const utility = category === "electricity" || (category === "administrative" && fields.get("kind") !== "charge");
  const earliest = utility ? tenancy.utilitiesFrom : tenancy.startsOn;
  if (!dueOn || dueOn.startsWith("0000-") || (!cancel && earliest && dueOn < earliest)) {
    return { error: "Wpisz prawidłową datę rozliczenia zgodną z umową." };
  }
  const bill = cancel ? payment?.variable : parseVariable({
    category, kind: fields.get("kind"), periodFrom: fields.get("periodFrom"), periodTo: fields.get("periodTo"),
    documentUrl: fields.get("documentUrl"), reference: fields.get("reference"),
  }, files.statement, tenancy);
  if (!bill) return { error: "Sprawdź okres najmu, oznaczenie rozliczenia i prywatny link do pliku Google Drive." };
  const { kind, periodFrom, periodTo, documentUrl = "", reference = "" } = bill;
  const previousVersion = create ? "" : version;
  if (typeof previousVersion !== "string") return stale;
  if (previous) {
    return previous.paymentId === paymentId && previous.action === action && previous.category === category &&
      previous.kind === kind && previous.periodFrom === periodFrom && (previous.periodTo ?? "") === periodTo &&
      previous.dueOn === dueOn && readMoney(previous.amountPln) === amountGrosz &&
      (previous.documentUrl ?? "") === documentUrl && (previous.reference ?? "") === reference &&
      (previous.reason ?? "") === reason && (previous.previousVersion ?? "") === previousVersion ? { ok: true } : stale;
  }
  if (!cancel && duplicateBill(payments, paymentId, category, bill)) {
    return { error: "Ta opłata jest już w harmonogramie. Sprawdź okres, dokument lub oznaczenie dopłaty." };
  }
  return append("Payments", [
    propertyId, tenancyId, paymentId, variableCategories[category], category, dueOn, decimal(amountGrosz),
    kind, periodFrom, periodTo, documentUrl, reference, id, action, at, reason, previousVersion, role,
  ]);
}
