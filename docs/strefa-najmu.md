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
propertyId	tenancyId	status	portalEnabled	startsOn	endsOn	rentPln	adminFeePln	depositPln	paymentDeadline	paymentInstructions	tenantDriveFolderUrl	tenantPinHash	showOwnerPhotos	tenantPhotoArchiveUrl	tenantRentalAgreementUrl
99Z-0000	przyklad-2027	draft	FALSE	2027-01-01	2027-12-31	2500	400	2500	Do 10. dnia miesiąca				FALSE
```

Wiersz określa okres najmu. `status` przyjmuje `draft`, `active` lub `ended`. Agencja uzupełnia znane kwoty, daty i termin wynikające z uzgodnień. Pole instrukcji płatności jest opcjonalne. Wpisuj do niego rachunek lub tytuł przelewu wyłącznie wtedy, gdy agencja zatwierdziła ich udostępnienie obu stronom. Zachowaj kolumnę `tenantDriveFolderUrl` i jej dotychczasowe wartości. Portal nie wyświetla już przycisku folderu najemcy. `tenantPinHash` zawiera skrót z narzędzia opisanego poniżej. `showOwnerPhotos` pozwala sterować wyświetlaniem istniejących zdjęć właściciela. W pilocie `FALSE` ukrywa galerię. Istniejący skrót do archiwum właściciela zależy od konfiguracji folderu Drive. Opublikowane zdjęcia na publicznej stronie są zarządzane osobno.

### TenancyContacts

```tsv
propertyId	tenancyId	role	name	phone	shared	email
99Z-0000	przyklad-2027	owner	Przykładowy Właściciel	+48000000000	TRUE
99Z-0000	przyklad-2027	tenant	Przykładowy Najemca	+48000000001	TRUE
```

Dodaj osobny wiersz dla każdej osoby. Przy `shared=TRUE` właściciel widzi dane wszystkich udostępnionych najemców (`tenant`), a najemca dane właściciela (`owner`) dla tej samej nieruchomości i tego samego najmu. Imię i nazwisko oraz numer telefonu są wymagane. Zapisz telefon z prefiksem kraju jako zwykły tekst. W polu `email` podaj jeden adres dopuszczony do udostępnienia drugiej stronie. Puste lub błędne pole ukrywa tylko adres e-mail. Wartość `shared=FALSE` ukrywa cały kontakt.

### Dodanie dokumentów i adresów e-mail do istniejącego arkusza

**Poczekaj, aż wersja obsługująca nowe kolumny będzie działać na produkcji.** Dotychczasowe nagłówki `Tenancies` (A–N) i `TenancyContacts` (A–F) nadal działają. Zakładki możesz rozszerzyć niezależnie. Aplikacja sprawdza dokładne nazwy, liczbę i kolejność nagłówków.

1. W `Tenancies` wklej jednocześnie oba nagłówki po `showOwnerPhotos` zgodnie z przykładem powyżej. W O1 wpisz `tenantPhotoArchiveUrl`, a w P1 `tenantRentalAgreementUrl`. Pozostaw kolumny A–N bez zmian.
2. Sprawdź `propertyId` i `tenancyId` w aktywnym wierszu. Dla pilota są to `01U-1126` i `01U-1126-2026-12`. W tym wierszu wklej do kolumny O link do prywatnego pliku z dokumentacją fotograficzną. Komórkę w kolumnie P pozostaw pustą do czasu udostępnienia pliku z umową najmu.
3. Używaj linków w formacie `https://drive.google.com/file/d/IDENTYFIKATOR/view`. Dopuszczalne końcówki to `?usp=sharing`, `?usp=drive_link` i `?usp=drivesdk`. Każdy plik przypisz tylko do jednego najmu. Portal blokuje linki do folderów, skrótów właściciela i plików przypisanych do innych najmów, także zakończonych. Brak lub odrzucenie linku wyłącza odpowiedni przycisk i wyświetla „Dokument w przygotowaniu”.
4. W `TenancyContacts` dodaj w G1 nagłówek `email` po `shared`. Uzupełnij kolumnę G w odpowiednich wierszach właściciela i najemców, zachowując istniejące flagi udostępniania. Zapisuj linki i adresy jako zwykły tekst. Zmiany będą widoczne po odświeżeniu strony bez kolejnego wdrożenia.

