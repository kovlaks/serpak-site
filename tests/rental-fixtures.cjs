const assert = require("node:assert/strict");
const { createHmac } = require("node:crypto");
const { appendFileSync, readFileSync, writeFileSync } = require("node:fs");

const sheetId = "fictional-rental-operations-sheet";
const formId = "xwvyennd";
const tenantPin = "240716";
const nextTenantPin = "513890";
const tenantFolder = "https://drive.google.com/drive/folders/fictional-tenant-documents";
const tenantDrive = "https://drive.google.com/file/d/fictional-tenant-photos/view?usp=drive_link";
const tenantAgreement = "https://drive.google.com/file/d/fictional-tenant-agreement/view?usp=sharing";
const nextTenantDrive = "https://drive.google.com/file/d/fictional-next-tenant-photos/view";
const ownerEmail = "owner+test@example.org";
const tenantEmail = "tenant@example.org";
const secondTenantEmail = "second.tenant@example.org";
const tenancyId = "test-tenancy-current";
const nextTenancyId = "test-tenancy-next";
const oldTenancyId = "test-tenancy-old";
const ownerName = "Fikcyjny Właściciel";
const tenantName = "Fikcyjna Najemczyni";
const nonSharedName = "Fikcyjna Osoba Prywatna";
const oldTenantName = "Fikcyjny Były Najemca";
const principle = Buffer.from("ab".repeat(32), "hex");

const headers = {
  Tenancies: ["propertyId", "tenancyId", "status", "portalEnabled", "startsOn", "endsOn", "rentPln",
    "adminFeePln", "depositPln", "paymentDeadline", "paymentInstructions", "tenantDriveFolderUrl",
    "tenantPinHash", "showOwnerPhotos", "tenantPhotoArchiveUrl", "tenantRentalAgreementUrl"],
  TenancyContacts: ["propertyId", "tenancyId", "role", "name", "phone", "shared", "email"],
  Payments: ["propertyId", "tenancyId", "paymentId", "description", "category", "dueOn", "amountPln"],
  PaymentEvents: ["eventId", "propertyId", "tenancyId", "paymentId", "role", "action", "at", "reason"],
  Renewals: ["eventId", "propertyId", "tenancyId", "role", "action", "at"],
  Repairs: ["eventId", "propertyId", "tenancyId", "issueId", "role", "action", "at", "title", "description"],
  Services: ["propertyId", "role", "serviceId", "enabled", "order", "pricePln", "priceNote", "partner",
    "quotation", "discountPercent"],
  ServiceRequests: ["eventId", "propertyId", "tenancyId", "requestId", "role", "action", "at", "serviceId",
    "serviceTitle", "description"],
  AgencySettlements: ["settlementId", "propertyId", "agreementId", "description", "installment", "dueOn",
    "amountPln", "status", "receivedOn", "note", "recipient", "bankAccount", "transferReference"],
};

const agencyRecords = {
  paidDescription: "Fikcyjna prowizja 2027",
  oneTimeDescription: "Fikcyjne rozliczenie jednorazowe",
  overdueDescription: "Fikcyjny zaległy abonament",
  agreementId: "test-umowa-agencji",
  note: "Fikcyjna prywatna notatka agencji.",
  recipient: "Fikcyjny Odbiorca Agencji",
  bankAccount: "PL00 0000 0000 0000 0000 0000 0000",
  reference: "Przykładowy tytuł rozliczenia agencji",
  otherDescription: "Prowizja innej fikcyjnej nieruchomości",
};

function relativeDate(days) {
  return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
}

function agencyInstallments({ offerId, agreementId, title, payments }) {
  return payments.map(({ dueIn, amount, paid = false, details = [] }, index) => {
    const installment = `${index + 1}/${payments.length}`;
    return [
      `${agreementId}-${index + 1}`, offerId, agreementId, `${title}, rata ${installment}`, installment,
      relativeDate(dueIn), amount, paid ? "paid" : "pending", paid ? relativeDate(-1) : "", ...details,
    ];
  });
}

function tenantPinHash(propertyId, id, pin) {
  return createHmac("sha256", principle).update(JSON.stringify(["rental-tenant-pin-v1", propertyId, id, pin])).digest("hex");
}

