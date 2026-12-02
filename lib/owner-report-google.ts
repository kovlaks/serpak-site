import "server-only";

import { sign } from "node:crypto";
import { ownerReportTabs, parseOwnerReport } from "./owner-report-schema";

const tokenUrl = "https://oauth2.googleapis.com/token";
const readOnlyScope = "https://www.googleapis.com/auth/spreadsheets.readonly";
const jwtGrant = "urn:ietf:params:oauth:grant-type:jwt-bearer";

function readCredentials(value: string) {
  const credentials = JSON.parse(value) as {
    type?: unknown;
    client_email?: unknown;
    private_key?: unknown;
  };
  if (
    credentials.type !== "service_account" ||
    typeof credentials.client_email !== "string" ||
    !/^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.gserviceaccount\.com$/.test(credentials.client_email) ||
    typeof credentials.private_key !== "string" ||
    !credentials.private_key.startsWith("-----BEGIN PRIVATE KEY-----\n")
  ) {
    throw new Error("Invalid reporting service account configuration");
  }
  return { email: credentials.client_email, privateKey: credentials.private_key };
}

function makeAssertion({ email, privateKey }: ReturnType<typeof readCredentials>) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const claims = Buffer.from(JSON.stringify({
    iss: email,
    scope: readOnlyScope,
    aud: tokenUrl,
    iat: now,
    exp: now + 300,
  })).toString("base64url");
  const signedInput = `${header}.${claims}`;
  return `${signedInput}.${sign("RSA-SHA256", Buffer.from(signedInput), privateKey).toString("base64url")}`;
}

export async function readGoogleSpreadsheetTabs(tabHeaders: Readonly<Record<string, readonly string[]>>) {
  const sheetId = process.env.OWNER_REPORTS_SHEET_ID;
  const credentials = process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS;
  if (!sheetId || !/^[A-Za-z0-9_-]{1,256}$/.test(sheetId) || !credentials) return null;

  const requestOptions = {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  } as const;
  const tokenResponse = await fetch(tokenUrl, {
    ...requestOptions,
    method: "POST",
    body: new URLSearchParams({
      grant_type: jwtGrant,
      assertion: makeAssertion(readCredentials(credentials)),
    }),
  });
  if (!tokenResponse.ok) return null;
  const { access_token: accessToken } = await tokenResponse.json() as { access_token?: unknown };
  if (typeof accessToken !== "string" || !accessToken) return null;

  const sheetUrl = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet`);
  sheetUrl.searchParams.set("majorDimension", "ROWS");
  sheetUrl.searchParams.set("valueRenderOption", "UNFORMATTED_VALUE");
  const tabs = Object.entries(tabHeaders).map(([name, headers]) => ({
    name,
    // Request an extra column to detect unintended adjacent headings. Google Sheets
    // can clip the reported range when the grid has only the header columns.
    lastColumn: String.fromCharCode("A".charCodeAt(0) + headers.length),
    finalHeaderColumn: String.fromCharCode("A".charCodeAt(0) + headers.length - 1),
  }));
  for (const { name, lastColumn } of tabs) {
    sheetUrl.searchParams.append("ranges", `${name}!A1:${lastColumn}`);
  }

  const response = await fetch(sheetUrl, {
    ...requestOptions,
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) return null;
  const { valueRanges } = await response.json() as {
    valueRanges?: { range?: unknown; majorDimension?: unknown; values?: unknown }[];
  };
  if (!Array.isArray(valueRanges) || valueRanges.length !== tabs.length) return null;

  // Google returns the requested ranges in order. Confirm each range before parsing its rows.
  const rows: Record<string, unknown> = {};
  for (const [index, { name, lastColumn, finalHeaderColumn }] of tabs.entries()) {
    const result = valueRanges[index];
    const returnedRange = new RegExp(`^(?:${name}|'${name}')!A1:(?:${lastColumn}|${finalHeaderColumn})[0-9]*import "server-only";

import { sign } from "node:crypto";
import { ownerReportTabs, parseOwnerReport } from "./owner-report-schema";

const tokenUrl = "https://oauth2.googleapis.com/token";
const readOnlyScope = "https://www.googleapis.com/auth/spreadsheets.readonly";
const jwtGrant = "urn:ietf:params:oauth:grant-type:jwt-bearer";

function readCredentials(value: string) {
  const credentials = JSON.parse(value) as {
    type?: unknown;
    client_email?: unknown;
    private_key?: unknown;
  };
  if (
    credentials.type !== "service_account" ||
    typeof credentials.client_email !== "string" ||
    !/^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.gserviceaccount\.com$/.test(credentials.client_email) ||
    typeof credentials.private_key !== "string" ||
    !credentials.private_key.startsWith("-----BEGIN PRIVATE KEY-----\n")
  ) {
    throw new Error("Invalid reporting service account configuration");
  }
  return { email: credentials.client_email, privateKey: credentials.private_key };
}

function makeAssertion({ email, privateKey }: ReturnType<typeof readCredentials>) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const claims = Buffer.from(JSON.stringify({
    iss: email,
    scope: readOnlyScope,
    aud: tokenUrl,
    iat: now,
    exp: now + 300,
  })).toString("base64url");
  const signedInput = `${header}.${claims}`;
  return `${signedInput}.${sign("RSA-SHA256", Buffer.from(signedInput), privateKey).toString("base64url")}`;
}

