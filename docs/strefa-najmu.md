# Obsługa Strefy najmu

Strefa właściciela i Strefa najemcy działają na polskiej karcie nieruchomości. Dla pilota jest to oferta `01U-1126`. Strefa najmu jest bezpłatna dla klientów. Agencja przygotowuje dane najmu, dokumenty i uprawnienia do udostępnienia kontaktów. Warunki dodatkowych usług uzgadnia odrębnie. Poniższe przykłady są fikcyjne i służą wyłącznie do odczytu schematu oraz testów lokalnych. [Oferta 01U-1126](https://www.serpakowski.pl/pl/oferta/01U-1126)

## Przygotowanie arkusza i środowiska

1. Utwórz oddzielny, prywatny plik Arkuszy Google na potrzeby Strefy najmu. Ustaw dostęp ogólny **Ograniczony**, wyłącz publikowanie w internecie i przyznaj dostęp wyłącznie osobom z agencji obsługującym najem. Zachowaj istniejący plik katalogu i raportów właściciela wraz z uprawnieniami jego konta odczytu.
2. W zatwierdzonym projekcie Google Cloud włącz Google Sheets API. Utwórz dedykowane konto usługi bez ról w projekcie. Udostępnij temu kontu jako edytorowi wyłącznie plik Strefy najmu. Utwórz klucz JSON i przechowuj go poza repozytorium. Aplikacja używa zakresu OAuth `https://www.googleapis.com/auth/spreadsheets`. Dostęp do plików ograniczają uprawnienia konta usługi. [Dokumentacja Google Sheets API](https://developers.google.com/workspace/sheets/api/scopes)
3. Utwórz dziewięć zakładek opisanych niżej i wklej same nagłówki do pierwszego wiersza odpowiedniej zakładki. Zachowaj kolejność kolumn. Daty, sygnatury czasowe, identyfikatory, numery telefonów i skróty PIN zapisz jako zwykły tekst. Dla kwot użyj liczb o maksymalnie dwóch miejscach po przecinku.
4. W projekcie `serpak-site` na Vercel uzupełnij serwerowe zmienne wyłącznie dla środowiska **Production**. Nowe wartości staną się dostępne przy kolejnym wdrożeniu w istniejącym procesie GitHub. Poczekaj z aktywacją wiersza do czasu, gdy na produkcji działa sprawdzona wersja portalu. [Zmienne środowiskowe Vercel](https://vercel.com/docs/environment-variables)

| Zmienna | Ustawienie |
| --- | --- |
| `RENTAL_SHEET_ID` | Identyfikator prywatnego pliku Strefy najmu. Skopiuj fragment adresu pomiędzy `/d/` i `/edit`. |
| `RENTAL_GOOGLE_CREDENTIALS` | Sekret z treścią pliku JSON dedykowanego konta usługi. Zachowaj znaki ucieczki w wartości `private_key`. |
| `RENTAL_FORMSPREE_ID` | Opcjonalne powiadomienia z istniejącego formularza. Ustaw `xwvyennd` po potwierdzeniu przez agencję, że formularz przyjmuje wywołania serwerowe, odbiorcami są wyłącznie upoważnione osoby z agencji, a automatyczne odpowiedzi i dodatkowe przekierowania są wyłączone. Bez tej zmiennej zgłoszenia trafiają do kolejki w arkuszu. |

Zachowaj bieżące wartości `OWNER_SESSION_SECRET`, `OWNER_PIN_01U_1126`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` i ewentualnego `OWNER_DRIVE_FOLDER_01U_1126`. Pozostaw konfigurację raportów i katalogu w dotychczasowym środowisku. Przechowuj sekrety w ustawieniach serwerowych Vercel lub w zatwierdzonym menedżerze haseł. Nazwy zmiennych portalu mają pozostać bez prefiksu `NEXT_PUBLIC_`.

## Struktura pliku Strefy najmu

W nowych wierszach stosuj numer oferty w formacie `01U-1126`. Obsługiwany jest dotychczasowy odpowiednik z ukośnikiem przy odczycie danych. Identyfikatory najmu i rekordów są trwałe, rozróżniają wielkość liter i mają od 1 do 64 znaków. Zacznij od litery ASCII lub cyfry. Dozwolone znaki to litery ASCII, cyfry, `_` i `-`. Używaj `owner` dla właściciela i `tenant` dla najemcy. Dla przełączników wpisuj `TRUE` lub `FALSE`. Daty zapisuj jako `YYYY-MM-DD`, czasy zdarzeń jako ISO 8601 w UTC. Zapisuj każdy wiersz w zakładce zdarzeń na końcu. Zachowaj kolejność i pełną historię wierszy w zakładkach zdarzeń.

### Tenancies

```tsv
propertyId	tenancyId	status	portalEnabled	startsOn	endsOn	rentPln	adminFeePln	depositPln	paymentDeadline	paymentInstructions	tenantDriveFolderUrl	tenantPinHash	showOwnerPhotos
99Z-0000	przyklad-2027	draft	FALSE	2027-01-01	2027-12-31	2500	400	2500	Do 10. dnia miesiąca				FALSE
```

Wiersz określa okres najmu. `status` przyjmuje `draft`, `active` lub `ended`. Agencja uzupełnia znane kwoty, daty i termin wynikające z uzgodnień. Pole instrukcji płatności jest opcjonalne. Wpisuj do niego rachunek lub tytuł przelewu wyłącznie wtedy, gdy agencja zatwierdziła ich udostępnienie obu stronom. `tenantDriveFolderUrl` ustaw zgodnie z instrukcją dokumentów. `tenantPinHash` zawiera skrót z narzędzia opisanego poniżej. `showOwnerPhotos` pozwala sterować wyświetlaniem istniejących zdjęć właściciela. W pilocie ustaw `FALSE`, aby pozostawić pustą sekcję. Opublikowane zdjęcia na publicznej stronie są zarządzane osobno.

### TenancyContacts

```tsv
propertyId	tenancyId	role	name	phone	shared
99Z-0000	przyklad-2027	owner	Przykładowy Właściciel	+48000000000	TRUE
99Z-0000	przyklad-2027	tenant	Przykładowy Najemca	+48000000001	TRUE
```

Dodaj osobny wiersz dla każdej osoby. `shared=TRUE` oznacza zgodę na pokazanie drugiej stronie nazwiska i telefonu. Używaj formatu telefonu z prefiksem kraju i ustaw kolumnę jako zwykły tekst. Aby cofnąć udostępnienie, wpisz `FALSE`. Arkusz obejmuje jedynie imiona i nazwiska oraz numery telefonów dopuszczone przez agencję do obsługi portalu.

### Payments

```tsv
propertyId	tenancyId	paymentId	description	category	dueOn	amountPln
99Z-0000	przyklad-2027	czynsz-2027-01	Czynsz za styczeń 2027	rent	2027-01-10	2500
```

Dodaj osobny wiersz dla każdej pozycji harmonogramu. Dobierz jej datę i kwotę do danej umowy. Kody kategorii to `rent`, `administrative`, `deposit` i `other`. `paymentId` jest stały w obrębie najmu. Uzgodnione zmiany kwot lub dat wprowadza agencja w tej zakładce. Zachowaj identyfikator, jeśli pozycja nadal dotyczy tej samej należności.

### PaymentEvents

```tsv
eventId	propertyId	tenancyId	paymentId	role	action	at	reason
przyklad-zdarzenie-1	99Z-0000	przyklad-2027	czynsz-2027-01	tenant	declare	2027-01-09T12:30:00.000Z
przyklad-korekta-1	99Z-0000	przyklad-2027	czynsz-2027-01	agency	clear-declaration	2027-01-09T13:00:00.000Z	Zgłoszenie przypisano omyłkowo.
```

Aplikacja zapisuje `declare` po deklaracji najemcy i `confirm` po potwierdzeniu wpływu przez właściciela. Przy błędnym zdarzeniu dopisz wiersz z nowym `eventId`, właściwymi `propertyId`, `tenancyId` i `paymentId`, rolą `agency`, bieżącym czasem UTC oraz krótkim powodem. Użyj `clear-declaration` dla deklaracji najemcy i `clear-confirmation` dla potwierdzenia właściciela. Każda korekta dotyczy wyłącznie swojego rodzaju zdarzenia. Wcześniejsze wiersze zachowaj do wglądu agencji.

### Renewals

```tsv
eventId	propertyId	tenancyId	role	action	at
przyklad-przedluzenie-1	99Z-0000	przyklad-2027	tenant	interest	2027-10-10T10:00:00.000Z
```

Aplikacja dopisuje `interest` lub `withdraw`. Właściciel widzi aktualne zainteresowanie w swojej strefie. Zamówienia usług agencja obsługuje poprzez odrębne prywatne zgłoszenia.

### Repairs

```tsv
eventId	propertyId	tenancyId	issueId	role	action	at	title	description
przyklad-usterka-1	99Z-0000	przyklad-2027	usterka-1	tenant	create	2027-02-01T10:30:00.000Z	Poluzowana klamka	Klamka jest luźna przy otwieraniu drzwi.
```

Aplikacja dopisuje `create`, `resolve` i `reopen`. Obie strony widzą dziennik dla bieżącego najmu. Tytuł może mieć 120 znaków, a opis 1200. Prywatne prośby o organizację naprawy trafiają do `ServiceRequests`.

### Services

```tsv
propertyId	role	serviceId	enabled	order	pricePln	priceNote	partner	quotation	discountPercent
99Z-0000	owner	tour-3d	TRUE	90	450	Cena uzgodniona w indywidualnej ofercie.	FALSE	FALSE
99Z-0000	tenant	cleaning	FALSE	20			TRUE
```

Pusta zakładka stosuje zatwierdzony katalog domyślny. Wprowadź najwyżej jeden wiersz dla każdej kombinacji `propertyId`, `role` i `serviceId`, aby zmienić indywidualną ofertę. `enabled=FALSE` ukrywa usługę w katalogu i w formularzu. Mniejsza liczba całkowita w `order` oznacza wcześniejszą pozycję. Domyślna kolejność korzysta z wartości `10, 20, 30, ...`. Pole `pricePln` przyjmuje uzgodnioną kwotę brutto. Ustaw `quotation=TRUE`, by przywrócić etykietę „Wycena indywidualna”, i pozostaw kwotę pustą. `discountPercent` można podać jako liczbę całkowitą od 0 do 100 z uzgodnioną ceną końcową w `pricePln`. `priceNote` służy do objaśnienia indywidualnych warunków i udokumentowanych rabatów. `partner=TRUE` dodaje oznaczenie partnera. Naprawy, sprzątanie i ubezpieczenia mają obowiązkowe oznaczenie partnera w obu rolach.

| Właściciel | Najemca |
| --- | --- |
| `assistant`, `repairs`, `cleaning`, `owner-insurance`, `annex`, `renewal`, `handover`, `find-tenant`, `tour-3d`, `plan-2d` | `repairs`, `cleaning`, `tenant-insurance`, `find-home` |

Pilotaż `01U-1126` domyślnie pokazuje właścicielowi spacer 3D za 500 zł brutto i indywidualną ofertę rzutu 2D za 0 zł. Publiczna oferta rzutu przewiduje wycenę indywidualną. Oferta pilota pokazuje potwierdzoną cenę końcową z objaśnieniem indywidualnych warunków. Rabat przy ponownym wynajmie rozlicz zgodnie z obowiązującą umową pośrednictwa i jej harmonogramem. Ewentualną uzgodnioną kwotę wpisz jako indywidualną cenę dla `find-tenant`.

### ServiceRequests

```tsv
eventId	propertyId	tenancyId	requestId	role	action	at	serviceId	serviceTitle	description
przyklad-zapytanie-1	99Z-0000	przyklad-2027	zapytanie-1	owner	accept	2027-10-10T10:30:00.000Z	renewal	Przedłużenie umowy najmu	Proszę o kontakt w sprawie uzgodnionego terminu.
```

To prywatna kolejka agencji. `accept` oznacza zapisane zgłoszenie. Identyfikator `requestId` łączy je z ewentualnym `notified` lub `notification-failed`. Obsługuj raz każdy identyfikator `requestId`. Monitoruj tę zakładkę także przy włączonym Formspree. Gdy stan powiadomienia jest nieznany lub jego wysyłka nie powiodła się, zgłoszenie należy sprawdzić w kolejce i obsłużyć w agencji na podstawie zapisanej treści. Kontakty wykorzystuj ze źródeł dopuszczonych do tego celu.

Opis może mieć 1200 znaków. Gdy klient widzi komunikat o niepewnym zapisie, może ponowić próbę przez ten sam otwarty formularz. Aplikacja użyje tego samego identyfikatora i sprawdzi, czy zapis już istnieje. Przy niejednoznacznym wyniku zapisu rezerwacja identyfikatora w Redis wygasa po siedmiu dniach. Agencja sprawdza wtedy kolejkę przed ponownym przyjęciem zgłoszenia.

### AgencySettlements

```tsv
settlementId	propertyId	agreementId	description	installment	dueOn	amountPln	status	receivedOn	note	recipient	bankAccount	transferReference
przyklad-rata-01	99Z-0000	umowa-fikcyjna	Prowizja za pośrednictwo — rata 1/12	1/12	2027-01-15	300	paid	2027-01-14	Potwierdzono otrzymanie raty.
przyklad-usluga-01	99Z-0000		Wirtualny spacer 3D		2027-02-02	500	pending
```

Każdy wiersz opisuje jedno uzgodnione rozliczenie właściciela z SERPAKOWSKI. Właściciel widzi tylko pozycje przypisane do jego nieruchomości i ma dostęp wyłącznie do odczytu. Historia pozostaje dostępna po zmianie najemcy. Agencja określa, które pozycje należą do osoby uprawnionej do strefy właściciela danej nieruchomości. `Payments` i `PaymentEvents` służą wyłącznie do rozliczeń czynszu i pozostałych zobowiązań między najemcą a właścicielem.

1. Dla każdej raty dodaj jeden wiersz ze stałym, unikalnym `settlementId` dla danej nieruchomości. Wpisz `agreementId`, gdy rozliczenie jest przypisane do umowy z agencją. W `installment` wpisz numer raty, na przykład `1` lub `1/12`. Zapisz tę kolumnę jako zwykły tekst, aby Arkusze Google zachowały zapis z ukośnikiem.
2. Dla jednorazowego rozliczenia dodaj jeden wiersz, pozostawiając puste `installment`. Podaj uzgodniony opis, kwotę PLN i termin w formacie `YYYY-MM-DD`. Zgłoszenie zainteresowania usługą trafia do kolejki i nie tworzy pozycji rozliczenia.
3. W `status` wpisz `pending` dla oczekującej płatności i pozostaw puste `receivedOn`. Portal wyświetla „Oczekuje na płatność” do dnia terminu włącznie, a później „Termin płatności minął”. Agencja po potwierdzeniu rzeczywistego wpływu wpisuje `paid` i uzupełnia znaną datę wpływu w `receivedOn`, bez użycia przyszłej daty. Portal pokazuje „Opłacono”.
4. Przy korekcie zmień istniejący wiersz i zachowaj `settlementId`. W razie cofnięcia potwierdzenia ustaw `status=pending` i wyczyść `receivedOn`. Zmiany w arkuszu są widoczne przy kolejnym odczycie. Dopisek `note` jest widoczny właścicielowi.
5. Jeśli instrukcje zostały zatwierdzone dla danej pozycji, wpisz `recipient` dla odbiorcy, `bankAccount` dla numeru rachunku i `transferReference` dla tytułu przelewu. Zapisz numer rachunku jako zwykły tekst w formacie polskiego NRB lub IBAN. Pozostaw pola bez wartości dla pozycji bez zatwierdzonych instrukcji.

Nagłówki bez wierszy rozliczeń dają komunikat „Brak rozliczeń do wyświetlenia.” Najbliższa płatność obejmuje pozycje oczekujące z datą od dziś. Kwota pozostała do zapłaty obejmuje również pozycje po terminie. Zestawienie dotyczy wpisów administratora w Arkuszach Google.

## Generator skrótu PIN najemcy

**Konfiguracja jednorazowa.** W menedżerze haseł wygeneruj i zachowaj oddzielny losowy klucz o długości 64 znaków szesnastkowych (32 losowe bajty zapisane jako HEX). W Vercel otwórz **serpak-site → Settings → Environment Variables**. Dodaj `RENTAL_PIN_ADMIN_KEY` jako zmienną **Sensitive** tylko dla **Production** i zapisz ją. Poczekaj na kolejne wdrożenie produkcyjne ze zmienną. Nie odczytuj ani nie zmieniaj `OWNER_SESSION_SECRET` lub PIN-u właściciela.

1. Na zaufanym urządzeniu otwórz bezpośrednio [generator skrótu PIN](https://www.serpakowski.pl/pl/admin/pin-najemcy). Wpisz **Numer oferty** z łącznikiem oraz **Identyfikator najmu** dokładnie tak jak w wierszu `Tenancies`. Zachowaj wielkość liter.
2. Wpisz losowy sześciocyfrowy **PIN najemcy**, różny od PIN-u właściciela, oraz **Klucz administratora**. Wybierz **Wygeneruj skrót PIN**. Oba pola zostaną wyczyszczone.
3. Wybierz **Kopiuj skrót**. Sprawdź oba identyfikatory i wklej tylko 64-znakowy skrót jako zwykły tekst do kolumny `tenantPinHash` w tym wierszu. Zamknij generator. PIN przekaż najemcy osobnym, zatwierdzonym kanałem. Nie wpisuj PIN-u ani klucza do arkusza.

Generator nie zapisuje danych w arkuszu ani nie aktywuje najmu. Wymaga klucza administratora, dotychczasowego sekretu sesji, skonfigurowanego PIN-u właściciela dla danej oferty i działającego Upstash Redis. Limit w ciągu 15 minut wynosi 5 prób z jednego adresu i 30 łącznie, wliczając udane próby.

## PIN, dokumenty i uruchomienie

1. Przygotuj wiersz `Tenancies` w statusie `draft` z `portalEnabled=FALSE`. Nadaj nowy niepowtarzalny `tenancyId` dla tego okresu. Skonfiguruj warunki, udostępniane kontakty, harmonogram i indywidualne usługi, używając rzeczywistych uzgodnień.
2. Użyj [generatora skrótu PIN najemcy](#generator-skrótu-pin-najemcy) i ręcznie uzupełnij `tenantPinHash` dla przygotowanego najmu.
3. W Google Drive udostępnij właścicielowi i najemcy oddzielne foldery. Ustaw `Dostęp ogólny → Ograniczony`, a indywidualne konta Google uprawnionych osób dodaj jako przeglądających. Zachowaj istniejący adres folderu właściciela z `OWNER_DRIVE_FOLDER_01U_1126`. Adres folderu najemcy w formacie `https://drive.google.com/drive/folders/IDENTYFIKATOR` wprowadź do `tenantDriveFolderUrl` właściwego najmu. Google Drive sam sprawdza uprawnienia do plików. [Udostępnianie plików w Google Drive](https://support.google.com/drive/answer/2494822)
4. Po przypisaniu gotowego wdrożenia do domeny, sprawdzeniu uprawnień Drive i zatwierdzeniu danych ustaw `status=active` i `portalEnabled=TRUE`. Tylko jeden najem dla danej nieruchomości może być aktywny. Jeżeli skonfigurowano datę końca, dostęp kończy się po tej dacie według czasu warszawskiego. Bieżące ustawienia są odczytywane przy kolejnych żądaniach. Zmiany w arkuszu wchodzą w życie bez wdrożenia.

## Zakończenie lub zmiana najmu

1. Zmień `status` starego najmu na `ended` i ustaw `portalEnabled=FALSE`. Zachowaj jego wiersze jako historię. Przy zmianie PIN-u w trakcie tego samego najmu zapisz nowy skrót, aby unieważnić poprzednią sesję najemcy.
2. Usuń uprawnienia dotychczasowych najemców bezpośrednio w Google Drive. Cofnięcie dostępu w portalu nie zmienia uprawnień do zapisanych wcześniej linków. Sprawdź również udostępnienia poszczególnych dokumentów i folderów nadrzędnych.
3. Dla nowego okresu utwórz nowy `tenancyId`, nowy PIN i niezależny folder. Dodaj wyłącznie właściwe dla tego okresu warunki, kontakty i płatności. Przejrzyj indywidualną ofertę usług dla nieruchomości i aktywuj nowy najem po zakończeniu konfiguracji poprzedniego.

## Sprawdzenie na produkcji bez zapisu fikcyjnych danych

1. Otwórz polską kartę pilota w prywatnym oknie na telefonie i komputerze. Potwierdź dostęp do publicznego opisu, zdjęć, spaceru i formularza. Przed zalogowaniem sprawdź, czy widoczne są wyłącznie dane publiczne. Otwórz też inną ofertę i publiczne wersje EN oraz RU.
2. Zaloguj się jako właściciel w jednym profilu przeglądarki, a jako najemca w drugim. Porównaj informację o najmie, kontakty do drugiej strony, harmonogram, stan przedłużenia i usterki z bieżącą konfiguracją. Potwierdź, że przyciski płatności odpowiadają rolom. Sprawdź katalog właściciela, katalog najemcy oraz otwieranie formularza z wybraną usługą bez wysyłania zgłoszenia. Na pilocie sprawdź pustą sekcję zdjęć właściciela, cenę 3D i indywidualną ofertę 2D.
3. W sesji właściciela sprawdź **Rozliczenia z agencją**. Porównaj stan pusty albo rzeczywiste raty i pozycje jednorazowe z `AgencySettlements`. Sprawdź sumy wyłącznie dla tej zakładki, termin najbliższej płatności, historię wpływów i brak przycisków potwierdzania. W sesji najemcy i po wylogowaniu sekcja i jej dane mają być niedostępne.
4. Otwórz odnośnik **Otwórz dokumenty** w każdej sesji, korzystając z odpowiedniego konta Google. Potwierdź, że każde konto ma dostęp tylko do swojego folderu. Wyloguj się i odśwież stronę. Sprawdź, czy prywatne informacje zostały ukryte.
5. Pierwszą rzeczywistą deklarację płatności, usterkę, decyzję o przedłużeniu lub zapytanie o usługę potwierdź na podstawie właściwego wpisu w arkuszu. W przypadku rzeczywistego zgłoszenia dodatkowo zweryfikuj, że powiadomienie, o ile skonfigurowano Formspree, dotarło wyłącznie do agencji.
