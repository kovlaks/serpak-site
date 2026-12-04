"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { isOwnerPin, ownerCookieOptions } from "../../../../lib/owner-access";
import { getActiveProperty } from "../../../../lib/property-catalog";
import { canonicalOfferIdFromRoute } from "../../../../lib/property-catalog-schema";
import {
  checkTenantPin, createTenantSession, getRentalAccess, getRentalSignInConfig, tenantSessionCookie,
} from "../../../../lib/rental-access";
import {
  appendRentalEvent,
  isRentalRecordId,
  readRentalData,
  readRentalEvent,
  readServiceRequest,
  validateRentalText,
  type RentalEvents,
  type RentalTenancy,
} from "../../../../lib/rental-data";
import { appendRentalEventOnce, RentalMutationError, withRentalMutation } from "../../../../lib/rental-mutation";
import { getRentalServices, type RentalRole } from "../../../../lib/rental-services";

const unavailable = "Strefa najmu jest obecnie niedostępna.";
const expiredAccess = "Dostęp do tego najmu wygasł. Odśwież stronę i zaloguj się ponownie.";
const accepted = "Dziękujemy za zgłoszenie. Nasz zespół skontaktuje się z Tobą.";
const titleLimit = 120;
const descriptionLimit = 1200;

export type RentalActionState = { error?: string; ok?: boolean; notice?: string; submissionId?: string };

export async function signInTenant(offerId: string, _previousError: string | null, formData: FormData) {
  if (!canonicalOfferIdFromRoute(offerId) || !await getActiveProperty(offerId)) return unavailable;
  const config = await getRentalSignInConfig(offerId, "tenant");
  if (!config) return unavailable;
  const pin = formData.get("pin");
  const result = await checkTenantPin(config.tenancy, pin, config.signingKey, (await headers()).get("x-vercel-forwarded-for"));
  if (result === "unavailable") return unavailable;
  if (result === "limited") return "Zbyt wiele prób. Spróbuj ponownie później.";
  if (result !== "valid") {
    return isOwnerPin(pin) ? "Nieprawidłowy kod PIN. Spróbuj ponownie." : "Wpisz kod PIN składający się z 6 cyfr.";
  }

  const { value, maxAge } = createTenantSession(config.tenancy, config.signingKey);
  (await cookies()).set(tenantSessionCookie, value, { ...ownerCookieOptions(offerId), maxAge });
  return null;
}

export async function signOutTenant(offerId: string) {
  if (!canonicalOfferIdFromRoute(offerId)) return;
  (await cookies()).set(tenantSessionCookie, "", { ...ownerCookieOptions(offerId), maxAge: 0 });
}

function eventIdFor(role: RentalRole, intent: string, submissionId: string) {
  return createHash("sha256").update(JSON.stringify([role, intent, submissionId])).digest("hex");
}

function inquiryNotice(notification: "pending" | "sent" | "failed"): RentalActionState {
  if (notification === "sent") return { ok: true, notice: accepted };
  const status = notification === "failed"
    ? "Powiadomienie do zespołu nie zostało potwierdzone."
    : "Zgłoszenie jest dostępne w rejestrze agencji.";
  return { ok: true, notice: `${accepted} ${status}` };
}

async function notifyAgency(inquiry: RentalEvents["ServiceRequests"], tenancy: RentalTenancy) {
  // Enable only after the agency verifies this existing inquiry form's private recipients.
  const formId = process.env.RENTAL_FORMSPREE_ID;
  if (formId !== "xwvyennd") return "pending" as const;

  let sent = false;
  try {
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        nieruchomosc: inquiry.propertyId,
        najem: inquiry.tenancyId,
        rola: inquiry.role === "owner" ? "Właściciel" : "Najemca",
        usluga: inquiry.serviceTitle,
        opis: inquiry.description,
        data: inquiry.at,
        id: inquiry.requestId,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
    });
    sent = response.ok;
  } catch {
    // The accepted request remains available to the agency in the workbook.
  }

  try {
    await appendRentalEvent("ServiceRequests", {
      eventId: eventIdFor(inquiry.role, "notification", inquiry.requestId),
      propertyId: inquiry.propertyId,
      tenancyId: inquiry.tenancyId,
      at: new Date().toISOString(),
      role: inquiry.role,
      requestId: inquiry.requestId,
      action: sent ? "notified" : "notification-failed",
    }, tenancy);
  } catch {
    // A retry reads the saved request and never sends it to the provider again.
  }
  return sent ? "sent" as const : "failed" as const;
}