**Powrót do starszej wersji przed migracją PROPERTY-RENTAL-07.** Starszy parser odrzuca rozszerzone nagłówki nawet przy pustych wartościach. Przed powrotem zachowaj kopię nowych pól w prywatnym miejscu i przywróć poprzedni układ, usuwając wyłącznie dodane kolumny O–P i G wraz z nagłówkami. Starsza wersja może ponownie pokazać folder z `tenantDriveFolderUrl`.

### Payments

```tsv
propertyId	tenancyId	paymentId	description	category	dueOn	amountPln
99Z-0000	przyklad-2027	czynsz-2027-01	Czynsz za styczeń 2027	rent	2027-01-10	2500
```

Dodaj osobny wiersz dla każdej pozycji harmonogramu. Dobierz jej datę i kwotę do danej umowy. Kody kategorii to `rent`, `administrative`, `deposit` i `other`. `paymentId` jest stały w obrębie najmu. Zachowaj istniejące rekordy i ich identyfikatory. Po rozszerzeniu schematu nowe pozycje zmienne i ich korekty zapisuje portal zgodnie z opisem poniżej.

### PaymentEvents

```tsv
eventId	propertyId	tenancyId	paymentId	role	action	at	reason
przyklad-zdarzenie-1	99Z-0000	przyklad-2027	czynsz-2027-01	tenant	declare	2027-01-09T12:30:00.000Z
przyklad-korekta-1	99Z-0000	przyklad-2027	czynsz-2027-01	agency	clear-declaration	2027-01-09T13:00:00.000Z	Zgłoszenie przypisano omyłkowo.
```

Aplikacja zapisuje `declare` po deklaracji najemcy i `confirm` po potwierdzeniu wpływu przez właściciela. Przy błędnym zdarzeniu dopisz wiersz z nowym `eventId`, właściwymi `propertyId`, `tenancyId` i `paymentId`, rolą `agency`, bieżącym czasem UTC oraz krótkim powodem. Użyj `clear-declaration` dla deklaracji najemcy i `clear-confirmation` dla potwierdzenia właściciela. Każda korekta dotyczy wyłącznie swojego rodzaju zdarzenia. Wcześniejsze wiersze zachowaj do wglądu agencji.

### Opcjonalna migracja PROPERTY-RENTAL-07

**Rozpocznij dopiero po wdrożeniu tej wersji.** Zachowaj prywatną kopię arkusza i sprawdź, czy zakończyły się zapisy. Bez migracji nadal działają dotychczasowe dokumenty, harmonogram, pełne deklaracje i potwierdzenia. Właściciel ma trzy zakładki. Nowe przyciski dokumentów bez przypisanych plików pokazują „Dokument w przygotowaniu”. Nie potrzeba nowych zakładek arkusza, zmiennych środowiska ani uprawnień konta usługi.

Wklej każdą linię nagłówków jednocześnie do wskazanego zakresu w pierwszym wierszu. W razie potrzeby powiększ siatkę arkusza. Zostaw dalsze kolumny puste. Zachowaj wszystkie dotychczasowe wiersze i kolejność kolumn. Nowe kolumny ustaw jako zwykły tekst. Nie rozciągaj na nie formuł. Wiersze finansowe muszą tworzyć ciągłą tabelę, bez pustych wierszy wewnątrz, sum i dopisków pod tabelą.

#### Dokumenty i ustawienia najmu

W `Tenancies` pozostaw A–P. Jeśli masz tylko A–N, dodaj najpierw oba nagłówki O–P opisane wyżej. Wklej w **Q1:U1** poniższy wiersz.

```tsv
ownerRentalAgreementUrl	ownerHandoverProtocolUrl	ownerHandoverPhotosUrl	paymentDay	utilitiesFrom
```