function expiredTenantCookie(propertyId) {
  const expiresAt = Math.floor(Date.now() / 1000) - 60;
  const hash = tenantPinHash(propertyId, tenancyId, tenantPin);
  const signature = createHmac("sha256", principle)
    .update(JSON.stringify(["rental-tenant-session-v1", propertyId, tenancyId, hash, expiresAt]))
    .digest("base64url");
  return `tenant_session=${expiresAt}.${signature}`;
}

function rentalWorkbook({ offerId, otherOffer, nextTenancy = false, ownerPhotos = false }) {
  const activeTenancy = nextTenancy ? nextTenancyId : tenancyId;
  const activePin = nextTenancy ? nextTenantPin : tenantPin;
  return {
    Tenancies: [headers.Tenancies,
      [offerId, oldTenancyId, "ended", false, relativeDate(-365), relativeDate(-69), 1700],
      [offerId, tenancyId, nextTenancy ? "ended" : "active", !nextTenancy, relativeDate(-60), relativeDate(60),
        2800, 740, 3500, "Do 10. dnia miesiąca", "Fikcyjna instrukcja płatności", tenantFolder,
        tenantPinHash(offerId, tenancyId, tenantPin), ownerPhotos, tenantDrive, tenantAgreement],
      ...(nextTenancy ? [[offerId, activeTenancy, "active", true, relativeDate(-5), relativeDate(90),
        3100, 700, 3300, "Do 12. dnia miesiąca", "", "",
        tenantPinHash(offerId, activeTenancy, activePin), false, nextTenantDrive]] : []),
      [otherOffer, "test-other-tenancy", "active", true, relativeDate(-60), relativeDate(120),
        2450, "", "", "", "", "", tenantPinHash(otherOffer, "test-other-tenancy", tenantPin), false],
    ],
    TenancyContacts: [headers.TenancyContacts,
      [offerId, tenancyId, "owner", ownerName, "+48000100001", true, ownerEmail],
      [offerId, tenancyId, "tenant", tenantName, "+48000100002", true, tenantEmail],
      [offerId, tenancyId, "tenant", nonSharedName, "+48000100003", false, "hidden@example.org"],
      [offerId, oldTenancyId, "tenant", oldTenantName, "+48000100004", true, "former@example.org"],
      [offerId, tenancyId, "tenant", "Fikcyjny Najemca", "+48000100005", true, secondTenantEmail],
      [otherOffer, tenancyId, "tenant", "Inny Najemca", "+48000100006", true, "other@example.org"],
    ],
    Payments: [headers.Payments,
      [offerId, tenancyId, "payment-1", "Przykładowy czynsz", "rent", relativeDate(-3), 2800],
      [offerId, tenancyId, "payment-2", "Przykładowa kaucja", "deposit", relativeDate(12), 3500],
      [offerId, oldTenancyId, "retired-payment", "Płatność zakończonego najmu", "rent", relativeDate(-130), 1700],
      [otherOffer, "test-other-tenancy", "other-payment", "Płatność innej nieruchomości", "rent", relativeDate(12), 2450],
    ],
    PaymentEvents: [headers.PaymentEvents],
    Renewals: [headers.Renewals],
    Repairs: [headers.Repairs,
      ["10000000-0000-4000-8000-000000000001", offerId, oldTenancyId, "20000000-0000-4000-8000-000000000001",
        "tenant", "create", new Date(Date.now() - 130 * 86_400_000).toISOString(),
        "Archiwalna naprawa", "Opis archiwalnego zgłoszenia."],
    ],
    Services: [headers.Services],
    ServiceRequests: [headers.ServiceRequests],
    AgencySettlements: [headers.AgencySettlements,
      ["agency-paid", offerId, agencyRecords.agreementId, agencyRecords.paidDescription, "1/12", relativeDate(-10),
        105.25, "paid", relativeDate(-11), agencyRecords.note],
      ["agency-single", offerId, "", agencyRecords.oneTimeDescription, "", relativeDate(6), 320.5, "pending",
        "", "", agencyRecords.recipient, agencyRecords.bankAccount, agencyRecords.reference],
      ["agency-overdue", offerId, "", agencyRecords.overdueDescription, "", relativeDate(-8), 47.15, "pending"],
      ["agency-other", otherOffer, "", agencyRecords.otherDescription, 2, relativeDate(10), 777.77, "pending"],
    ],
  };
}

