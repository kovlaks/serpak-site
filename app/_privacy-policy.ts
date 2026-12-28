import type { PublicLanguage } from "../components/layout/PublicLanguageSelector";

export const privacyVersion = "2026-12-28";

type PolicySection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  links?: readonly { label: string; href: string }[];
};

type Policy = {
  title: string;
  versionLabel: string;
  intro: string;
  contentsLabel: string;
  sections: readonly PolicySection[];
};

const providerLinks = {
  google: "https://policies.google.com/privacy",
  analytics: "https://support.google.com/analytics/answer/6004245",
  vercel: "https://vercel.com/legal/privacy-notice",
  formspree: "https://formspree.io/legal/privacy-policy/",
  home: "https://rodo.home.pl/",
  sanity: "https://www.sanity.io/legal/privacy",
  upstash: "https://upstash.com/trust/privacy",
  openai: "https://openai.com/policies/eu-privacy-policy/",
  faktura: "https://faktura.pl/polityka-prywatnosci/",
  telegram: "https://telegram.org/privacy",
  whatsapp: "https://www.whatsapp.com/legal/privacy-policy-eea",
  uodo: "https://uodo.gov.pl/",
  gdpr: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  dpf: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en",
  scc: "https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj",
  uodoComplaint: "https://uodo.gov.pl/pl/138/155",
} as const;

