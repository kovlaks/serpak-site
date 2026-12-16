const assert = require("node:assert/strict");
const { test } = require("node:test");
const { catalogWorkbook, driveLinks, existingOffer, existingVideo, newOffer } = require("./property-catalog-fixtures.cjs");
const { assertPrivate, formFields, mockPin, page, secondPin, signIn, startNext, submit } = require("./property-catalog-harness.cjs");
const {
  agencyInstallments, agencyRecords, expiredTenantCookie, nextTenantDrive, nextTenantPin, nextTenancyId, nonSharedName, oldTenantName, ownerName,
  ownerEmail, rentalWorkbook, secondTenantEmail, tenantAgreement, tenantDrive, tenantEmail, tenantFolder, tenantName, tenantPin, tenancyId,
} = require("./rental-fixtures.cjs");

const path = `/pl/oferta/${existingOffer}`;
const otherPath = `/pl/oferta/${newOffer}`;
const ownerReport = "Fikcyjna prywatna aktualizacja pierwszej oferty.";
const paymentId = "payment-1";
const paymentDescription = "Przykładowy czynsz";
const paidInFull = "Wpłata potwierdzona";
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
  return plain(section.match(new RegExp(`<dt>${field}<\\/dt><dd>([\\s\\S]*?)<\\/dd>`))?.[1] ?? "");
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
    "Rozliczenia z agencją", "Harmonogram płatności", "Dokumenty", "Informacje o najmie", "Dane najemców",
    "Usterki i naprawy", "Przedłużenie najmu", "Raport właściciela", "Zdjęcia dla właściciela", "Dodatkowe usługi i wsparcie",
  ]);
  assertClosedPortalSections(tenant.html, [
    "Harmonogram płatności", "Dokumenty", "Informacje o najmie", "Dane właściciela", "Usterki i naprawy",
    "Przedłużenie najmu", "Dodatkowe usługi i wsparcie",
  ]);
  for (const { html } of [owner, tenant]) {
    assertPresent(html, "Adres e-mail", "Wpłaty potwierdzone", "Najbliższy termin płatności");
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
    assert.match(summaryValue(current.html, "Najbliższy termin płatności"), / · 3500 zł$/);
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
  assertPresent(paymentRow, "Płatność wysłana", "Termin płatności minął", "Deklaracja najemcy");
  assertAbsent(paymentRow, paidInFull, "Potwierdzenie właściciela");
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
