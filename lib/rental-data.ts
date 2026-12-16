import "server-only";

import { readPayments, type RentalPayment } from "./rental-ledger";
import { invalidWorkbook, isRentalRecordId, readDate, readMoney, readText, validateRentalText, readTimestamp } from "./rental-values";
import { getDriveFolderId } from "./owner-access";
import { isOwnerDocumentId } from "./owner-document-links";
import { parsePropertyIdentifier } from "./property-identifier";
import { connectRentalSheet, extendedRentalTabs, rentalTabs, tenantDocumentHeaders, type RentalRows, type RentalTab } from "./rental-sheet";
import {
  isRentalServiceId,
  isRentalServiceAvailableForRole,
  type RentalRole,
  type RentalServiceId,
  type RentalServiceOverride,
} from "./rental-services";

export { parsePropertyIdentifier as canonicalRentalPropertyId, rentalTabs };
export type { RentalRole, RentalPayment };
export { invalidWorkbook, isRentalRecordId, readDate, readMoney, readText, validateRentalText };

export type RentalTenancy = {
  propertyId: string;
  id: string;
  status: "active";
  startsOn?: string;
  endsOn?: string;
  rentGrosz?: number;
  adminFeeGrosz?: number;
  depositGrosz?: number;
  paymentDay?: number;
  utilitiesFrom?: string;
  paymentDeadline?: string;
  paymentInstructions?: string;
  tenantPinHash?: string;
  showOwnerPhotos?: boolean;
};

export type RentalRepair = {
  id: string;
  title: string;
  description: string;
  reportingRole: RentalRole;
  createdAt: string;
  status: "open" | "resolved";
  resolvedAt?: string;
  resolvedBy?: RentalRole;
};

export type RentalRenewal = { interested: boolean; reportedAt?: string; withdrawnAt?: string };

type PaymentChange = {
  action: "create" | "edit" | "cancel" | "clear-declaration" | "clear-confirmation";
  at: string;
  amountGrosz?: number;
};

export type RentalData = {
  ownerDocuments?: { rentalAgreementUrl?: string; handoverProtocolUrl?: string; handoverPhotosUrl?: string };
  variablePaymentsEnabled: boolean;
  totalConfirmedGrosz: number;
  tenantDocuments?: { photoArchiveUrl?: string; rentalAgreementUrl?: string };
  contacts: { name: string; phone: string; email?: string }[];
  payments: (RentalPayment & { changes: PaymentChange[] })[];
  repairs: RentalRepair[];
  renewal: RentalRenewal;
  serviceOverrides: RentalServiceOverride[];
};

export type ServiceRequest = {
  id: string;
  role: RentalRole;
  serviceId: RentalServiceId;
  serviceTitle: string;
  description: string;
  submittedAt: string;
  notification: "pending" | "sent" | "failed";
};

type RentalEvent = { eventId: string; propertyId: string; tenancyId: string; at: string };

export type RentalEvents = {
  PaymentEvents: RentalEvent & {
    paymentId: string;
    role: RentalRole | "agency";
    action: "declare" | "confirm" | "clear-declaration" | "clear-confirmation";
    reason?: string;
    amountGrosz?: number;
    version?: string;
  };
  Renewals: RentalEvent & { role: "tenant"; action: "interest" | "withdraw" };
  Repairs: RentalEvent & {
    issueId: string;
    role: RentalRole;
    action: "create" | "resolve" | "reopen";
    title?: string;
    description?: string;
  };
  ServiceRequests: RentalEvent & {
    requestId: string;
    role: RentalRole;
    action: "accept" | "notified" | "notification-failed";
    serviceId?: RentalServiceId;
    serviceTitle?: string;
    description?: string;
  };
};

type EventTab = keyof RentalEvents;

type Row = Record<string, unknown>;

const portalTabs = ["Tenancies", "TenancyContacts", "Payments", "PaymentEvents", "Renewals", "Repairs", "Services"] as const;

const warsawDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
});

export function rentalToday(date = new Date()) {
  return warsawDate.format(date);
}

