const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { test } = require("node:test");
const { catalogWorkbook, driveLinks, existingOffer, existingVideo, newOffer } = require("./property-catalog-fixtures.cjs");
const { assertPrivate, formFields, mockPin, page, secondPin, signIn, startNext, submit } = require("./property-catalog-harness.cjs");
const {
  agencyInstallments, agencyRecords, expiredTenantCookie, nextTenantDrive, nextTenantPin, nextTenancyId, nonSharedName, oldTenantName, ownerName,
  ownerEmail, rentalWorkbook, secondTenantEmail, tenantAgreement, tenantDrive, tenantEmail, tenantFolder, tenantName, tenantPin, tenancyId,
  variableWorkbook,
} = require("./rental-fixtures.cjs");

const path = `/pl/oferta/${existingOffer}`;
const otherPath = `/pl/oferta/${newOffer}`;
const ownerReport = "Fikcyjna prywatna aktualizacja pierwszej oferty.";
const paymentId = "payment-1";
const paymentDescription = "Przykładowy czynsz";
const paidInFull = "Opłacono";
const requestSuccess = "Dziękujemy za zgłoszenie. Nasz zespół skontaktuje się z Tobą.";
const tenantPaymentHeading = /<span\b[^>]*\bdata-portal-title[^>]*>Harmonogram płatności<\/span>/;

function workbook(settings) {
  return rentalWorkbook({ offerId: existingOffer, otherOffer: newOffer, ...settings });
}

function assertAbsent(html, ...values) {
  for (const value of values) assert.ok(!html.includes(value), `Private value was unexpectedly rendered: ${value}`);
}

function assertPresent(html, ...values) {
  for (const value of values) assert.ok(html.includes(value), `Expected value was absent: ${value}`);
}

function assertTenantDocuments(html, photo, agreement) {
  const section = html.match(/<details\b[^>]*\bid="tenant-rental-documents"[^>]*>[\s\S]*?<\/details>/)?.[0];
  assert.ok(section);
  assertAbsent(section, "Otwórz dokumenty", tenantFolder);
  const links = section.match(/<a\b[^>]*>[^<]*<\/a>/g) ?? [];
  assert.equal(links.length, [photo, agreement].filter(Boolean).length);
  assert.equal(section.match(/Dokument w przygotowaniu/g)?.length ?? 0, 2 - links.length);
  for (const [label, url] of [["Dokumentacja fotograficzna", photo], ["Umowa najmu", agreement]]) {
    if (url) {
      const link = links.find((tag) => tag.includes(`>${label}</a>`));
      assert.ok(link, label);
      assertPresent(link, `href="${url}"`, 'target="_blank"', 'rel="noopener noreferrer"');
    } else {
      assert.match(section, new RegExp(`<button\\b[^>]*\\sdisabled\\b[^>]*>${label}</button>`));
    }
  }
}

function agencySection(html) {
  const section = html.match(/<details\b[^>]*\bid="owner-agency-settlements"[^>]*><summary\b[^>]*>[^]*?<\/summary>/);
  assert.ok(section, "The owner agency settlement disclosure is present.");
  const body = html.slice(section.index + section[0].length);
  let depth = 1;
  for (const tag of body.matchAll(/<details\b[^>]*>|<\/details>/g)) {
    depth += tag[0] === "</details>" ? -1 : 1;
    if (depth === 0) return body.slice(0, tag.index);
  }
  assert.fail("The owner agency settlement disclosure is closed in the markup.");
}

function assertClosedPortalSections(html, expectedTitles) {
  const summaries = html.matchAll(/<details\b([^>]*)><summary\b[^>]*>((?:(?!<\/summary>)[\s\S])*)<\/summary>/g);
  const titles = [];
  for (const [, attributes, summary] of summaries) {
    if (!/<h3\b/.test(summary)) continue;
    const title = summary.match(/<span\b[^>]*\bdata-portal-title[^>]*>([^<]+)<\/span>/)?.[1];
    if (!title) continue;
    assert.doesNotMatch(attributes, /\sopen\b/, title);
    titles.push(title);
  }
  assert.deepEqual(titles, expectedTitles);
}

function plain(markup) {
  return markup.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function summaryValue(section, field) {
  return plain(section.match(new RegExp(`<dt>${field}<\\/dt><dd\\b[^>]*>([\\s\\S]*?)<\\/dd>`))?.[1] ?? "");
}

function settlementRow(section, description) {
  const row = section.match(/<li\b[^>]*>[\s\S]*?<\/li>/g)?.find((entry) => entry.includes(description));
  assert.ok(row, `Settlement entry is present: ${description}`);
  return row;
}

function progressLists(section) {
  return section.match(/<ol\b[^>]*aria-label="Postęp spłaty rat"[^>]*>[\s\S]*?<\/ol>/g) ?? [];
}

function indicatorStates(markup) {
  return [...markup.matchAll(/<li\b[^>]*data-state="([^"]+)"/g)].map(([, state]) => state);
}

function indicatorMarks(markup) {
  return [...markup.matchAll(/<span\b[^>]*aria-hidden="true"[^>]*>([^<]*)<\/span>/g)].map(([, mark]) => mark);
}

async function startPortal(t, { rental = workbook(), notify = false } = {}) {
  const server = await startNext(t, { catalog: catalogWorkbook(), rental, notify });
  const signedOut = await page(server, path);
  return { server, signedOut };
}

function assertSession(response, name) {
  const setCookie = response.headers.get("set-cookie");
  assert.ok(setCookie?.startsWith(`${name}=`));
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /Secure/);
  assert.match(setCookie, /SameSite=lax/i);
  assert.ok(setCookie.includes(`Path=${path}`));
  return setCookie.split(";")[0];
}

async function login(server, signedOut, role) {
  const result = await signIn(server, path, signedOut.html, role === "tenant" ? tenantPin : mockPin, role);
  return assertSession(result, `${role}_session`);
}

function action(html, intent, overrides = {}) {
  const fields = formFields(html, "intent", intent);
  for (const [name, value] of Object.entries(overrides)) fields.set(name, value);
  return fields;
}

function serviceOptions(html) {
  const dropdown = html.match(/<select[^>]+name="serviceId"[^>]*>[^]*?<\/select>/)?.[0];
  assert.ok(dropdown, "The service selector is present.");
  return [...dropdown.matchAll(/<option[^>]+value="([^"]+)"/g)].map(([, value]) => value);
}

async function act(server, html, cookie, intent, overrides) {
  const result = await submit(server, path, action(html, intent, overrides), cookie);
  assert.ok([200, 303].includes(result.status), `Unexpected action response ${result.status} for ${intent}`);
  const body = await result.text();
  assertAbsent(body, "mock-rental-google-token", "fictional-rental-operations-sheet");
  return body;
}

test("unconfigured rental access leaves the existing public property and owner reporting available", async (t) => {
  const { server, signedOut } = await startPortal(t, { rental: null });
  assert.equal(signedOut.response.status, 200);
  assertPrivate(signedOut.response);
  assertPresent(signedOut.html, "Strefa właściciela", existingVideo, "Zapytaj o to mieszkanie");
  assertAbsent(signedOut.html, "Strefa najemcy", "Informacje o najmie", ownerName, tenantDrive);
  const ownerCookie = await login(server, signedOut, "owner");
  const owner = await page(server, path, ownerCookie);
  assertPresent(owner.html, ownerReport, driveLinks.existing);
  assert.doesNotMatch(owner.html, tenantPaymentHeading);
  assertAbsent(owner.html, tenantDrive);
});