export async function readGoogleSpreadsheetTabs(tabHeaders: Readonly<Record<string, readonly string[]>>) {
  const sheetId = process.env.OWNER_REPORTS_SHEET_ID;
  const credentials = process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS;
  if (!sheetId || !/^[A-Za-z0-9_-]{1,256}$/.test(sheetId) || !credentials) return null;

  const requestOptions = {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  } as const;
  const tokenResponse = await fetch(tokenUrl, {
    ...requestOptions,
    method: "POST",
    body: new URLSearchParams({
      grant_type: jwtGrant,
      assertion: makeAssertion(readCredentials(credentials)),
    }),
  });
  if (!tokenResponse.ok) return null;
  const { access_token: accessToken } = await tokenResponse.json() as { access_token?: unknown };
  if (typeof accessToken !== "string" || !accessToken) return null;

  const sheetUrl = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet`);
  sheetUrl.searchParams.set("majorDimension", "ROWS");
  sheetUrl.searchParams.set("valueRenderOption", "UNFORMATTED_VALUE");
  const tabs = Object.entries(tabHeaders).map(([name, headers]) => ({
    name,
    // Request an extra column to detect unintended adjacent headings. Google Sheets
    // can clip the reported range when the grid has only the header columns.
    lastColumn: String.fromCharCode("A".charCodeAt(0) + headers.length),
    finalHeaderColumn: String.fromCharCode("A".charCodeAt(0) + headers.length - 1),
  }));
  for (const { name, lastColumn } of tabs) {
    sheetUrl.searchParams.append("ranges", `${name}!A1:${lastColumn}`);
  }

  const response = await fetch(sheetUrl, {
    ...requestOptions,
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) return null;
  const { valueRanges } = await response.json() as {
    valueRanges?: { range?: unknown; majorDimension?: unknown; values?: unknown }[];
  };
  if (!Array.isArray(valueRanges) || valueRanges.length !== tabs.length) return null;

  // Google returns the requested ranges in order. Confirm each range before parsing its rows.
  const rows: Record<string, unknown> = {};
  for (const [index, { name, lastColumn, finalHeaderColumn }] of tabs.entries()) {
    const result = valueRanges[index];
    );
    if (
      typeof result?.range !== "string" ||
      !returnedRange.test(result.range) ||
      result.majorDimension !== "ROWS"
    ) return null;
    rows[name] = result.values;
  }
  return rows;
}

export async function readGoogleOwnerReport(offerId: string) {
  const rows = await readGoogleSpreadsheetTabs(ownerReportTabs);
  return rows ? parseOwnerReport(rows, offerId) : null;
}