export function tableRows(rows: RentalRows, tab: RentalTab): Row[] {
  const values = rows[tab];
  if (!Array.isArray(values)) throw invalidWorkbook();
  const [header, ...data] = values;
  if (!Array.isArray(header)) throw invalidWorkbook();
  const columns = header.length === rentalTabs[tab].length ? rentalTabs[tab]
    : tab === "Tenancies" && header.length === tenantDocumentHeaders.length ? tenantDocumentHeaders
    : extendedRentalTabs[tab];
  if (!columns || header.length !== columns.length ||
    !columns.every((column, index) => column === header[index])) throw invalidWorkbook();
  return data.map((row) => {
    if (!Array.isArray(row) || row.length > columns.length) throw invalidWorkbook();
    return Object.fromEntries(columns.map((column, index) => [column, row[index]]));
  });
}

function readBoolean(value: unknown) {
  if (value === true || value === "TRUE") return true;
  if (value === false || value === "FALSE") return false;
  return undefined;
}

function isRole(value: unknown): value is RentalRole {
  return value === "tenant" || value === "owner";
}

function isBlank(value: unknown) {
  return value === undefined || value === null || value === "";
}

export function readOptional<T>(value: unknown, read: (value: unknown) => T | null | undefined) {
  if (isBlank(value)) return undefined;
  const parsed = read(value);
  if (parsed === undefined || parsed === null) throw invalidWorkbook();
  return parsed;
}

function readWholeNumber(value: unknown) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  return /^(0|[1-9][0-9]{0,8})$/.test(String(value)) ? Number(value) : null;
}

export function parseActiveTenancy(rows: RentalRows, propertyId: string, today = rentalToday()): RentalTenancy | null {
  const canonical = parsePropertyIdentifier(propertyId);
  if (!canonical) return null;
  const tenancyRows = tableRows(rows, "Tenancies");
  const propertyRows = tenancyRows.filter((row) => parsePropertyIdentifier(row.propertyId) === canonical);
  const activeRows = propertyRows.filter((row) => row.status === "active");
  if (activeRows.length > 1) throw invalidWorkbook();
  const row = activeRows[0];
  if (!row || readBoolean(row.portalEnabled) !== true) return null;
  const id = row.tenancyId;
  if (!isRentalRecordId(id) || propertyRows.some((other) => other !== row && other.tenancyId === id)) {
    throw invalidWorkbook();
  }
  const startsOn = readOptional(row.startsOn, readDate);
  const endsOn = readOptional(row.endsOn, readDate);
  if (startsOn && endsOn && startsOn > endsOn) throw invalidWorkbook();
  const pilot = canonical === "01U-1126" && startsOn === "2026-12-01" && endsOn === "2027-11-30";
  const paymentDay = readOptional(row.paymentDay, readWholeNumber) ?? (pilot ? 10 : undefined);
  if (paymentDay !== undefined && (paymentDay < 1 || paymentDay > 31)) throw invalidWorkbook();
  const utilitiesFrom = readOptional(row.utilitiesFrom, readDate) ?? (pilot ? "2026-11-28" : startsOn);
  if (utilitiesFrom && endsOn && utilitiesFrom > endsOn) throw invalidWorkbook();
  if ((startsOn && startsOn > today) || (endsOn && endsOn < today)) return null;
  return {
    propertyId: canonical, id, status: "active", startsOn, endsOn, paymentDay, utilitiesFrom,
    rentGrosz: readOptional(row.rentPln, readMoney),
    adminFeeGrosz: readOptional(row.adminFeePln, readMoney),
    depositGrosz: readOptional(row.depositPln, readMoney),
    paymentDeadline: readOptional(row.paymentDeadline, (value) => readText(value, 120)),
    paymentInstructions: readOptional(row.paymentInstructions, (value) => readText(value, 800, true)),
    tenantPinHash: typeof row.tenantPinHash === "string" && /^[0-9a-f]{64}$/.test(row.tenantPinHash)
      ? row.tenantPinHash : undefined,
    showOwnerPhotos: readBoolean(row.showOwnerPhotos),
  };
}