test("owner agency settlements have independent totals and protected read-only history", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const privateValues = [
    "Rozliczenia z agencją", agencyRecords.paidDescription, agencyRecords.oneTimeDescription,
    agencyRecords.agreementId, agencyRecords.note, agencyRecords.recipient, agencyRecords.bankAccount,
    agencyRecords.reference, agencyRecords.otherDescription, "472,90 zł", "367,65 zł",
  ];
  assertAbsent(signedOut.html, ...privateValues);
  assert.deepEqual(server.agencyQueries(), []);

  const tenantCookie = await login(server, signedOut, "tenant");
  const tenant = await page(server, path, tenantCookie);
  assertAbsent(tenant.html, ...privateValues);
  assertPrivate(tenant.response);
  for (const cookie of [undefined, tenantCookie]) {
    const rsc = await server.request(path, { headers: { RSC: "1", ...(cookie ? { Cookie: cookie } : {}) } });
    assertPrivate(rsc);
    assertAbsent(await rsc.text(), ...privateValues);
  }
  assert.deepEqual(server.agencyQueries(), []);

  const ownerCookie = await login(server, signedOut, "owner");
  const owner = await page(server, path, ownerCookie);
  assertPrivate(owner.response);
  const section = agencySection(owner.html);
  assert.match(owner.html, tenantPaymentHeading);
  assertPresent(owner.html, paymentDescription);
  assertPresent(section, "Harmonogram płatności i rozliczenia za usługi SERPAKOWSKI Nieruchomości.",
    agencyRecords.note, agencyRecords.recipient, agencyRecords.bankAccount, agencyRecords.reference);
  assertAbsent(section, paymentDescription, "Przykładowa kaucja", agencyRecords.otherDescription);
  assert.equal(summaryValue(section, "Łączna kwota do rozliczenia"), "472,90 zł");
  assert.equal(summaryValue(section, "Wpłaty otrzymane"), "105,25 zł");
  assert.equal(summaryValue(section, "Pozostało do zapłaty"), "367,65 zł");
  assert.match(summaryValue(section, "Następna płatność"), /320,50 zł$/);
  assertPresent(settlementRow(section, agencyRecords.paidDescription), "1/12", "Opłacono", server.readRental().AgencySettlements[1][8]);
  const oneTime = settlementRow(section, agencyRecords.oneTimeDescription);
  assertPresent(oneTime, "Oczekuje na płatność", "320,50 zł", "Zobacz szczegóły", agencyRecords.bankAccount);
  assert.doesNotMatch(oneTime, /<details\b[^>]*\sopen\b/);
  assertPresent(settlementRow(section, agencyRecords.overdueDescription), "Termin płatności minął");
  assert.deepEqual(progressLists(section), []);
  assert.doesNotMatch(section, /<(?:form|input|button|select|textarea)\b/i);

  const initialSettlements = server.readRental().AgencySettlements;
  await act(server, owner.html, ownerCookie, "confirm-payment", { recordId: "agency-overdue", status: "paid" });
  await act(server, owner.html, ownerCookie, "confirm-payment", { intent: "confirm-agency-payment", recordId: "agency-overdue" });
  assert.deepEqual(server.readRental().AgencySettlements, initialSettlements);
  assert.deepEqual(server.readRental().PaymentEvents, [server.readRental().PaymentEvents[0]]);
  assert.ok(server.agencyQueries().every((kind) => kind === "read"));

  const reads = server.agencyQueries().length;
  const unauthorized = await page(server, otherPath, ownerCookie);
  assertAbsent(unauthorized.html, ...privateValues);
  assert.equal(server.agencyQueries().length, reads);
  const otherCookie = (await signIn(server, otherPath, unauthorized.html, secondPin)).headers.get("set-cookie").split(";")[0];
  const other = await page(server, otherPath, otherCookie);
  assertPresent(agencySection(other.html), agencyRecords.otherDescription);
  assertAbsent(other.html, agencyRecords.paidDescription, agencyRecords.note, agencyRecords.recipient, agencyRecords.bankAccount);
});

test("authorized agency installment groups render independently with an accessible closed schedule", async (t) => {
  const rental = workbook();
  const header = rental.AgencySettlements[0];
  const title = "Prowizja za pośrednictwo";
  const nextPaymentLabel = "Następna płatność";
  const installments = agencyInstallments({
    offerId: existingOffer,
    agreementId: "test-prowizja",
    title,
    payments: Array.from({ length: 12 }, (_, index) => ({
      amount: 250,
      dueIn: index === 0 ? -5 : 10 + index,
      paid: index === 0,
      details: index === 0 ? [agencyRecords.note, agencyRecords.recipient, agencyRecords.bankAccount, agencyRecords.reference] : [],
    })),
  });
  rental.AgencySettlements = [header, ...installments];
  const { server, signedOut } = await startPortal(t, { rental });
  const ownerCookie = await login(server, signedOut, "owner");
  async function render(records) {
    rental.AgencySettlements = [header, ...records];
    server.setRental(rental);
    return agencySection((await page(server, path, ownerCookie)).html);
  }

  const section = await render(installments);
  assert.ok(section.includes(`<h4>${title}</h4>`));
  assertPresent(plain(section), title, "12 rat po 250 zł", nextPaymentLabel);
  const initialProgress = progressLists(section);
  assert.equal(initialProgress.length, 1);
  assert.deepEqual(indicatorStates(initialProgress[0]), ["paid", "next", ...Array(10).fill("pending")]);
  assert.deepEqual(indicatorMarks(initialProgress[0]), ["✓", ...Array(11).fill("")]);
  assertPresent(initialProgress[0], "Opłacono", "Oczekuje na płatność");
  assert.match(summaryValue(section, "Łączna kwota"), /^3 ?000 zł$/);
  assert.equal(summaryValue(section, "Opłacono"), "250 zł");
  assert.match(summaryValue(section, "Pozostało do zapłaty"), /^2 ?750 zł$/);
  assert.equal(section.split(nextPaymentLabel).length, 2);
  assert.match(section, new RegExp(`<dt>${nextPaymentLabel}<\\/dt><dd><time datetime="${installments[1][5]}"`, "i"));
  assert.match(summaryValue(section, nextPaymentLabel), /250 zł$/);
  const details = section.match(/<details\b[^>]*>[\s\S]*?<\/details>/)?.[0];
  assert.ok(details, "The installment schedule has a details disclosure.");
  assert.doesNotMatch(details, /^<details\b[^>]*\sopen\b/);
  assertPresent(details, "Zobacz szczegóły", "Ukryj szczegóły", "<table", "1/12", "12/12",
    title, installments[0][5], installments[0][8], "250 zł", "Opłacono", "Oczekuje na płatność",
    agencyRecords.note, agencyRecords.recipient, agencyRecords.bankAccount, agencyRecords.reference);
  assert.equal([...details.matchAll(/<tbody\b[^>]*>[\s\S]*?<\/tbody>/g)]
    .flatMap(([body]) => body.match(/<tr\b/g) ?? []).length, 12);

  const second = agencyInstallments({
    offerId: existingOffer,
    agreementId: "test-druga-umowa",
    title: "Usługa dodatkowa w ratach",
    payments: [{ amount: 90.5, dueIn: -3 }, { amount: 120, dueIn: 4, paid: true }],
  });
  for (const row of second) {
    row[2] = installments[0][2];
    row[3] = row[3].replace(", rata", " — rata");
  }
  const outOfOrder = installments.map((row) => row.slice());
  outOfOrder[1][5] = second[0][5];
  outOfOrder[2][6] = 300;
  outOfOrder[3][7] = "paid";
  outOfOrder[3][8] = installments[0][8];
  const oneTime = workbook().AgencySettlements[2];
  const mixed = await render([...outOfOrder, ...second, oneTime]);
  assertPresent(plain(mixed), title, "Usługa dodatkowa w ratach", "210,50 zł", "12 rat", "2 raty");
  assert.match(plain(mixed), /3 ?050 zł/);
  assertAbsent(plain(mixed), "12 rat po", "2 raty po");
  const mixedProgress = progressLists(mixed);
  const mixedLists = mixedProgress.map(indicatorStates);
  assert.deepEqual(mixedLists.find((list) => list.length === 12),
    ["paid", "overdue", "next", "paid", ...Array(8).fill("pending")]);
  assert.deepEqual(mixedLists.find((list) => list.length === 2), ["overdue", "paid"]);
  assert.equal(mixedLists.length, 2);
  assert.equal(mixed.split(nextPaymentLabel).length, 2);
  assert.match(mixed, new RegExp(`<dt>${nextPaymentLabel}<\\/dt><dd><time datetime="${oneTime[5]}"`, "i"));
  assert.match(summaryValue(mixed, nextPaymentLabel), /320,50 zł$/);
  for (const progress of mixedProgress) {
    assertPresent(progress, "Termin płatności minął");
    const expectedMarks = indicatorStates(progress).map((state) => state === "paid" ? "✓" : "");
    assert.deepEqual(indicatorMarks(progress), expectedMarks);
  }
  assertPresent(settlementRow(mixed, agencyRecords.oneTimeDescription), "320,50 zł", oneTime[5], "Oczekuje na płatność");

  const paid = installments.map((row) => [...row.slice(0, 7), "paid", installments[0][8], ...row.slice(9)]);
  const paidSection = await render(paid);
  assert.deepEqual(indicatorStates(progressLists(paidSection)[0]), Array(12).fill("paid"));
  assert.match(summaryValue(paidSection, "Opłacono"), /^3 ?000 zł$/);
  assert.equal(summaryValue(paidSection, "Pozostało do zapłaty"), "0 zł");
  assertAbsent(paidSection, nextPaymentLabel);

  const overdue = await render(second);
  assert.deepEqual(indicatorStates(progressLists(overdue)[0]), ["overdue", "paid"]);
  assert.equal(summaryValue(overdue, "Pozostało do zapłaty"), "90,50 zł");
  assertAbsent(overdue, nextPaymentLabel);

  const ambiguous = await render([...second, ["duplicate-sequence", ...second[0].slice(1)]]);
  assert.deepEqual(progressLists(ambiguous), []);
  assert.equal(ambiguous.split("<h4").length - 1, 3);
  assertPresent(ambiguous, "90,50 zł", "120 zł", "Termin płatności minął", "Opłacono");
});