- W aktywnym wierszu danego najmu Q oznacza umowę najmu, R protokół zdawczo-odbiorczy, a S zdjęcia z przekazania lokalu. Przygotuj osobne pliki dla właściciela, zgodne z opisanym wyżej formatem linku Drive. Zachowaj ograniczony dostęp wyłącznie dla właściwych osób. Nie kopiuj adresów z O–P. Portal odrzuca ten sam identyfikator pliku w różnych rolach, najmach lub zbiorach dokumentów. Zmiany widać po odświeżeniu.
- W T wpisz dzień płatności od `1` do `31`. W krótszym miesiącu formularz podpowie ostatni dostępny dzień. W U podaj datę początku rozliczania zużycia wody i energii w formacie `YYYY-MM-DD`. Dla pilota `01U-1126` z okresem od 1 grudnia 2026 do 30 listopada 2027 domyślne wartości to `10` i `2026-11-28`. Dla pozostałych umów puste T pozostawia termin do wpisania, a puste U stosuje datę początku najmu. Ustawienia i dokumenty można dodać niezależnie od zmian finansowych.
- W zakładce **Agencja** pozostają umowa pośrednictwa, harmonogram prowizji i folder właściciela. W **Nieruchomości** znajdziesz dotychczasowe archiwum zdjęć właściciela i usterki bieżącego najmu. Nie przypisuj archiwum ogólnego do S.

#### Opłaty zmienne i wpłaty częściowe

1. W `PaymentEvents` pozostaw A–H, wklej w **I1:J1** poniższy wiersz.

```tsv
amountPln	version
```

2. W `Payments` pozostaw A–G, wklej w **H1:R1** poniższy wiersz.

```tsv
kind	periodFrom	periodTo	documentUrl	reference	changeId	action	at	reason	previousVersion	role
```

3. **Pozostaw nowe pola historycznych wierszy puste.** Po dodaniu obu pełnych nagłówków odśwież obie strefy. Właściciel zobaczy „Dodaj płatność”, a najemca pole kwoty przy zobowiązaniach z dostępnym saldem. Porównaj istniejące kwoty czynszu i rat kaucji, historię wpłat oraz rozliczenia agencji z kopią. Nie dodawaj fikcyjnych danych do arkusza produkcyjnego. Przy jednym rozszerzonym nagłówku pozostaje dotychczasowa obsługa pełnych wpłat. Niepełny zestaw kolumn w pojedynczej zakładce powoduje błąd odczytu.

**Zasady rozliczenia.** Formularz nie tworzy czynszu ani rat kaucji. Dla czynszu okres tytułu przelewu wynika z miesiąca terminu. Wprowadź osobną pozycję dla każdego zobowiązania. Opłaty administracyjne obejmują zaliczki na wodę. Stosuj rzeczywiste rozliczenie zarządcy, bez ponownego naliczania wody i bez kwoty z ogłoszenia. Przy energii wpisz rzeczywiste daty od i do, także dla okresu wielomiesięcznego. Sprawdź sugerowany termin i dostosuj go do dokumentu i umowy. Internet i inne opłaty wymagają odrębnego uzgodnienia stron. Nic nie jest naliczane automatycznie.

Wymagany jest prywatny plik Drive dla opłat administracyjnych, energii oraz każdej dopłaty i nadpłaty. Właściciel odpowiada za właściwy dokument. Ustaw dostęp ogólny **Ograniczony**, przyznaj odczyt wyłącznie upoważnionym osobom, w tym obojgu uprawnionym najemcom, i sprawdź konta oraz uprawnienia odziedziczone. Portal sprawdza adres i znane konflikty plików. Nie sprawdza listy uprawnień w Drive i jej nie zmienia.

