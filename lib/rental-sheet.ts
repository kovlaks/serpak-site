import "server-only";

import { createHash, sign } from "node:crypto";

export const rentalTabs = {
  Tenancies: ["propertyId", "tenancyId", "status", "portalEnabled", "startsOn", "endsOn", "rentPln", "adminFeePln", "depositPln", "paymentDeadline", "paymentInstructions", "tenantDriveFolderUrl", "tenantPinHash", "showOwnerPhotos"],
  TenancyContacts: ["propertyId", "tenancyId", "role", "name", "phone", "shared"],
  Payments: ["propertyId", "tenancyId", "paymentId", "description", "category", "dueOn", "amountPln"],
  PaymentEvents: ["eventId", "propertyId", "tenancyId", "paymentId", "role", "action", "at", "reason"],
  Renewals: ["eventId", "propertyId", "tenancyId", "role", "action", "at"],
  Repairs: ["eventId", "propertyId", "tenancyId", "issueId", "role", "action", "at", "title", "description"],
  Services: ["propertyId", "role", "serviceId", "enabled", "order", "pricePln", "priceNote", "partner", "quotation", "discountPercent"],
  ServiceRequests: ["eventId", "propertyId", "tenancyId", "requestId", "role", "action", "at", "serviceId", "serviceTitle", "description"],
  AgencySettlements: ["settlementId", "propertyId", "agreementId", "description", "installment", "dueOn", "amountPln", "status", "receivedOn", "note", "recipient", "bankAccount", "transferReference"],
} as const;

export type RentalTab = keyof typeof rentalTabs;
export type RentalRows = Partial<Record<RentalTab, unknown>>;
type RentalWriteTab = "Payments" | "PaymentEvents" | "Renewals" | "Repairs" | "ServiceRequests";

export const tenantDocumentHeaders = [...rentalTabs.Tenancies, "tenantPhotoArchiveUrl", "tenantRentalAgreementUrl"];

export const extendedRentalTabs: Partial<Record<RentalTab, readonly string[]>> = {
  Tenancies: [...tenantDocumentHeaders, "ownerRentalAgreementUrl", "ownerHandoverProtocolUrl", "ownerHandoverPhotosUrl", "paymentDay", "utilitiesFrom"],
  Payments: [...rentalTabs.Payments, "kind", "periodFrom", "periodTo", "documentUrl", "reference", "changeId", "action", "at", "reason", "previousVersion", "role"],
  PaymentEvents: [...rentalTabs.PaymentEvents, "amountPln", "version"],
  TenancyContacts: [...rentalTabs.TenancyContacts, "email"],
};

const tokenUrl = "https://oauth2.googleapis.com/token";
const sheetScope = "https://www.googleapis.com/auth/spreadsheets";
const requestOptions = {
  cache: "no-store",
  redirect: "error",
} as const;
let cachedAccessToken: { key: string; token: string; usableUntil: number } | undefined;

export class RejectedRentalAppend extends Error {}

function sheetError() {
  // Surface only a fixed error, never OAuth details, workbook URLs or row contents.
  return new Error("Rental workbook unavailable");
}

function parseCredentials(raw: string) {
  const credentials = JSON.parse(raw) as Record<string, unknown>;
  if (credentials.type !== "service_account" ||
    typeof credentials.client_email !== "string" ||
    !/^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.gserviceaccount\.com$/.test(credentials.client_email) ||
    typeof credentials.private_key !== "string" ||
    !credentials.private_key.startsWith("-----BEGIN PRIVATE KEY-----\n")) throw sheetError();
  return { email: credentials.client_email, privateKey: credentials.private_key };
}

function makeAssertion({ email, privateKey }: ReturnType<typeof parseCredentials>) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const claims = Buffer.from(JSON.stringify({
    iss: email, scope: sheetScope, aud: tokenUrl, iat: now, exp: now + 300,
  })).toString("base64url");
  const signedInput = `${header}.${claims}`;
  return `${signedInput}.${sign("RSA-SHA256", Buffer.from(signedInput), privateKey).toString("base64url")}`;
}

async function getAccessToken(key: string, credentials: ReturnType<typeof parseCredentials>) {
  const requestedAt = Date.now();
  if (cachedAccessToken?.key === key && cachedAccessToken.usableUntil > requestedAt) return cachedAccessToken.token;

  const response = await fetch(tokenUrl, {
    ...requestOptions,
    signal: AbortSignal.timeout(8_000),
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: makeAssertion(credentials),
    }),
  });
  if (!response.ok) throw sheetError();
  const { access_token: token, expires_in: duration } = await response.json() as { access_token?: unknown; expires_in?: unknown };
  if (typeof token !== "string" || !/^[\x21-\x7e]+$/.test(token)) throw sheetError();

  // Only the credential is reused, and every spreadsheet read remains uncached.
  if (typeof duration === "number" && Number.isSafeInteger(duration) && duration > 60) {
    cachedAccessToken = { key, token, usableUntil: requestedAt + Math.min(duration - 60, 2700) * 1000 };
  }
  return token;
}

