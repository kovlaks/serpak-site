const assert = require("node:assert/strict");
const { test } = require("node:test");
const { setTimeout: delay } = require("node:timers/promises");
const {
  catalogWorkbook, driveLinks, existingOffer, existingVideo, newOffer, reportingWorkbook,
} = require("./property-catalog-fixtures.cjs");
const {
  assertPrivate, decodeAttribute, mockPin, page, secondPin, signIn, startNext,
} = require("./property-catalog-harness.cjs");
const { rentalWorkbook } = require("./rental-fixtures.cjs");

const existingPath = `/pl/oferta/${existingOffer}`;
const newPath = `/pl/oferta/${newOffer}`;
const demoPath = "/pl/strefa-najmu/demo";
const firstUpdate = "Fikcyjna prywatna aktualizacja pierwszej oferty.";
const secondUpdate = "Fikcyjna prywatna aktualizacja drugiej oferty.";
const catalogPhotoUrl = "https://lh3.googleusercontent.com/d/test-pilot-catalog-photo";
const sanityPhoto = (digit, alt) => ({
  assetUrl: `https://cdn.sanity.io/images/e2iepzk2/production/${digit.repeat(40)}-800x600.jpg`,
  alt,
});
const firstPublicPhoto = sanityPhoto("a", "Pierwsze zdjęcie publiczne");
const secondPublicPhoto = sanityPhoto("b", "Drugie zdjęcie publiczne");
const firstOwnerPhoto = sanityPhoto("c", "Pierwsze zdjęcie dla właściciela");
const secondOwnerPhoto = sanityPhoto("d", "Drugie zdjęcie dla właściciela");

function catalogWithPilotPhoto() {
  const catalog = catalogWorkbook();
  catalog.Media.push([existingOffer, "photo", catalogPhotoUrl, "Zdjęcie katalogowe", 1]);
  return catalog;
}