- W `Payments` właściciel dopisuje wersje z kategorią `administrative`, `electricity`, `internet` albo `other`. W H `charge` oznacza opłatę, `supplement` dopłatę, a `credit` nadpłatę. I zawiera `YYYY-MM` dla okresu miesięcznego. Dla energii I i J zawierają daty `YYYY-MM-DD` włącznie. K to link do dokumentu, L to numer rozliczenia wymagany przy dopłacie i nadpłacie. Przy nadpłacie F zawiera datę rozliczenia. Kwota jest dodatnia, bez oznaczenia wpłaty, zwrotu lub automatycznego potrącenia.
- Dla tej samej kategorii unikaj pokrywających się okresów. Starsze opłaty miesięczne bez okresu są przypisane do miesiąca terminu. Odrębną dopłatę lub nadpłatę dla danego okresu oznacz własnym numerem i dokumentem. Tytuł przelewu portal wylicza z rodzaju opłaty i okresu.
- C pozostaje stałym identyfikatorem płatności. Każda wersja ma własne M. Dla `create` M jest równe C. W N zapisuje się `create`, `edit` lub `cancel`, w O czas serwera UTC, w P wymagany powód korekty lub anulowania, w Q identyfikator poprzedniej wersji, w R `owner`. Każda wersja zachowuje pełne dane pozycji. Po pierwszej deklaracji lub potwierdzeniu edycja i anulowanie pozostają zablokowane również po korekcie zdarzenia przez agencję.
- W `PaymentEvents` nowe deklaracje i potwierdzenia zawierają w I kwotę pojedynczej operacji w PLN, w J wersję widoczną przy wysłaniu formularza. Kolejna wersja to identyfikator zdarzenia. Wcześniejsze `declare` i `confirm` z pustymi I–J oznaczają pełną kwotę. W korektach agencji pozostaw I–J puste. Cofnięcie deklaracji nie cofa potwierdzonych wpływów. Obie osoby korzystają ze wspólnego dostępu najemcy, który nie identyfikuje autora deklaracji. Każdy przelew należy zgłosić osobno. Właściciel potwierdza tylko otrzymaną część zadeklarowanych kwot. Termin zaległości stosuje się do salda po potwierdzeniach.
- Nie sortuj, nie usuwaj i nie nadpisuj wierszy historii. Podczas pracy portalu unikaj równoległych ręcznych zmian w tabelach finansowych. Blokada w Redis obejmuje operacje aplikacji danego najmu. Przy niepewnym wyniku ponów tę samą operację w tym samym formularzu. Dopóki arkusz nie pokaże ostatniego identyfikatora zapisu, kolejne zapisy finansowe tego najmu są wstrzymane na maksymalnie siedem dni. Przy utrzymującym się problemie agencja sprawdza obie tabele po identyfikatorach nieruchomości, najmu, płatności i operacji oraz porównuje kwoty i czas z dokumentami. Przed ponowieniem po wygaśnięciu blokady potwierdź brak wpisu. Nie dopisuj kopii.

**Ograniczenia wycofania.** Poprzednia wersja aplikacji odrzuca nowe nagłówki. Przed pierwszym nowym zapisem finansowym można zachować prywatną kopię konfiguracji i przywrócić dokładne poprzednie nagłówki oraz szerokości danych, bez zmian historycznych wierszy. Po pierwszej nowej operacji nie wracaj do starego parsera ani kopii sprzed migracji. Utraciłbyś historię lub część kwoty mogłaby zostać uznana za całość. Zachowaj rozszerzony schemat i wszystkie zdarzenia. Ewentualna naprawa wymaga wersji zgodnej z tą historią oraz uzgodnienia sald z agencją.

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

## PIN, dokumenty i uruchomienie