test("agency Sheets corrections and owner history survive tenancy changes without becoming tenant-visible", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const ownerCookie = await login(server, signedOut, "owner");
  const oldTenantCookie = await login(server, signedOut, "tenant");
  const previous = agencySection((await page(server, path, ownerCookie)).html);
  const newWorkbook = workbook({ nextTenancy: true });
  const oldDueOn = newWorkbook.AgencySettlements[3][5];
  newWorkbook.AgencySettlements[3][7] = "paid";
  newWorkbook.AgencySettlements[3][8] = oldDueOn;
  newWorkbook.AgencySettlements[3][9] = "Fikcyjna korekta dokonana przez agencję.";
  server.setRental(newWorkbook);

  const corrected = agencySection((await page(server, path, ownerCookie)).html);
  assert.equal(summaryValue(previous, "Wpłaty otrzymane"), "105,25 zł");
  assert.equal(summaryValue(corrected, "Wpłaty otrzymane"), "152,40 zł");
  assert.equal(summaryValue(corrected, "Pozostało do zapłaty"), "320,50 zł");
  assertPresent(settlementRow(corrected, agencyRecords.overdueDescription), "Opłacono", "Fikcyjna korekta dokonana przez agencję.");
  assertPresent(corrected, agencyRecords.paidDescription, agencyRecords.oneTimeDescription);

  const afterRollover = await page(server, path, oldTenantCookie);
  const nextCookie = assertSession(await signIn(server, path, afterRollover.html, nextTenantPin, "tenant"), "tenant_session");
  for (const result of [afterRollover, await page(server, path, nextCookie)]) {
    assertAbsent(result.html, "Rozliczenia z agencją", agencyRecords.paidDescription, agencyRecords.note, agencyRecords.bankAccount);
  }

  for (const row of newWorkbook.Tenancies.slice(1).filter(([id]) => id === existingOffer)) {
    row[2] = "ended";
    row[3] = false;
  }
  server.setRental(newWorkbook);
  const ownerWithoutTenant = await page(server, path, ownerCookie);
  assertPresent(agencySection(ownerWithoutTenant.html), agencyRecords.paidDescription, agencyRecords.oneTimeDescription);
  assert.doesNotMatch(ownerWithoutTenant.html, tenantPaymentHeading);
  assertAbsent(ownerWithoutTenant.html, "Strefa najemcy");

  newWorkbook.AgencySettlements = newWorkbook.AgencySettlements.filter((row) => row[1] !== existingOffer);
  server.setRental(newWorkbook);
  const empty = await page(server, path, ownerCookie);
  assertPresent(agencySection(empty.html), "Brak rozliczeń do wyświetlenia.");
  assertAbsent(empty.html, agencyRecords.paidDescription, agencyRecords.otherDescription);

  server.setRental(null);
  const unavailable = await page(server, path, ownerCookie);
  assert.equal(unavailable.response.status, 200);
  assertAbsent(unavailable.html, agencyRecords.paidDescription, agencyRecords.otherDescription, "Brak rozliczeń do wyświetlenia.");
  assertPresent(agencySection(unavailable.html), "Rozliczenia są obecnie niedostępne.");
  assertPresent(unavailable.html, ownerReport, driveLinks.existing);

  const reads = server.agencyQueries().length;
  server.setRedis("offline");
  server.setRental(workbook());
  const redisOutage = await page(server, path, ownerCookie);
  assertAbsent(redisOutage.html, agencyRecords.paidDescription, agencyRecords.bankAccount);
  assert.equal(server.agencyQueries().length, reads);
});

test("malformed agency settlement rows fail closed without taking down the rental payment schedule", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const ownerCookie = await login(server, signedOut, "owner");
  const original = workbook();
  const wrongProperty = structuredClone(original);
  wrongProperty.AgencySettlements.at(-1)[7] = "unknown";
  server.setRental(wrongProperty);
  assertPresent(agencySection((await page(server, path, ownerCookie)).html), agencyRecords.paidDescription);

  for (const [field, invalid] of [
    [4, "13/12"], [5, "2026-02-31"], [6, 105.257], [7, "overdue"],
  ]) {
    const modified = structuredClone(original);
    modified.AgencySettlements[1][field] = invalid;
    server.setRental(modified);
    const owner = await page(server, path, ownerCookie);
    assert.match(owner.html, tenantPaymentHeading);
    assertPresent(owner.html, paymentDescription);
    assertPresent(agencySection(owner.html), "Rozliczenia są obecnie niedostępne.");
    assertAbsent(owner.html, agencyRecords.paidDescription, agencyRecords.oneTimeDescription, agencyRecords.note);
  }
});

test("separate cookies gate private contacts, approved services and role-specific documents", async (t) => {
  const { server, signedOut } = await startPortal(t);
  assertPrivate(signedOut.response);
  assertPresent(signedOut.html, "Strefa właściciela", "Strefa najemcy", existingVideo);
  const privateValues = [ownerName, tenantName, ownerEmail, tenantEmail, secondTenantEmail, tenantDrive, tenantAgreement,
    tenantFolder, driveLinks.existing, paymentDescription];
  assertAbsent(signedOut.html, ...privateValues,
    "Fikcyjna instrukcja płatności", "tenantPinHash", "fictional-rental-operations-sheet");

  const [ownerCookie, tenantCookie] = await Promise.all([
    login(server, signedOut, "owner"),
    login(server, signedOut, "tenant"),
  ]);
  const [owner, tenant] = await Promise.all([
    page(server, path, ownerCookie),
    page(server, path, tenantCookie),
  ]);
  assertPrivate(owner.response);
  assertPrivate(tenant.response);
  assertClosedPortalSections(owner.html, [
    "Harmonogram płatności", "Dokumenty najmu", "Informacje o najmie", "Dane najemców", "Przedłużenie najmu",
    "Rozliczenia z agencją", "Dokumenty współpracy", "Raport właściciela", "Dodatkowe usługi i wsparcie", "Kontakt z agencją",
    "Usterki i naprawy", "Zdjęcia dla właściciela",
  ]);
  assertClosedPortalSections(tenant.html, [
    "Harmonogram płatności", "Dokumenty", "Informacje o najmie", "Dane właściciela", "Usterki i naprawy",
    "Przedłużenie najmu", "Dodatkowe usługi i wsparcie",
  ]);
  for (const { html } of [owner, tenant]) {
    assertPresent(html, "Adres e-mail", "Wpłaty potwierdzone", "Zaległości");
    assertAbsent(html, "Wpłaty bez potwierdzenia", tenantFolder, nonSharedName, oldTenantName,
      "hidden@example.org", "former@example.org", "other@example.org");
  }
  assertPresent(owner.html, "Informacje o najmie", "Dane najemców", tenantName, 'href="tel:+48000100002"',
    `href="mailto:${tenantEmail}"`, "Fikcyjny Najemca", 'href="tel:+48000100005"', `href="mailto:${secondTenantEmail}"`,
    "Dokumentacja fotograficzna (ZIP)", "Harmonogram płatności (PDF)", "Umowa pośrednictwa (PDF)", "Otwórz dokumenty",
    driveLinks.existing, ownerReport, "Harmonogram płatności", "Termin płatności minął",
    "Usterki i naprawy", "Asystent Najmu", "Przedłużenie umowy najmu", "500 zł brutto", "0 zł",
    "Indywidualna oferta dla tej nieruchomości.");
  assertAbsent(owner.html, ownerName, ownerEmail, tenantDrive, tenantAgreement, "Ubezpieczenie najemcy");
  assertTenantDocuments(tenant.html, tenantDrive, tenantAgreement);
  const documents = owner.html.match(/<details[^>]+id="owner-rental-documents"[^>]*>[^]*?<\/details>/)?.[0];
  assert.ok(documents);
  assert.equal(documents.match(/Dokument w przygotowaniu/g)?.length, 3);
  assert.equal(documents.match(/<button[^>]+disabled/g)?.length, 3);
  assertPresent(tenant.html, "Dane właściciela", ownerName, 'href="tel:+48000100001"', `href="mailto:${ownerEmail}"`,
    paymentDescription, "Czy chcesz przedłużyć najem mieszkania?", "Ubezpieczenie najemcy", "Poszukiwanie nowego mieszkania");
  assertAbsent(tenant.html, tenantName, tenantEmail, secondTenantEmail, driveLinks.existing, ownerReport,
    "Dokumentacja fotograficzna (ZIP)", "Harmonogram płatności (PDF)", "Umowa pośrednictwa (PDF)",
    "Asystent Najmu", "Wirtualny spacer 3D", "Przedłużenie umowy najmu");

  const wrongRole = await page(server, path, tenantCookie.replace(/^tenant_session=/, "owner_session="));
  const otherProperty = await page(server, otherPath, tenantCookie);
  const signedOutAgain = await page(server, path);
  const expired = await page(server, path, expiredTenantCookie(existingOffer));
  for (const result of [wrongRole, otherProperty, signedOutAgain, expired]) {
    assertPrivate(result.response);
    assertAbsent(result.html, ...privateValues);
  }

  assert.deepEqual(serviceOptions(owner.html), [
    "assistant", "repairs", "cleaning", "owner-insurance", "annex", "renewal", "handover", "find-tenant", "tour-3d", "plan-2d",
  ]);
  assert.deepEqual(serviceOptions(tenant.html), ["repairs", "cleaning", "tenant-insurance", "find-home"]);

  const both = await page(server, path, `${ownerCookie}; ${tenantCookie}`);
  assertPresent(both.html, tenantName, ownerName, tenantEmail, ownerEmail, driveLinks.existing, tenantDrive, tenantAgreement);
});