function variableWorkbook(settings) {
  const rental = rentalWorkbook(settings);
  rental.Tenancies[0] = [...headers.Tenancies, "ownerRentalAgreementUrl", "ownerHandoverProtocolUrl",
    "ownerHandoverPhotosUrl", "paymentDay", "utilitiesFrom"];
  rental.Tenancies[2].push("https://drive.google.com/file/d/fictional-owner-lease/view",
    "https://drive.google.com/file/d/fictional-owner-handover/view",
    "https://drive.google.com/file/d/fictional-owner-photos/view", 12, relativeDate(-63));
  rental.Payments[0] = [...headers.Payments, "kind", "periodFrom", "periodTo", "documentUrl", "reference",
    "changeId", "action", "at", "reason", "previousVersion", "role"];
  rental.PaymentEvents[0] = [...headers.PaymentEvents, "amountPln", "version"];
  return rental;
}

function rentalEnvironment(enabled, notify) {
  return {
    RENTAL_SHEET_ID: enabled ? sheetId : "",
    RENTAL_FORMSPREE_ID: notify ? formId : "",
  };
}

const redisEntries = new Map();
const failuresByPinKey = new Map();

function rentalRedis(command) {
  const [name, first, second] = command;
  if (name === "SET" && String(first).startsWith("rental-")) {
    if (command.includes("NX") && redisEntries.has(first)) return Response.json({ result: null });
    redisEntries.set(first, second);
    return Response.json({ result: "OK" });
  }
  if (name === "GET" && String(first).startsWith("rental-")) {
    return Response.json({ result: redisEntries.get(first) ?? null });
  }
  if (name === "EVAL" && /^(owner|tenant)-pin:v1:/.test(command[3])) {
    const [, , numKeys, propertyKey, addressKey, mode, window, addressLimit, propertyLimit] = command;
    if (numKeys === "1") {
      assert.equal(addressKey, "probe");
      return Response.json({ result: 1 });
    }
    assert.equal(window, String(15 * 60 * 1000));
    assert.equal(addressLimit, "5");
    assert.equal(propertyLimit, "30");
    assert.ok(addressKey.startsWith(`${propertyKey}:address:`));
    const propertyFailures = failuresByPinKey.get(propertyKey) ?? 0;
    const addressFailures = failuresByPinKey.get(addressKey) ?? 0;
    if (propertyFailures >= Number(propertyLimit) || addressFailures >= Number(addressLimit)) {
      return Response.json({ result: 0 });
    }
    if (mode === "match") return Response.json({ result: 1 });
    assert.equal(mode, "failure");
    failuresByPinKey.set(propertyKey, propertyFailures + 1);
    failuresByPinKey.set(addressKey, addressFailures + 1);
    return Response.json({ result: -1 });
  }
  if (name === "EVAL" && String(command[3]).startsWith("rental-")) {
    const [, , , key, value] = command;
    const matches = redisEntries.get(key) === value;
    if (matches) redisEntries.delete(key);
    return Response.json({ result: Number(matches) });
  }
}

