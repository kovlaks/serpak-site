import { APARTMENT_PRICE, HOUSE_PRICE, ADVANCE, formatPrice } from "./epc-pricing";

type Locale = "pl" | "ru" | "en";
type TextItem = { title: string; text: string };
type RelatedItem = { label: string; path: string; text: string };
type SourceItem = { label: string; url: string };
type FAQItem = { q: string; a: string };

export type EpcLocaleCopy = {
  hero: { title: string; lead: string; timing: string; timingNote: string; primary: string; secondary: string };
  intro: { heading: string; text: string; indicators: TextItem[] };
  required: { heading: string; text: string; items: string[] };
  exceptions: { heading: string; text: string; items: string[]; smallFlat: string };
  examples: { heading: string; text: string; flat: string; house: string; open: string; close: string; zoomIn: string; zoomOut: string; source: string; fallback: string };
  information: { heading: string; text: string; items: string[]; note: string };
  workflow: { heading: string; steps: TextItem[] };
  pricing: { heading: string; property: string; price: string; advance: string; balance: string; flat: string; house: string; nonstandard: string; payment: string; includesHeading: string; includes: string[]; cancellation: string };
  delivery: { heading: string; text: string; validity: string; paper: string };
  verification: { heading: string; text: string; certificateNumber: string; specialistNumber: string };
  responsibility: { heading: string; text: string; items: string[] };
  nationwide: { heading: string; text: string };
  related: { heading: string; text: string; links: RelatedItem[]; brokerage: string; brokerageLabel: string; splitLabel: string };
  sources: { heading: string; text: string; links: SourceItem[] };
  faq: { heading: string; items: FAQItem[] };
  contact: { heading: string; text: string; cta: string };
  metadata: { title: string; description: string };
};

const sources = {
  gov: "https://www.gov.pl/web/rozwoj-technologia/Swiadectwa-charakterystyki-energetycznej",
  law: "https://eli.gov.pl/eli/DU/2024/101/ogl",
  methodology: "https://eli.gov.pl/eli/DU/2015/376/ogl",
  templates: "https://www.dziennikustaw.gov.pl/D2023000069701.pdf",
  certificates: "https://rejestrcheb.mrit.gov.pl/wykaz-swiadectw-charakterystyki-energetycznej-budynkow",
  specialists: "https://rejestrcheb.mrit.gov.pl/rejestr-uprawnionych",
  consumers: "https://eli.gov.pl/eli/DU/2026/1244/ogl",
  consumerGuide: "https://prawakonsumenta.uokik.gov.pl/prawo-odstapienia-od-umowy/umowy-szczegolne/",
} as const;

const amount = (locale: Locale) => ({
  flat: formatPrice(APARTMENT_PRICE, locale),
  house: formatPrice(HOUSE_PRICE, locale),
  advance: formatPrice(ADVANCE, locale),
  flatBalance: formatPrice(APARTMENT_PRICE - ADVANCE, locale),
  houseBalance: formatPrice(HOUSE_PRICE - ADVANCE, locale),
});

const pl = amount("pl");
const ru = amount("ru");
const en = amount("en");