function matchesTenancy(row: Row, tenancy: RentalTenancy) {
  return parsePropertyIdentifier(row.propertyId) === tenancy.propertyId && row.tenancyId === tenancy.id;
}

function currentTenancy(rows: RentalRows, expected: RentalTenancy) {
  const current = parseActiveTenancy(rows, expected.propertyId);
  if (current?.id !== expected.id || current.tenantPinHash !== expected.tenantPinHash) {
    throw new Error("Rental tenancy unavailable");
  }
  return current;
}

function driveFiles(rows: RentalRows, tenancy: RentalTenancy) {
  const tenancies = tableRows(rows, "Tenancies");
  const current = tenancies.find((row) => matchesTenancy(row, tenancy));
  if (!current) throw invalidWorkbook();

  // An owner, tenant or statement link must never grant access to another collection.
  const ownerIds = new Set<string>();
  const tenantIds = new Set<string>();
  const statementIds = new Set<string>();
  const reserved = new Set<string>();
  function reserve(url: unknown, target: Set<string>) {
    if (typeof url !== "string") return;
    const id = /\/file\/(?:u\/[0-9]+\/)?d\/([A-Za-z0-9_-]+)/.exec(url)?.[1] ?? getDriveFolderId(url);
    if (id) target.add(id);
  }
  for (const row of tenancies) {
    reserve(row.tenantDriveFolderUrl, reserved);
    for (const url of [row.tenantPhotoArchiveUrl, row.tenantRentalAgreementUrl]) {
      reserve(url, row === current ? tenantIds : reserved);
    }
    for (const url of [row.ownerRentalAgreementUrl, row.ownerHandoverProtocolUrl, row.ownerHandoverPhotosUrl]) {
      reserve(url, row === current ? ownerIds : reserved);
    }
  }
  for (const row of tableRows(rows, "Payments")) {
    reserve(row.documentUrl, matchesTenancy(row, tenancy) ? statementIds : reserved);
  }
  for (const [name, value] of Object.entries(process.env)) {
    if (name.startsWith("OWNER_DRIVE_FOLDER_")) reserve(value?.trim(), reserved);
  }

  function fileUrl(url: unknown, collection: Set<string>) {
    if (typeof url !== "string" || url.length > 2048) return undefined;
    const id = /^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)\/view(?:\?usp=(?:sharing|drive_link|drivesdk))?$/.exec(url)?.[1];
    if (!id || reserved.has(id) || isOwnerDocumentId(id) ||
      [ownerIds, tenantIds, statementIds].some((ids) => ids !== collection && ids.has(id))) return undefined;
    return url;
  }
  return {
    statement: (url: unknown) => fileUrl(url, statementIds),
    owner: {
      rentalAgreementUrl: fileUrl(current.ownerRentalAgreementUrl, ownerIds),
      handoverProtocolUrl: fileUrl(current.ownerHandoverProtocolUrl, ownerIds),
      handoverPhotosUrl: fileUrl(current.ownerHandoverPhotosUrl, ownerIds),
    },
    tenant: {
      photoArchiveUrl: fileUrl(current.tenantPhotoArchiveUrl, tenantIds),
      rentalAgreementUrl: fileUrl(current.tenantRentalAgreementUrl, tenantIds),
    },
  };
}