function rentalFetch(url, options) {
  const rentalFile = process.env.PROPERTY_CATALOG_TEST_RENTAL;
  const notificationsFile = process.env.PROPERTY_CATALOG_TEST_NOTIFICATIONS;
  const agencyQueriesFile = process.env.PROPERTY_CATALOG_TEST_AGENCY_QUERIES;
  if (url.href === "https://oauth2.googleapis.com/token") {
    const [, claims] = new URLSearchParams(options.body).get("assertion").split(".");
    const { scope } = JSON.parse(Buffer.from(claims, "base64url"));
    if (scope !== "https://www.googleapis.com/auth/spreadsheets") return;
    assert.equal(options.cache, "no-store");
    return Response.json({ access_token: "mock-rental-google-token", expires_in: 3600 });
  }
  if (url.origin === "https://sheets.googleapis.com" && url.pathname.includes(`/${sheetId}/`)) {
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert.equal(new Headers(options.headers).get("authorization"), "Bearer mock-rental-google-token");
    const workbook = JSON.parse(readFileSync(rentalFile, "utf8"));
    if (!workbook) return new Response("Mock rental workbook outage", { status: 503 });
    if (url.pathname.endsWith("/values:batchGet")) {
      const ranges = url.searchParams.getAll("ranges");
      const failure = workbook.requestFailure;
      if (failure?.kind === "tenancy-read" && ranges.length === 1 && ranges[0].startsWith("Tenancies!")) {
        if (failure.skip === 0) {
          delete workbook.requestFailure;
          writeFileSync(rentalFile, JSON.stringify(workbook));
          return new Response("Mock tenancy read outage", { status: 503 });
        }
        failure.skip--;
        writeFileSync(rentalFile, JSON.stringify(workbook));
      }
      if (ranges.some((range) => range.replaceAll("'", "").startsWith("AgencySettlements!"))) {
        appendFileSync(agencyQueriesFile, "read\n");
      }
      return Response.json({
        spreadsheetId: sheetId,
        valueRanges: ranges.map((range) => {
          const tab = range.split("!")[0].replaceAll("'", "");
          assert.ok(workbook[tab], tab);
          if (tab === "Tenancies") assert.equal(range, "Tenancies!A1:V");
          if (tab === "TenancyContacts") assert.equal(range, "TenancyContacts!A1:H");
          if (tab === "Payments") assert.equal(range, "Payments!A1:S");
          if (tab === "PaymentEvents") assert.equal(range, "PaymentEvents!A1:K");
          // Simulate older tabs whose Sheets grid ends at the last legacy column.
          const clipped = tab === "Tenancies" && workbook[tab][0].length === 14 ? "Tenancies!A1:N"
            : tab === "TenancyContacts" && workbook[tab][0].length === 6 ? "TenancyContacts!A1:F" : range;
          return { range: clipped, majorDimension: "ROWS", values: workbook[tab] };
        }),
      });
    }
    const match = decodeURIComponent(url.pathname).match(/\/values\/'?([A-Za-z]+)'?!A1:([A-Z]+):append$/);
    assert.ok(match, url.pathname);
    assert.equal(options.method, "POST");
    assert.equal(url.searchParams.get("valueInputOption"), "RAW");
    assert.equal(url.searchParams.get("insertDataOption"), "INSERT_ROWS");
    const [, tab, lastColumn] = match;
    if (tab === "AgencySettlements") appendFileSync(agencyQueriesFile, "append\n");
    const { values, majorDimension } = JSON.parse(options.body);
    assert.equal(majorDimension, "ROWS");
    assert.equal(values.length, 1);
    if (tab === "Payments" || tab === "PaymentEvents") {
      assert.equal(lastColumn, String.fromCharCode(64 + values[0].length));
      assert.ok(values[0].length <= workbook[tab][0].length);
    }
    if (workbook.requestFailure?.kind === "append-rejected" && workbook.requestFailure.tab === tab) {
      delete workbook.requestFailure;
      writeFileSync(rentalFile, JSON.stringify(workbook));
      return new Response("Mock rate limit", { status: 429 });
    }
    workbook[tab].push(values[0]);
    if (workbook.requestFailure?.kind === "append-response" && workbook.requestFailure.tab === tab) {
      delete workbook.requestFailure;
      writeFileSync(rentalFile, JSON.stringify(workbook));
      throw new TypeError("Mock connection loss after applying the rental append");
    }
    writeFileSync(rentalFile, JSON.stringify(workbook));
    return Response.json({
      spreadsheetId: sheetId,
      updates: {
        updatedRows: 1,
        updatedRange: `${tab}!A${workbook[tab].length}:${lastColumn}${workbook[tab].length}`,
      },
    });
  }
  if (url.origin === "https://formspree.io") {
    assert.equal(url.pathname, `/f/${formId}`);
    assert.equal(options.method, "POST");
    const inbox = JSON.parse(readFileSync(notificationsFile, "utf8"));
    inbox.requests.push(JSON.parse(options.body));
    writeFileSync(notificationsFile, JSON.stringify(inbox));
    return inbox.mode === "online" ? Response.json({ ok: true }) : new Response("Mock notification outage", { status: 503 });
  }
}

module.exports = {
  agencyInstallments, agencyRecords, expiredTenantCookie, headers, nextTenantDrive, nextTenantPin, nextTenancyId, nonSharedName, oldTenantName, ownerName, rentalEnvironment,
  ownerEmail, rentalFetch, rentalRedis, rentalWorkbook, secondTenantEmail, tenantAgreement, tenantDrive, tenantEmail, tenantFolder,
  tenantName, tenantPin, tenancyId, variableWorkbook,
};