test("authenticated access cards show only role-specific logout and render dashboards automatically", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const roles = [
    { role: "owner", id: "strefa-wlasciciela", privateDetail: ownerReport },
    { role: "tenant", id: "strefa-najemcy", privateDetail: tenantDrive },
  ];
  const cookies = await Promise.all(roles.map(({ role }) => login(server, signedOut, role)));
  const combined = cookies.join("; ");
  const both = await page(server, path, combined);
  assertAbsent(both.html, "Otwórz strefę");

  for (const [index, { role, id, privateDetail }] of roles.entries()) {
    const card = both.html.match(new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?<\\/section>`))?.[0];
    assert.ok(card, `The signed-in ${role} access card is present.`);
    assert.match(card, /<button\b[^>]*>Wyloguj się<\/button>/);
    assert.doesNotMatch(card, /<a\b|name="pin"/);
    assertPresent(both.html, `<section id="${id}-panel"`, privateDetail);

    const actionField = card.match(/\bname="(\$ACTION_REF_[^"]+)"/)?.[1];
    assert.ok(actionField, `The ${role} logout form has a server action.`);
    const response = await submit(server, path, formFields(card, actionField), combined);
    assert.equal(response.status, 200);
    const setCookie = response.headers.get("set-cookie");
    assert.ok(setCookie?.startsWith(`${role}_session=;`));
    assert.match(setCookie, /Max-Age=0/i);
    assert.ok(setCookie.includes(`Path=${path}`));

    const otherIndex = 1 - index;
    const other = roles[otherIndex];
    assert.ok(!setCookie.includes(`${other.role}_session=`));
    const afterLogout = await page(server, path, cookies[otherIndex]);
    assertAbsent(afterLogout.html, `<section id="${id}-panel"`, privateDetail);
    assertPresent(afterLogout.html, `<section id="${other.id}-panel"`, other.privateDetail);
    assert.match(afterLogout.html, new RegExp(`id="${role}-pin"[^>]*type="password"`));
  }
});

test("legacy headers work independently and malformed headers still fail closed", async (t) => {
  const legacy = workbook();
  legacy.Tenancies = legacy.Tenancies.map((row) => row.slice(0, 14));
  legacy.TenancyContacts = legacy.TenancyContacts.map((row) => row.slice(0, 6));
  const { server, signedOut } = await startPortal(t, { rental: legacy });
  const cookie = await login(server, signedOut, "tenant");
  const tenantPage = async () => (await page(server, path, cookie)).html;
  const original = await tenantPage();
  assertTenantDocuments(original);
  assertPresent(original, ownerName, 'href="tel:+48000100001"', paymentDescription);
  assertAbsent(original, "Adres e-mail", tenantFolder);

  server.setRental({ ...legacy, TenancyContacts: workbook().TenancyContacts });
  const contactsOnly = await tenantPage();
  assertTenantDocuments(contactsOnly);
  assertPresent(contactsOnly, ownerEmail);

  const rental = workbook();
  rental.Tenancies[2].pop();
  server.setRental({ ...rental, TenancyContacts: legacy.TenancyContacts });
  const photosOnly = await tenantPage();
  assertTenantDocuments(photosOnly, tenantDrive);
  assertAbsent(photosOnly, "Adres e-mail");

  for (const [tab, index] of [["Tenancies", 12], ["Tenancies", 15], ["TenancyContacts", 5], ["TenancyContacts", 6]]) {
    const malformed = workbook();
    malformed[tab][0] = malformed[tab][0].map((header, i) => i === index ? "unexpected" : header);
    server.setRental(malformed);
    assertAbsent(await tenantPage(), ownerName, tenantDrive, tenantAgreement, ownerEmail, paymentDescription);
  }
});

test("unsafe and reused documents are disabled without affecting other files or contacts", async (t) => {
  const rental = workbook();
  rental.TenancyContacts[1][6] = "owner@example.org?bcc=bad@example.org";
  rental.TenancyContacts[2][6] = "bad@@example.org";
  rental.TenancyContacts[5].pop();
  const { server, signedOut } = await startPortal(t, { rental });
  const ownerCookie = await login(server, signedOut, "owner");
  const tenantCookie = await login(server, signedOut, "tenant");
  const owner = await page(server, path, ownerCookie);
  assertPresent(owner.html, tenantName, 'href="tel:+48000100002"', 'href="tel:+48000100005"', driveLinks.existing);
  assertAbsent(owner.html, "Adres e-mail", "bad@@example.org");
  for (const unsafe of [
    tenantDrive.replace("https:", "http:"),
    tenantDrive.replace("google.com", "google.com.example.org"),
    driveLinks.existing.replace("/drive/folders/", "/drive/u/1/folders/"),
    driveLinks.new.replace("/drive/folders/", "/file/d/") + "/view",
  ]) {
    rental.Tenancies[2][14] = unsafe;
    server.setRental(rental);
    const { html } = await page(server, path, tenantCookie);
    assertTenantDocuments(html, undefined, tenantAgreement);
    assertPresent(html, ownerName, 'href="tel:+48000100001"');
    assertAbsent(html, unsafe, "Adres e-mail", "bad@example.org");
  }

  const reused = workbook();
  reused.Tenancies[1][15] = tenantDrive.replace("drive_link", "drivesdk");
  reused.Tenancies[3][14] = tenantAgreement.split("?")[0];
  server.setRental(reused);
  const { html } = await page(server, path, tenantCookie);
  assertTenantDocuments(html);
  assertAbsent(html, "fictional-tenant-photos", "fictional-tenant-agreement");
});

test("invalid role PINs and unavailable services fail closed, and tenant rollover revokes older sessions", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const wrongTenant = await signIn(server, path, signedOut.html, mockPin, "tenant");
  const wrongOwner = await signIn(server, path, signedOut.html, tenantPin, "owner");
  assert.equal(wrongTenant.headers.get("set-cookie"), null);
  assert.equal(wrongOwner.headers.get("set-cookie"), null);
  const tenantCookie = await login(server, signedOut, "tenant");
  const oldTenant = await page(server, path, tenantCookie);
  const staleForm = action(oldTenant.html, "declare-payment", { recordId: paymentId });

  server.setRedis("offline");
  const offline = await signIn(server, path, signedOut.html, tenantPin, "tenant");
  assert.equal(offline.headers.get("set-cookie"), null);
  server.setRedis("online");

  server.setRental(null);
  const outage = await page(server, path, tenantCookie);
  assert.equal(outage.response.status, 200);
  assertAbsent(outage.html, ownerName, tenantDrive, paymentDescription);

  server.setRental(workbook({ nextTenancy: true }));
  const afterRollover = await page(server, path, tenantCookie);
  assertAbsent(afterRollover.html, ownerName, ownerEmail, tenantDrive, tenantAgreement, nextTenantDrive, paymentDescription);
  assert.equal((await signIn(server, path, afterRollover.html, tenantPin, "tenant")).headers.get("set-cookie"), null);

  const nextCookie = assertSession(await signIn(server, path, afterRollover.html, nextTenantPin, "tenant"), "tenant_session");
  const newTenant = await page(server, path, nextCookie);
  assertTenantDocuments(newTenant.html, nextTenantDrive);
  assertAbsent(newTenant.html, ownerName, ownerEmail, tenantDrive, tenantAgreement, tenantName, oldTenantName,
    paymentDescription, "Archiwalna naprawa");
  for (const cookie of [tenantCookie, nextCookie]) {
    await (await submit(server, path, staleForm, cookie)).text();
    assert.equal(server.readRental().PaymentEvents.length, 1);
  }
  assert.equal(server.readRental().Tenancies[3][1], nextTenancyId);
});

test("tenant rate limits are independent of owner login and cannot be bypassed with a valid tenant PIN", async (t) => {
  const { server, signedOut } = await startPortal(t);
  for (const invalidPin of ["111111", "222222", "333333", "444444", "wrong"]) {
    const invalid = await signIn(server, path, signedOut.html, invalidPin, "tenant");
    assert.equal(invalid.headers.get("set-cookie"), null);
  }
  const limited = await signIn(server, path, signedOut.html, tenantPin, "tenant");
  assert.equal(limited.headers.get("set-cookie"), null);
  assertPresent(await limited.text(), "Zbyt wiele prób.");
  await login(server, signedOut, "owner");
});

test("owner and tenant payment submissions remain independent and idempotent under concurrency", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const ownerCookie = await login(server, signedOut, "owner");
  const tenantCookie = await login(server, signedOut, "tenant");
  const owner = await page(server, path, ownerCookie);
  const tenant = await page(server, path, tenantCookie);

  await act(server, owner.html, tenantCookie, "confirm-payment", { recordId: paymentId });
  await act(server, tenant.html, tenantCookie, "declare-payment", { recordId: "other-payment" });
  await act(server, tenant.html, tenantCookie, "declare-payment", { recordId: "retired-payment" });
  await act(server, tenant.html, undefined, "declare-payment", { recordId: paymentId });
  assert.equal(server.readRental().PaymentEvents.length, 1);

  const declare = () => act(server, tenant.html, tenantCookie, "declare-payment", {
    recordId: paymentId, amountPln: "0", propertyId: newOffer, role: "owner", at: "2020-01-01",
  });
  const confirm = () => act(server, owner.html, ownerCookie, "confirm-payment", { recordId: paymentId });
  await Promise.all([declare(), confirm(), declare(), confirm()]);
  // A concurrent request may return an in-progress state. Browser retries converge on the same recorded events.
  await Promise.all([declare(), confirm()]);
  const payments = server.readRental();
  assert.equal(payments.Payments[1].at(-1), 2800);
  assert.equal(payments.PaymentEvents.length, 3);
  assert.deepEqual(payments.PaymentEvents.slice(1).map((row) => row.slice(1, 6)).sort(), [
    [existingOffer, tenancyId, paymentId, "owner", "confirm"],
    [existingOffer, tenancyId, paymentId, "tenant", "declare"],
  ]);
  for (const row of payments.PaymentEvents.slice(1)) assert.ok(Math.abs(Date.now() - Date.parse(row[6])) < 60_000);

  for (const cookie of [ownerCookie, tenantCookie]) {
    const current = await page(server, path, cookie);
    assertPresent(current.html, paidInFull, "Przykładowa kaucja");
    assert.equal(summaryValue(current.html, "Wpłaty potwierdzone"), "1 · 2800 zł");
    assert.equal(summaryValue(current.html, "Zaległości"), "0 zł");
    assert.match(plain(current.html), /Następna płatność: [\d.]+ · 3500 zł/);
    assertAbsent(current.html, "Wpłaty bez potwierdzenia");
  }

  const fresh = await page(server, path, ownerCookie);
  await act(server, fresh.html, ownerCookie, "confirm-payment", { recordId: "payment-2" });
  let updated = await page(server, path, tenantCookie);
  await act(server, updated.html, tenantCookie, "declare-payment", { recordId: "payment-2" });
  assert.ok(server.readRental().PaymentEvents.some((row) => row[3] === "payment-2" && row[5] === "confirm"));
  assert.ok(server.readRental().PaymentEvents.some((row) => row[3] === "payment-2" && row[5] === "declare"));

  const corrected = server.readRental();
  corrected.PaymentEvents.push([
    "test-agency-correction", existingOffer, tenancyId, paymentId, "agency", "clear-confirmation",
    new Date().toISOString(), "Fikcyjna korekta potwierdzenia.",
  ]);
  server.setRental(corrected);
  updated = await page(server, path, tenantCookie);
  const paymentRow = settlementRow(updated.html, paymentDescription);
  assertPresent(paymentRow, "Oczekuje na potwierdzenie", "Termin płatności minął", "Deklaracja najemcy", "Cofnięto potwierdzenie");
  assertAbsent(paymentRow, paidInFull, "Potwierdzenie właściciela", "Fikcyjna korekta potwierdzenia.");
  assert.equal(server.readRental().PaymentEvents.length, 6);
});

test("the same payment form can be retried after a failure before the Sheets append", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const cookie = await login(server, signedOut, "tenant");
  const tenant = await page(server, path, cookie);
  const submitDeclaration = () => act(server, tenant.html, cookie, "declare-payment", { recordId: paymentId });

  // Let both authorization reads succeed before failing the tenancy read that precedes the append.
  server.setRental({ ...server.readRental(), requestFailure: { kind: "tenancy-read", skip: 2 } });
  assertPresent(await submitDeclaration(), "Nie udało się potwierdzić zapisu. Spróbuj ponownie w tym samym formularzu.");
  assert.equal(server.readRental().requestFailure, undefined);
  assert.equal(server.readRental().PaymentEvents.length, 1);

  await submitDeclaration();
  await submitDeclaration();
  const events = server.readRental().PaymentEvents.slice(1).map((row) => row.slice(1, 6));
  assert.deepEqual(events, [[existingOffer, tenancyId, paymentId, "tenant", "declare"]]);
});

test("retries reconcile an ambiguous Sheets append without duplicating a payment event", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const cookie = await login(server, signedOut, "tenant");
  const tenant = await page(server, path, cookie);
  const submitDeclaration = () => act(server, tenant.html, cookie, "declare-payment", { recordId: paymentId });

  server.setRental({ ...server.readRental(), requestFailure: { kind: "append-response", tab: "PaymentEvents" } });
  assertPresent(await submitDeclaration(), "Nie udało się potwierdzić zapisu. Spróbuj ponownie w tym samym formularzu.");
  const committed = server.readRental();
  assert.equal(committed.requestFailure, undefined);
  assert.equal(committed.PaymentEvents.length, 2);

  // Simulate a read that has yet to reflect the committed append after the lost response.
  server.setRental({ ...committed, PaymentEvents: committed.PaymentEvents.slice(0, 1) });
  assertPresent(await submitDeclaration(), "Zapis oczekuje na potwierdzenie.");
  assert.equal(server.readRental().PaymentEvents.length, 1);

  server.setRental(committed);
  const recovered = await submitDeclaration();
  assert.doesNotMatch(recovered, /Zapis oczekuje na potwierdzenie|Nie udało się potwierdzić zapisu/);
  assert.deepEqual(server.readRental().PaymentEvents, committed.PaymentEvents);
});

test("renewal interest and repairs persist for both parties with validated audit events", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const ownerCookie = await login(server, signedOut, "owner");
  const tenantCookie = await login(server, signedOut, "tenant");
  let owner = await page(server, path, ownerCookie);
  let tenant = await page(server, path, tenantCookie);
  const ownerNotice = "Najemca zgłosił zainteresowanie przedłużeniem najmu.";
  assertAbsent(owner.html, ownerNotice);
  await act(server, tenant.html, tenantCookie, "renew");
  owner = await page(server, path, ownerCookie);
  tenant = await page(server, path, tenantCookie);
  assertPresent(owner.html, ownerNotice, "Zapytaj o przedłużenie umowy");
  assertPresent(tenant.html, "Twoje zainteresowanie przedłużeniem najmu zostało przekazane właścicielowi.");
  await act(server, tenant.html, tenantCookie, "withdraw-renewal");
  assertAbsent((await page(server, path, ownerCookie)).html, ownerNotice);
  assert.deepEqual(server.readRental().Renewals.slice(1).map((row) => row[4]), ["interest", "withdraw"]);

  const report = { title: "Testowa naprawa", description: "Opis fikcyjnej usterki.", submissionId: "965c7a32-f3e2-412d-8dac-911f3c6b7b62" };
  await act(server, tenant.html, tenantCookie, "report-repair", { ...report, description: "A".repeat(10_000) });
  assert.equal(server.readRental().Repairs.length, 2);
  await act(server, tenant.html, tenantCookie, "report-repair", report);
  await act(server, tenant.html, tenantCookie, "report-repair", report);
  owner = await page(server, path, ownerCookie);
  assertPresent(owner.html, report.title, report.description, "Oznacz jako naprawione");
  assertAbsent(owner.html, "Archiwalna naprawa");
  await act(server, owner.html, ownerCookie, "resolve-repair");
  tenant = await page(server, path, tenantCookie);
  assertPresent(tenant.html, "Naprawione", "Otwórz ponownie");
  await act(server, tenant.html, tenantCookie, "reopen-repair");
  const repairEvents = server.readRental().Repairs.slice(2);
  assert.deepEqual(repairEvents.map((row) => row.slice(4, 6)), [
    ["tenant", "create"], ["owner", "resolve"], ["tenant", "reopen"],
  ]);
  assert.equal(new Set(repairEvents.map((row) => row[3])).size, 1);
});

test("service inquiries are role-filtered, private, idempotent and retained during notification outages", async (t) => {
  const { server, signedOut } = await startPortal(t, { notify: true });
  const ownerCookie = await login(server, signedOut, "owner");
  const tenantCookie = await login(server, signedOut, "tenant");
  const owner = await page(server, path, ownerCookie);
  const tenant = await page(server, path, tenantCookie);
  const description = "Fikcyjne zapytanie o przedłużenie umowy.";
  const submissionId = "8a63e876-0f38-46d8-88b6-3a4b4754fe83";
  const request = { description, serviceId: "renewal", submissionId };
  await act(server, tenant.html, tenantCookie, "request-service", request);
  assert.equal(server.readRental().ServiceRequests.length, 1);
  assert.equal(server.readNotifications().length, 0);

  const sent = await act(server, owner.html, ownerCookie, "request-service", {
    ...request, role: "tenant", tenancyId,
  });
  assertPresent(sent, requestSuccess);
  await act(server, owner.html, ownerCookie, "request-service", request);
  const sentRows = server.readRental().ServiceRequests.slice(1);
  assert.deepEqual(sentRows.map((row) => row[5]), ["accept", "notified"]);
  const requestId = sentRows[0][3];
  assert.match(requestId, /^[0-9a-f]{64}$/);
  assert.deepEqual(sentRows[0].slice(1, 6), [existingOffer, tenancyId, requestId, "owner", "accept"]);
  assert.equal(sentRows[0][7], "renewal");
  assert.equal(sentRows[0][9], description);
  assert.equal(server.readNotifications().length, 1);
  const notification = JSON.stringify(server.readNotifications()[0]);
  assertPresent(notification, existingOffer, tenancyId, "Właściciel", requestId, description);

  server.setNotification("offline");
  const offline = { description: "Fikcyjna prośba o organizację naprawy.", serviceId: "repairs", submissionId: "673e6094-f4ea-4a63-8ac3-4f2dc28b05a1" };
  const rejected = await act(server, owner.html, ownerCookie, "request-service", { ...offline, description: "=FORMULA-TEST()" });
  assertPresent(rejected, "bez znaków niedozwolonych w arkuszu");
  assert.equal(server.readRental().ServiceRequests.length, 3);
  assert.equal(server.readNotifications().length, 0);
  const failureNotice = await act(server, owner.html, ownerCookie, "request-service", offline);
  assertPresent(failureNotice, "Powiadomienie do zespołu nie zostało potwierdzone.");
  await act(server, owner.html, ownerCookie, "request-service", offline);
  const accepted = server.readRental().ServiceRequests.slice(3);
  assert.deepEqual(accepted.map((row) => row[5]), ["accept", "notification-failed"]);
  assert.equal(server.readNotifications().length, 1);
  const tenantAfter = await page(server, path, tenantCookie);
  assertAbsent(tenantAfter.html, description, offline.description, offline.submissionId, requestId);
});

test("agency service overrides update the catalogue and server-side allowed selections independently by role", async (t) => {
  const { server, signedOut } = await startPortal(t);
  const [ownerCookie, tenantCookie] = await Promise.all([
    login(server, signedOut, "owner"),
    login(server, signedOut, "tenant"),
  ]);
  const before = await page(server, path, ownerCookie);
  const operations = server.readRental();
  operations.Services.push(
    [existingOffer, "owner", "repairs", false],
    [existingOffer, "owner", "tour-3d", true, 1, 450, "Fikcyjna cena indywidualna.", "", false, 10],
    [existingOffer, "tenant", "cleaning", true, 1, "", "", true, true],
  );
  server.setRental(operations);
  const [owner, tenant] = await Promise.all([
    page(server, path, ownerCookie),
    page(server, path, tenantCookie),
  ]);
  assert.deepEqual(serviceOptions(owner.html), [
    "tour-3d", "assistant", "cleaning", "owner-insurance", "annex", "renewal", "handover", "find-tenant", "plan-2d",
  ]);
  assert.deepEqual(serviceOptions(tenant.html), ["cleaning", "repairs", "tenant-insurance", "find-home"]);
  assertPresent(owner.html, "450 zł brutto", "Fikcyjna cena indywidualna.", "Indywidualny rabat dla Ciebie: 10%.");
  assertAbsent(tenant.html, "450 zł brutto", "Fikcyjna cena indywidualna.", "Indywidualny rabat dla Ciebie: 10%.");
  assertPresent(tenant.html, "Usługa realizowana przez naszych partnerów", "Wycena indywidualna");
  const rejected = await act(server, before.html, ownerCookie, "request-service", {
    serviceId: "repairs", description: "Fikcyjna próba po wyłączeniu usługi.",
  });
  assertPresent(rejected, "Wybierz dostępną usługę.");
  assert.equal(server.readRental().ServiceRequests.length, 1);
});

function paymentForms(html, id) {
  return (html.match(/<form\b[^>]*>[^]*?<\/form>/g) ?? []).filter((form) => form.includes(`value="${id}"`)).join("");
}

async function startVariablePortal(t) {
  const rental = variableWorkbook({ offerId: existingOffer, otherOffer: newOffer });
  const { server, signedOut } = await startPortal(t, { rental });
  const ownerCookie = await login(server, signedOut, "owner");
  const tenantCookie = await login(server, signedOut, "tenant");
  const owner = async () => (await page(server, path, ownerCookie)).html;
  const tenant = async () => (await page(server, path, tenantCookie)).html;
  const dueOn = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);
  const bill = {
    category: "administrative", kind: "charge", periodFrom: dueOn.slice(0, 7), periodTo: "", amountPln: "123,45",
    dueOn, documentUrl: "https://drive.google.com/file/d/fictional-building-statement/view?usp=sharing",
  };
  const editor = await owner();
  const create = (fields) => act(server, editor, ownerCookie, "create-payment", { ...bill, submissionId: randomUUID(), ...fields });
  return { rental, server, signedOut, ownerCookie, tenantCookie, owner, tenant, bill, editor, create };
}

test("owner documents and variable charges are scoped to the authorized role and tenancy", async (t) => {
  const { rental, server, signedOut, owner, tenant, ownerCookie, tenantCookie, bill, editor, create } = await startVariablePortal(t);
  const documents = rental.Tenancies[2].slice(16, 19);
  const tenantHtml = await tenant();
  assertPresent(editor, "Dodaj płatność", ...documents);
  assertAbsent(editor, tenantDrive, tenantAgreement);
  assertPresent(editor, 'role="tablist"', 'id="owner-panel-rental"', 'id="owner-panel-agency"', 'id="owner-panel-property"');
  const ownerRental = editor.match(/<details[^>]+id="owner-rental-documents"[^>]*>[^]*?<\/details>/)?.[0];
  assert.ok(ownerRental);
  assertPresent(ownerRental, "Umowa najmu", "Protokół zdawczo-odbiorczy", "Dokumentacja fotograficzna", ...documents);
  assertAbsent(ownerRental, "Umowa pośrednictwa", "Harmonogram płatności (PDF)", "Dokumentacja fotograficzna (ZIP)");
  assertAbsent(signedOut.html, ...documents, "Dodaj płatność");
  assertAbsent(tenantHtml, ...documents, "Dodaj płatność", ownerReport, agencyRecords.paidDescription);
  assertTenantDocuments(tenantHtml, tenantDrive, tenantAgreement);

  await act(server, editor, undefined, "create-payment", bill);
  await act(server, editor, tenantCookie, "create-payment", bill);
  await act(server, tenantHtml, tenantCookie, "declare-payment", { ...bill, intent: "create-payment" });
  for (const invalid of [
    { tenancyId: nextTenancyId }, { category: "rent" }, { category: "deposit" }, { category: "internet", agreed: "" },
    { amountPln: "0" }, { amountPln: "1.005" }, { amountPln: "1e2" }, { amountPln: "-1" },
    { periodFrom: "2027-13" }, { dueOn: "2027-02-29" }, { documentUrl: "" }, { documentUrl: tenantFolder },
    { dueOn: "1900-01-01" }, { category: "other", agreed: "" },
    { documentUrl: tenantAgreement }, { documentUrl: documents[0] }, { documentUrl: tenantAgreement },
    { documentUrl: bill.documentUrl.replace("google.com", "google.com.example.org") },
    { kind: "supplement", reference: "" }, { kind: "credit", reference: "K1", documentUrl: "" },
  ]) await create(invalid);
  assert.deepEqual(server.readRental(), rental);

  const electricity = {
    category: "electricity", periodFrom: rental.Tenancies[2][20], periodTo: bill.dueOn,
    documentUrl: "https://drive.google.com/file/d/fictional-electricity/view",
  };
  await create({ ...electricity, documentUrl: "" });
  await create({ ...electricity, periodFrom: "2001-01-01" });
  await create({ ...electricity, periodTo: rental.Tenancies[2][20], periodFrom: bill.dueOn });
  assert.deepEqual(server.readRental(), rental);
  await create({ ...electricity, transferTitle: "NIEPRAWIDŁOWY TYTUŁ" });
  const date = (value) => value.split("-").reverse().join(".");
  const title = `ENERGIA ELEKTRYCZNA ZA ${date(electricity.periodFrom)} – ${date(electricity.periodTo)}`;
  for (const html of [await owner(), await tenant()]) {
    assertPresent(html, title, electricity.documentUrl);
    assertAbsent(html, "NIEPRAWIDŁOWY TYTUŁ");
  }
  for (const result of [await page(server, path), await page(server, otherPath, tenantCookie)]) {
    assertAbsent(result.html, ...documents, electricity.documentUrl, title);
  }

  const payment = server.readRental().Payments.at(-1);
  const cancel = { recordId: payment[2], version: payment[12], reason: "Błędny rachunek" };
  await act(server, tenantHtml, tenantCookie, "declare-payment", { ...cancel, intent: "cancel-payment" });
  assert.equal(server.readRental().Payments.length, rental.Payments.length + 1);
  await act(server, paymentForms(await owner(), payment[2]), ownerCookie, "cancel-payment", cancel);
  assert.deepEqual(server.readRental().Payments.slice(-2).map((row) => [row[2], row[13], row[15]]),
    [[payment[2], "create", ""], [payment[2], "cancel", cancel.reason]]);
  assert.equal(paymentForms(await tenant(), payment[2]), "");
});

test("corrections, concurrent partial transfers and confirmations keep exact balances and immutable history", async (t) => {
  const { rental, server, ownerCookie, tenantCookie, owner, tenant, bill, create } = await startVariablePortal(t);
  const submissionId = randomUUID();
  server.setRental({ ...rental, requestFailure: { kind: "append-response", tab: "Payments" } });
  await create({ submissionId });
  const committed = server.readRental();
  const payment = committed.Payments.at(-1);
  const id = payment[2];
  assert.deepEqual(payment.slice(0, 3), [existingOffer, tenancyId, payment[12]]);
  assert.equal(payment[17], "owner");
  assert.ok(Math.abs(Date.now() - Date.parse(payment[14])) < 60_000);

  // The write succeeded but the response was lost. Even a fresh form with a stale read must not duplicate it.
  server.setRental(rental);
  await create();
  assert.deepEqual(server.readRental(), rental);
  server.setRental(committed);
  await create({ submissionId });
  await create({ submissionId, amountPln: "999" });
  await create({ amountPln: "999" });
  assert.deepEqual(server.readRental(), committed);

  const edit = paymentForms(await owner(), id);
  const stale = paymentForms(await tenant(), id);
  const correction = { ...bill, amountPln: "123.46", reason: "Błąd kwoty" };
  await act(server, stale, tenantCookie, "declare-payment", { ...correction, intent: "edit-payment" });
  await act(server, edit, ownerCookie, "edit-payment", { ...correction, recordId: paymentId });
  assert.deepEqual(server.readRental(), committed);
  await act(server, edit, ownerCookie, "edit-payment", correction);
  const corrected = server.readRental();
  assert.deepEqual(corrected.Payments.slice(0, -1), committed.Payments);
  const change = corrected.Payments.at(-1);
  assert.equal(change[13], "edit");
  assert.deepEqual(change.slice(15, 17), [correction.reason, payment[12]]);
  assert.equal(change[2], id);
  assert.equal(change[6], "123.46");

  const title = "OPŁATY ADMINISTRACYJNE ZA " + bill.periodFrom.split("-").reverse().join("/");
  const initial = await tenant();
  assertPresent(initial, title, bill.documentUrl, "123,46", "Termin płatności minął");
  const declare = (html, amountPln, fields) => act(server, html, tenantCookie, "declare-payment", { amountPln, ...fields });
  const form = paymentForms(initial, id);
  await declare(stale, "1");
  await declare(form, "123.47");
  await declare(form, "1", { recordId: "other-payment" });
  assert.deepEqual(server.readRental(), corrected);
  await Promise.all([declare(form, "60,01"), declare(form, "60,01", { submissionId: randomUUID() })]);
  await declare(form, "60,01");
  const declared = server.readRental();
  assert.equal(declared.PaymentEvents.length, 2);
  const version = declared.PaymentEvents[1][0];
  const waiting = await owner();
  await declare(form, "1", { intent: "confirm-payment", version, submissionId: randomUUID() });
  assertPresent(waiting, "Oczekuje na potwierdzenie", "Termin płatności minął");
  assertAbsent(paymentForms(waiting, id), "edit-payment", "cancel-payment");
  for (const intent of ["edit-payment", "cancel-payment"]) {
    await act(server, edit, ownerCookie, "edit-payment", { ...correction, intent, version, submissionId: randomUUID() });
  }
  const confirm = (html, amountPln, fields) => act(server, paymentForms(html, id), ownerCookie, "confirm-payment", { amountPln, ...fields });
  await confirm(waiting, "60.02");
  assert.deepEqual(server.readRental(), declared);
  await confirm(waiting, "60.01");
  await confirm(waiting, "60.01", { submissionId: randomUUID() });
  const partial = await tenant();
  const row = settlementRow(partial, title);
  assert.equal(summaryValue(row, "Zadeklarowano"), "60,01 zł");
  assert.equal(summaryValue(row, "Potwierdzono"), "60,01 zł");
  assert.equal(summaryValue(row, "Pozostało do zapłaty"), "63,45 zł");
  assertPresent(row, "Częściowo opłacono", "Termin płatności minął");
  await declare(paymentForms(partial, id), "63.45");
  const pending = await owner();
  await Promise.all([confirm(pending, "63.45"), confirm(pending, "63.45", { submissionId: randomUUID() })]);
  for (const html of [await owner(), await tenant()]) {
    const paid = settlementRow(html, title);
    assertPresent(paid, "Opłacono");
    assertAbsent(paid, "Termin płatności minął", "confirm-payment", "declare-payment");
    assert.equal(summaryValue(paid, "Pozostało do zapłaty"), "0 zł");
  }
  const final = server.readRental();
  assert.deepEqual(final.PaymentEvents.slice(1).map((event) => [event[3], event[4], event[5], event[8]]), [
    [id, "tenant", "declare", "60.01"], [id, "owner", "confirm", "60.01"],
    [id, "tenant", "declare", "63.45"], [id, "owner", "confirm", "63.45"],
  ]);
  assert.deepEqual(final.Payments, corrected.Payments);
  assert.deepEqual(final.AgencySettlements, rental.AgencySettlements);
});

test("documented supplements and credits are separate from receipts, including legacy full payments", async (t) => {
  const { rental, server, bill, create, tenant, tenantCookie, owner } = await startVariablePortal(t);
  const at = new Date().toISOString();
  rental.PaymentEvents.push(
    ["historical-declaration", existingOffer, tenancyId, paymentId, "tenant", "declare", at],
    ["historical-receipt", existingOffer, tenancyId, paymentId, "owner", "confirm", at],
  );
  server.setRental(rental);
  await create();
  for (const [kind, amountPln] of [["supplement", "15.02"], ["credit", "13.21"]]) {
    const adjustment = {
      kind, amountPln, reference: `TEST-${kind}`, documentUrl: `https://drive.google.com/file/d/fictional-${kind}/view`,
    };
    await create(adjustment);
    await create(adjustment);
  }
  for (const category of ["internet", "other"]) {
    await create({ category, agreed: "yes", amountPln: "20", documentUrl: "" });
  }
  const result = server.readRental();
  const added = result.Payments.slice(rental.Payments.length);
  assert.deepEqual(added.map((row) => row[7]), ["charge", "supplement", "credit", "charge", "charge"]);
  const credit = added[2][2];
  const html = await tenant();
  assert.equal(paymentForms(html, credit), "");
  await act(server, html, tenantCookie, "declare-payment", { recordId: credit, version: credit, amountPln: "13.21" });
  assert.deepEqual(server.readRental().PaymentEvents, rental.PaymentEvents);
  for (const view of [html, await owner()]) {
    assertPresent(view, "Nadpłata", "13,21", "DOPŁATA", "15,02", "INTERNET ZA", "INNA UZGODNIONA OPŁATA ZA");
    assert.equal(summaryValue(view, "Wpłaty potwierdzone"), "1 · 2800 zł");
    assert.equal(summaryValue(settlementRow(view, bill.documentUrl), "Pozostało do zapłaty"), "123,45 zł");
  }
});