const plCopy: EpcLocaleCopy = {
  hero: {
    title: "Świadectwo charakterystyki energetycznej w Polsce",
    lead: "Do sprzedaży i wynajmu nieruchomości. Zdalna obsługa na terenie całej Polski.",
    timing: "Standardowo do 24 godzin.",
    timingNote: "Od otrzymania kompletu wymaganych danych, dokumentów i zaliczki, po potwierdzeniu warunków realizacji.",
    primary: "Zapytaj o świadectwo",
    secondary: "Jak to działa?",
  },
  intro: {
    heading: "Co to jest świadectwo energetyczne?",
    text: "To dokument określający zapotrzebowanie budynku lub jego części na energię związaną z użytkowaniem, np. ogrzewaniem, wentylacją, przygotowaniem ciepłej wody i chłodzeniem. W obiektach niemieszkalnych uwzględnia również oświetlenie wbudowane. Nie zastępuje audytu energetycznego, przeglądu technicznego, wyceny nieruchomości ani programu poprawy efektywności energetycznej. Wskaźniki pozwalają porównywać charakterystykę energetyczną, ale nie są prognozą rzeczywistych rachunków.",
    indicators: [
      { title: "EU", text: "Roczne zapotrzebowanie na energię użytkową, czyli energię potrzebną do zaspokojenia potrzeb budynku." },
      { title: "EK", text: "Roczne zapotrzebowanie na energię końcową, z uwzględnieniem sprawności instalacji." },
      { title: "EP", text: "Roczne zapotrzebowanie na nieodnawialną energię pierwotną, które uwzględnia sposób pozyskania i dostarczenia energii." },
      { title: "Udział OZE", text: "Procentowy udział odnawialnych źródeł energii w rocznym zapotrzebowaniu na energię końcową." },
      { title: "Emisja CO₂", text: "Wskaźnik jednostkowej emisji dwutlenku węgla związanej z użytkowaniem budynku." },
    ],
  },
  required: {
    heading: "Kiedy potrzebujesz świadectwa?",
    text: "Właściciel powinien ustalić obowiązek sporządzenia i przekazania dokumentu przed zawarciem umowy sprzedaży lub najmu, z uwzględnieniem wyjątków ustawowych.",
    items: [
      "Przy sprzedaży mieszkania lub domu oraz sprzedaży spółdzielczego własnościowego prawa do lokalu.",
      "Przy zawieraniu umowy najmu mieszkania lub domu, także na krótki okres, jeżeli nie zachodzi wyjątek ustawowy.",
      "W określonych przepisami przypadkach przy zakończeniu budowy lub uzyskaniu pozwolenia na użytkowanie oraz w niektórych budynkach publicznych.",
    ],
  },
  exceptions: {
    heading: "Kiedy świadectwo może nie być wymagane?",
    text: "Przy użytkowaniu istniejącej nieruchomości wyłącznie na własne potrzeby, bez jej sprzedaży lub wynajmu, co do zasady nie ma obowiązku sporządzania świadectwa z tych tytułów. Ustawa określa także szczególne wyjątki dla budynków, m.in.:",
    items: [
      "Objętych ochroną na podstawie przepisów o ochronie zabytków.",
      "Służących celom religijnym i kultowi.",
      "Przemysłowych lub gospodarczych bez instalacji zużywających energię poza oświetleniem wbudowanym.",
      "Mieszkalnych przeznaczonych do użytkowania maksymalnie przez cztery miesiące w roku.",
      "Wolnostojących o powierzchni użytkowej poniżej 50 m².",
      "Budynków gospodarstw rolnych, o wskaźniku EP nieprzekraczającym ustawowej wartości 50 kWh/(m²·rok).",
    ],
    smallFlat: "Ważne: mieszkanie poniżej 50 m² w bloku nie jest automatycznie zwolnione z obowiązku. Wyjątek powierzchniowy dotyczy budynku wolnostojącego, a nie lokalu w większym budynku.",
  },
  examples: {
    heading: "Jak wygląda świadectwo?",
    text: "Poniżej pokazujemy oficjalne puste wzory w języku polskim, bez danych nieruchomości, podpisu i numeru. Nie są to wystawione świadectwa.",
    flat: "Oficjalny pusty wzór dla części budynku (mieszkania)",
    house: "Oficjalny pusty wzór dla budynku (domu)",
    open: "Powiększ wzór",
    close: "Zamknij podgląd",
    zoomIn: "Powiększ",
    zoomOut: "Pomniejsz",
    source: "Otwórz oficjalny dokument (PDF)",
    fallback: "Jeśli podgląd się nie wyświetla, otwórz oficjalny dokument PDF.",
  },
  information: {
    heading: "Jakie dane warto przygotować?",
    text: "Po kontakcie ustalamy zakres potrzebnych informacji. Zależnie od nieruchomości mogą być pomocne:",
    items: [
      "Rodzaj i lokalizacja nieruchomości, powierzchnia użytkowa, rok budowy (jeśli znany).",
      "Piętro, położenie lokalu, charakterystyka budynku oraz informacje o oknach i przeszkleniach.",
      "Sposób ogrzewania, przygotowania ciepłej wody i wentylacji.",
      "Znane informacje o ociepleniu, modernizacjach lub zastosowanych materiałach.",
      "Dostępna dokumentacja techniczna, rzuty, rysunki albo przydatne zdjęcia.",
      "W przypadku domu także m.in. dane o konstrukcji, liczbie kondygnacji i instalacjach.",
    ],
    note: "Jeżeli nie znasz parametrów technicznych, powiedz nam o tym. Nie każdy przykład to obowiązkowy dokument. Specjalista może poprosić o dodatkowe informacje, dokumentację lub weryfikację, w tym oględziny, jeżeli będą niezbędne.",
  },
  workflow: {
    heading: "Jak przebiega zamówienie?",
    steps: [
      { title: "Wyślij zapytanie", text: "Zgłoszenie przez stronę jest niezobowiązujące i nie stanowi płatnego zamówienia." },
      { title: "Porozmawiajmy o nieruchomości", text: "Skontaktujemy się z Tobą, aby ustalić podstawowe dane." },
      { title: "Potwierdź warunki", text: "Potwierdzimy cenę, zakres oraz warunki realizacji." },
      { title: "Wpłać zaliczkę", text: `Zaliczka wynosi ${pl.advance} z VAT i stanowi część ceny.` },
      { title: "Uzupełnij informacje", text: "Przekażemy instrukcje i skoordynujemy przygotowanie dokumentu z uprawnionym specjalistą." },
      { title: "Otrzymaj informację o gotowości", text: "Sprawdzimy dokument w uzgodnionym zakresie administracyjnym i poinformujemy Cię, że świadectwo jest gotowe." },
      { title: "Rozlicz pozostałą kwotę", text: "Wpłacisz pozostałą część ceny do SERPAKOWSKI przed przekazaniem dokumentu." },
      { title: "Odbierz świadectwo", text: "Przekażemy Ci oryginalny dokument elektroniczny, wraz z podpisem uprawnionego specjalisty i numerem rejestracji." },
    ],
  },
  pricing: {
    heading: "Ile kosztuje świadectwo energetyczne?",
    property: "Rodzaj nieruchomości", price: "Cena z VAT", advance: "Zaliczka", balance: "Pozostała kwota", flat: "Mieszkanie", house: "Dom jednorodzinny",
    nonstandard: "Nieruchomości niestandardowe wyceniamy indywidualnie przed zamówieniem.",
    payment: `Wpłacasz ${pl.advance} zaliczki z VAT do SERPAKOWSKI. Po informacji o gotowym świadectwie rozliczasz pozostałą kwotę, a następnie otrzymujesz oryginalny dokument elektroniczny. Zaliczka jest wliczona w całkowitą cenę. VAT jest już uwzględniony.`,
    includesHeading: "Co obejmuje cena?",
    includes: [
      "Przyjęcie i koordynacja zamówienia, pomoc w zebraniu potrzebnych informacji.",
      "Kontakt z uprawnionym specjalistą i przygotowanie przez niego zarejestrowanego świadectwa.",
      "Sprawdzenie adresu, porównanie powierzchni z danymi klienta i podstawowej spójności informacji.",
      "Kontrola obecności numeru rejestracji i odpowiedniego podpisu elektronicznego.",
      "Przekazanie oryginalnego elektronicznego dokumentu.",
      "Koordynacja poprawek błędów agencji lub wykonawcy bez dodatkowej opłaty. Zmiany wynikające z błędnych danych klienta, późniejszych modyfikacji nieruchomości lub nowego zakresu mogą wymagać osobnego uzgodnienia.",
    ],
    cancellation: "Rezygnacja przed rozpoczęciem prac oznacza pełny zwrot zaliczki. Po rozpoczęciu rozliczamy faktycznie wykonane prace zgodnie z warunkami zamówienia i obowiązującymi prawami konsumenta. Jeśli realizacja okaże się niemożliwa z przyczyn dotyczących naszej agencji lub wykonawcy, zwrócimy całość otrzymanych wpłat.\n\nPrzy umowie zawieranej na odległość konsument ma co do zasady 14 dni od zawarcia umowy na odstąpienie. Rozpoczęcie usługi przed upływem tego terminu wymaga wyraźnego żądania konsumenta. Proporcjonalne rozliczenie przy odstąpieniu jest możliwe tylko w przypadkach przewidzianych prawem. Utrata prawa do odstąpienia po pełnym wykonaniu usługi wymaga uprzedniej wyraźnej zgody oraz poinformowania konsumenta i przyjęcia tej informacji do wiadomości, zgodnie z ustawą. Samo zapytanie lub zaliczka nie oznacza zrzeczenia się praw. Reklamacje i korekta błędów rozpatrywane są zgodnie z obowiązującym prawem.",
  },
  delivery: {
    heading: "Termin, format i ważność dokumentu",
    text: "Standardowy czas przygotowania wynosi do 24 godzin od otrzymania wszystkich wymaganych danych, dokumentacji i zaliczki, po potwierdzeniu warunków realizacji. Gdy dane są niepełne, sprzeczne lub wymagają sprawdzenia, należy najpierw je uzupełnić lub wyjaśnić. Dla przypadków niestandardowych termin uzgadniamy osobno. Dokument przekazujemy po rozliczeniu pozostałej kwoty.",
    validity: "Świadectwo jest co do zasady ważne przez 10 lat od sporządzenia. Może stracić ważność wcześniej po pracach budowlanych lub instalacyjnych zmieniających charakterystykę energetyczną (np. wymiana okien, źródła ciepła lub ocieplenie). Sama zmiana najemcy nie oznacza konieczności sporządzenia nowego świadectwa, jeśli dotychczasowe nie straciło ważności.",
    paper: "Każdy klient otrzymuje oryginalny dokument elektroniczny z numerem rejestracji i odpowiednim podpisem elektronicznym uprawnionego specjalisty (kwalifikowanym, zaufanym lub osobistym). Samodzielna usługa nie obejmuje wersji papierowej. Jeśli potrzebujesz wydruku do przekazania najemcy, możesz go wykonać samodzielnie z otrzymanego pliku. Klienci korzystający z pośrednictwa SERPAKOWSKI przy najmie lub sprzedaży mogą dodatkowo otrzymać wydruk bez dodatkowej opłaty. Świadectwo nadal jest usługą osobno płatną. Wydruk nie jest odrębnym, własnoręcznie podpisanym oryginałem.",
  },
  verification: {
    heading: "Jak sprawdzić autentyczność świadectwa?",
    text: "Wejdź do publicznego centralnego rejestru charakterystyki energetycznej budynków, wybierz wykaz świadectw i wpisz numer widniejący na dokumencie w polu „Numer świadectwa”. Porównaj dostępne dane, w tym adres oraz daty. Zachowaj oryginalny podpisany plik; sam wydruk nie służy do weryfikacji podpisu elektronicznego.",
    certificateNumber: "Numer świadectwa: identyfikuje konkretny dokument w rejestrze.",
    specialistNumber: "Numer wpisu specjalisty: identyfikuje osobę uprawnioną w osobnym wykazie. Wyszukaj go w polu „Numer wpisu”. Nie jest numerem świadectwa.",
  },
  responsibility: {
    heading: "Obowiązki właściciela i zakres naszej pomocy",
    text: "SERPAKOWSKI przyjmuje zamówienie, pobiera płatność, zbiera dane, koordynuje przygotowanie i przekazuje dokument. Świadectwo sporządza i podpisuje zewnętrzny uprawniony specjalista wpisany do centralnego rejestru. Nasze sprawdzenie dotyczy danych i dokumentu w zakresie administracyjnym, nie niezależnej kontroli obliczeń inżynierskich.",
    items: [
      "W chwili zawarcia umowy sprzedaży w formie aktu notarialnego należy przekazać nabywcy odpowiednie świadectwo, a przy zawieraniu najmu - kopię dokumentu papierowego lub wydruk dokumentu elektronicznego. Nabywca ani najemca nie mogą zrezygnować z tego uprawnienia.",
      "Przy ogłaszaniu sprzedaży lub najmu, jeżeli świadectwo zostało sporządzone, podaj wskaźniki EU, EK, EP, udział OZE i jednostkową emisję CO₂.",
      "Nieprzekazanie wymaganego świadectwa może skutkować grzywną. Przy sprzedaży notariusz odnotowuje przekazanie dokumentu, a przy jego braku poucza o możliwej sankcji.",
      "Informacje na stronie mają charakter ogólny; szczególne sytuacje i wyjątki wymagają indywidualnej oceny zgodnie z aktualnymi przepisami.",
    ],
  },
  nationwide: { heading: "Świadectwa energetyczne na terenie całej Polski", text: "Obsługujemy nieruchomości w całej Polsce, również w Warszawie, Krakowie, Wrocławiu, Gdańsku, Poznaniu, Łodzi i Katowicach. Standardowo sprawy koordynujemy zdalnie, także dla właścicieli mieszkających za granicą. Jeżeli potrzebna jest dodatkowa weryfikacja lub oględziny, uzgadniamy dalsze kroki." },
  related: {
    heading: "Planujesz samodzielnie wynająć mieszkanie?",
    text: "Możesz zamówić poszczególne usługi bez kompleksowego pośrednictwa. Wybierz pomoc, która odpowiada Twojej sytuacji.",
    links: [
      { label: "Indywidualna umowa najmu", path: "umowa-najmu", text: "Dokument dopasowany do mieszkania i ustaleń z najemcą." },
      { label: "Rzut mieszkania 2D", path: "rzut-mieszkania", text: "Czytelna prezentacja układu pomieszczeń." },
      { label: "Wirtualny spacer 3D", path: "spacer-3d", text: "Interaktywna prezentacja nieruchomości." },
      { label: "Asystent Najmu", path: "asystent-najmu", text: "Dodatkowe wsparcie w trakcie najmu." },
    ],
    brokerage: "Jeżeli potrzebujesz kompleksowego pośrednictwa w wynajmie mieszkania w Warszawie, sprawdź zakres naszej usługi. Najem Split umożliwia rozliczenie standardowej prowizji w 12 miesięcznych ratach bez odsetek za wybór tego modelu, zgodnie z warunkami umowy. Najem Split jest obecnie na etapie pilotażowym; zgłoszenie nie gwarantuje przyjęcia zlecenia. Świadectwo energetyczne pozostaje dodatkowo płatne w obu modelach.",
    brokerageLabel: "Pośrednictwo w wynajmie",
    splitLabel: "Poznaj Najem Split",
  },
  sources: {
    heading: "Oficjalne źródła i weryfikacja świadectwa",
    text: "Sprawdź dokument, specjalistę i aktualne przepisy w oficjalnych źródłach. SERPAKOWSKI nie prowadzi centralnego rejestru.",
    links: [
      { label: "Publiczny wykaz świadectw", url: sources.certificates },
      { label: "Wykaz osób uprawnionych", url: sources.specialists },
      { label: "Informacje Ministerstwa Rozwoju i Technologii", url: sources.gov },
      { label: "Ustawa o charakterystyce energetycznej budynków", url: sources.law },
      { label: "Rozporządzenie dotyczące metodologii", url: sources.methodology },
      { label: "Oficjalne wzory świadectw (PDF)", url: sources.templates },
      { label: "Ustawa o prawach konsumenta", url: sources.consumers },
      { label: "UOKiK - odstąpienie od umów o usługi", url: sources.consumerGuide },
    ],
  },
  faq: {
    heading: "Najczęstsze pytania",
    items: [
      { q: "Czym jest świadectwo charakterystyki energetycznej?", a: "Dokument opisuje zapotrzebowanie budynku lub lokalu na energię, np. na ogrzewanie, wentylację i ciepłą wodę. To nie audyt ani gwarancja wysokości rachunków." },
      { q: "Czy świadectwo jest potrzebne przy wynajmie mieszkania?", a: "Co do zasady tak, przy zawieraniu umowy najmu należy przekazać najemcy kopię świadectwa papierowego albo wydruk świadectwa elektronicznego, chyba że zachodzi wyjątek ustawowy." },
      { q: "Czy świadectwo jest wymagane przy sprzedaży nieruchomości?", a: "Co do zasady tak. Nabywcy należy przekazać dokument dotyczący sprzedawanego budynku lub lokalu. Dotyczy to również sprzedaży spółdzielczego własnościowego prawa do lokalu, z uwzględnieniem wyjątków ustawowych." },
      { q: "Czy mieszkanie poniżej 50 m² jest zwolnione?", a: "Nie automatycznie. Wyjątek dotyczący powierzchni poniżej 50 m² odnosi się do budynku wolnostojącego, nie do mieszkania w budynku wielolokalowym." },
      { q: "Kiedy świadectwo może nie być wymagane?", a: "Przykładem jest istniejąca nieruchomość używana wyłącznie na własne potrzeby bez sprzedaży ani najmu. Ustawa przewiduje również szczególne wyjątki dla określonych kategorii budynków." },
      { q: "Jakie konsekwencje może mieć brak świadectwa?", a: "Nieprzekazanie dokumentu w przypadku, w którym jest wymagany, może skutkować grzywną. Przy sprzedaży notariusz informuje o sankcji, jeśli dokumentu nie przekazano." },
      { q: "Czy najemca może zrezygnować z otrzymania świadectwa?", a: "Nie. Najemca i nabywca nie mogą zrzec się tego prawa w przypadkach objętych ustawowym obowiązkiem." },
      { q: "Czy świadectwo całego budynku zastępuje świadectwo mieszkania?", a: "Nie. Gdy transakcja dotyczy mieszkania, wymagany dokument powinien dotyczyć tej części budynku. Świadectwo budynku może dostarczyć danych potrzebnych do sporządzenia dokumentu dla lokalu." },
      { q: "Ile kosztuje świadectwo energetyczne?", a: `Standardowa cena dla mieszkania to ${pl.flat}, a dla domu jednorodzinnego ${pl.house}; VAT jest w cenie. Nieruchomości niestandardowe wyceniamy indywidualnie.` },
      { q: "Czy ceny zawierają VAT?", a: "Tak. Wszystkie podane ceny SERPAKOWSKI są kwotami brutto; nie doliczasz do nich VAT." },
      { q: "Ile kosztuje świadectwo domu jednorodzinnego?", a: `Standardowo ${pl.house} z VAT, w tym ${pl.advance} zaliczki i ${pl.houseBalance} po informacji o gotowości, przed dostawą. Przypadki niestandardowe wymagają indywidualnej wyceny.` },
      { q: "Jakie dokumenty lub dane przygotować?", a: "Zacznij od rodzaju nieruchomości, jej lokalizacji, powierzchni i znanych danych o budynku i instalacjach. Dostępne plany, rysunki lub dokumentacja techniczna mogą pomóc. Niezbędny zakres ustalimy po kontakcie." },
      { q: "Czy mogę zamówić świadectwo zdalnie?", a: "Tak, standardowo koordynujemy usługę zdalnie. W razie potrzeby specjalista może poprosić o dokumentację, dodatkową weryfikację lub oględziny." },
      { q: "Czy mogę zamówić świadectwo z zagranicy?", a: "Tak, jeśli nieruchomość znajduje się w Polsce. Skontaktuj się z nami i uzgodnimy dalszy przebieg." },
      { q: "Ile trwa przygotowanie świadectwa?", a: "Standardowo do 24 godzin po otrzymaniu kompletu wymaganych danych, dokumentów i zaliczki, po potwierdzeniu warunków realizacji. W razie niejasności informacje trzeba najpierw uzupełnić. Dokument przekazujemy po rozliczeniu pozostałej kwoty." },
      { q: "Kto przygotowuje i podpisuje świadectwo?", a: "Uprawniony zewnętrzny specjalista wpisany do centralnego rejestru. SERPAKOWSKI przyjmuje i koordynuje zamówienie oraz wykonuje sprawdzenie administracyjne, bez przejmowania odpowiedzialności technicznej specjalisty." },
      { q: "Komu płacę i jak rozliczana jest cena?", a: `Płacisz SERPAKOWSKI: ${pl.advance} zaliczki w cenie oraz pozostałą kwotę po informacji o gotowym świadectwie, przed przekazaniem dokumentu (${pl.flatBalance} dla mieszkania lub ${pl.houseBalance} dla domu).` },
      { q: "W jakim formacie otrzymam świadectwo?", a: "Otrzymasz oryginał elektroniczny z odpowiednim elektronicznym podpisem specjalisty i numerem rejestracji. W samodzielnej usłudze nie oferujemy papieru. Wydruk bez dodatkowej opłaty przysługuje klientom naszego pośrednictwa przy najmie lub sprzedaży." },
      { q: "Jak sprawdzić autentyczność dokumentu?", a: "W oficjalnym publicznym wykazie świadectw wyszukaj numer dokumentu i porównaj dane. Uprawnienia specjalisty możesz sprawdzić w odrębnym wykazie osób uprawnionych." },
      { q: "Jak długo ważne jest świadectwo?", a: "Co do zasady 10 lat od sporządzenia, chyba że wcześniej nastąpi zmiana charakterystyki energetycznej wskutek prac budowlanych lub instalacyjnych." },
      { q: "Czy zmiana najemcy wymaga nowego świadectwa?", a: "Nie, jeżeli obecne świadectwo dla tej nieruchomości jest nadal ważne. Należy je przekazać nowemu najemcy we właściwej formie." },
      { q: "Czy po remoncie potrzebuję nowego świadectwa?", a: "Jeżeli prace zmieniły charakterystykę energetyczną budynku lub lokalu, np. wymieniono źródło ciepła albo okna, dotychczasowe świadectwo może stracić ważność. Sama kosmetyczna zmiana nie przesądza o tym." },
      { q: "Jakie informacje ze świadectwa podać w ogłoszeniu?", a: "Jeśli świadectwo zostało sporządzone, ogłoszenie lub reklama sprzedaży albo najmu powinny zawierać EU, EK, EP, udział OZE i jednostkową wielkość emisji CO₂." },
      { q: "Czy mogę zamówić świadectwo bez pośrednictwa?", a: "Tak. To samodzielna usługa, dostępna dla nieruchomości w całej Polsce." },
      { q: "Czy świadectwo jest wliczone w Najem Solo lub Najem Split?", a: "Nie. Świadectwo jest dodatkowo płatne przy obu modelach oraz przy pośrednictwie w sprzedaży. Klient naszego pośrednictwa przy najmie lub sprzedaży może natomiast otrzymać wydruk bez dodatkowej opłaty." },
    ],
  },
  contact: { heading: "Zapytaj o świadectwo energetyczne", text: "Przejdź do formularza kontaktowego na stronie głównej, rozwiń „Dodatkowe informacje (opcjonalnie)” i wybierz opcję „Świadectwo charakterystyki energetycznej”. Na tym etapie wystarczy prośba o kontakt; szczegóły nieruchomości ustalimy później. Zgłoszenie nie stanowi płatnego zamówienia.", cta: "Zapytaj o świadectwo" },
  metadata: { title: `Świadectwo energetyczne w Polsce od ${pl.flat} | SERPAKOWSKI`, description: `Świadectwo energetyczne mieszkania ${pl.flat} lub domu ${pl.house} z VAT. Zdalnie w całej Polsce, standardowo do 24 godzin po otrzymaniu kompletu danych, dokumentów i zaliczki.` },
};