function imageSources(html) {
  return [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map(([, src]) => decodeAttribute(src));
}

function publicImageSources(html) {
  const section = html.match(/<section aria-label="Zdjęcia nieruchomości">([^]*?)<\/section>/);
  assert.ok(section, "The existing Polish public gallery is present.");
  return imageSources(section[1]);
}

function ownerImageSources(html) {
  assert.match(html, /<section\b[^>]*\bid="strefa-wlasciciela"/);
  const gallery = html.match(/<details\b[^>]*\bid="owner-photos"[^]*?<\/details>/);
  return gallery ? imageSources(gallery[0]) : [];
}

function floorPlanSection(html) {
  const section = html.match(/<section\b[^>]*aria-labelledby="rzut"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, "The Polish floor plan section is present.");
  return section;
}

function assertSanityImages(sources, photos) {
  assert.equal(sources.length, photos.length);
  for (const [index, source] of sources.entries()) {
    const url = new URL(source);
    assert.equal(url.origin + url.pathname, photos[index].assetUrl);
    assert.ok(url.searchParams.has("w"), "The Sanity CDN serves a sized image variant.");
  }
}

test("the built site serves active Sheets offers with property metadata and keeps owner material private", async (t) => {
  const catalog = catalogWorkbook();
  const pilotPlanUrl = "https://lh3.googleusercontent.com/d/test-pilot-catalog-floorplan";
  catalog.Properties[1][0] = "01U/1126";
  catalog.Media.push(
    [existingOffer, "floorplan", pilotPlanUrl, "Rzut oferty testowej", 1],
    ["06U-1226", "photo", "https://lh3.googleusercontent.com/d/test-route-photo", "Zdjęcie testowe", 1],
    ["06U-1226", "floorplan", "https://lh3.googleusercontent.com/d/test-route-plan", "Rzut testowy", 2],
  );
  const reports = reportingWorkbook();
  reports.Updates[1][0] = "01U/1126";
  const server = await startNext(t, { catalog, reports });
  const existing = await page(server, existingPath);
  const added = await page(server, newPath);

  for (const { response, html } of [existing, added]) {
    assert.equal(response.status, 200);
    assertPrivate(response);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/>/);
    assert.doesNotMatch(html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja/);
  }
  assert.match(existing.html, /<title>ul\. Pieskowa Skała 15, Warszawa \| SERPAKOWSKI<\/title>/);
  assert.match(existing.html, /Oferta <span>01U-1126<\/span>/);
  assert.match(existing.html, /<meta name="description" content="Oferta 01U-1126\./);
  assert.match(existing.html, /name="offer_number"[^>]*value="01U-1126"/);
  assert.match(existing.html, /<label\b[^>]*for="owner-pin"[^>]*>Kod dostępu<\/label>/);
  assert.match(existing.html, /<input\b[^>]*id="owner-pin"[^>]*placeholder="Kod PIN lub DEMO"/);
  assert.match(existing.html, /Chcesz zobaczyć, jak działa panel właściciela\? Wpisz DEMO zamiast kodu PIN\./);
  assert.ok(existing.html.includes(`href="https://www.youtube.com/watch?v=${existingVideo}"`));
  assert.match(existing.html, /Odtwórz spacer wideo/);
  const pilotPlan = floorPlanSection(existing.html);
  assert.match(pilotPlan, /<h2 id="rzut">Plan 2D<\/h2>/);
  assert.deepEqual(imageSources(pilotPlan), [pilotPlanUrl]);
  assert.match(pilotPlan, /alt="Rzut oferty testowej"/);
  assert.doesNotMatch(pilotPlan, /w przygotowaniu/);
  assert.match(added.html, /<title>ul\. Przykładowa 22, Gdańsk \| SERPAKOWSKI<\/title>/);
  assert.match(added.html, /<label\b[^>]*for="owner-pin"[^>]*>Kod PIN \(6 cyfr\)<\/label>/);
  assert.doesNotMatch(added.html, /Kod PIN lub DEMO|Wpisz DEMO zamiast kodu PIN/);
  assert.match(added.html, /<link rel="canonical" href="https:\/\/[^"]+\/pl\/oferta\/02U-1226"\s*\/>/);
  assert.match(added.html, /Zdjęcia w przygotowaniu/);
  assert.match(added.html, /Rzut w przygotowaniu/);
  assert.match(added.html, /Spacer wideo w przygotowaniu/);
  assert.doesNotMatch(added.html, /href="#spacer-wideo"/);

  const incorrectPin = await signIn(server, existingPath, existing.html, secondPin);
  assert.equal(incorrectPin.headers.get("set-cookie"), null);
  assert.match(await incorrectPin.text(), /Nieprawidłowy kod PIN\. Spróbuj ponownie\./);

  for (const id of ["02u-1226", "02U%2F1226", "03U-1226", "04U-1226", "05U-1226", "99U-1226"]) {
    const invalid = await page(server, `/pl/oferta/${id}`);
    assert.equal(invalid.response.status, 404, id);
    assert.doesNotMatch(invalid.html, /Nieopublikowany adres|Zarchiwizowany adres|Pierwszy duplikat/);
  }

  for (const id of ["06U-1226", "07U-1226"]) {
    const unconfigured = await page(server, `/pl/oferta/${id}`);
    assert.equal(unconfigured.response.status, 200);
    assert.match(unconfigured.html, /Raport właściciela jest obecnie niedostępny/);
    assert.doesNotMatch(unconfigured.html, /name="pin"/);
    if (id === "06U-1226") {
      assert.match(unconfigured.html, /<img[^>]+src="https:\/\/lh3\.googleusercontent\.com\/d\/test-route-photo"[^>]+referrerPolicy="no-referrer"/);
      assert.match(unconfigured.html, /<img[^>]+src="https:\/\/lh3\.googleusercontent\.com\/d\/test-route-plan"[^>]+loading="lazy"[^>]+referrerPolicy="no-referrer"/);
    }
  }

  for (const [path, publicPage, pin, prefix, link, update, otherLink, otherUpdate] of [
    [existingPath, existing, mockPin, "01U-1126", driveLinks.existing, firstUpdate, driveLinks.new, secondUpdate],
    [newPath, added, secondPin, "02U-1226", driveLinks.new, secondUpdate, driveLinks.existing, firstUpdate],
  ]) {
    const login = await signIn(server, path, publicPage.html, pin);
    const session = login.headers.get("set-cookie");
    assert.ok(session?.startsWith("owner_session=sheet."), prefix);
    assert.ok(session.includes(`Path=${path}`));
    assert.match(session, /HttpOnly/);
    assert.match(session, /Secure/);
    const cookie = session.split(";")[0];
    const ownPage = await page(server, path, cookie);
    assert.equal(ownPage.response.status, 200);
    assertPrivate(ownPage.response);
    assert.ok(ownPage.html.includes(`href="${link}"`), prefix);
    assert.ok(ownPage.html.includes(update), prefix);
    assert.ok(!ownPage.html.includes(otherLink));
    assert.ok(!ownPage.html.includes(otherUpdate));
    const otherPage = await page(server, path === existingPath ? newPath : existingPath, cookie);
    assert.doesNotMatch(otherPage.html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja/);
  }

  const newLogin = await signIn(server, newPath, added.html, secondPin);
  const newSession = newLogin.headers.get("set-cookie").split(";")[0];
  const demo = await page(server, `${demoPath}?offerId=${newOffer}`, newSession);
  assert.equal(demo.response.status, 200);
  assert.equal(demo.response.headers.get("set-cookie"), null);
  assert.doesNotMatch(demo.html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja|ul\. Przykładowa 22/);
  server.setWorkbooks(catalog, null);
  const failedReport = await page(server, newPath, newSession);
  assert.match(failedReport.html, /Dane raportu są obecnie niedostępne/);
  assert.ok(failedReport.html.includes(driveLinks.new));
  assert.doesNotMatch(failedReport.html, /Mock Google error|Raport demonstracyjny|Fikcyjna prywatna aktualizacja/);
  assertPrivate(failedReport.response);

  server.setRedis("offline");
  const failedLogin = await signIn(server, newPath, added.html, secondPin);
  assert.equal(failedLogin.headers.get("set-cookie"), null);
  assert.match(await failedLogin.text(), /Raport właściciela jest obecnie niedostępny/);
});

test("the Polish pilot keeps its rented status and surrounding offer content with the tenant acquisition dates", async (t) => {
  const removedHeading = "PRZYKŁAD ZREALIZOWANEJ OFERTY";
  const removedSentence = "Prezentowane kwoty i warunki dotyczą zakończonej oferty, a nie aktualnej dostępności mieszkania.";
  const intro = "Mieszkanie jest już wynajęte.";
  const remainder = "Fikcyjna treść oferty. Opłaty administracyjne wynosiły 520 zł miesięcznie.";
  const description = `${intro}\n\n${remainder}`;
  const catalog = catalogWithPilotPhoto();
  catalog.Properties[0].push("availabilityStatus");
  catalog.Properties[1][5] = "3 250 zł / miesiąc (ostatnia oferta)";
  catalog.Properties[1][6] = `${removedHeading}. ${description} ${removedSentence}`;
  catalog.Properties[1][7] = "rented";
  catalog.Properties[2][6] = `${removedHeading}. ${description} ${removedSentence}`;
  catalog.Properties[2][7] = "rented";
  catalog.Properties[7][7] = "available";
  catalog.Features.push([existingOffer, "Opłaty administracyjne", "520 zł / mies.", 1]);
  catalog.Media.push([newOffer, "youtube", existingVideo, "", 1]);
  const server = await startNext(t, { catalog });

  const pilot = await page(server, existingPath);
  assert.equal(pilot.response.status, 200);
  assert.match(pilot.html, /data-status="rented"[^>]*>Wynajęte</);
  assert.match(pilot.html, /Najemcy znalezieni w 6 dni/);
  assert.match(pilot.html, /Umowa pośrednictwa[\s\S]*?<time datetime="2026-11-11">11\.11\.2026<\/time>/i);
  assert.match(pilot.html, /Znalezienie najemców[\s\S]*?<time datetime="2026-11-17">17\.11\.2026<\/time>/i);
  const disclosure = pilot.html.match(/<details class="[^"]*descriptionDisclosure[^"]*"[^>]*>[^]*?<\/details>/)?.[0];
  assert.ok(disclosure);
  assert.ok(pilot.html.includes(`<p>${intro}</p>${disclosure}`));
  assert.doesNotMatch(disclosure, /^<details[^>]*\bopen\b/);
  assert.match(disclosure, /<summary>[^]*Czytaj więcej[^]*Zwiń opis[^]*<\/summary>/);
  assert.ok(disclosure.includes(`<p>${remainder}</p>`));
  assert.ok(!pilot.html.includes(removedHeading));
  assert.ok(!pilot.html.includes(removedSentence));
  const pricing = pilot.html.match(/<section[^>]*aria-label="Koszty i warunki najmu"[^>]*>[^]*?<\/section>/)?.[0];
  assert.ok(pricing);
  assert.ok(pilot.html.indexOf(pricing) < pilot.html.indexOf('aria-label="Zdjęcia nieruchomości"'));
  const pricingMarkup = pricing.replaceAll("<!-- -->", "");
  assert.match(pricingMarkup, /Czynsz najmu[^]*3\s250\s+zł[^]*\+ 520\s+zł opłat adm\./);
  assert.match(pricingMarkup, /Razem: [^]*3\s770\s+zł\/mies\.[^]*\+ prąd wg zużycia/);
  assert.match(pricingMarkup, /Prowizja dla najemcy[^]*0\s+zł[^]*Bez prowizji/);
  assert.match(pricingMarkup, /Pakiet właściciela[^]*<a href="\/pl\/najem-split">Najem Split <span aria-hidden="true">→<\/span><\/a>/);
  assert.match(pricingMarkup, /Kwoty i warunki z ostatniej oferty\./);
  assert.doesNotMatch(pilot.html, /Zobacz spacer wideo|href="#spacer-wideo"/);
  assert.match(pilot.html, /<dt>Opłaty administracyjne<\/dt><dd>520 zł \/ mies\.<\/dd>/);
  assert.ok(publicImageSources(pilot.html).includes(catalogPhotoUrl));
  assert.ok(pilot.html.includes(`href="https://www.youtube.com/watch?v=${existingVideo}"`));
  const pilotPlan = floorPlanSection(pilot.html);
  assert.match(pilotPlan, /<h2 id="rzut">Plan 2D<\/h2>/);
  assert.match(pilotPlan, /Plan 2D w przygotowaniu\./);
  assert.deepEqual(imageSources(pilotPlan), []);
  assert.ok(pilot.html.indexOf('id="spacer-wideo"') < pilot.html.indexOf(pilotPlan));
  const contact = pilot.html.match(/<section\b[^>]*\sid="kontakt"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(contact);
  assert.match(contact, /Kontakt z agencją/);
  assert.match(contact, /href="tel:\+48453053969"/);
  assert.match(contact, /href="mailto:kontakt@serpakowski.pl"/);
  assert.match(contact, /name="offer_number"[^>]*value="01U-1126"/);

  const otherRented = await page(server, newPath);
  assert.match(otherRented.html, /data-status="rented"[^>]*>Wynajęte</);
  assert.match(otherRented.html, /href="#spacer-wideo">Zobacz spacer wideo<\/a>/);
  assert.ok(otherRented.html.includes(description));
  assert.doesNotMatch(otherRented.html, /Koszty i warunki najmu|Prowizja dla najemcy|Najem Split|Czytaj więcej/);
  assert.match(floorPlanSection(otherRented.html), /<h2 id="rzut">Rzut 2D<\/h2>/);
  assert.doesNotMatch(otherRented.html, /Umowa pośrednictwa|Znalezienie najemców|Najemcy znalezieni w/);
  assert.ok(otherRented.html.includes(removedHeading));
  assert.ok(otherRented.html.includes(removedSentence));
  const available = await page(server, "/pl/oferta/06U-1226");
  assert.match(available.html, /data-status="available"[^>]*>Dostępne</);
  assert.doesNotMatch(available.html, /Najemcy znalezieni w/);
  assert.match(available.html, /Zapytaj o to mieszkanie/);

  const polishHome = await page(server, "/pl");
  const lookups = polishHome.html.match(/<section\b[^>]*aria-labelledby="property-lookup-heading"[^]*?<\/section>/g);
  assert.equal(lookups?.length, 1, "The Polish property lookup appears once.");
  const [lookup] = lookups;
  assert.match(lookup, /<h2\b[^>]*>Masz numer oferty\?<\/h2>/);
  assert.match(lookup, /<button\b[^>]*aria-label="Gdzie znajdę numer oferty\?"[^>]*aria-expanded="false"/);
  assert.match(lookup, /<p\b[^>]*id="property-lookup-help"[^>]*\bhidden=""[^>]*>Numer oferty znajdziesz w naszych ogłoszeniach na OLX lub innych portalach\. Wpisz go tutaj, aby zobaczyć szczegóły oferty, zdjęcia i dostępne materiały\.<\/p>/);
  assert.match(lookup, /<input\b[^>]*\bplaceholder="Np\. 01U-1126"/);
  assert.doesNotMatch(lookup, /DEMO/);
  assert.match(lookup, /<input\b[^>]*\bname="offerNumber"/);
  assert.match(lookup, /<button\b[^>]*>Sprawdź<\/button>/);
  const hero = polishHome.html.match(/<section\b[^>]*id="homepage-hero"[^]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.match(hero, /id="najem-split"[^>]*aria-labelledby="home-split-calculator-title"/);
  assert.ok(polishHome.html.includes(`</header><main>${hero}${lookup}`));
  assert.match(polishHome.html, /<footer\b[^>]*>[^]*?href="#numer-oferty"/);
  assert.match(polishHome.html, /Przetestuj panel właściciela/);
  const widget = polishHome.html.match(/<section\b[^>]*id="strefa-najmu"[^]*?<\/section>/)?.[0];
  assert.ok(widget);
  assert.doesNotMatch(widget, /<details\b[^>]*\bopen\b|Wpłaty bez potwierdzenia/);
  for (const id of ["rental", "payments", "agency", "settlements", "property", "repairs"]) {
    assert.ok(widget.includes(`id="owner-demo-widget-${id}"`), id);
  }
  assert.ok(!polishHome.html.includes(`href="${demoPath}"`));
  assert.doesNotMatch(polishHome.html, /Otwórz pełną wersję demo/);

  for (const language of ["en", "ru"]) {
    const home = await page(server, `/${language}`);
    assert.equal(home.response.status, 200);
    assert.match(home.html, new RegExp(`<html[^>]+lang="${language}"`));
    assert.doesNotMatch(home.html, /Najemcy znalezieni w|Rozliczenia z agencją|Plan 2D/);
    assert.doesNotMatch(home.html, /Masz numer oferty\?|Masz numer oferty z OLX/);
    const offer = await page(server, `/${language}/oferta/${existingOffer}`);
    assert.equal(offer.response.status, 404);
  }
});

test("the public owner demo serves the fixed fictional snapshot without upstream services", async (t) => {
  const server = await startNext(t, { blockUpstream: true });
  const demo = await page(server, `${demoPath}?offerId=${existingOffer}`);
  assert.equal(demo.response.status, 200);
  assert.equal(demo.response.headers.get("set-cookie"), null);
  assert.match(demo.html, /href="\/pl\/oferta\/01U-1126#strefa-wlasciciela">Zakończ demo<\/a>/);

  const content = demo.html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0].replaceAll("<!-- -->", "");
  assert.ok(content);
  assert.match(content, /<h1\b[^>]*>Strefa właściciela - DEMO<\/h1>/);
  assert.match(content, /To jest wersja demonstracyjna\. Wszystkie dane są przykładowe\./);
  assert.match(content, /Mieszkanie demonstracyjne/);
  assert.match(content, /Najemcy znalezieni w 7 dni/);
  for (const section of ["Rozliczenia z agencją", "Dokumenty", "Informacje o najmie", "Raport właściciela", "Statystyki", "Prezentacje", "Aktualizacje", "Zdjęcia dla właściciela"]) {
    assert.ok(content.includes(`data-portal-title="true">${section}</span>`), section);
  }
  const progress = content.match(/<ol\b[^>]*aria-label="Postęp spłaty rat"[^>]*>[\s\S]*?<\/ol>/)?.[0];
  assert.ok(progress);
  assert.deepEqual([...progress.matchAll(/data-state="([^"]+)"/g)].map(([, state]) => state), ["paid", "paid", ...Array(10).fill("pending")]);
  assert.match(content, /Wyświetlenia ogłoszeń<\/dt><dd>480<span[^>]*>Przykładowe źródło: OLX<\/span><\/dd>/);
  assert.match(content, /Zapytania<\/dt><dd>18<\/dd>/);
  assert.match(content, /Umówione prezentacje<\/dt><dd>6<\/dd>/);
  assert.match(content, /Odbyte prezentacje<\/dt><dd>5<\/dd>/);
  const viewings = content.match(/<details id="owner-demo-viewings"[^>]*>[\s\S]*?<\/details>/)?.[0];
  assert.ok(viewings);
  assert.equal([...viewings.matchAll(/>Odbyta<\/span>/g)].length, 5);
  assert.equal([...viewings.matchAll(/>Odwołana<\/span>/g)].length, 1);
  const updateTimes = [...content.matchAll(/<time datetime="(2026-\d{2}-\d{2}T\d{2}:\d{2})"/gi)].map(([, timestamp]) => timestamp);
  assert.equal(updateTimes.length, 16);
  assert.deepEqual(updateTimes, [...updateTimes].sort().reverse());
  assert.doesNotMatch(content, /01U-1126|Pieskowa Skała|drive\.google\.com|cdn\.sanity\.io/);
  assert.deepEqual(server.upstreamRequests(), []);
});

test("catalog outages hide property pages and preserve the Polish homepage video lookup", async (t) => {
  const server = await startNext(t, { catalog: null });
  const unavailable = await page(server, existingPath);
  assert.equal(unavailable.response.status, 404);
  assert.doesNotMatch(unavailable.html, /Mock Google error|mock-google-access-token|fictional-property-catalog-sheet/);
  const request = (offerNumber) => server.request("/api/property-video", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ offerNumber }),
  });
  for (const identifier of ["01U-1126", "01U/1126", " 01u/1126 "]) {
    const existing = await request(identifier);
    assert.equal(existing.status, 200, identifier);
    assert.deepEqual(await existing.json(), { youtubeVideoId: existingVideo });
  }
  for (const invalid of ["01U_1126", "01U--1126", "01U/11260", "01 U-1126", "01ſ-1126", "pl/oferta/01U-1126"]) {
    const response = await request(invalid);
    assert.equal(response.status, 400, invalid);
    assert.deepEqual(await response.json(), { error: "invalid_offer_number" });
  }
  const newCatalogOffer = await request(newOffer);
  assert.equal(newCatalogOffer.status, 404);
  assert.deepEqual(await newCatalogOffer.json(), { error: "offer_not_found" });
});