function readContactEmail(value: unknown) {
  const email = readText(value, 254);
  if (!email || email.indexOf("@") > 64) return undefined;
  const address = /^[a-z0-9_+'-]+(?:\.[a-z0-9_+'-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
  return address.test(email) ? email : undefined;
}

function readContacts(rows: RentalRows, tenancy: RentalTenancy, role: RentalRole) {
  const otherRole = role === "owner" ? "tenant" : "owner";
  return tableRows(rows, "TenancyContacts").filter((row) => matchesTenancy(row, tenancy) &&
    row.role === otherRole && readBoolean(row.shared) === true).map((row) => {
    const name = readText(row.name, 120);
    const phone = readText(row.phone, 32);
    if (!name || !phone || !/^\+?[0-9() .-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
      throw invalidWorkbook();
    }
    return { name, phone, email: readContactEmail(row.email) };
  });
}

function readEventBase(row: Row) {
  const { eventId, tenancyId } = row;
  const propertyId = parsePropertyIdentifier(row.propertyId);
  const at = readTimestamp(row.at);
  return isRentalRecordId(eventId) && isRentalRecordId(tenancyId) && propertyId && at
    ? { eventId, propertyId, tenancyId, at } : null;
}

const eventParsers: { [K in EventTab]: (row: Row) => RentalEvents[K] } = {
  PaymentEvents(row) {
    const event = readEventBase(row);
    const { paymentId, role, action } = row;
    if (!event || !isRentalRecordId(paymentId)) throw invalidWorkbook();
    if ((role === "tenant" && action === "declare") || (role === "owner" && action === "confirm")) {
      const amountGrosz = readOptional(row.amountPln, readMoney);
      if (amountGrosz === undefined && isBlank(row.version)) return { ...event, paymentId, role, action };
      if (!amountGrosz || !isRentalRecordId(row.version)) throw invalidWorkbook();
      return { ...event, paymentId, role, action, amountGrosz, version: row.version };
    }
    const reason = validateRentalText(row.reason, 500);
    if (role === "agency" && isBlank(row.amountPln) && isBlank(row.version) && (action === "clear-declaration" || action === "clear-confirmation") && reason) {
      return { ...event, paymentId, role, action, reason };
    }
    throw invalidWorkbook();
  },
  Renewals(row) {
    const event = readEventBase(row);
    const { role, action } = row;
    if (!event || role !== "tenant" || (action !== "interest" && action !== "withdraw")) throw invalidWorkbook();
    return { ...event, role, action };
  },
  Repairs(row) {
    const event = readEventBase(row);
    const { issueId, role, action } = row;
    if (!event || !isRentalRecordId(issueId) || !isRole(role)) throw invalidWorkbook();
    if (action === "resolve" || action === "reopen") return { ...event, issueId, role, action };
    const title = validateRentalText(row.title, 120);
    const description = validateRentalText(row.description, 1200, { multiline: true });
    if (action !== "create" || !title || !description) throw invalidWorkbook();
    return { ...event, issueId, role, action, title, description };
  },
  ServiceRequests(row) {
    const event = readEventBase(row);
    const { requestId, role, action, serviceId } = row;
    if (!event || !isRentalRecordId(requestId) || !isRole(role)) throw invalidWorkbook();
    if (action === "notified" || action === "notification-failed") return { ...event, requestId, role, action };
    const serviceTitle = validateRentalText(row.serviceTitle, 120);
    const description = validateRentalText(row.description, 1200, { multiline: true });
    if (action !== "accept" || !isRentalServiceId(serviceId) || !isRentalServiceAvailableForRole(role, serviceId) ||
      !serviceTitle || !description) throw invalidWorkbook();
    return { ...event, requestId, role, action, serviceId, serviceTitle, description };
  },
};

function eventRows<K extends EventTab>(rows: RentalRows, tab: K, tenancy: RentalTenancy, filter?: (row: Row) => boolean) {
  const events: RentalEvents[K][] = [];
  const seen = new Map<string, RentalEvents[K]>();
  for (const row of tableRows(rows, tab)) {
    if (!matchesTenancy(row, tenancy) || (filter && !filter(row))) continue;
    const event = eventParsers[tab](row);
    const duplicate = seen.get(event.eventId);
    if (duplicate) {
      if (tab === "PaymentEvents" && JSON.stringify(duplicate) !== JSON.stringify(event)) throw invalidWorkbook();
      continue;
    }
    seen.set(event.eventId, event);
    events.push(event);
  }
  return events;
}

function paymentBook(rows: RentalRows, tenancy: RentalTenancy) {
  const files = driveFiles(rows, tenancy);
  const extended = (tab: "Payments" | "PaymentEvents") =>
    (rows[tab] as unknown[][])[0].length === extendedRentalTabs[tab]?.length;
  const obligations = tableRows(rows, "Payments").filter((row) => matchesTenancy(row, tenancy));
  const events = eventRows(rows, "PaymentEvents", tenancy);
  const enabled = extended("Payments") && extended("PaymentEvents");
  return { ...readPayments(obligations, events, files.statement), enabled, files };
}

export async function readPaymentBook(expected: RentalTenancy) {
  const sheet = await connectRentalSheet();
  if (!sheet) throw invalidWorkbook();
  const rows = await sheet.read(["Tenancies", "Payments", "PaymentEvents"]);
  const tenancy = currentTenancy(rows, expected);
  return { ...paymentBook(rows, tenancy), tenancy, sheet };
}

function readRenewal(rows: RentalRows, tenancy: RentalTenancy) {
  const renewal: RentalRenewal = { interested: false };
  for (const event of eventRows(rows, "Renewals", tenancy)) {
    const interested = event.action === "interest";
    if (renewal.interested === interested) continue;
    renewal.interested = interested;
    if (interested) renewal.reportedAt = event.at;
    else renewal.withdrawnAt = event.at;
  }
  return renewal;
}

function readRepairs(rows: RentalRows, tenancy: RentalTenancy) {
  const repairs = new Map<string, RentalRepair>();
  for (const event of eventRows(rows, "Repairs", tenancy)) {
    const repair = repairs.get(event.issueId);
    if (event.action === "create" && !repair && event.title && event.description) {
      repairs.set(event.issueId, {
        id: event.issueId, title: event.title, description: event.description,
        reportingRole: event.role, createdAt: event.at, status: "open",
      });
    } else if (event.action === "resolve" && repair?.status === "open") {
      repair.status = "resolved";
      repair.resolvedAt = event.at;
      repair.resolvedBy = event.role;
    } else if (event.action === "reopen" && repair?.status === "resolved") {
      repair.status = "open";
      delete repair.resolvedAt;
      delete repair.resolvedBy;
    }
  }
  return [...repairs.values()].reverse();
}

function readServices(rows: RentalRows, tenancy: RentalTenancy, role: RentalRole) {
  const overrides = new Map<RentalServiceId, RentalServiceOverride>();
  for (const row of tableRows(rows, "Services")) {
    if (parsePropertyIdentifier(row.propertyId) !== tenancy.propertyId || row.role !== role) continue;
    const { serviceId } = row;
    if (!isRentalServiceId(serviceId) || !isRentalServiceAvailableForRole(role, serviceId) || overrides.has(serviceId)) {
      throw invalidWorkbook();
    }
    const enabled = readOptional(row.enabled, readBoolean);
    const order = readOptional(row.order, readWholeNumber);
    const priceGrosz = readOptional(row.pricePln, readMoney);
    const priceNote = readOptional(row.priceNote, (value) => readText(value, 220));
    const partner = readOptional(row.partner, readBoolean);
    const quotation = readOptional(row.quotation, readBoolean);
    const discountPercent = readOptional(row.discountPercent, readWholeNumber);
    if ((quotation && priceGrosz !== undefined) ||
      (discountPercent !== undefined && (discountPercent > 100 || priceGrosz === undefined))) throw invalidWorkbook();
    overrides.set(serviceId, {
      propertyId: tenancy.propertyId, role, serviceId, enabled, order, priceGrosz, priceNote, partner, quotation, discountPercent,
    });
  }
  return [...overrides.values()];
}

// Only project display fields from validated, tenancy-scoped writes. Previous files
// and private correction notes must never become part of the portal history.
function portalPayments({ payments, writes }: ReturnType<typeof paymentBook>) {
  const history = new Map<string, PaymentChange[]>();
  for (const { paymentId, action, at, amountPln } of writes.values()) {
    if (typeof paymentId !== "string" || typeof at !== "string" ||
        (action !== "create" && action !== "edit" && action !== "cancel" &&
         action !== "clear-declaration" && action !== "clear-confirmation")) continue;
    const changes = history.get(paymentId) ?? [];
    changes.push({ action, at, amountGrosz: readMoney(amountPln) ?? undefined });
    history.set(paymentId, changes);
  }
  return payments.map((payment) => ({ ...payment, changes: history.get(payment.id) ?? [] }));
}

export function parseRentalData(rows: RentalRows, tenancy: RentalTenancy, role: RentalRole): RentalData {
  if (!isRole(role)) throw invalidWorkbook();
  const book = paymentBook(rows, tenancy);
  return {
    ownerDocuments: role === "owner" ? book.files.owner : undefined,
    tenantDocuments: role === "tenant" ? book.files.tenant : undefined,
    variablePaymentsEnabled: book.enabled,
    totalConfirmedGrosz: book.confirmedGrosz,
    contacts: readContacts(rows, tenancy, role),
    payments: portalPayments(book),
    renewal: readRenewal(rows, tenancy),
    repairs: readRepairs(rows, tenancy),
    serviceOverrides: readServices(rows, tenancy, role),
  };
}

export async function getActiveTenancy(propertyId: string) {
  if (!parsePropertyIdentifier(propertyId)) return null;
  const sheet = await connectRentalSheet();
  if (!sheet) return null;
  return parseActiveTenancy(await sheet.read(["Tenancies"]), propertyId);
}

export async function readRentalData(tenancy: RentalTenancy, role: RentalRole) {
  const sheet = await connectRentalSheet();
  if (!sheet) throw invalidWorkbook();
  const rows = await sheet.read(portalTabs);
  return parseRentalData(rows, currentTenancy(rows, tenancy), role);
}

export async function readRentalEvent<K extends EventTab>(tab: K, tenancy: RentalTenancy, eventId: string) {
  if (!isRentalRecordId(eventId)) return undefined;
  const sheet = await connectRentalSheet();
  if (!sheet) throw invalidWorkbook();
  const rows = await sheet.read(["Tenancies", tab]);
  return eventRows(rows, tab, currentTenancy(rows, tenancy), (row) => row.eventId === eventId)[0];
}

export async function readServiceRequest(tenancy: RentalTenancy, role: RentalRole, id: string) {
  if (!isRole(role) || !isRentalRecordId(id)) return undefined;
  const sheet = await connectRentalSheet();
  if (!sheet) throw invalidWorkbook();
  const rows = await sheet.read(["Tenancies", "ServiceRequests"]);
  const events = eventRows(rows, "ServiceRequests", currentTenancy(rows, tenancy), (row) => row.role === role && row.requestId === id);
  let request: ServiceRequest | undefined;
  for (const event of events) {
    if (!request && event.action === "accept" && event.serviceId && event.serviceTitle && event.description) {
      request = {
        id, role, serviceId: event.serviceId, serviceTitle: event.serviceTitle, description: event.description,
        submittedAt: event.at, notification: "pending",
      };
    } else if (request && event.action === "notified") {
      request.notification = "sent";
    } else if (request?.notification === "pending" && event.action === "notification-failed") {
      request.notification = "failed";
    }
  }
  return request;
}

export async function appendRentalEvent<K extends EventTab>(
  tab: K, event: RentalEvents[K], tenancy?: RentalTenancy, onAppendStart?: () => void,
) {
  const parsed = eventParsers[tab](event);
  const sheet = await connectRentalSheet();
  if (!sheet) throw invalidWorkbook();
  const rows = await sheet.read(["Tenancies"]);
  const active = tenancy ? currentTenancy(rows, tenancy) : parseActiveTenancy(rows, parsed.propertyId);
  if (!active || active.id !== parsed.tenancyId || active.propertyId !== parsed.propertyId) {
    throw new Error("Rental tenancy unavailable");
  }
  const values: Row = parsed;
  const row = rentalTabs[tab].map((column) => String(values[column] ?? ""));
  onAppendStart?.();
  await sheet.append(tab, row);
}