const ruCopy: EpcLocaleCopy = {
  hero: { title: "Сертификат энергоэффективности в Польше", lead: "Для продажи и аренды недвижимости. Дистанционное оформление по всей Польше.", timing: "Стандартный срок оформления - до 24 часов.", timingNote: "С момента получения всех необходимых данных, документов и предоплаты, после подтверждения условий выполнения заказа.", primary: "Оставить заявку", secondary: "Как это работает?" },
  intro: {
    heading: "Что такое сертификат энергоэффективности?",
    text: "Это документ о потребности здания или его части в энергии для отопления, вентиляции, горячего водоснабжения и охлаждения. Для нежилых объектов также учитывается встроенное освещение. Сертификат не заменяет энергоаудит, технический осмотр, оценку недвижимости или программу повышения энергоэффективности. Показатели позволяют сравнить энергетические характеристики, но не гарантируют конкретный размер коммунальных платежей.",
    indicators: [
      { title: "EU", text: "Годовая потребность в полезной энергии, необходимой для эксплуатации здания." },
      { title: "EK", text: "Годовая потребность в конечной энергии, с учётом эффективности инженерных систем." },
      { title: "EP", text: "Годовая потребность в невозобновляемой первичной энергии с учётом её получения и доставки." },
      { title: "Доля ВИЭ", text: "Доля возобновляемых источников в годовой потребности в конечной энергии в процентах." },
      { title: "Выбросы CO₂", text: "Удельный показатель выбросов углекислого газа при эксплуатации здания." },
    ],
  },
  required: {
    heading: "Когда необходим сертификат?",
    text: "Перед заключением договора аренды или продажи собственнику следует выяснить, обязан ли он оформить и передать сертификат с учётом предусмотренных законом исключений.",
    items: [
      "При продаже квартиры или дома, а также при продаже кооперативного права собственности на жильё.",
      "При заключении договора аренды квартиры или дома, в том числе краткосрочного, если не действует законное исключение.",
      "В предусмотренных законом случаях при завершении строительства или получении разрешения на эксплуатацию, а также для отдельных зданий общественного назначения.",
    ],
  },
  exceptions: {
    heading: "Когда сертификат может не потребоваться?",
    text: "Если существующая недвижимость используется исключительно для собственных нужд и не продаётся или не сдаётся в аренду, общей обязанности оформлять сертификат по этим основаниям нет. Закон предусматривает особые исключения для некоторых зданий, в частности:",
    items: [
      "Здания под охраной в соответствии с законодательством о памятниках.",
      "Здания религиозного назначения и культа.",
      "Промышленные или хозяйственные здания без энергопотребляющих установок, кроме встроенного освещения.",
      "Жилые здания, предназначенные для использования не более четырёх месяцев в году.",
      "Отдельно стоящие здания полезной площадью менее 50 м².",
      "Здания сельскохозяйственных хозяйств с показателем EP не выше установленного законом порога 50 кВт·ч/м² в год.",
    ],
    smallFlat: "Важно: квартира площадью менее 50 м² в многоквартирном доме не освобождается от обязанности автоматически. Исключение по площади относится к отдельно стоящему зданию, а не к квартире в большем доме.",
  },
  examples: { heading: "Как выглядит сертификат?", text: "Ниже приведены официальные незаполненные образцы на польском языке, без сведений об объекте, подписи и регистрационного номера. Это не выданные сертификаты.", flat: "Официальный пустой образец для части здания (квартиры)", house: "Официальный пустой образец для здания (дома)", open: "Увеличить образец", close: "Закрыть просмотр", zoomIn: "Увеличить", zoomOut: "Уменьшить", source: "Открыть официальный документ (PDF)", fallback: "Если предварительный просмотр недоступен, откройте официальный PDF-документ." },
  information: {
    heading: "Какие сведения стоит подготовить?",
    text: "После контакта мы определим необходимый объём информации. В зависимости от объекта могут пригодиться:",
    items: ["Тип, местоположение и полезная площадь объекта, год постройки (если известен).", "Этаж, расположение квартиры, характеристики здания, окон и остекления.", "Системы отопления, горячего водоснабжения и вентиляции.", "Известные сведения об утеплении, модернизации и строительных материалах.", "Имеющаяся техническая документация, планы, чертежи или полезные фотографии.", "Для дома также сведения о конструкции, этажности и инженерных системах."],
    note: "Если какие-то технические параметры вам неизвестны, сообщите нам об этом. Не каждый перечисленный пример является обязательным документом. Специалист может запросить дополнительные сведения, документы или проверку, в том числе осмотр, если это потребуется.",
  },
  workflow: {
    heading: "Как оформить заказ?",
    steps: [
      { title: "Отправьте заявку", text: "Запрос через сайт ни к чему не обязывает и не является оплачиваемым заказом." },
      { title: "Обсудим недвижимость", text: "Мы свяжемся с вами и уточним основные характеристики объекта." },
      { title: "Подтвердите условия", text: "Согласуем стоимость, объём работ и условия выполнения заказа." },
      { title: "Внесите предоплату", text: `Предоплата составляет ${ru.advance} с НДС и входит в общую стоимость.` },
      { title: "Предоставьте сведения", text: "Мы объясним, какую информацию необходимо собрать, и скоординируем оформление с уполномоченным специалистом." },
      { title: "Получите уведомление о готовности", text: "Мы проверим документ в согласованном административном объёме и сообщим, когда сертификат готов." },
      { title: "Оплатите остаток", text: "Оплатите оставшуюся часть стоимости в SERPAKOWSKI перед передачей документа." },
      { title: "Получите сертификат", text: "Мы передадим оригинальный электронный документ с подписью уполномоченного специалиста и регистрационным номером." },
    ],
  },
  pricing: {
    heading: "Сколько стоит сертификат энергоэффективности?",
    property: "Тип недвижимости", price: "Стоимость с НДС", advance: "Предоплата", balance: "Остаток", flat: "Квартира", house: "Частный дом",
    nonstandard: "Для нестандартных объектов стоимость согласовывается индивидуально перед заказом.",
    payment: `Вы вносите предоплату ${ru.advance} с НДС в SERPAKOWSKI. Когда мы сообщим о готовности сертификата, вы оплачиваете остаток, после чего получаете оригинальный электронный документ. Предоплата входит в общую стоимость. НДС уже включён.`,
    includesHeading: "Что входит в стоимость?",
    includes: [
      "Приём и координация заказа, помощь в сборе необходимых сведений.",
      "Связь с уполномоченным специалистом и оформление им зарегистрированного сертификата.",
      "Проверка адреса, сопоставление площади с данными клиента и проверка согласованности основных сведений.",
      "Проверка наличия регистрационного номера и надлежащей электронной подписи.",
      "Передача оригинального электронного документа.",
      "Координация исправления ошибок агентства или исполнителя без дополнительной платы. Изменения из-за неверных данных клиента, позднейших изменений недвижимости или нового объёма работ могут потребовать отдельного согласования.",
    ],
    cancellation: "При отмене до начала работ предоплата возвращается полностью. После начала работ расчёт производится за фактически выполненные работы с учётом условий заказа и применимых прав потребителей. Если выполнить заказ невозможно по причинам, связанным с агентством или исполнителем, мы вернём все полученные платежи.\n\nПри дистанционном договоре потребитель, как правило, вправе отказаться от него в течение 14 дней со дня заключения. Для начала исполнения до истечения этого срока требуется явно выраженная просьба потребителя. Пропорциональная оплата при отказе допустима только при соблюдении законных условий. Утрата права на отказ после полного исполнения требует предварительного явно выраженного согласия, предоставления информации об этом и её подтверждения потребителем в соответствии с законом. Заявка или предоплата сами по себе не означают отказа от законных прав. Претензии и исправление ошибок рассматриваются с соблюдением действующего законодательства.",
  },
  delivery: {
    heading: "Сроки, формат и действительность документа",
    text: "Стандартный срок подготовки составляет до 24 часов после получения всех необходимых данных, документов и предоплаты, при подтверждённых условиях заказа. Если данные неполные, противоречивые или требуют проверки, сначала их нужно дополнить или уточнить. Срок для нестандартного случая согласовывается отдельно. Документ передаётся после оплаты остатка.",
    validity: "Сертификат, как правило, действителен 10 лет со дня оформления. Он может утратить силу раньше после строительных или монтажных работ, изменивших энергетические характеристики, например замены окон, источника тепла или утепления. Сама по себе смена арендатора не требует нового сертификата, если имеющийся остаётся действительным.",
    paper: "Каждый клиент получает оригинальный электронный документ с регистрационным номером и надлежащей электронной подписью уполномоченного специалиста (квалифицированной, доверенной или личной). При отдельном заказе бумажная версия не предлагается. Для передачи арендатору вы можете самостоятельно распечатать полученный файл. Клиенты, пользующиеся посредничеством SERPAKOWSKI при сдаче или продаже, могут дополнительно получить распечатку без доплаты. Сам сертификат остаётся отдельной платной услугой. Распечатка не является отдельным оригиналом с собственноручной подписью.",
  },
  verification: {
    heading: "Как проверить подлинность сертификата?",
    text: "В официальном открытом центральном реестре энергетических характеристик зданий выберите список сертификатов и в поле „Numer świadectwa” введите номер с полученного документа. Сопоставьте доступные данные, включая адрес и даты. Храните исходный подписанный файл: распечатка сама по себе не позволяет проверить электронную подпись.",
    certificateNumber: "Номер сертификата идентифицирует конкретный документ в реестре.",
    specialistNumber: "Номер записи специалиста идентифицирует уполномоченное лицо в отдельном списке. Найдите его по полю „Numer wpisu”. Это не номер сертификата.",
  },
  responsibility: {
    heading: "Ответственность собственника и наша роль",
    text: "SERPAKOWSKI принимает заказ и платежи, собирает сведения, координирует подготовку и передаёт документ. Оформляет и подписывает сертификат внешний уполномоченный специалист, внесённый в центральный реестр. Наша проверка имеет административный характер и не является независимой проверкой инженерных расчётов.",
    items: [
      "При заключении договора продажи в нотариальной форме покупателю передаётся соответствующий сертификат, а при заключении договора аренды арендатору передаётся копия бумажного документа или распечатка электронного. Покупатель и арендатор не могут отказаться от этого права.",
      "Если сертификат оформлен, в объявлении или рекламе о продаже или аренде указываются EU, EK, EP, доля ВИЭ и удельный показатель выбросов CO₂.",
      "За непередачу обязательного сертификата возможен штраф. При продаже нотариус фиксирует передачу документа, а при его отсутствии предупреждает о возможной санкции.",
      "Информация на этой странице носит общий характер; особые ситуации и исключения требуют индивидуальной оценки по актуальным нормам.",
    ],
  },
  nationwide: { heading: "Сертификаты энергоэффективности по всей Польше", text: "Работаем с недвижимостью по всей Польше, в том числе в Варшаве, Кракове, Вроцлаве, Гданьске, Познани, Лодзи и Катовице. Стандартно координируем заказ дистанционно, в том числе если собственник живёт за рубежом. При необходимости дополнительной проверки или осмотра согласуем дальнейшие действия." },
  related: {
    heading: "Планируете сдавать квартиру самостоятельно?",
    text: "Вы можете заказать отдельные услуги без комплексного посредничества. Выберите помощь, которая подходит вашей ситуации.",
    links: [
      { label: "Индивидуальный договор аренды", path: "umowa-najmu", text: "Документ с учётом характеристик квартиры и договорённостей с арендатором." },
      { label: "2D-план квартиры", path: "rzut-mieszkania", text: "Наглядное представление расположения помещений." },
      { label: "Виртуальный тур 3D", path: "spacer-3d", text: "Интерактивная презентация недвижимости." },
      { label: "Сопровождение аренды", path: "asystent-najmu", text: "Дополнительная помощь в процессе аренды." },
    ],
    brokerage: "Если вам необходимо комплексное посредничество при сдаче квартиры в Варшаве, ознакомьтесь с объёмом наших услуг. Тариф Najem Split предусматривает оплату стандартной комиссии 12 ежемесячными платежами без процентов за выбор этого способа оплаты на условиях договора. Сейчас тариф находится на пилотном этапе; заявка не гарантирует принятие поручения. Сертификат энергоэффективности оплачивается отдельно при обоих способах оплаты.",
    brokerageLabel: "Посредничество при сдаче",
    splitLabel: "Подробнее о Najem Split",
  },
  sources: {
    heading: "Официальные источники и проверка сертификата",
    text: "Проверяйте документ, специалиста и актуальные нормы по официальным источникам. SERPAKOWSKI не управляет центральным реестром.",
    links: [
      { label: "Открытый реестр сертификатов", url: sources.certificates },
      { label: "Реестр уполномоченных специалистов", url: sources.specialists },
      { label: "Информация профильного министерства", url: sources.gov },
      { label: "Закон об энергетических характеристиках зданий", url: sources.law },
      { label: "Постановление о методологии", url: sources.methodology },
      { label: "Официальные образцы сертификатов (PDF)", url: sources.templates },
      { label: "Закон о правах потребителей", url: sources.consumers },
      { label: "UOKiK - отказ от договоров оказания услуг", url: sources.consumerGuide },
    ],
  },
  faq: {
    heading: "Часто задаваемые вопросы",
    items: [
      { q: "Что такое сертификат энергоэффективности?", a: "Документ описывает потребность здания или помещения в энергии, например для отопления, вентиляции и горячей воды. Это не энергоаудит и не обещание определённого размера счетов." },
      { q: "Нужен ли сертификат при сдаче квартиры?", a: "Как правило, да. При заключении договора аренды арендатору требуется передать копию бумажного сертификата или распечатку электронного, если не действует законное исключение." },
      { q: "Требуется ли сертификат при продаже недвижимости?", a: "Как правило, да. Покупателю передаётся документ на продаваемое здание или помещение. Это касается и продажи кооперативного права собственности на жильё, с учётом законных исключений." },
      { q: "Нужен ли сертификат для квартиры менее 50 м²?", a: "Квартира такой площади не освобождается автоматически. Исключение относится к отдельно стоящим зданиям полезной площадью менее 50 м², а не к квартирам в многоквартирных домах." },
      { q: "Когда сертификат может не потребоваться?", a: "Например, для существующего объекта, используемого только для собственных нужд, без продажи и аренды. Закон также устанавливает специальные исключения для отдельных категорий зданий." },
      { q: "Что может произойти при отсутствии сертификата?", a: "Непередача документа, когда это обязательно, может повлечь штраф. При продаже нотариус предупреждает о санкции, если сертификат не был передан." },
      { q: "Может ли арендатор отказаться от получения сертификата?", a: "Нет. В случаях, когда закон требует передать сертификат, арендатор и покупатель не могут отказаться от этого права." },
      { q: "Заменяет ли сертификат здания сертификат квартиры?", a: "Нет. При сделке с квартирой необходим документ для этой части здания. Сертификат всего здания может содержать сведения для подготовки отдельного документа на квартиру." },
      { q: "Сколько стоит сертификат энергоэффективности?", a: `Стандартная стоимость квартиры - ${ru.flat}, частного дома - ${ru.house}, НДС включён. Для нестандартных объектов цена согласовывается отдельно.` },
      { q: "Включён ли НДС в стоимость?", a: "Да, все указанные цены SERPAKOWSKI окончательные с НДС. Добавлять налог не нужно." },
      { q: "Сколько стоит сертификат частного дома?", a: `Стандартная стоимость - ${ru.house} с НДС, в том числе ${ru.advance} предоплаты и ${ru.houseBalance} после сообщения о готовности, перед передачей документа. Нестандартные случаи оцениваем отдельно.` },
      { q: "Какие документы и сведения нужно подготовить?", a: "Начните с типа, местоположения, площади недвижимости и известной информации о здании и инженерных системах. Планы, чертежи и техническая документация могут помочь. Необходимый объём сведений определим после контакта." },
      { q: "Можно ли оформить сертификат удалённо?", a: "Да, стандартно координируем услугу дистанционно. При необходимости специалист может запросить документацию, дополнительную проверку или осмотр." },
      { q: "Можно ли заказать сертификат из-за границы?", a: "Да, если недвижимость находится в Польше. Свяжитесь с нами, чтобы согласовать дальнейшие действия." },
      { q: "Сколько времени занимает подготовка?", a: "Стандартно до 24 часов после получения полных необходимых данных, документов и предоплаты при подтверждённых условиях заказа. Неясные сведения сначала уточняются. Документ передаётся после оплаты остатка." },
      { q: "Кто готовит и подписывает сертификат?", a: "Внешний уполномоченный специалист, внесённый в центральный реестр. SERPAKOWSKI принимает и координирует заказ и проводит административную проверку, а не техническую проверку расчётов." },
      { q: "Кому платить и как делится стоимость?", a: `Платежи получает SERPAKOWSKI: ${ru.advance} предоплаты в составе стоимости и остаток после уведомления о готовности, до передачи документа (${ru.flatBalance} для квартиры или ${ru.houseBalance} для дома).` },
      { q: "В каком формате я получу сертификат?", a: "Оригинальный электронный документ с надлежащей электронной подписью специалиста и регистрационным номером. При отдельном заказе бумажной версии нет. Клиенты нашего посредничества при сдаче или продаже могут получить распечатку без доплаты." },
      { q: "Как проверить подлинность сертификата?", a: "Найдите номер документа в официальном открытом списке сертификатов и сопоставьте данные. Специалиста можно проверить в отдельном списке уполномоченных лиц." },
      { q: "Сколько лет действует сертификат?", a: "Как правило, 10 лет с даты подготовки, если энергетические характеристики не были ранее изменены строительными или монтажными работами." },
      { q: "Нужен ли новый сертификат при смене арендатора?", a: "Нет, если существующий сертификат остаётся действительным для этого объекта. Его следует передать новому арендатору в надлежащей форме." },
      { q: "Нужен ли новый сертификат после ремонта?", a: "Если работы изменили энергетические характеристики здания или квартиры, например после замены источника тепла или окон, прежний сертификат может утратить силу. Косметический ремонт сам по себе не означает этого." },
      { q: "Какие данные сертификата указываются в объявлении?", a: "Если сертификат оформлен, в объявлении или рекламе о сдаче или продаже указываются EU, EK, EP, доля ВИЭ и удельный показатель выбросов CO₂." },
      { q: "Можно ли заказать сертификат без посредничества?", a: "Да. Это самостоятельная услуга для недвижимости по всей Польше." },
      { q: "Входит ли сертификат в Najem Solo или Najem Split?", a: "Нет. Сертификат оплачивается отдельно при обоих тарифах и при посредничестве в продаже. Клиенты нашего посредничества при сдаче или продаже могут дополнительно получить распечатку без доплаты." },
    ],
  },
  contact: { heading: "Оставьте заявку на сертификат", text: "Перейдите к форме обратной связи на главной странице, откройте «Дополнительная информация» и выберите «Сертификат энергоэффективности». Сейчас достаточно запроса на контакт; сведения об объекте согласуем позднее. Заявка не является оплачиваемым заказом.", cta: "Оставить заявку" },
  metadata: { title: `Сертификат энергоэффективности в Польше от ${ru.flat} | SERPAKOWSKI`, description: `Сертификат для квартиры ${ru.flat} или дома ${ru.house} с НДС. По всей Польше, дистанционно; до 24 часов после получения всех данных, документов и предоплаты при стандартных условиях.` },
};