test("the pilot page renders independent published galleries across the existing owner PIN boundary", async (t) => {
  const publicPhotos = [firstPublicPhoto, secondPublicPhoto];
  const ownerPhotos = [firstOwnerPhoto, secondOwnerPhoto];
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{ propertyIdentifier: "01U/1126", publicPhotos, ownerPhotos }],
    rental: rentalWorkbook({ offerId: existingOffer, otherOffer: newOffer, ownerPhotos: true }),
  });

  const otherProperty = await page(server, newPath);
  assert.equal(otherProperty.response.status, 200);
  assert.deepEqual(publicImageSources(otherProperty.html), []);
  assert.deepEqual(server.sanityQueries(), []);

  const signedOut = await page(server, existingPath);
  assert.equal(signedOut.response.status, 200);
  assertPrivate(signedOut.response);
  assert.match(signedOut.html, /name="pin"/);
  assertSanityImages(publicImageSources(signedOut.html), publicPhotos);
  assert.deepEqual(ownerImageSources(signedOut.html), []);
  assert.ok(ownerPhotos.every(({ assetUrl }) => !signedOut.html.includes(assetUrl)));
  assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);

  const login = await signIn(server, existingPath, signedOut.html, mockPin);
  const session = login.headers.get("set-cookie");
  assert.ok(session?.startsWith("owner_session=sheet."));
  const cookie = session.split(";")[0];
  const signedIn = await page(server, existingPath, cookie);
  assertPrivate(signedIn.response);
  assertSanityImages(publicImageSources(signedIn.html), publicPhotos);
  assertSanityImages(ownerImageSources(signedIn.html), ownerPhotos);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos", "ownerPhotos"]);

  const signedOutAgain = await page(server, existingPath);
  assert.deepEqual(ownerImageSources(signedOutAgain.html), []);
  assert.ok(ownerPhotos.every(({ assetUrl }) => !signedOutAgain.html.includes(assetUrl)));

  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos, ownerPhotos }]);
  const cached = await page(server, existingPath);
  assertSanityImages(publicImageSources(cached.html), publicPhotos);
  server.expireDataCache();
  for (let attempt = 0; attempt < 30 && server.sanityQueries().length < 4; attempt++) {
    await page(server, existingPath, cookie);
    await delay(50);
  }
  assert.deepEqual(server.sanityQueries().slice(2).sort(), ["ownerPhotos", "publicPhotos"]);
  const migrated = await page(server, existingPath, cookie);
  assertSanityImages(publicImageSources(migrated.html), publicPhotos);
  assertSanityImages(ownerImageSources(migrated.html), ownerPhotos);

  const reorderedPublic = [secondPublicPhoto, firstPublicPhoto];
  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos: reorderedPublic, ownerPhotos }]);
  server.expireDataCache();
  for (let attempt = 0; attempt < 30; attempt++) {
    const refreshed = await page(server, existingPath);
    if (publicImageSources(refreshed.html)[0]?.startsWith(secondPublicPhoto.assetUrl)) break;
    await delay(50);
  }
  const refreshed = await page(server, existingPath, cookie);
  assertSanityImages(publicImageSources(refreshed.html), reorderedPublic);
  assertSanityImages(ownerImageSources(refreshed.html), ownerPhotos);
});