1. Przygotuj wiersz `Tenancies` w statusie `draft` z `portalEnabled=FALSE`. Nadaj nowy niepowtarzalny `tenancyId` dla tego okresu. Skonfiguruj warunki, udostępniane kontakty, harmonogram i indywidualne usługi, używając rzeczywistych uzgodnień.
2. Na zaufanym komputerze w katalogu repozytorium uruchom `node scripts/rental-pin.cjs 01U-1126 TENANCY_ID`, podstawiając właściwy identyfikator najmu. Wprowadź na monitach obecny PIN właściciela, losowo wybrany nowy sześciocyfrowy PIN najemcy i bieżący `OWNER_SESSION_SECRET` dla Production. Wprowadzone cyfry i sekret nie powinny pojawić się na ekranie. Do komórki `tenantPinHash` skopiuj tylko wypisany skrót. PIN najemcy przekaż wyłącznie uprawnionym osobom poprzez zatwierdzony kanał.
3. Sprawdź w Google Drive, czy pliki najemcy mają ustawienie `Dostęp ogólny → Ograniczony` i czy dostęp mają wyłącznie uprawnione konta. Zachowaj istniejące uprawnienia, dokumenty właściciela i adres folderu z `OWNER_DRIVE_FOLDER_01U_1126`. Google Drive niezależnie sprawdza uprawnienia do każdego pliku. [Udostępnianie plików w Google Drive](https://support.google.com/drive/answer/2494822)
4. Po przypisaniu gotowego wdrożenia do domeny, sprawdzeniu uprawnień Drive i zatwierdzeniu danych ustaw `status=active` i `portalEnabled=TRUE`. Tylko jeden najem dla danej nieruchomości może być aktywny. Jeżeli skonfigurowano datę końca, dostęp kończy się po tej dacie według czasu warszawskiego. Bieżące ustawienia są odczytywane przy kolejnych żądaniach. Zmiany w arkuszu wchodzą w życie bez wdrożenia.

## Zakończenie lub zmiana najmu

1. Zmień `status` starego najmu na `ended` i ustaw `portalEnabled=FALSE`. Zachowaj jego wiersze jako historię. Przy zmianie PIN-u w trakcie tego samego najmu zapisz nowy skrót, aby unieważnić poprzednią sesję najemcy.
2. Usuń uprawnienia dotychczasowych najemców bezpośrednio w Google Drive. Cofnięcie dostępu w portalu nie zmienia uprawnień do zapisanych wcześniej linków. Sprawdź również udostępnienia poszczególnych dokumentów i folderów nadrzędnych.
3. Dla nowego okresu utwórz nowy `tenancyId`, nowy PIN i niezależny folder. Dodaj wyłącznie właściwe dla tego okresu warunki, kontakty i płatności. Przejrzyj indywidualną ofertę usług dla nieruchomości i aktywuj nowy najem po zakończeniu konfiguracji poprzedniego.

## Sprawdzenie na produkcji bez zapisu fikcyjnych danych

1. Otwórz polską kartę pilota w prywatnym oknie na telefonie i komputerze. Potwierdź dostęp do publicznego opisu, zdjęć, spaceru i formularza. Przed zalogowaniem sprawdź, czy widoczne są wyłącznie dane publiczne. Otwórz też inną ofertę i publiczne wersje EN oraz RU.
2. Zaloguj się jako właściciel w jednym profilu przeglądarki, a jako najemca w drugim. Porównaj informację o najmie, kontakty do drugiej strony, harmonogram, stan przedłużenia i usterki z bieżącą konfiguracją. Potwierdź, że przyciski płatności odpowiadają rolom. Sprawdź katalog właściciela, katalog najemcy oraz otwieranie formularza z wybraną usługą bez wysyłania zgłoszenia. Na pilocie sprawdź archiwum zdjęć właściciela, cenę 3D i indywidualną ofertę 2D.
3. W sesji właściciela sprawdź **Rozliczenia z agencją**. Porównaj stan pusty albo rzeczywiste raty i pozycje jednorazowe z `AgencySettlements`. Sprawdź sumy wyłącznie dla tej zakładki, termin najbliższej płatności, historię wpływów i brak przycisków potwierdzania. W sesji najemcy i po wylogowaniu sekcja i jej dane mają być niedostępne.
4. W sesji właściciela sprawdź dotychczasowe skróty i przycisk **Otwórz dokumenty**. W sesji najemcy sprawdź **Dokumentacja fotograficzna** i **Umowa najmu**. Każdy dostępny plik powinien otworzyć się w nowej karcie. Sprawdź też odnośniki do telefonu i adresu e-mail oraz podsumowanie wpłat potwierdzonych i najbliższy termin płatności. Wyloguj się i odśwież stronę. Sprawdź, czy prywatne informacje zostały ukryte.
5. Pierwszą rzeczywistą deklarację płatności, usterkę, decyzję o przedłużeniu lub zapytanie o usługę potwierdź na podstawie właściwego wpisu w arkuszu. W przypadku rzeczywistego zgłoszenia dodatkowo zweryfikuj, że powiadomienie, o ile skonfigurowano Formspree, dotarło wyłącznie do agencji.