const enCopy: EpcLocaleCopy = {
  hero: { title: "Energy Performance Certificate in Poland", lead: "For property sales and rentals. Remote service available throughout Poland.", timing: "Standard preparation within 24 hours.", timingNote: "From receipt of all required information, documents and the advance payment, subject to confirmed service conditions.", primary: "Enquire about a certificate", secondary: "How it works" },
  intro: {
    heading: "What is an Energy Performance Certificate?",
    text: "An Energy Performance Certificate (EPC) describes the energy demand of a building or part of a building for heating, ventilation, hot water and cooling. Built-in lighting is also taken into account for non-residential buildings. It is not an energy audit, technical inspection, property valuation or an energy-efficiency improvement programme. Its indicators help compare energy performance, but do not guarantee the amount of actual utility bills.",
    indicators: [
      { title: "EU", text: "Annual useful energy demand, the energy needed to meet the building's operating needs." },
      { title: "EK", text: "Annual final energy demand, including the efficiency of the building's energy systems." },
      { title: "EP", text: "Annual non-renewable primary energy demand, accounting for the way energy is produced and delivered." },
      { title: "Renewable energy share", text: "The percentage of annual final energy demand met by renewable sources." },
      { title: "CO₂ emissions", text: "The specific carbon dioxide emissions indicator associated with operation of the building." },
    ],
  },
  required: {
    heading: "When is an EPC needed?",
    text: "Before concluding a sale or tenancy agreement, the property owner should establish whether a certificate must be prepared and delivered, taking account of statutory exceptions.",
    items: [
      "When selling a flat or house, including selling a cooperative ownership right to a dwelling.",
      "When concluding a tenancy agreement for a flat or house, including a short-term letting, unless a statutory exception applies.",
      "In certain legally specified cases when completing construction or obtaining an occupancy permit, and for some public buildings.",
    ],
  },
  exceptions: {
    heading: "When might an EPC not be needed?",
    text: "Generally there is no duty to prepare an EPC on sale or letting grounds for an existing property used solely for your own needs if you do not sell or let it. Polish law also provides special exceptions for certain buildings, including:",
    items: [
      "Buildings protected under heritage conservation legislation.",
      "Buildings used for religious purposes and worship.",
      "Industrial or utility buildings without energy-consuming installations other than built-in lighting.",
      "Residential buildings intended to be used for no more than four months of the year.",
      "Freestanding buildings with a usable floor area below 50 m².",
      "Agricultural holding buildings with an EP indicator no higher than the statutory threshold of 50 kWh/m² per year.",
    ],
    smallFlat: "Important: a flat under 50 m² within a multi-unit building is not automatically exempt. The area-based exception concerns a freestanding building, not a flat within a larger building.",
  },
  examples: { heading: "What does the certificate look like?", text: "These are official blank templates in the original Polish wording without property information, signatures or registration numbers. They are not issued certificates.", flat: "Official blank template for part of a building (flat)", house: "Official blank template for a building (house)", open: "Enlarge template", close: "Close preview", zoomIn: "Zoom in", zoomOut: "Zoom out", source: "Open the official document (PDF)", fallback: "If the preview cannot be displayed, open the official PDF document." },
  information: {
    heading: "What information should you prepare?",
    text: "We establish which information is needed after contacting you. Depending on the property, useful details may include:",
    items: ["Property type, location and usable floor area, and year of construction if known.", "Floor and position of the flat, building characteristics, windows and glazing.", "Heating, hot water and ventilation systems.", "Any known information about insulation, modernisation or construction materials.", "Available technical documentation, floor plans, drawings or useful photographs.", "For houses, additional details about construction, number of storeys and building systems."],
    note: "Tell us if you do not know certain technical parameters. Not every example is a mandatory document. The specialist may request additional information, documentation or verification, including an inspection if necessary.",
  },
  workflow: {
    heading: "How does the service work?",
    steps: [
      { title: "Send an enquiry", text: "An enquiry through our website is non-binding and does not constitute a paid order." },
      { title: "Tell us about the property", text: "We contact you to establish its basic characteristics." },
      { title: "Confirm the conditions", text: "We confirm the price, scope and applicable service conditions." },
      { title: "Make the advance payment", text: `The ${en.advance} including VAT advance payment is credited towards the total price.` },
      { title: "Provide the information", text: "We explain how to supply the required information and coordinate preparation with an authorised specialist." },
      { title: "Receive a readiness notice", text: "We check the certificate within the agreed administrative scope and tell you when it is ready." },
      { title: "Pay the remaining balance", text: "Pay the remainder to SERPAKOWSKI before the document is delivered." },
      { title: "Receive the certificate", text: "We deliver the original electronic document with the authorised specialist's signature and registration number." },
    ],
  },
  pricing: {
    heading: "How much does an Energy Performance Certificate cost?",
    property: "Property type", price: "Price including VAT", advance: "Advance payment", balance: "Remaining balance", flat: "Flat", house: "Single-family house",
    nonstandard: "Non-standard properties are quoted individually before the order.",
    payment: `You pay an advance of ${en.advance} including VAT to SERPAKOWSKI. Once we inform you that your certificate is ready, you settle the remaining balance before we deliver the original electronic document. The advance forms part of the total price. VAT is already included.`,
    includesHeading: "What is included in the price?",
    includes: [
      "Accepting and coordinating the order, helping to collect the relevant information.",
      "Coordination with an authorised specialist who prepares the registered certificate.",
      "Checking the address, comparing the area against customer-supplied data and reviewing consistency of the main information.",
      "Checking the presence of the registration number and appropriate electronic signature.",
      "Delivery of the original electronic certificate.",
      "Coordination of corrections for agency or contractor errors at no additional charge. Changes resulting from incorrect customer information, later property modifications or a newly requested scope may require separate agreement.",
    ],
    cancellation: "If you cancel before work begins, we refund the advance in full. After work begins, settlement reflects the work actually performed, subject to the order conditions and applicable consumer rights. If fulfilment is impossible for reasons attributable to the agency or contractor, we refund all payments received.\n\nUnder a distance contract, a consumer normally has 14 days from conclusion of the contract to withdraw. Work before expiry of that period requires the consumer's express request. Proportional payment on withdrawal is permitted only where the statutory conditions are met. Loss of the right to withdraw after full performance requires prior express consent, information about that consequence and the consumer's acknowledgement in accordance with the law. An enquiry or advance payment is not in itself a waiver of statutory rights. Complaints and correction of defective performance are handled in accordance with applicable law.",
  },
  delivery: {
    heading: "Preparation time, format and validity",
    text: "Standard preparation takes up to 24 hours once all required information, documentation and the advance payment have been received, subject to confirmed service conditions. Incomplete, inconsistent or uncertain information must first be completed or clarified. Non-standard cases may require an individually agreed timeframe. The document is delivered after settlement of the remaining balance.",
    validity: "An EPC is generally valid for 10 years from its preparation date. It may become invalid sooner if construction or installation work changes the property's energy performance, for example replacing windows, changing the heat source or adding insulation. A change of tenant alone does not require a new certificate if the existing one remains valid.",
    paper: "Every customer receives the original electronic certificate with its registration number and the authorised specialist's appropriate electronic signature (qualified, trusted or personal). Our standalone service does not offer a paper version. You can print the delivered file yourself to provide the required printout to a tenant. Customers using SERPAKOWSKI brokerage for letting or selling property can additionally receive a printout at no extra charge. The certificate itself remains separately payable. A printout is not a separately issued paper original bearing a handwritten signature.",
  },
  verification: {
    heading: "How do you verify the certificate?",
    text: "Open the official public central register of building energy performance, select the list of certificates and enter the number shown on your document in the “Numer świadectwa” field. Compare the available details, including the address and dates. Keep the original signed file; a printout cannot itself be used to verify the electronic signature.",
    certificateNumber: "Certificate registration number: identifies the specific document in the register.",
    specialistNumber: "Specialist entry number: identifies the authorised person in a separate register. Search the “Numer wpisu” field. It is not the certificate registration number.",
  },
  responsibility: {
    heading: "Property owner responsibilities and our role",
    text: "SERPAKOWSKI accepts the order and payment, collects information, coordinates preparation and delivers the document. An authorised external specialist listed in the central register prepares and signs the certificate. Our check concerns the administrative scope, not an independent review of engineering calculations.",
    items: [
      "When concluding a sale in the form of a notarial deed, deliver the relevant certificate to the buyer. When concluding a tenancy agreement, provide the tenant with a copy of the paper certificate or a printout of an electronic certificate. Buyers and tenants cannot waive their statutory right to receive it.",
      "If a certificate has been prepared, advertisements or listings for sale or letting should state EU, EK, EP, the renewable energy share and specific CO₂ emissions.",
      "Failure to provide a required certificate may result in a fine. On sale, the notary records its delivery and, if it has not been delivered, informs the responsible party of the possible penalty.",
      "The information on this page is general; particular cases and exceptions need an individual assessment in accordance with current law.",
    ],
  },
  nationwide: { heading: "Energy Performance Certificates throughout Poland", text: "We coordinate certificates for properties across Poland, including Warsaw, Kraków, Wrocław, Gdańsk, Poznań, Łódź and Katowice. The standard process is remote, including for owners living abroad. If additional verification or an inspection is needed, we agree the next steps." },
  related: {
    heading: "Planning to let your property yourself?",
    text: "You can order individual services without comprehensive brokerage. Choose the assistance that suits your circumstances.",
    links: [
      { label: "Tailored rental agreement", path: "umowa-najmu", text: "A draft agreement reflecting the property and your arrangements with the tenant." },
      { label: "2D floor plan", path: "rzut-mieszkania", text: "A clear presentation of the property layout." },
      { label: "3D virtual tour", path: "spacer-3d", text: "An interactive presentation of the property." },
      { label: "Rental Assistance", path: "asystent-najmu", text: "Additional support during the tenancy." },
    ],
    brokerage: "If you need comprehensive letting brokerage in Warsaw, explore what our service includes. Under the Najem Split plan, the standard commission can be paid in 12 monthly instalments without interest for choosing this payment method, subject to the agreement. Split is currently in its pilot phase; an enquiry does not guarantee acceptance of an instruction. The Energy Performance Certificate remains a separately payable service in both plans.",
    brokerageLabel: "Comprehensive letting brokerage",
    splitLabel: "Explore Najem Split",
  },
  sources: {
    heading: "Official sources and certificate verification",
    text: "Use official sources to check the document, the specialist and current legislation. SERPAKOWSKI does not operate the central register.",
    links: [
      { label: "Public list of Energy Performance Certificates", url: sources.certificates },
      { label: "Register of authorised specialists", url: sources.specialists },
      { label: "Polish government guidance", url: sources.gov },
      { label: "Act on building energy performance", url: sources.law },
      { label: "Methodology regulation", url: sources.methodology },
      { label: "Official certificate templates (PDF)", url: sources.templates },
      { label: "Consumer Rights Act", url: sources.consumers },
      { label: "UOKiK - withdrawing from service contracts", url: sources.consumerGuide },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      { q: "What is an Energy Performance Certificate?", a: "It describes a building's or flat's energy demand for services such as heating, ventilation and hot water. It is not an energy audit or a guarantee of actual bills." },
      { q: "Is an EPC required when letting a flat?", a: "Generally, yes. When concluding a tenancy agreement, the tenant must receive a copy of the paper certificate or a printout of the electronic certificate, unless a statutory exception applies." },
      { q: "Is an EPC required when selling a property?", a: "Generally, yes. The buyer must receive the certificate for the building or flat being sold. This also applies to the sale of a cooperative ownership right to a dwelling, subject to statutory exceptions." },
      { q: "Is an EPC required for a flat smaller than 50 m²?", a: "A flat of this size is not automatically exempt. The exception relates to freestanding buildings with usable floor area below 50 m², not to flats in multi-unit buildings." },
      { q: "When might an EPC not be required?", a: "An example is an existing property used solely for your own needs and neither sold nor let. Polish law also specifies special exceptions for certain categories of buildings." },
      { q: "What are the possible consequences if a certificate is missing?", a: "Failure to deliver the certificate where required may result in a fine. In a sale, the notary informs the responsible party of the possible penalty if the certificate is not delivered." },
      { q: "Can a tenant waive the right to receive a certificate?", a: "No. A tenant or buyer cannot waive this right where the statutory obligation applies." },
      { q: "Can the certificate for an entire building replace the certificate for an individual flat?", a: "No. If the transaction concerns a flat, the required certificate should cover that part of the building. A building certificate can provide information for preparing the flat's certificate." },
      { q: "How much does an Energy Performance Certificate cost?", a: `The standard prices are ${en.flat} for a flat and ${en.house} for a single-family house, including VAT. Non-standard properties are quoted individually.` },
      { q: "Is VAT included?", a: "Yes. All published SERPAKOWSKI prices include VAT. There is no need to add VAT to the displayed price." },
      { q: "How much does a certificate for a single-family house cost?", a: `The standard price is ${en.house} including VAT, comprising an advance of ${en.advance} and a balance of ${en.houseBalance}, payable after readiness notification and before delivery. Non-standard cases are individually quoted.` },
      { q: "What documents and information should I prepare?", a: "Start with the property type, location, floor area and any known details about the building and its energy systems. Available floor plans, drawings and technical documentation may help. We agree what is necessary after contacting you." },
      { q: "Can the certificate be arranged remotely?", a: "Yes. The standard service is coordinated remotely, although the specialist may need documents, additional verification or an inspection where necessary." },
      { q: "Can I order from abroad?", a: "Yes, if your property is in Poland. Contact us and we will agree the next steps." },
      { q: "How long does preparation take?", a: "Standard preparation takes up to 24 hours from receipt of all required information, documentation and the advance payment, subject to confirmed service conditions. Any uncertainties must first be clarified. Delivery follows settlement of the remaining balance." },
      { q: "Who prepares and signs the certificate?", a: "An authorised external specialist listed in the central register. SERPAKOWSKI accepts and coordinates the order, and performs an administrative check, not an independent review of the engineering calculations." },
      { q: "Who receives payment and how is the fee divided?", a: `You pay SERPAKOWSKI: an advance of ${en.advance} forming part of the total, and the balance after notification of readiness, before delivery (${en.flatBalance} for a flat or ${en.houseBalance} for a house).` },
      { q: "In what format will I receive the certificate?", a: "You receive the original electronic document with the specialist's appropriate electronic signature and registration number. No paper version is offered with a standalone order. Our letting or sales brokerage customers can also receive a printout at no extra charge." },
      { q: "How can I verify its authenticity?", a: "Search the official public list of certificates by the document's registration number and compare its details. You can check the specialist in the separate register of authorised persons." },
      { q: "How long is the certificate valid?", a: "Generally 10 years from preparation, unless construction or installation work changes the energy performance sooner." },
      { q: "Is a new certificate needed when the tenant changes?", a: "No, if the existing certificate for the property remains valid. It should be provided to the new tenant in the appropriate form." },
      { q: "Is a new certificate needed after renovation?", a: "If the work changes the property's energy performance, for example by replacing windows or the heat source, the existing certificate may cease to be valid. Cosmetic changes alone do not automatically mean this." },
      { q: "Which energy performance details should be included in a property advertisement?", a: "Where a certificate has been prepared, a sale or letting listing or advertisement should include EU, EK, EP, the renewable energy share and specific CO₂ emissions." },
      { q: "Can I order the certificate without brokerage?", a: "Yes. It is a standalone service for properties throughout Poland." },
      { q: "Is the certificate included in Najem Solo or Najem Split?", a: "No. It is separately payable in both plans and when using sales brokerage. Our letting or sales brokerage customers may also receive a printout at no additional charge." },
    ],
  },
  contact: { heading: "Enquire about an Energy Performance Certificate", text: "Go to the contact form on the homepage, open “Additional information” and select “Energy Performance Certificate”. At this stage just request a callback; we will establish the property details later. An enquiry does not constitute a paid order.", cta: "Enquire about a certificate" },
  metadata: { title: `Energy Performance Certificate Poland from ${en.flat} | SERPAKOWSKI`, description: `EPCs for a flat ${en.flat} or a house ${en.house}, including VAT. Remote service throughout Poland, up to 24 hours from complete information, documents and advance payment under standard conditions.` },
};

export const epcCopy: Record<Locale, EpcLocaleCopy> = { pl: plCopy, ru: ruCopy, en: enCopy };