export const privacyPolicies: Record<PublicLanguage, Policy> = {
  pl: {
    title: "Polityka prywatności",
    versionLabel: "Wersja z dnia",
    intro: "Ta polityka wyjaśnia, jak przetwarzamy dane osobowe w związku z korzystaniem ze strony SERPAKOWSKI Nieruchomości, zewnętrznych ankiet, kontaktami z agencją, obsługą transakcji i najmu oraz korzystaniem ze Strefy Najmu.",
    contentsLabel: "Spis treści",
    sections: [
      {
        id: "controller",
        title: "Administrator danych",
        paragraphs: [
          "Administratorem danych osobowych jest Serhii Kovlak, prowadzący działalność pod marką SERPAKOWSKI Nieruchomości, z adresem do korespondencji: ul. Nowy Świat 33/13, 00-029 Warszawa, Polska. NIP: 1133184502, REGON: 543202915.",
          "W sprawach dotyczących danych osobowych i wykonywania praw można skontaktować się bezpośrednio z administratorem.",
        ],
      },
      {
        id: "data-sources",
        title: "Jakie dane i od kogo otrzymujemy",
        paragraphs: [
          "Przetwarzanie może dotyczyć odwiedzających stronę, osób pytających o usługi, właścicieli, wynajmujących, sprzedających, kupujących, najemców i kandydatów na najemców, ich przedstawicieli i współwłaścicieli oraz kontaktów zawodowych i partnerów.",
          "W zależności od celu są to dane identyfikacyjne i kontaktowe, takie jak imię, nazwisko, telefon i adres e-mail, jeżeli są podane, oraz treść zgłoszeń i korespondencji, oczekiwania dotyczące nieruchomości, dane obiektu, uzgodnienia z klientem, a także dokumenty i rozliczenia niezbędne na danym etapie współpracy. Przy korzystaniu ze strony mogą powstawać dane techniczne, takie jak adres IP, informacje o przeglądarce i urządzeniu, data i czas żądania, odwiedzana strona, źródło ruchu i wybór języka.",
          "Dane otrzymujemy przede wszystkim bezpośrednio od osoby, której dotyczą. W związku z konkretną sprawą mogą też pochodzić od drugiej strony transakcji, przedstawiciela, osoby polecającej, uprawnionego partnera lub z rejestru publicznego. Jeżeli pozyskujemy dane pośrednio, przekazujemy wymagane informacje zgodnie z art. 14 RODO, o ile nie ma zastosowania ustawowy wyjątek.",
          "Prosimy podawać tylko informacje potrzebne do danej sprawy. Nie prosimy o dane szczególnych kategorii w zwykłych formularzach. Jeżeli takie dane okażą się konieczne w określonym przypadku, ich przetwarzanie wymaga podstawy z art. 6 RODO oraz konkretnego wyjątku określonego w art. 9 ust. 2 RODO.",
        ],
      },
      {
        id: "purposes",
        title: "Cele i podstawy prawne przetwarzania",
        paragraphs: [
          "Art. 6 ust. 1 lit. b RODO: przetwarzanie w zakresie niezbędnym do przygotowania oferty i zawarcia umowy na żądanie osoby, której dane dotyczą, jeśli jest lub zamierza zostać stroną umowy z agencją, oraz do wykonania zawartej z nią umowy. Dotyczy to w szczególności organizacji usług, transakcji, najmu, dokumentacji, rozliczeń i obsługi uzgodnionych świadczeń.",
          "Art. 6 ust. 1 lit. f RODO: prawnie uzasadniony interes administratora polegający na odpowiadaniu na ogólne zapytania, prowadzeniu korespondencji i kontaktów zawodowych, organizacji współpracy z przedstawicielami i drugą stroną, ochronie bezpieczeństwa i prawidłowego działania usług oraz ustalaniu, dochodzeniu lub obronie roszczeń, z uwzględnieniem praw i interesów osób, których dane dotyczą.",
          "Art. 6 ust. 1 lit. c RODO: wykonanie mających zastosowanie obowiązków prawnych, m.in. podatkowych i dotyczących prowadzenia wymaganej dokumentacji, udostępniania danych uprawnionym organom oraz przeciwdziałania praniu pieniędzy i finansowaniu terroryzmu (AML), gdy przepisy obejmują daną usługę.",
          "Art. 6 ust. 1 lit. a RODO: zgoda na opcjonalną analitykę i inne działania wymagające zgody, jeżeli są prowadzone. Zgoda na komunikację marketingową jest odrębna od zgłoszenia i od zapoznania się z polityką prywatności. Można ją wycofać bez wpływu na zgodność z prawem wcześniejszego przetwarzania.",
        ],
      },
      {
        id: "contact-forms",
        title: "Formularze kontaktowe na stronie",
        paragraphs: [
          "Formularze na stronie służą do przyjmowania zgłoszeń dotyczących nieruchomości i usług agencyjnych. W zależności od formularza przekazujemy imię, numer telefonu, wiadomość, wybór usługi lub numer oferty, a w określonych formularzach również adres nieruchomości oraz kontekst zgłoszenia, np. język i stronę źródłową. Niektóre pola są wymagane technicznie, aby przekazać i obsłużyć zgłoszenie.",
          "Do technicznego przyjmowania zgłoszeń używamy Formspree. Dane są wykorzystywane do odpowiedzi, wstępnej oceny sprawy i ewentualnego dalszego kontaktu. Jeżeli nie podasz potrzebnych danych kontaktowych, możemy nie być w stanie odpowiedzieć. Możesz również skontaktować się z nami bezpośrednio.",
        ],
        links: [{ label: "Prywatność w Formspree", href: providerLinks.formspree }],
      },
      {
        id: "google-forms",
        title: "Ankiety dotyczące zakupu i sprzedaży nieruchomości",
        paragraphs: [
          "Serhii Kovlak (SERPAKOWSKI Nieruchomości) jest administratorem odpowiedzi w ankietach agencyjnych prowadzonych w Formularzach Google (Google Forms). Ankieta pozwala opisać zakup, sprzedaż lub oba kierunki, abyśmy mogli poznać sytuację, odpowiedzieć na pytania, przygotować ofertę i skontaktować się w preferowany sposób.",
          "W zależności od odpowiedzi możemy otrzymać imię, numer telefonu, preferowany sposób kontaktu i komentarze. Ankieta obejmuje także etap i terminy transakcji, budżet, sposób finansowania, zawarte umowy i dokonane wpłaty, oczekiwany zakres pomocy oraz informacje o lokalizacji, cechach, cenie i stanie prawnym nieruchomości, w tym o własności, obciążeniach, hipotece lub najmie.",
          "Odpowiedzi na pytania o transakcję i podanie danych kontaktowych są dobrowolne. Aby wysłać ankietę, należy wybrać zakup lub sprzedaż jako pierwszy temat i potwierdzić zapoznanie się z polityką prywatności. Potwierdzenie nie oznacza zgody na marketing. Prosimy nie wpisywać w komentarzach numerów dokumentów, numeru PESEL, numerów rachunków bankowych, danych identyfikujących inne osoby, danych o zdrowiu, innych szczególnych kategorii danych ani informacji o karalności. Dokumenty prosimy przesyłać wyłącznie uzgodnionym, odpowiednim kanałem.",
          "Formularz nie wymaga logowania do konta Google ani obowiązkowego podawania adresu e-mail. Kontakt z agencją jest możliwy również bez ankiety. Brak kontaktu może uniemożliwić odpowiedź, jeśli nie mamy innego sposobu dotarcia do Ciebie. Wybór komunikatora w ankiecie sam w sobie nie powoduje przekazania odpowiedzi dostawcy tego komunikatora.",
          "Odpowiedzi są przyjmowane i przechowywane za pośrednictwem usług Google, na koncie wykorzystywanym przez agencję. Dostęp do odpowiedzi jest przeznaczony dla administratora oraz osób upoważnionych do obsługi zgłoszeń. Google zapewnia technologię formularza i przechowywania; może także przetwarzać dane związane z działaniem własnych usług zgodnie z ich warunkami i polityką prywatności. Google może zachować wersję roboczą odpowiedzi osoby korzystającej z zalogowanego konta, zgodnie z zasadami tej usługi. Jeśli formularz jest połączony z arkuszem, kopie odpowiedzi w formularzu i arkuszu są odrębnymi zapisami. Nie deklarujemy lokalizacji przechowywania wyłącznie w EOG.",
          "Podstawą jest art. 6 ust. 1 lit. b RODO w zakresie działań niezbędnych do zawarcia umowy z agencją podjętych na Twoje żądanie, jeżeli zamierzasz zostać stroną tej umowy, albo lit. f w zakresie uzasadnionego interesu obsługi zapytań i korespondencji, z uwzględnieniem Twoich praw i interesów. Ankieta nie jest zawarciem umowy ani zgodą na reklamę. Okres przechowywania wyjaśniono w części dotyczącej retencji. Informacje o prawach, wycofaniu zgody i kontakcie z administratorem podano w dalszych częściach.",
        ],
        links: [{ label: "Polityka prywatności Google", href: providerLinks.google }, { label: "Okresy przechowywania danych", href: "#retention" }, { label: "Twoje prawa", href: "#rights" }],
      },
      {
        id: "purchase-sale",
        title: "Zakup i sprzedaż nieruchomości",
        paragraphs: [
          "Obsługując zapytania, możemy dostosować propozycje do oczekiwań, budżetu, terminów, finansowania i okoliczności dotyczących obiektu. W razie rozpoczęcia współpracy mogą być potrzebne dane stron, przedstawicieli, właścicieli i współwłaścicieli, informacje o prawie do nieruchomości, obciążeniach, dokumentach i uzgodnieniach oraz dane niezbędne do przygotowania i rozliczenia usługi.",
          "Podanie dokumentów tożsamości i danych wymaganych do czynności prawnych powinno następować dopiero na właściwym etapie, gdy są potrzebne. Pośrednictwo w sprzedaży i zakupie nieruchomości jest działalnością objętą przepisami AML. Jeżeli podejmujemy takie czynności, zakres wymaganej weryfikacji, danych i obowiązek ich dostarczenia w konkretnej sprawie określają właściwe przepisy prawa.",
        ],
      },
      {
        id: "rental",
        title: "Najem, pośrednictwo i obsługa klientów",
        paragraphs: [
          "Na potrzeby organizacji najmu możemy przetwarzać dane kontaktowe właścicieli, najemców, kandydatów i ich przedstawicieli, informacje o nieruchomości, uzgodnionych warunkach, oczekiwaniach, terminach i dokumentacji. W uzasadnionym zakresie mogą być potrzebne dane do oceny kandydata, zawarcia umowy, przekazania lokalu i dalszej obsługi. Dane przekazane do sprawdzenia nie są gwarancją zawarcia umowy.",
          "W toku uzgodnionej współpracy przetwarzamy umowy, protokoły, dokumentację zdjęciową i inne dokumenty niezbędne do wykonania usług, informacje o zobowiązaniach i płatnościach, faktury, historię uzgodnień, wnioski o usługi, zgłoszenia usterek i reklamacje. Obowiązki AML dotyczą pośrednictwa w najmie lub dzierżawie na zasadach przewidzianych w ustawie, z wyjątkiem czynności zmierzających do zawarcia umowy, w której miesięczny czynsz wynosi mniej niż równowartość 10 000 euro.",
        ],
      },
      {
        id: "rental-portal",
        title: "Strefa Najmu i dostęp klienta",
        paragraphs: [
          "Na stronie funkcjonują strefy dla uprawnionych właścicieli i najemców. Ich zakres zależy od konkretnej nieruchomości i współpracy. Obejmuje m.in. identyfikację sprawy i uprawnienie do dostępu, dane najmu i kontaktów, dokumenty, harmonogramy, informacje o płatnościach i ich statusach, historię operacji, zgłoszenia usterek, zainteresowanie przedłużeniem najmu oraz zapytania dotyczące dodatkowych usług.",
          "Dane obsługiwane są w systemie agencji z wykorzystaniem Arkuszy Google oraz dokumentów w Google Drive. Właściciel i najemca mogą otrzymywać dane drugiej strony potrzebne do obsługi danego najmu, w zakresie ustalonych uprawnień. Zgłoszenie usługi może być przekazane do osoby obsługującej sprawę, a techniczne powiadomienia mogą korzystać z Formspree.",
          "Ochrona dostępu wykorzystuje mechanizmy uwierzytelniania, pliki sesyjne i środki bezpieczeństwa. Dane związane z próbami dostępu mogą być przetwarzane przez techniczne narzędzie ochronne. Informacje w Strefie Najmu służą do obsługi uzgodnionej współpracy i rozliczeń; system nie dokonuje przelewów w imieniu klienta ani nie podejmuje decyzji o przyznaniu kredytu.",
          "Podstawą jest przetwarzanie niezbędne do wykonania umowy, jeżeli osoba jest jej stroną (art. 6 ust. 1 lit. b RODO); uzasadniony interes w obsłudze relacji, w tym kontaktów z drugą stroną, która nie jest stroną umowy z agencją, ochronie danych i roszczeń, z uwzględnieniem praw i interesów tej osoby (lit. f), albo wymagany obowiązek prawny (lit. c). Korzystanie z portalu nie oznacza zakupu dodatkowej usługi.",
        ],
      },
      {
        id: "communication",
        title: "Poczta elektroniczna, komunikatory i kontakty zawodowe",
        paragraphs: [
          "W komunikacji korzystamy m.in. z poczty home.pl i Gmail oraz udostępniamy kanały Telegram i WhatsApp. Jeżeli wybierzesz inny dostępny i uzgodniony kanał kontaktu, dane będą używane do prowadzenia korespondencji w tym kanale. W związku z komunikacją mogą być przetwarzane dane kontaktowe, treść wiadomości i załączniki oraz informacje techniczne związane z dostarczeniem wiadomości.",
          "Dane kontaktowe kontrahentów, ich pracowników, przedstawicieli oraz partnerów przetwarzamy, aby uzgadniać i realizować współpracę, przygotowywać dokumenty i rozliczenia oraz odpowiadać na zapytania. Samo otrzymanie zapytania nie uprawnia do wykorzystania danych do marketingu. Dostawcy komunikatorów i poczty stosują również własne warunki i informacje o prywatności.",
        ],
        links: [{ label: "Telegram", href: providerLinks.telegram }, { label: "WhatsApp", href: providerLinks.whatsapp }],
      },
      {
        id: "recipients",
        title: "Odbiorcy i dostawcy usług",
        paragraphs: [
          "Dane mogą być udostępniane osobom upoważnionym przez administratora oraz dostawcom potrzebnym do świadczenia usług. W zależności od sprawy są to: Vercel (hosting i działanie aplikacji), Formspree (obsługa zgłoszeń), home.pl i Google (poczta), Google (Formularze, Arkusze i Dysk, a przy zgodzie na analitykę - Google Analytics), Sanity (materiały zdjęciowe nieruchomości), a w zakresie technicznych zabezpieczeń aplikacji - dostawca narzędzi Redis, jeśli jest wykorzystywane w danej funkcji.",
          "Do przygotowywania i redagowania korespondencji wykorzystujemy także narzędzie ChatGPT (OpenAI); w zależności od zadania mogą to być dane kontaktowe i informacje dotyczące uzgodnionych płatności. Narzędzie wspiera przygotowanie treści, a nie podejmuje decyzji o kliencie. Do wystawiania faktur używamy Faktura.pl. Celem jest odpowiednio obsługa komunikacji oraz realizacja rozliczeń i obowiązków podatkowych.",
          "W zakresie potrzebnym do konkretnej usługi odbiorcami mogą być druga strona transakcji lub najmu, uprawniony przedstawiciel, kancelaria notarialna lub prawna, księgowość, współpracujące agencje, podwykonawcy oraz dostawcy dodatkowej weryfikacji lub ubezpieczenia, jeżeli taka usługa jest odrębnie uzgodniona. Dane mogą także otrzymać organy, gdy wynika to z prawa.",
          "Rola dostawcy zależy od realizowanej czynności oraz warunków usługi. Podmioty przetwarzające dane na rzecz administratora powinny działać na podstawie wymaganej umowy zgodnie z art. 28 RODO. Dostawca świadczący usługę bezpośrednio użytkownikowi może również działać we własnym zakresie zgodnie ze swoją polityką. Informacje dostępne u dostawców nie zastępują ustalenia warunków konkretnej usługi.",
        ],
        links: [
          { label: "Vercel", href: providerLinks.vercel }, { label: "Formspree", href: providerLinks.formspree },
          { label: "home.pl", href: providerLinks.home }, { label: "Google", href: providerLinks.google },
          { label: "Sanity", href: providerLinks.sanity }, { label: "Upstash", href: providerLinks.upstash },
          { label: "OpenAI", href: providerLinks.openai }, { label: "Faktura.pl", href: providerLinks.faktura },
        ],
      },
      {
        id: "transfers",
        title: "Przekazywanie danych poza EOG",
        paragraphs: [
          "Korzystanie z usług niektórych dostawców, w szczególności międzynarodowych usług hostingowych, formularzy, poczty lub komunikatorów, może wiązać się z przechowywaniem, przetwarzaniem lub dostępem do danych poza Europejskim Obszarem Gospodarczym, m.in. w Stanach Zjednoczonych. Nie deklarujemy, że wszystkie dane pozostają wyłącznie w EOG.",
          "Przekazanie danych do państw trzecich wymaga podstawy przewidzianej w rozdziale V RODO. Może nią być decyzja Komisji Europejskiej stwierdzająca odpowiedni stopień ochrony w zakresie, w jakim dotyczy odbiorcy, lub odpowiednie zabezpieczenia, np. standardowe klauzule umowne, z uwzględnieniem okoliczności i wymaganych środków uzupełniających. Mechanizm należy ustalić według danego odbiorcy i konkretnych warunków usługi, nie tylko według nazwy dostawcy.",
          "Informacje o właściwych podstawach przekazania i sposobie uzyskania kopii mających zastosowanie zabezpieczeń można uzyskać, kontaktując się z administratorem.",
        ],
        links: [{ label: "Komisja Europejska: ramy UE-USA", href: providerLinks.dpf }, { label: "Standardowe klauzule umowne UE", href: providerLinks.scc }],
      },
      {
        id: "retention",
        title: "Okresy przechowywania danych",
        paragraphs: [
          "Dane z ogólnych zapytań, formularzy kontaktowych, ankiet dotyczących zakupu lub sprzedaży nieruchomości i związanej z nimi korespondencji, które nie doprowadziły do zawarcia umowy, przechowujemy tylko tak długo, jak jest to potrzebne, maksymalnie przez 12 miesięcy od zakończenia obsługi zgłoszenia. Dane kandydatów niewybranych do najmu przechowujemy maksymalnie przez 3 miesiące od zakończenia wyboru najemcy. Potrzebę dalszego przechowywania tych danych sprawdzamy co miesiąc. Zbędne dane usuwamy wcześniej. Po upływie tych terminów zachowujemy tylko dane niezbędne do wykonania obowiązku prawnego lub do ustalenia, dochodzenia lub obrony konkretnych roszczeń.",
          "Dane związane z zawartą umową, najmem i Strefą Najmu przechowujemy przez okres realizacji współpracy, a następnie jeżeli jest to potrzebne dla obowiązków prawnych, rozliczeń lub roszczeń. Czas przechowywania dokumentów podatkowych określa prawo; co do zasady termin przedawnienia zobowiązania podatkowego wynosi pięć lat od końca roku kalendarzowego, w którym upłynął termin płatności podatku, z uwzględnieniem ustawowych wyjątków. Zasady przedawnienia roszczeń zależą od rodzaju roszczenia.",
          "Jeżeli zastosowanie mają obowiązki AML, dokumenty i informacje wskazane w ustawie przechowuje się przez wymagany okres, co do zasady pięć lat, liczony odpowiednio od zakończenia stosunków gospodarczych, transakcji okazjonalnej lub wykonania analizy. Dane techniczne przechowuje się w zakresie potrzebnym do działania, diagnostyki, bezpieczeństwa i rozliczalności. Dane dotyczące zgody i wycofania zgody przechowuje się w zakresie potrzebnym do wykazania zgodności lub respektowania sprzeciwu.",
          "Kopie danych, w tym ewentualne kopie zapasowe, podlegają odpowiednim kryteriom retencji i technicznym cyklom danego dostawcy. Nie oznacza to, że każdy zapis jest usuwany automatycznie. Jeśli zachodzą szczególne okoliczności, właściwy okres lub sposób jego ustalenia można uzyskać u administratora.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies, podobne technologie i analityka",
        paragraphs: [
          "Strona zapisuje wybór użytkownika dotyczący kategorii cookies oraz datę tego wyboru w pamięci lokalnej przeglądarki. W strefach klienta mogą być stosowane pliki sesyjne niezbędne do utrzymania żądanego dostępu. Rozwiązania niezbędne do świadczenia usługi mogą działać bez odrębnej zgody w granicach przewidzianych prawem; opcjonalne technologie wymagające zgody uruchamia się po jej udzieleniu.",
          "Strona jest przygotowana do Google Analytics 4. Jeżeli analityka jest aktywna, skrypt jest uruchamiany po włączeniu analityki w ustawieniach cookies. Może wykorzystywać identyfikatory analityczne, informacje techniczne i dane o korzystaniu ze strony. Cel stanowi analiza ruchu i poprawa strony, na podstawie art. 6 ust. 1 lit. a RODO. Nie utożsamiamy obecności opcji marketingowej w ustawieniach z aktywnością konkretnego narzędzia reklamowego.",
          "Wybrane prezentacje nieruchomości mogą zawierać odtwarzacz YouTube. Osadzone wideo jest ładowane po wybraniu odtwarzania; może to powodować połączenie z serwisem Google/YouTube i przetwarzanie danych technicznych według jego zasad. Można nie uruchamiać odtwarzacza.",
          "Możesz odrzucić opcjonalne kategorie, zmienić lub cofnąć zgodę w ustawieniach cookies dostępnych w stopce. Zmiana zgody nie wpływa na zgodność z prawem wcześniejszego przetwarzania. Możesz również ograniczyć cookies lub wyczyścić pamięć lokalną w przeglądarce, co może wpłynąć na działanie niektórych funkcji. Zasady przechowywania i odczytu informacji na urządzeniu określa również art. 399 Prawa komunikacji elektronicznej.",
        ],
        links: [{ label: "Polityka cookies", href: "/pl/polityka-cookies" }, { label: "Google Analytics i prywatność", href: providerLinks.analytics }],
      },
      {
        id: "marketing-automation",
        title: "Marketing i zautomatyzowane decyzje",
        paragraphs: [
          "Przekazanie zapytania nie stanowi zgody na marketing. Jeżeli prowadzimy marketing bezpośredni za pomocą środków komunikacji elektronicznej, wymagane zgody uzyskujemy odrębnie zgodnie z obowiązującymi przepisami, w tym art. 398 Prawa komunikacji elektronicznej. Zgodę można wycofać, a wobec przetwarzania w celach marketingu bezpośredniego wnieść sprzeciw w dowolnej chwili.",
          "W ramach opisanych funkcji strony ankiety służą do zebrania informacji, a Strefa Najmu do prezentacji i obsługi danych. Nie przewidziano w tych funkcjach podejmowania wyłącznie zautomatyzowanych decyzji wywołujących skutki prawne lub podobnie istotnie wpływających na klienta w rozumieniu art. 22 RODO. Ewentualna odrębna usługa weryfikacyjna może mieć własne zasady, które należy przekazać przed jej użyciem.",
        ],
      },
      {
        id: "rights",
        title: "Twoje prawa i prawo do skargi",
        paragraphs: [
          "Na zasadach określonych w art. 15-22 RODO masz prawo dostępu do danych i otrzymania kopii, sprostowania, usunięcia i ograniczenia przetwarzania. W zakresie danych przetwarzanych automatycznie na podstawie zgody lub umowy masz prawo do przenoszenia danych, w granicach określonych w art. 20 RODO.",
          "Masz prawo wnieść sprzeciw wobec przetwarzania na podstawie uzasadnionego interesu z przyczyn związanych z Twoją szczególną sytuacją. W przypadku marketingu bezpośredniego sprzeciw przysługuje bez podania przyczyny. Jeżeli podstawą jest zgoda, możesz ją wycofać w każdej chwili.",
          "Aby skorzystać z praw, skontaktuj się z administratorem. Możemy zwrócić się o informacje niezbędne do potwierdzenia tożsamości, jeżeli zachodzą uzasadnione wątpliwości. Odpowiedź jest co do zasady udzielana nie później niż w ciągu miesiąca od otrzymania żądania. W razie potrzeby termin można przedłużyć o dalsze dwa miesiące na warunkach RODO, informując o tym i o przyczynach w pierwszym miesiącu. Masz także prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO) w Polsce albo właściwego organu nadzorczego w miejscu zwykłego pobytu, pracy lub domniemanego naruszenia.",
        ],
        links: [{ label: "Urząd Ochrony Danych Osobowych", href: providerLinks.uodo }, { label: "Jak złożyć skargę do UODO", href: providerLinks.uodoComplaint }, { label: "Rozporządzenie (UE) 2016/679 (RODO)", href: providerLinks.gdpr }],
      },
      {
        id: "voluntary-security",
        title: "Dobrowolność danych, bezpieczeństwo i zmiany polityki",
        paragraphs: [
          "Podanie informacji jest co do zasady dobrowolne. Niektóre dane są jednak niezbędne do odpowiedzi, przygotowania lub wykonania umowy, udostępnienia funkcji klienta albo wypełnienia obowiązków ustawowych. Ich brak może uniemożliwić wykonanie danej czynności; szczegółowe wymagania zależą od sprawy. Zapoznanie się z polityką nie jest zgodą na każde przetwarzanie ani na działania reklamowe.",
          "Stosujemy środki organizacyjne i techniczne dostosowane do charakteru danych i funkcji, m.in. ograniczenia dostępu do stref klientów oraz dokumentów i bezpieczne połączenia. Prosimy nie udostępniać danych dostępowych, korzystać wyłącznie z uzgodnionych kanałów przekazywania dokumentów i zgłaszać problemy związane z prywatnością administratorowi. Żaden system nie pozwala obiecać całkowitego braku ryzyka.",
          "Polityka jest aktualizowana, gdy zmienia się charakter działalności, usługi lub wymagania prawne. Aktualna wersja jest dostępna na tej stronie.",
        ],
      },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    versionLabel: "Редакция от",
    intro: "Эта политика объясняет, как мы обрабатываем персональные данные при использовании сайта SERPAKOWSKI Nieruchomości, внешних анкет, обращении в агентство, сопровождении сделок и аренды, а также при использовании личного кабинета Strefa Najmu.",
    contentsLabel: "Содержание",
    sections: [
      {
        id: "controller",
        title: "Администратор персональных данных",
        paragraphs: [
          "Администратор персональных данных - Serhii Kovlak, ведущий деятельность под брендом SERPAKOWSKI Nieruchomości. Адрес для корреспонденции: ul. Nowy Świat 33/13, 00-029 Warszawa, Polska. NIP: 1133184502, REGON: 543202915.",
          "По вопросам обработки персональных данных и реализации Ваших прав Вы можете обратиться непосредственно к администратору.",
        ],
      },
      {
        id: "data-sources",
        title: "Какие данные и от кого мы получаем",
        paragraphs: [
          "Обработка может касаться посетителей сайта, лиц, обращающихся за услугами, собственников, арендодателей, продавцов, покупателей, арендаторов и кандидатов на аренду, их представителей и совладельцев, а также деловых контактов и партнёров.",
          "В зависимости от цели это идентификационные и контактные данные, включая имя, фамилию, телефон и электронную почту, если они предоставлены, а также содержание обращений и переписки, пожелания относительно недвижимости, данные объекта, договорённости с клиентом, а также документы и сведения о расчётах, необходимые на соответствующем этапе сотрудничества. При использовании сайта могут возникать технические данные: IP-адрес, сведения о браузере и устройстве, дата и время запроса, посещённая страница, источник перехода и выбор языка.",
          "Мы получаем данные преимущественно непосредственно от лица, которого они касаются. В конкретной ситуации они могут также поступить от другой стороны сделки, представителя, лица, давшего рекомендацию, уполномоченного партнёра или из публичного реестра. При получении данных не от самого субъекта предоставляем необходимую информацию в соответствии со ст. 14 GDPR (RODO), если не действует предусмотренное законом исключение.",
          "Просим предоставлять только сведения, необходимые для конкретной ситуации. В обычных формах мы не запрашиваем специальные категории персональных данных. Если такие данные окажутся необходимы в отдельном случае, их обработка требует основания по ст. 6 GDPR и конкретного исключения, предусмотренного ст. 9 п. 2 GDPR.",
        ],
      },
      {
        id: "purposes",
        title: "Цели и правовые основания обработки",
        paragraphs: [
          "Ст. 6 п. 1 лит. b GDPR: обработка в объёме, необходимом для подготовки предложения и заключения договора по запросу субъекта данных, если он является или намерен стать стороной договора с агентством, а также исполнения заключённого с ним договора. В частности, это организация услуг, сделок, аренды, документации, расчётов и согласованных услуг.",
          "Ст. 6 п. 1 лит. f GDPR: законный интерес администратора, заключающийся в ответах на общие обращения, ведении переписки и деловых контактов, организации сотрудничества с представителями и другой стороной, защите безопасности и нормальной работы сервисов, а также установлении, предъявлении требований и защите от них с учётом прав и интересов субъектов данных.",
          "Ст. 6 п. 1 лит. c GDPR: исполнение применимых юридических обязанностей, в частности налоговых, по ведению обязательной документации, предоставлению данных уполномоченным органам, противодействию отмыванию денег и финансированию терроризма (AML), когда законодательство распространяется на соответствующую услугу.",
          "Ст. 6 п. 1 лит. a GDPR: согласие на необязательную аналитику и иные действия, требующие согласия, если они осуществляются. Согласие на маркетинговую коммуникацию отдельно от обращения и ознакомления с политикой конфиденциальности. Его можно отозвать без влияния на законность предшествующей обработки.",
        ],
      },
      {
        id: "contact-forms",
        title: "Контактные формы сайта",
        paragraphs: [
          "Формы сайта предназначены для приёма обращений, касающихся недвижимости и услуг агентства. В зависимости от формы передаются имя, номер телефона, сообщение, выбранная услуга или номер предложения, а в отдельных формах также адрес объекта и контекст обращения, например язык и исходная страница. Некоторые поля технически обязательны для передачи и обработки обращения.",
          "Для технического приёма обращений используется Formspree. Данные используются для ответа, предварительной оценки ситуации и возможного дальнейшего контакта. При отсутствии необходимых контактных данных мы можем не суметь ответить. Вы также можете обратиться напрямую.",
        ],
        links: [{ label: "Конфиденциальность Formspree", href: providerLinks.formspree }],
      },
      {
        id: "google-forms",
        title: "Анкеты о покупке и продаже недвижимости",
        paragraphs: [
          "Serhii Kovlak (SERPAKOWSKI Nieruchomości) является администратором ответов в анкетах агентства, созданных в Google Forms. Анкета позволяет описать покупку, продажу или оба направления, чтобы мы могли понять Вашу ситуацию, ответить на вопросы, подготовить предложение и связаться с Вами предпочтительным способом.",
          "В зависимости от Ваших ответов мы можем получить имя, номер телефона, предпочтительный способ связи и комментарии. Анкета также охватывает этап и сроки сделки, бюджет, способ финансирования, подписанные договоры, внесённые платежи, необходимую Вам помощь и сведения об объекте, включая его расположение, характеристики, цену, правовой статус, сведения о собственности, обременениях, ипотеке или аренде.",
          "Отвечать на вопросы о сделке и оставлять контакты необязательно. Чтобы отправить анкету, выберите первое направление (покупка или продажа) и подтвердите ознакомление с Политикой конфиденциальности. Это подтверждение не означает согласия на рекламу. Просим не указывать в комментариях номера документов, PESEL, номера банковских счетов, сведения, позволяющие идентифицировать других людей, данные о здоровье, другие специальные категории данных или сведения о судимости. Документы передавайте только по согласованному подходящему каналу.",
          "Анкета не требует входа в аккаунт Google и обязательного указания электронной почты. Связаться с агентством можно и без анкеты. Отсутствие контактов может сделать ответ невозможным, если у нас нет другого способа связаться с Вами. Выбор мессенджера в анкете сам по себе не передаёт ответы поставщику этого мессенджера.",
          "Ответы принимаются и хранятся с использованием сервисов Google в аккаунте, используемом агентством. Доступ к ответам предназначен для администратора и уполномоченных лиц, обрабатывающих обращения. Google обеспечивает работу формы и хранения; он также может обрабатывать данные, связанные с работой собственных сервисов, согласно их условиям и политике конфиденциальности. Google может сохранять черновики ответов при заполнении из аккаунта, в соответствии с условиями сервиса. Если форма связана с таблицей, копии ответов в форме и таблице являются отдельными записями. Мы не заявляем, что данные хранятся исключительно в ЕЭЗ.",
          "Основание - ст. 6 п. 1 лит. b GDPR в части действий, необходимых для заключения договора с агентством по Вашему запросу, если Вы намереваетесь стать стороной договора, либо лит. f в части законного интереса обработки запросов и переписки с учётом Ваших прав и интересов. Анкета не является заключением договора или согласием на рекламу. Срок хранения описан в разделе о хранении данных. Информация о правах, отзыве согласия и связи с администратором приведена далее.",
        ],
        links: [{ label: "Политика конфиденциальности Google", href: providerLinks.google }, { label: "Сроки хранения данных", href: "#retention" }, { label: "Ваши права", href: "#rights" }],
      },
      {
        id: "purchase-sale",
        title: "Покупка и продажа недвижимости",
        paragraphs: [
          "При обработке запросов мы можем подбирать предложения с учётом требований, бюджета, сроков, финансирования и обстоятельств, касающихся недвижимости. При начале сотрудничества могут понадобиться данные сторон, представителей, собственников и совладельцев, сведения о правах на недвижимость, обременениях, документации и договорённостях, а также данные для подготовки и расчёта стоимости услуги.",
          "Документы, удостоверяющие личность, и данные, необходимые для юридических действий, следует передавать только на соответствующем этапе, когда они необходимы. Посредничество в покупке и продаже недвижимости подпадает под требования AML. При осуществлении таких действий объём необходимой проверки, данных и обязанность их предоставления в конкретной ситуации определяются соответствующими нормами закона.",
        ],
      },
      {
        id: "rental",
        title: "Аренда, посредничество и обслуживание клиентов",
        paragraphs: [
          "Для организации аренды мы можем обрабатывать контакты собственников, арендаторов, кандидатов и их представителей, информацию о недвижимости, согласованных условиях, требованиях, сроках и документах. В обоснованном объёме могут понадобиться данные для оценки кандидата, заключения договора, передачи объекта и дальнейшего сопровождения. Предоставление данных для проверки не гарантирует заключение договора.",
          "В ходе согласованного сотрудничества мы обрабатываем договоры, протоколы, фотодокументацию и другие необходимые для услуг документы, сведения об обязательствах и платежах, счета-фактуры, историю договорённостей, заявки на услуги, сообщения о неисправностях и претензии. Обязанности AML относятся к посредничеству при аренде на условиях закона, за исключением действий, направленных на заключение договора, в котором месячная арендная плата составляет менее эквивалента 10 000 евро.",
        ],
      },
      {
        id: "rental-portal",
        title: "Strefa Najmu и клиентские кабинеты",
        paragraphs: [
          "На сайте действуют кабинеты для уполномоченных владельцев и арендаторов. Их объём зависит от конкретного объекта и сотрудничества. Он включает, в частности, идентификацию дела и права доступа, данные аренды и контактов, документы, графики платежей, сведения о платежах и статусах, историю операций, сообщения о неисправностях, заинтересованность в продлении аренды и запросы дополнительных услуг.",
          "Данные обрабатываются в системе агентства с использованием Google Sheets и документов в Google Drive. Владелец и арендатор могут получать данные другой стороны, необходимые для обслуживания соответствующей аренды, в пределах установленных прав доступа. Заявка на услугу может быть передана лицу, занимающемуся соответствующим вопросом, а для технических уведомлений может использоваться Formspree.",
          "Для защиты доступа используются механизмы аутентификации, файлы сессии и меры безопасности. Данные о попытках доступа могут обрабатываться техническим инструментом защиты. Информация в Strefa Najmu служит для согласованного сопровождения и расчётов; система не осуществляет переводы от имени клиента и не принимает решения о выдаче кредита.",
          "Основание - обработка, необходимая для исполнения договора, если лицо является его стороной (ст. 6 п. 1 лит. b GDPR); законный интерес в сопровождении отношений, в том числе контактов с другой стороной, не являющейся стороной договора с агентством, защите данных и требований с учётом прав и интересов лица (лит. f), либо необходимая юридическая обязанность (лит. c). Использование портала не означает приобретения дополнительной услуги.",
        ],
      },
      {
        id: "communication",
        title: "Электронная почта, мессенджеры и деловые контакты",
        paragraphs: [
          "Для связи мы используем, в частности, почту home.pl и Gmail, а также предоставляем каналы Telegram и WhatsApp. Если Вы выберете другой доступный и согласованный канал, данные используются для переписки в этом канале. При взаимодействии могут обрабатываться контакты, содержание сообщений и вложений, а также технические сведения о доставке сообщений.",
          "Контактные данные контрагентов, их сотрудников, представителей и партнёров обрабатываются для согласования и осуществления сотрудничества, подготовки документации и расчётов, ответа на обращения. Получение запроса само по себе не означает разрешения на использование данных для маркетинга. Поставщики почты и мессенджеров применяют также собственные условия и политики конфиденциальности.",
        ],
        links: [{ label: "Telegram", href: providerLinks.telegram }, { label: "WhatsApp", href: providerLinks.whatsapp }],
      },
      {
        id: "recipients",
        title: "Получатели данных и внешние поставщики",
        paragraphs: [
          "Данные могут передаваться лицам, уполномоченным администратором, и поставщикам, необходимым для предоставления услуг. В зависимости от ситуации это: Vercel (хостинг и работа приложения), Formspree (обработка обращений), home.pl и Google (почта), Google (Forms, Sheets и Drive, а при согласии на аналитику - Google Analytics), Sanity (фотоматериалы объектов), а для технической защиты приложения - поставщик инструмента Redis, если он используется в соответствующей функции.",
          "Для подготовки и редактирования переписки мы также используем ChatGPT (OpenAI); в зависимости от задачи могут обрабатываться контакты и сведения о согласованных платежах. Инструмент помогает подготовить текст, а не принимает решения о клиенте. Для выставления счетов используется Faktura.pl. Цель соответственно заключается в сопровождении коммуникации, расчётов и исполнении налоговых обязанностей." ,
          "В объёме, необходимом для конкретной услуги, получателями могут быть другая сторона сделки или аренды, уполномоченный представитель, нотариальная или юридическая контора, бухгалтерия, сотрудничающие агентства и подрядчики, поставщики дополнительной проверки или страхования, если такая услуга согласована отдельно. Данные могут также получать органы в случаях, предусмотренных законом.",
          "Роль поставщика зависит от конкретного действия и условий сервиса. Обработчики, обрабатывающие данные от имени администратора, должны действовать на основании необходимого соглашения согласно ст. 28 GDPR. Поставщик, оказывающий услугу непосредственно пользователю, также может действовать в собственных целях согласно своей политике. Общая информация поставщика не заменяет установления условий конкретной услуги.",
        ],
        links: [
          { label: "Vercel", href: providerLinks.vercel }, { label: "Formspree", href: providerLinks.formspree },
          { label: "home.pl", href: providerLinks.home }, { label: "Google", href: providerLinks.google },
          { label: "Sanity", href: providerLinks.sanity }, { label: "Upstash", href: providerLinks.upstash },
          { label: "OpenAI", href: providerLinks.openai }, { label: "Faktura.pl", href: providerLinks.faktura },
        ],
      },
      {
        id: "transfers",
        title: "Передача данных за пределы ЕЭЗ",
        paragraphs: [
          "Использование сервисов некоторых поставщиков, в частности международных сервисов хостинга, форм, почты или мессенджеров, может предполагать хранение, обработку данных или доступ к ним за пределами Европейской экономической зоны, в том числе в США. Мы не заявляем, что все данные находятся исключительно на территории ЕЭЗ.",
          "Для передачи данных в третьи страны требуется основание, предусмотренное главой V GDPR. Это может быть решение Европейской комиссии о надлежащем уровне защиты в пределах его применимости к получателю или соответствующие гарантии, например стандартные договорные положения, с учётом обстоятельств и необходимых дополнительных мер. Механизм должен определяться по конкретному получателю и условиям сервиса, а не только по названию поставщика.",
          "Информацию о соответствующих основаниях передачи и способе получить копию применимых гарантий можно запросить у администратора.",
        ],
        links: [{ label: "Европейская комиссия: рамочное соглашение ЕС-США", href: providerLinks.dpf }, { label: "Стандартные договорные положения ЕС", href: providerLinks.scc }],
      },
      {
        id: "retention",
        title: "Сроки хранения данных",
        paragraphs: [
          "Если договор не заключён, мы храним данные из обычных обращений, контактных форм, анкет о покупке или продаже недвижимости и связанной с ними переписки только пока они нужны, максимум 12 месяцев после закрытия обращения. Данные кандидатов, которых не выбрали для аренды, храним до 3 месяцев после завершения подбора арендатора. Каждый месяц проверяем, нужны ли нам ещё эти данные. Ненужные сведения удаляем досрочно. По истечении этих сроков сохраняем только данные, необходимые для выполнения требований закона, обоснования или предъявления конкретных требований либо защиты от них.",
          "Данные, связанные с заключённым договором, арендой и Strefa Najmu, хранятся в течение сотрудничества и затем, если это необходимо для юридических обязанностей, расчётов или требований. Срок хранения налоговых документов определяется законом; по общему правилу срок давности налогового обязательства составляет пять лет с конца календарного года, в котором истёк срок уплаты налога, с учётом предусмотренных законом исключений. Сроки давности требований зависят от вида требования.",
          "Если применяются обязанности AML, предусмотренные законом документы и информация хранятся установленный срок, обычно пять лет с окончания деловых отношений, разовой операции либо выполнения анализа соответственно. Технические данные хранятся по мере необходимости для работы, диагностики, безопасности и подтверждения соблюдения правил; данные о согласии и его отзыве - в объёме, необходимом для подтверждения законности или соблюдения возражения.",
          "Копии данных, включая возможные резервные копии, подчиняются соответствующим критериям хранения и техническим циклам поставщика. Это не означает, что каждая запись автоматически удаляется. В особых обстоятельствах соответствующий срок или критерий его определения можно уточнить у администратора.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies, аналогичные технологии и аналитика",
        paragraphs: [
          "Сайт сохраняет выбор пользователя по категориям cookies и дату этого выбора в локальной памяти браузера. В клиентских кабинетах могут использоваться файлы сессии, необходимые для сохранения запрошенного доступа. Технологии, необходимые для предоставления услуги, могут работать без отдельного согласия в пределах, предусмотренных законом; необязательные технологии, требующие согласия, запускаются после его получения.",
          "На сайте предусмотрен Google Analytics 4. Если аналитика активна, скрипт запускается после включения аналитики в настройках cookies. Могут использоваться аналитические идентификаторы, технические сведения и данные об использовании сайта. Цель - анализ посещений и улучшение сайта на основании ст. 6 п. 1 лит. a GDPR. Наличие маркетинговой категории в настройках не означает, что активен конкретный рекламный инструмент.",
          "Некоторые презентации недвижимости могут содержать проигрыватель YouTube. Встроенное видео загружается после выбора воспроизведения; это может привести к соединению с сервисом Google/YouTube и обработке технических данных по его правилам. Можно не запускать проигрыватель.",
          "Вы можете отклонить необязательные категории, изменить или отозвать согласие в настройках cookies, доступных в нижней части сайта. Изменение согласия не влияет на законность предшествующей обработки. Можно также ограничить cookies или очистить локальную память в браузере, что может повлиять на некоторые функции. Правила хранения и доступа к информации на устройстве регулируются также ст. 399 польского Закона об электронных коммуникациях (Prawo komunikacji elektronicznej).",
        ],
        links: [{ label: "Политика cookies", href: "/ru/cookies" }, { label: "Google Analytics и конфиденциальность", href: providerLinks.analytics }],
      },
      {
        id: "marketing-automation",
        title: "Маркетинг и автоматизированное принятие решений",
        paragraphs: [
          "Отправка обращения не является согласием на маркетинг. Если мы ведём прямой маркетинг средствами электронной связи, необходимые согласия получаются отдельно в соответствии с применимыми нормами, включая ст. 398 польского Закона об электронных коммуникациях. Согласие можно отозвать, а против обработки для прямого маркетинга можно возразить в любое время.",
          "В рамках описанных функций сайта анкеты служат для получения информации, а Strefa Najmu - для представления и обработки данных. Эти функции не предусматривают исключительно автоматизированных решений, порождающих юридические последствия или аналогичным образом существенно влияющих на клиента в смысле ст. 22 GDPR. Отдельная услуга проверки может иметь собственные правила, информацию о которых необходимо предоставить до её использования.",
        ],
      },
      {
        id: "rights",
        title: "Ваши права и право на жалобу",
        paragraphs: [
          "На условиях ст. 15-22 GDPR Вы имеете право на доступ к данным и получение копии, исправление, удаление и ограничение обработки. Для данных, обрабатываемых автоматизированным способом на основании согласия или договора, Вы имеете право на перенос в пределах, предусмотренных ст. 20 GDPR.",
          "Вы вправе возразить против обработки на основании законного интереса по причинам, связанным с Вашей конкретной ситуацией. Для прямого маркетинга возражение не требует объяснения причин. Если основанием является согласие, Вы можете отозвать его в любое время.",
          "Для реализации прав обратитесь к администратору. При обоснованных сомнениях мы можем запросить сведения, необходимые для подтверждения личности. Ответ предоставляется, как правило, не позднее одного месяца после получения запроса. При необходимости срок можно продлить ещё на два месяца на условиях GDPR, уведомив о продлении и его причинах в течение первого месяца. Вы также можете подать жалобу председателю Управления по защите персональных данных Польши (Prezes Urzędu Ochrony Danych Osobowych, UODO) или компетентному надзорному органу по обычному месту жительства, работы или предполагаемого нарушения.",
        ],
        links: [{ label: "Управление по защите персональных данных Польши", href: providerLinks.uodo }, { label: "Как подать жалобу в UODO", href: providerLinks.uodoComplaint }, { label: "Регламент (ЕС) 2016/679 (GDPR)", href: providerLinks.gdpr }],
      },
      {
        id: "voluntary-security",
        title: "Добровольность данных, безопасность и изменения политики",
        paragraphs: [
          "Предоставление информации по общему правилу добровольно. Однако отдельные данные необходимы для ответа, подготовки или исполнения договора, использования клиентских функций либо исполнения установленных законом обязанностей. Их отсутствие может сделать соответствующее действие невозможным; подробные требования зависят от конкретной ситуации. Ознакомление с политикой не является согласием на любую обработку или рекламные действия.",
          "Мы применяем организационные и технические меры, соответствующие характеру данных и функций, в частности ограничения доступа к кабинетам и документам и защищённые соединения. Просим не передавать данные доступа, пользоваться только согласованными каналами передачи документов и сообщать администратору о проблемах с конфиденциальностью. Ни одна система не позволяет гарантировать полное отсутствие рисков.",
          "Политика обновляется при изменениях в деятельности, сервисах или требованиях законодательства. Актуальная редакция доступна на этой странице.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    versionLabel: "Version dated",
    intro: "This policy explains how we process personal data in connection with use of the SERPAKOWSKI Nieruchomości website, external questionnaires, enquiries to the agency, transaction and tenancy services, and the Rental Portal (Strefa Najmu).",
    contentsLabel: "Contents",
    sections: [
      {
        id: "controller",
        title: "Data controller",
        paragraphs: [
          "The data controller is Serhii Kovlak, conducting business under the brand SERPAKOWSKI Nieruchomości. Correspondence address: ul. Nowy Świat 33/13, 00-029 Warszawa, Poland. NIP: 1133184502, REGON: 543202915.",
          "For questions about personal data and exercising your rights, you can contact the controller directly.",
        ],
      },
      {
        id: "data-sources",
        title: "What data we receive and from whom",
        paragraphs: [
          "Processing may concern website visitors, people enquiring about services, owners, landlords, sellers, buyers, tenants and prospective tenants, their representatives and co-owners, as well as business contacts and partners.",
          "Depending on the purpose, this includes identification and contact details, such as first name, surname, telephone number and email address if provided, as well as enquiries and correspondence, property preferences, property information, arrangements with clients, and documents and settlement information needed at the relevant stage. Technical data may arise from website use, such as IP address, browser and device information, request date and time, page visited, traffic source and language choice.",
          "We receive data mainly from the person concerned. In a particular matter, it may also come from the other party to a transaction, a representative, a referring person, an authorised partner or a public register. When data is obtained indirectly, we provide the information required under Article 14 GDPR unless a statutory exception applies.",
          "Please provide only information necessary for the matter. We do not request special categories of personal data in ordinary forms. If such data is necessary in an individual case, processing it requires a basis under Article 6 GDPR and a specific exception under Article 9(2) GDPR.",
        ],
      },
      {
        id: "purposes",
        title: "Purposes and legal bases for processing",
        paragraphs: [
          "Article 6(1)(b) GDPR: processing necessary to prepare an offer and take steps towards entering into a contract at the data subject’s request if they are or intend to become a party to the contract with the agency, and performing the contract with that person. This includes organising services, transactions, tenancies, documentation, settlements and agreed services.",
          "Article 6(1)(f) GDPR: the controller’s legitimate interests in answering general enquiries, handling correspondence and professional contacts, organising cooperation with representatives and the other party, ensuring security and proper operation of services, and establishing, exercising or defending claims, taking account of the rights and interests of the people concerned.",
          "Article 6(1)(c) GDPR: complying with applicable legal obligations, including tax obligations, mandatory record keeping, disclosing information to authorised authorities, and anti-money laundering and counter-terrorist financing (AML) requirements where the service falls within the law.",
          "Article 6(1)(a) GDPR: consent to optional analytics and other activities requiring consent, where carried out. Consent to marketing communications is separate from making an enquiry or acknowledging this privacy policy. It can be withdrawn without affecting the lawfulness of processing before withdrawal.",
        ],
      },
      {
        id: "contact-forms",
        title: "Website contact forms",
        paragraphs: [
          "Website forms are used to receive enquiries concerning property and agency services. Depending on the form, we receive first name, telephone number, message, service selection or offer reference, and in particular forms also a property address and enquiry context, such as language and source page. Some fields are technically required to send and handle a request.",
          "We use Formspree to receive enquiries technically. Data is used to reply, assess the matter initially and make further contact where relevant. Without the necessary contact details, we may be unable to respond. You can also contact us directly.",
        ],
        links: [{ label: "Formspree privacy information", href: providerLinks.formspree }],
      },
      {
        id: "google-forms",
        title: "Property purchase and sale questionnaires",
        paragraphs: [
          "Serhii Kovlak (SERPAKOWSKI Nieruchomości) is the data controller for responses to agency questionnaires created in Google Forms. The questionnaire lets you describe a purchase, a sale or both directions, so that we can understand your circumstances, answer questions, prepare a proposal and contact you using your preferred channel.",
          "Depending on your answers, we may receive your name, phone number, preferred contact method and comments. The questionnaire also covers the stage and timing of the transaction, your budget, financing method, agreements signed, payments made, the support you need and details of the property, including its location, features, price, legal status, ownership, encumbrances, mortgage or tenancy.",
          "Answering questions about the transaction and providing contact details are optional. To submit the questionnaire, you must choose whether to start with buying or selling and confirm that you have read the Privacy Policy. This acknowledgement does not constitute consent to marketing. Please do not include document numbers, PESEL numbers, bank account numbers, information identifying other people, health information, other special categories of data or criminal conviction information in comments. Please send documents only through a suitable channel agreed with us.",
          "The questionnaire does not require signing in to Google or providing an email address mandatorily. You can also contact the agency without using the questionnaire. Without contact details, we may be unable to respond if we have no other way to reach you. Selecting a messenger in the questionnaire does not itself send responses to its provider.",
          "Responses are received and stored through Google services, in an account used by the agency. Access to responses is intended for the controller and people authorised to handle enquiries. Google provides the form and storage technology; it may also process data relating to the operation of its own services under its terms and privacy policy. Google may save draft answers when a form is completed while signed in, under the service’s own rules. If the form is linked to a sheet, the form responses and spreadsheet copies are separate records. We do not state that data is stored exclusively in the EEA.",
          "The basis is Article 6(1)(b) GDPR for steps necessary to enter into a contract with the agency at your request where you intend to become a party to the contract, or Article 6(1)(f) for the legitimate interest in handling enquiries and correspondence, taking account of your rights and interests. Completing a questionnaire does not conclude a contract or give consent to advertising. Retention is explained in the retention section. Details of your rights, withdrawal of consent and controller contact are set out below.",
        ],
        links: [{ label: "Google Privacy Policy", href: providerLinks.google }, { label: "Data retention", href: "#retention" }, { label: "Your rights", href: "#rights" }],
      },
      {
        id: "purchase-sale",
        title: "Property purchase and sale",
        paragraphs: [
          "In handling enquiries we may tailor proposals to requirements, budget, timing, financing and circumstances relating to a property. If cooperation starts, it may be necessary to process details of parties, representatives, owners and co-owners, information on property rights, encumbrances, documents and arrangements, and data required to prepare and account for the service.",
          "Identity documents and details needed for legal formalities should be supplied only at the appropriate stage when necessary. Brokerage in property purchase and sale falls within AML legislation. Where such activities are performed, the scope of required verification and data and the requirement to provide it in a particular case are determined by the relevant law.",
        ],
      },
      {
        id: "rental",
        title: "Letting, brokerage and client services",
        paragraphs: [
          "To organise a tenancy we may process contact details of owners, tenants, applicants and their representatives, and information about the property, agreed terms, requirements, timings and documents. Where justified, information may be needed to assess an applicant, conclude the agreement, hand over the property and provide further support. Providing information for verification does not guarantee that an agreement will be concluded.",
          "During agreed cooperation we process agreements, handover reports, photographic documentation and other documents necessary for services, information on obligations and payments, invoices, a history of arrangements, service enquiries, fault reports and complaints. AML requirements apply to rental brokerage under the statutory conditions, excluding activities aimed at concluding an agreement under which monthly rent is less than the equivalent of EUR 10,000.",
        ],
      },
      {
        id: "rental-portal",
        title: "Rental Portal and client access",
        paragraphs: [
          "The website provides portals for authorised owners and tenants. Their scope depends on the property and cooperation. They include, among other things, case identification and access rights, tenancy and contact details, documents, payment schedules, payment information and statuses, transaction history, fault reports, interest in renewing the tenancy and requests for additional services.",
          "Data is handled in the agency system using Google Sheets and documents in Google Drive. The owner and tenant may receive the other party’s data necessary for managing the particular tenancy, within designated access rights. A service request may be passed to the person handling the matter, and technical notifications may use Formspree.",
          "Authentication, session files and security measures protect access. Access-attempt data may be handled by a technical protection tool. Rental Portal information supports agreed cooperation and settlements; the system does not make transfers on the client’s behalf or make decisions on granting credit.",
          "The basis is processing necessary to perform a contract where the person is a party (Article 6(1)(b) GDPR); the legitimate interest in managing the relationship, including contacts with the other party who is not a party to the agency contract, and protecting data and claims, taking account of that person’s rights and interests (Article 6(1)(f)), or an applicable legal obligation (Article 6(1)(c)). Using the portal does not constitute a purchase of an additional service.",
        ],
      },
      {
        id: "communication",
        title: "Email, messengers and business contacts",
        paragraphs: [
          "For communication we use, among other things, home.pl and Gmail email, and make Telegram and WhatsApp channels available. If you choose another available and agreed contact channel, data is used for correspondence in that channel. Contact details, messages and attachments, and technical information relating to message delivery may be processed.",
          "Contact information of counterparties, their staff, representatives and partners is processed to arrange and carry out cooperation, prepare documents and settlements, and respond to enquiries. Receiving an enquiry alone does not authorise the use of data for marketing. Email and messenger providers also apply their own terms and privacy policies.",
        ],
        links: [{ label: "Telegram", href: providerLinks.telegram }, { label: "WhatsApp", href: providerLinks.whatsapp }],
      },
      {
        id: "recipients",
        title: "Data recipients and external service providers",
        paragraphs: [
          "Data may be disclosed to persons authorised by the controller and providers necessary to deliver services. Depending on the matter, these are: Vercel (hosting and application operation), Formspree (enquiry handling), home.pl and Google (email), Google (Forms, Sheets and Drive, and Google Analytics where analytics consent is given), Sanity (property photographic materials), and a Redis tool provider for technical application protection where used in a particular function.",
          "We also use ChatGPT (OpenAI) to assist in preparing and editing correspondence; depending on the task, this may involve contact details and information on agreed payments. The tool supports drafting and does not make decisions about clients. We use Faktura.pl to issue invoices. The purposes are supporting communication and performing settlements and tax obligations, respectively.",
          "To the extent necessary for the specific service, recipients may be the other party to the transaction or tenancy, an authorised representative, notarial or legal office, accounting services, cooperating agencies, contractors, and providers of additional verification or insurance if separately agreed. Public authorities may also receive information where the law requires it.",
          "A provider’s role depends on the processing activity and service terms. A processor acting on the controller’s behalf must operate under the required agreement pursuant to Article 28 GDPR. A provider offering a service directly to the user may also act independently under its own policy. General information available from a provider does not replace determining the terms of a specific service.",
        ],
        links: [
          { label: "Vercel", href: providerLinks.vercel }, { label: "Formspree", href: providerLinks.formspree },
          { label: "home.pl", href: providerLinks.home }, { label: "Google", href: providerLinks.google },
          { label: "Sanity", href: providerLinks.sanity }, { label: "Upstash", href: providerLinks.upstash },
          { label: "OpenAI", href: providerLinks.openai }, { label: "Faktura.pl", href: providerLinks.faktura },
        ],
      },
      {
        id: "transfers",
        title: "Data transfers outside the EEA",
        paragraphs: [
          "Using some providers, particularly international hosting, form, email or messenger services, may involve storage, processing or access to data outside the European Economic Area, including in the United States. We do not state that all data remains exclusively within the EEA.",
          "Transfers to third countries require a basis under Chapter V GDPR. This may be a European Commission adequacy decision to the extent it covers the recipient, or appropriate safeguards such as standard contractual clauses, taking account of the circumstances and any supplementary measures required. The mechanism must be determined for the specific recipient and service terms, not by the provider's name alone.",
          "Information about the applicable basis for a transfer and how to obtain a copy of applicable safeguards can be requested from the controller.",
        ],
        links: [{ label: "European Commission: EU-US framework", href: providerLinks.dpf }, { label: "EU standard contractual clauses", href: providerLinks.scc }],
      },
      {
        id: "retention",
        title: "Data retention periods",
        paragraphs: [
          "If no contract is concluded, we keep data from general enquiries, contact forms, property purchase or sale questionnaires and related correspondence only as long as needed, for up to 12 months after we close the enquiry. We keep data about unsuccessful rental applicants for up to 3 months after the tenant selection process ends. We review these records monthly and delete data sooner when it is no longer needed. Beyond these periods, we retain only the data necessary to meet a legal obligation or to establish, exercise or defend specific legal claims.",
          "Data relating to concluded agreements, tenancy and the Rental Portal is retained for the duration of cooperation and thereafter where needed for legal obligations, settlements or claims. The law determines the retention of tax documents; as a general rule a tax liability becomes time-barred five years from the end of the calendar year in which the tax payment deadline expired, subject to statutory exceptions. Limitation periods depend on the type of claim.",
          "Where AML obligations apply, records and information specified by law are retained for the required period, generally five years from the end of the business relationship, an occasional transaction or completion of the analysis, as applicable. Technical data is retained as necessary for operation, diagnostics, security and accountability. Consent and withdrawal data is retained as necessary to demonstrate compliance or respect an objection.",
          "Copies of data, including any backups, are subject to appropriate retention criteria and the technical cycles of the relevant provider. This does not mean every record is deleted automatically. In particular circumstances you can ask the controller about the relevant period or criteria.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies, similar technologies and analytics",
        paragraphs: [
          "The website saves a user's category choices and the date of the choice in the browser's local storage. Client portals may use session files necessary to maintain requested access. Technologies necessary to provide a service may operate without separate consent within the limits of the law; optional technologies needing consent are activated after consent is given.",
          "The website is set up for Google Analytics 4. Where analytics is active, the script is activated after analytics is enabled in cookie settings. It may use analytics identifiers, technical information and website usage data. The purpose is to analyse traffic and improve the website, based on Article 6(1)(a) GDPR. The presence of a marketing category in the settings does not mean a specific advertising tool is active.",
          "Selected property presentations may contain a YouTube player. Embedded video loads after choosing to play it, which may connect to Google/YouTube and involve processing of technical data under its rules. You can choose not to start the player.",
          "You can reject optional categories, change or withdraw consent in cookie settings available in the website footer. Changing consent does not affect the lawfulness of prior processing. You can also restrict cookies or clear local storage in your browser, which may affect some functions. Article 399 of the Polish Electronic Communications Law (Prawo komunikacji elektronicznej) also governs the storage of and access to information on a device.",
        ],
        links: [{ label: "Cookie policy", href: "/en/cookies" }, { label: "Google Analytics and privacy", href: providerLinks.analytics }],
      },
      {
        id: "marketing-automation",
        title: "Marketing and automated decisions",
        paragraphs: [
          "Submitting an enquiry does not constitute consent to marketing. Where we carry out direct marketing by electronic communications, required consents are obtained separately in accordance with applicable law, including Article 398 of the Polish Electronic Communications Law. Consent can be withdrawn and processing for direct marketing can be objected to at any time.",
          "In the website functions described above, questionnaires collect information and the Rental Portal presents and handles data. These functions do not provide for solely automated decisions producing legal effects or similarly significantly affecting a client within the meaning of Article 22 GDPR. A separate verification service may have its own rules, which must be communicated before its use.",
        ],
      },
      {
        id: "rights",
        title: "Your rights and right to complain",
        paragraphs: [
          "Subject to Articles 15-22 GDPR, you have the right to access and receive a copy of data, rectify, erase and restrict processing. For data processed by automated means on the basis of consent or contract, you have the right to data portability within Article 20 GDPR.",
          "You have the right to object to processing based on legitimate interests for reasons relating to your particular situation. For direct marketing you can object without giving a reason. Where processing is based on consent, you can withdraw it at any time.",
          "Contact the controller to exercise your rights. Where reasonable doubts arise, we may request information necessary to verify identity. A response is normally provided no later than one month after receiving the request. Where necessary the period may be extended by a further two months under the GDPR conditions, with notice of the extension and reasons within the first month. You also have the right to complain to the President of the Polish Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych, UODO) or the competent supervisory authority where you habitually reside, work or where the alleged infringement occurred.",
        ],
        links: [{ label: "Personal Data Protection Office in Poland", href: providerLinks.uodo }, { label: "How to complain to UODO", href: providerLinks.uodoComplaint }, { label: "Regulation (EU) 2016/679 (GDPR)", href: providerLinks.gdpr }],
      },
      {
        id: "voluntary-security",
        title: "Voluntary provision of data, security and changes to this policy",
        paragraphs: [
          "Providing information is generally voluntary. Some data is nevertheless necessary to respond, prepare or perform a contract, provide client functions or fulfil legal obligations. Without it, the relevant action may not be possible; the details depend on the matter. Acknowledging the policy is not consent to every processing activity or advertising.",
          "We apply organisational and technical measures appropriate to the nature of the data and functions, including access restrictions for client portals and documents, and secure connections. Please do not share access details, use only agreed channels for sending documents and report privacy concerns to the controller. No system can promise complete absence of risk.",
          "This policy is updated when the business, services or legal requirements change. The current version is available on this page.",
        ],
      },
    ],
  },
};