for (const [description, publicPhotos, expectedSources] of [
  ["an upstream HTTP failure", "http-error", [catalogPhotoUrl]],
  ["a network failure", "network-error", [catalogPhotoUrl]],
  ["only invalid references", [{ assetUrl: null }, { assetUrl: "https://example.com/image.jpg" }], [catalogPhotoUrl]],
  ["an explicitly empty array", [], []],
  ["an unset field on a published document", null, []],
]) {
  test(`the pilot public gallery handles ${description}`, async (t) => {
    const server = await startNext(t, {
      catalog: catalogWithPilotPhoto(),
      sanity: [{ propertyIdentifier: existingOffer, publicPhotos, ownerPhotos: [firstOwnerPhoto] }],
    });
    const signedOut = await page(server, existingPath);
    assert.equal(signedOut.response.status, 200);
    assert.deepEqual(publicImageSources(signedOut.html), expectedSources);
    assert.deepEqual(ownerImageSources(signedOut.html), []);
    assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);
  });
}

test("the pilot galleries fall back when no matching document or equivalent duplicates exist", async (t) => {
  for (const sanity of [
    [{ propertyIdentifier: newOffer, publicPhotos: [firstPublicPhoto], ownerPhotos: [firstOwnerPhoto] }],
    [
      { propertyIdentifier: "01U/1126", publicPhotos: [firstPublicPhoto], ownerPhotos: [firstOwnerPhoto] },
      { propertyIdentifier: existingOffer, publicPhotos: [secondPublicPhoto], ownerPhotos: [secondOwnerPhoto] },
    ],
  ]) {
    const server = await startNext(t, {
      catalog: catalogWithPilotPhoto(),
      sanity,
      rental: rentalWorkbook({ offerId: existingOffer, otherOffer: newOffer, ownerPhotos: true }),
    });
    const signedOut = await page(server, existingPath);
    const login = await signIn(server, existingPath, signedOut.html, mockPin);
    const session = login.headers.get("set-cookie");
    assert.ok(session?.startsWith("owner_session=sheet."));
    const signedIn = await page(server, existingPath, session.split(";")[0]);
    assert.deepEqual(publicImageSources(signedIn.html), [catalogPhotoUrl]);
    assert.deepEqual(ownerImageSources(signedIn.html), []);
    assert.deepEqual(server.sanityQueries(), ["publicPhotos", "ownerPhotos"]);
  }
});