test("the dashboard separates deposit installments and groups each active balance by its due month", async (t) => {
  const rental = variableWorkbook({ offerId: existingOffer, otherOffer: newOffer });
  const at = new Date().toISOString();
  const [year, month] = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" })
    .format(new Date(at)).split("-").map(Number);
  const due = (offset) => new Date(Date.UTC(year, month + offset, 0)).toISOString().slice(0, 10);
  const period = (offset) => due(offset).slice(0, 7);
  const start = `${period(-3)}-01`;
  const tenancy = rental.Tenancies[2];
  tenancy[4] = tenancy[20] = start;
  tenancy[5] = due(2);
  tenancy[8] = 1000;
  rental.Payments = [rental.Payments[0]];
  const scope = [existingOffer, tenancyId];
  for (let i = -3; i <= 2; i++) {
    rental.Payments.push([...scope, `rent${i}`, `Czynsz ${period(i)}`, "rent", due(i), 1000]);
  }
  for (let i = 1; i <= 4; i++) {
    rental.Payments.push([...scope, `deposit${i}`, `Rata ${i}`, "deposit", due(i - 3), 100 * i]);
  }
  function bill(id, offset, amount, kind = "charge") {
    const power = id === "power";
    const row = [...scope, id, power ? "Energia elektryczna" : "Opłaty administracyjne",
      power ? "electricity" : "administrative", due(offset), amount, kind,
      power ? start : period(Math.min(offset, 2)), power ? due(-2) : "",
      `https://drive.google.com/file/d/test-${id}/view`, kind === "charge" ? "" : id, id, "create", at, "", "", "owner"];
    rental.Payments.push(row);
    return row;
  }
  const cancelled = bill("cancelled", -1, 480);
  rental.Payments.push([...cancelled.slice(0, 12), "void", "cancel", at, "Private correction note", "cancelled", "owner"]);
  bill("admin1", -2, 100);
  bill("admin2", -1, 123.45);
  bill("power", -1, 55.55);
  bill("extra", -1, 21.01, "supplement");
  bill("credit", -1, 50, "credit");
  bill("final", 3, 70);

  const versions = new Map();
  function transfer(id, declared, confirmed) {
    for (const [role, action, amount] of [["tenant", "declare", declared], ["owner", "confirm", confirmed]]) {
      if (!amount) continue;
      const event = `event${rental.PaymentEvents.length}`;
      rental.PaymentEvents.push([event, ...scope, id, role, action, at, "", amount, versions.get(id) ?? id]);
      versions.set(id, event);
    }
  }
  transfer("rent-3", 1000, 1000);
  transfer("rent-1", 800.02, 500.01);
  transfer("deposit1", 100, 100);
  transfer("deposit2", 100, 100);
  transfer("deposit3", 300, 0);

  const { server, signedOut } = await startPortal(t, { rental });
  const cookie = await login(server, signedOut, "tenant");
  const { html } = await page(server, path, cookie);
  assert.equal(summaryValue(html, "Wpłaty potwierdzone"), "4 · 1700,01 zł");
  assert.equal(summaryValue(html, "Zaległości"), "1900 zł");
  assertAbsent(html, "Dodaj rozliczenie", "Private correction note", "test-cancelled/view", "Kaucja wpłacona w całości");
  const deposit = html.match(/<section\b[^>]*aria-label="Kaucja"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(deposit);
  assert.equal(summaryValue(deposit, "Wymagana kaucja"), "1000 zł");
  assert.equal(summaryValue(deposit, "Potwierdzono"), "200 zł");
  assert.deepEqual([...deposit.matchAll(/data-state="([^"]+)"/g)].map(([, state]) => state),
    ["paid", "partial", "pending", "unpaid"]);

  const months = [...html.matchAll(/<section\b[^>]*data-payment-month="([^"]+)"[^>]*>[\s\S]*?<\/section>/g)];
  assert.deepEqual(months.filter(([body]) => !/^<section\b[^>]*\shidden\b/.test(body)).map(([, key]) => key), [period(0)]);
  const byMonth = (i) => months.find(([, key]) => key === period(i))?.[0] ?? "";
  for (let i = -3; i <= 2; i++) assertPresent(byMonth(i), `Czynsz ${period(i)}`);
  assert.equal(summaryValue(byMonth(-2), "Należności"), "1100 zł");
  assert.equal(summaryValue(byMonth(3), "Należności"), "70 zł");
  assert.equal(byMonth(0).match(/Brak rozliczenia/g)?.length, 2);
  assert.equal(months.filter(([body]) => body.includes("test-power/view")).length, 1);
  const previous = byMonth(-1);
  const formatDate = (date) => date.split("-").reverse().join(".");
  assertPresent(settlementRow(previous, "test-power/view"), `${formatDate(start)} – ${formatDate(due(-2))}`);
  assert.doesNotMatch(deposit + previous, /<details\b[^>]*\sopen\b/);
  assertPresent(previous, "test-power/view", "test-admin2/view", "test-extra/view", "Nadpłata", "Anulowano",
    "Częściowo opłacono", "Oczekuje na potwierdzenie", "Termin płatności minął", "Historia wpłat", "Historia zmian");
  assert.equal(summaryValue(previous, "Należności"), "1200,01 zł");
  assert.equal(summaryValue(previous, "Potwierdzono"), "500,01 zł");
  assert.equal(summaryValue(previous, "Do zapłaty"), "700 zł");
  assert.equal(summaryValue(previous, "Oczekuje na potwierdzenie"), "300,01 zł");
  assert.equal(summaryValue(previous, "Do przelania"), "399,99 zł");
  assert.deepEqual([...previous.matchAll(/flex-grow:(\d+)/g)].map(([, value]) => Number(value)), [50001, 30001, 39999]);

  transfer("deposit2", 100, 100);
  transfer("deposit3", 0, 300);
  transfer("deposit4", 400, 400);
  server.setRental(rental);
  const owner = await page(server, path, await login(server, signedOut, "owner"));
  assertPresent(owner.html, "Kaucja wpłacona w całości", "Dodaj rozliczenie");
  assert.equal(summaryValue(owner.html, "Zaległości"), "1800 zł");

  // Undated contracts use the actual due range, even when it excludes today.
  tenancy[4] = tenancy[5] = tenancy[20] = "";
  rental.PaymentEvents = [rental.PaymentEvents[0]];
  for (const [first, last, selected] of [[-19, -2, -2], [1, 3, 1]]) {
    rental.Payments = [rental.Payments[0], ...[first, last].map((i) =>
      [...scope, `rent${i}`, "Czynsz", "rent", due(i), 1000])];
    server.setRental(rental);
    const view = await page(server, path, cookie);
    const options = view.html.match(/<select[^>]*aria-label="Miesiąc płatności"[^>]*>(.*?)<\/select>/s)[1];
    assert.equal(options.match(/<option/g).length, last - first + 1);
    assertPresent(options.match(/<option[^>]*selected[^>]*>/)[0], period(selected));
  }
});

test("cleared declarations preserve partial receipts and permanently lock edits", async (t) => {
  const { server, rental, create, tenantCookie, ownerCookie, tenant, owner } = await startVariablePortal(t);
  const submissionId = randomUUID();
  server.setRental({ ...rental, requestFailure: { kind: "append-rejected", tab: "Payments" } });
  await create({ submissionId, amountPln: "100" });
  assert.deepEqual(server.readRental(), rental);
  await create({ submissionId, amountPln: "100" });
  const id = server.readRental().Payments.at(-1)[2];
  const edit = paymentForms(await owner(), id);
  const declare = async (value) => act(server, paymentForms(await tenant(), id), tenantCookie,
    "declare-payment", { amountPln: value });
  const confirm = async (value) => act(server, paymentForms(await owner(), id), ownerCookie,
    "confirm-payment", { amountPln: value });
  await declare("80");
  await confirm("60");
  const history = server.readRental();
  history.PaymentEvents.push(["clear-test", existingOffer, tenancyId, id, "agency", "clear-declaration",
    new Date().toISOString(), "Test korekty"]);
  server.setRental(history);
  await act(server, edit, ownerCookie, "cancel-payment", { version: "clear-test", reason: "Test" });
  await declare("40.01");
  assert.deepEqual(server.readRental(), history);
  await declare("40");
  await confirm("40");
  const result = server.readRental();
  assert.deepEqual(result.PaymentEvents.slice(0, -2), history.PaymentEvents);
  assert.equal(summaryValue(await tenant(), "Wpłaty potwierdzone"), "2 · 100 zł");
  assert.equal(paymentForms(await owner(), id), "");
});

test("extended records stay protected when a Drive URL is later reused or a header is inconsistent", async (t) => {
  const { server, create, tenant, owner, bill } = await startVariablePortal(t);
  await create();
  const saved = server.readRental();
  const duplicate = structuredClone(saved);
  duplicate.Tenancies[1][16] = bill.documentUrl.split("?")[0];
  server.setRental(duplicate);
  for (const html of [await tenant(), await owner()]) {
    assertAbsent(html, "fictional-building-statement");
    assertPresent(html, "OPŁATY ADMINISTRACYJNE ZA", "123,45");
  }
  for (const tab of ["PaymentEvents", "Payments", "Tenancies"]) {
    const broken = structuredClone(saved);
    broken[tab][0].pop();
    server.setRental(broken);
    assertAbsent(await tenant(), paymentDescription, bill.documentUrl);
  }
  const old = workbook();
  for (const tab of ["PaymentEvents", "Payments"]) {
    const staged = structuredClone(old);
    staged[tab][0] = saved[tab][0];
    server.setRental(staged);
    const html = await owner();
    assertPresent(html, paymentDescription);
    assertAbsent(html, "Dodaj płatność");
  }
});