async function changeRental(
  tenancy: RentalTenancy, role: RentalRole, intent: string, submissionId: string, formData: FormData,
): Promise<RentalActionState> {
  const eventId = eventIdFor(role, intent, submissionId);
  const event = { eventId, propertyId: tenancy.propertyId, tenancyId: tenancy.id, at: new Date().toISOString() };
  const done = { ok: true };

  if (intent === "request-service") {
    const previous = await readServiceRequest(tenancy, role, eventId);
    if (previous) return inquiryNotice(previous.notification);

    const data = await readRentalData(tenancy, role);
    const serviceId = formData.get("serviceId");
    const service = getRentalServices(tenancy.propertyId, role, tenancy.rentGrosz, data.serviceOverrides)
      .find(({ id }) => id === serviceId);
    if (!service) return { error: "Wybierz dostępną usługę." };
    const description = validateRentalText(formData.get("description"), descriptionLimit, { multiline: true });
    if (!description) return { error: "Wpisz krótki opis bez znaków niedozwolonych w arkuszu." };

    const inquiry: RentalEvents["ServiceRequests"] = {
      ...event, role, requestId: eventId, action: "accept", serviceId: service.id,
      serviceTitle: service.title, description,
    };
    await appendRentalEventOnce("ServiceRequests", inquiry, tenancy);
    return inquiryNotice(await notifyAgency(inquiry, tenancy));
  }

  if (intent === "declare-payment" || intent === "confirm-payment") {
    const declaration = intent === "declare-payment";
    if (role !== (declaration ? "tenant" : "owner")) return { error: expiredAccess };
    const paymentId = formData.get("recordId");
    if (!isRentalRecordId(paymentId)) return { error: "Nie znaleziono płatności." };
    if (await readRentalEvent("PaymentEvents", tenancy, eventId)) return done;
    const { payments } = await readRentalData(tenancy, role);
    const payment = payments.find(({ id }) => id === paymentId);
    if (!payment) return { error: "Nie znaleziono płatności." };
    if (declaration ? payment.tenantDeclaredAt : payment.ownerConfirmedAt) return done;

    await appendRentalEventOnce("PaymentEvents", {
      ...event, paymentId, role, action: declaration ? "declare" : "confirm",
    }, tenancy);
    return done;
  }

  if (intent === "renew" || intent === "withdraw-renewal") {
    if (role !== "tenant") return { error: expiredAccess };
    if (await readRentalEvent("Renewals", tenancy, eventId)) return done;
    const { renewal } = await readRentalData(tenancy, role);
    const interested = intent === "renew";
    if (renewal.interested === interested) return done;
    await appendRentalEventOnce("Renewals", { ...event, role, action: interested ? "interest" : "withdraw" }, tenancy);
    return done;
  }

  if (intent === "report-repair") {
    const title = validateRentalText(formData.get("title"), titleLimit);
    const description = validateRentalText(formData.get("description"), descriptionLimit, { multiline: true });
    if (!title || !description) return { error: "Uzupełnij tytuł i opis bez znaków niedozwolonych w arkuszu." };
    if (await readRentalEvent("Repairs", tenancy, eventId)) return done;
    await appendRentalEventOnce("Repairs", { ...event, issueId: eventId, role, action: "create", title, description }, tenancy);
    return done;
  }

  if (intent === "resolve-repair" || intent === "reopen-repair") {
    const issueId = formData.get("recordId");
    if (!isRentalRecordId(issueId)) return { error: "Nie znaleziono usterki." };
    if (await readRentalEvent("Repairs", tenancy, eventId)) return done;
    const { repairs } = await readRentalData(tenancy, role);
    const issue = repairs.find(({ id }) => id === issueId);
    if (!issue) return { error: "Nie znaleziono usterki." };
    const resolve = intent === "resolve-repair";
    if (issue.status === (resolve ? "resolved" : "open")) return done;
    await appendRentalEventOnce("Repairs", { ...event, issueId, role, action: resolve ? "resolve" : "reopen" }, tenancy);
    return done;
  }

  return { error: "Nie rozpoznano operacji." };
}

export async function updateRental(
  offerId: string, role: RentalRole, _previousState: RentalActionState, formData: FormData,
): Promise<RentalActionState> {
  if (!canonicalOfferIdFromRoute(offerId) || (role !== "owner" && role !== "tenant")) return { error: expiredAccess };
  const intent = formData.get("intent");
  const submissionId = formData.get("submissionId");
  const expectedTenancyId = formData.get("tenancyId");
  if (typeof intent !== "string" || !isRentalRecordId(expectedTenancyId) ||
      typeof submissionId !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(submissionId)) {
    return { error: "Formularz wygasł. Odśwież stronę i spróbuj ponownie." };
  }

  try {
    if (!await getActiveProperty(offerId)) return { error: expiredAccess };
    const access = await getRentalAccess(offerId, role);
    if (access.kind !== "ready" || access.tenancy.id !== expectedTenancyId) return { error: expiredAccess };

    const result = await withRentalMutation<RentalActionState>(access.tenancy, async () => {
      const current = await getRentalAccess(offerId, role);
      if (current.kind !== "ready" || current.tenancy.id !== access.tenancy.id) return { error: expiredAccess };
      return changeRental(current.tenancy, role, intent, submissionId, formData);
    });

    if (result.ok) revalidatePath(`/pl/oferta/${offerId}`);
    return { ...result, submissionId };
  } catch (error) {
    return {
      error: error instanceof RentalMutationError
        ? error.message
        : "Nie udało się potwierdzić zapisu. Spróbuj ponownie w tym samym formularzu.",
      submissionId,
    };
  }
}