test("the published empty public gallery survives a failed cache refresh", async (t) => {
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{ propertyIdentifier: existingOffer, publicPhotos: [] }],
  });
  assert.deepEqual(publicImageSources((await page(server, existingPath)).html), []);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);

  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos: "http-error" }]);
  server.expireDataCache();
  assert.deepEqual(publicImageSources((await page(server, existingPath)).html), []);
  for (let attempt = 0; attempt < 30 && server.sanityQueries().length < 2; attempt++) await delay(50);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos", "publicPhotos"]);

  const afterFailedRefresh = await page(server, existingPath);
  assert.equal(afterFailedRefresh.response.status, 200);
  assert.deepEqual(publicImageSources(afterFailedRefresh.html), []);
});

test("the default empty pilot owner gallery leaves stored assets and the public gallery alone", async (t) => {
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{
      propertyIdentifier: existingOffer,
      publicPhotos: [firstPublicPhoto, { assetUrl: null }],
      ownerPhotos: [firstOwnerPhoto],
    }],
  });
  const signedOut = await page(server, existingPath);
  const login = await signIn(server, existingPath, signedOut.html, mockPin);
  const session = login.headers.get("set-cookie");
  assert.ok(session?.startsWith("owner_session=sheet."));
  const signedIn = await page(server, existingPath, session.split(";")[0]);
  assertSanityImages(publicImageSources(signedIn.html), [firstPublicPhoto]);
  assert.deepEqual(ownerImageSources(signedIn.html), []);
  assert.match(signedIn.html, /Zdjęcia dla właściciela/);
  assert.ok(!signedIn.html.includes(firstOwnerPhoto.assetUrl));
  assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);
});