function requireSheetResponse(response: Response, token: string) {
  if (response.status === 401 && cachedAccessToken?.token === token) cachedAccessToken = undefined;
  if (!response.ok) throw sheetError();
}

function columnAfter(headers: readonly string[]) {
  return String.fromCharCode("A".charCodeAt(0) + headers.length);
}

function finalColumn(headers: readonly string[]) {
  return String.fromCharCode("A".charCodeAt(0) + headers.length - 1);
}

export async function connectRentalSheet() {
  const sheetId = process.env.RENTAL_SHEET_ID;
  const rawCredentials = process.env.RENTAL_GOOGLE_CREDENTIALS;
  if (!sheetId && !rawCredentials) return null;

  try {
    if (!sheetId || !/^[A-Za-z0-9_-]{1,256}$/.test(sheetId) || !rawCredentials ||
      sheetId === process.env.OWNER_REPORTS_SHEET_ID) throw sheetError();

    const credentials = parseCredentials(rawCredentials);
    const ownerCredentials = process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS;
    if (ownerCredentials && parseCredentials(ownerCredentials).email.toLowerCase() === credentials.email.toLowerCase()) {
      throw sheetError();
    }

    const configKey = createHash("sha256").update(JSON.stringify([sheetId, rawCredentials])).digest("hex");
    const token = await getAccessToken(configKey, credentials);
    const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values`;
    const headers = { Authorization: `Bearer ${token}` };

    return {
      async read(tabs: readonly RentalTab[]): Promise<RentalRows> {
        try {
          const url = new URL(`${valuesUrl}:batchGet`);
          url.searchParams.set("majorDimension", "ROWS");
          url.searchParams.set("valueRenderOption", "UNFORMATTED_VALUE");
          for (const tab of tabs) {
            const columns = extendedRentalTabs[tab] ?? rentalTabs[tab];
            url.searchParams.append("ranges", `${tab}!A1:${columnAfter(columns)}`);
          }

          const response = await fetch(url, { ...requestOptions, headers, signal: AbortSignal.timeout(8_000) });
          requireSheetResponse(response, token);
          const { valueRanges } = await response.json() as {
            valueRanges?: { range?: unknown; majorDimension?: unknown; values?: unknown }[];
          };
          if (!Array.isArray(valueRanges) || valueRanges.length !== tabs.length) throw sheetError();

          const rows: RentalRows = {};
          for (const [index, tab] of tabs.entries()) {
            // Sheets can clip the requested range to the width of an older tab.
            const first = finalColumn(rentalTabs[tab]);
            const last = columnAfter(extendedRentalTabs[tab] ?? rentalTabs[tab]);
            const range = new RegExp(`^(?:${tab}|'${tab}')!A1:[${first}-${last}][0-9]*$`);
            const values = valueRanges[index];
            if (typeof values?.range !== "string" || !range.test(values.range) ||
              values.majorDimension !== "ROWS") throw sheetError();
            rows[tab] = values.values;
          }
          return rows;
        } catch {
          throw sheetError();
        }
      },
      async append(tab: RentalWriteTab, row: readonly (string | number | boolean)[]) {
        try {
          if (tab !== "Payments" && tab !== "PaymentEvents" && tab !== "Renewals" && tab !== "Repairs" && tab !== "ServiceRequests") {
            throw sheetError();
          }
          const columns = row.length === rentalTabs[tab].length ? rentalTabs[tab] : extendedRentalTabs[tab];
          if (!columns || row.length !== columns.length) throw sheetError();
          const column = finalColumn(columns);
          const range = `${tab}!A1:${column}`;
          const url = `${valuesUrl}/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
          const response = await fetch(url, {
            ...requestOptions,
            method: "POST",
            headers: { ...headers, "Content-Type": "application/json" },
            body: JSON.stringify({ majorDimension: "ROWS", values: [row] }),
            signal: AbortSignal.timeout(8_000),
          });
          if ([400, 401, 403, 404, 429].includes(response.status)) {
            if (response.status === 401 && cachedAccessToken?.token === token) cachedAccessToken = undefined;
            throw new RejectedRentalAppend();
          }
          requireSheetResponse(response, token);
          const { updates } = await response.json() as { updates?: { updatedRows?: unknown; updatedRange?: unknown } };
          const rowRange = new RegExp(`^(?:${tab}|'${tab}')!A([1-9][0-9]*):[A-Z]+\\1$`);
          if (updates?.updatedRows !== 1 || typeof updates.updatedRange !== "string" ||
            !rowRange.test(updates.updatedRange)) throw sheetError();
        } catch (error) {
          if (error instanceof RejectedRentalAppend) throw error;
          throw sheetError();
        }
      },
    };
  } catch {
    throw sheetError();
  }
}
