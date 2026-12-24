type Locale = "pl" | "ru" | "en";
type DetailItem = { title: string; summary: string; details: string[]; link?: string; path?: string };
type SplitCopy = {
  hero: { eyebrow: string; h1: [string, string]; lead: string; emphasis: string; benefits: string[]; primary: string; secondary: string; commission: string };
  payment: { heading: string; summary: string[]; detailsLabel: string; details: string[]; exclusiveHeading: string; exclusiveSummary: string[]; exclusiveDetails: string[] };
  discount: { heading: string; intro: string; conditions: string[]; detailsLabel: string; details: string[] };
  services: { heading: string; intro: string; expand: string; collapse: string; expandAll: string; collapseAll: string; stages: DetailItem[]; link: string };
  support: { heading: string; items: DetailItem[] };
  standalone: { heading: string; intro: string; items: DetailItem[] };
  faqHeading: string;
  faq: { question: string; answer: string[] }[];
  contact: { heading: string; text: string; languages: string; cta: string; note: string; pilot: string };
};
const qa = (question: string, ...answer: string[]) => ({ question, answer });

export const splitCopy: Record<Locale, SplitCopy> = {
  pl: {
    hero: {
      eyebrow: "Dla właścicieli mieszkań w Warszawie",
      h1: ["Najem Split", "Prowizja w 12 ratach bez odsetek"],
      lead: "Wynajmij swoje mieszkanie z profesjonalnym wsparciem i rozłóż koszt pośrednictwa na cały rok, bez konieczności jednorazowej zapłaty pełnej prowizji.",
      emphasis: "Jedna usługa. Jedna prowizja. 12 rat.",
      benefits: ["0 zł prowizji dla najemcy.", "Możliwość uzyskania do 100% rabatu na nową prowizję przy ponownym wynajmie, zgodnie z warunkami umowy.", "14 dni wsparcia po przekazaniu mieszkania."],
      primary: "Oblicz swoją ratę", secondary: "Porozmawiajmy o wynajmie mieszkania",
      commission: "Standardowa prowizja to 100% jednomiesięcznego bazowego czynszu najmu. VAT w cenie.",
    },
    payment: {
      heading: "Jak i kiedy płacisz prowizję?",
      summary: [
        "Standardowa prowizja wynosi 100% jednomiesięcznego bazowego czynszu najmu, z VAT. Opłaty administracyjne, media i pozostałe koszty dodatkowe nie wchodzą do podstawy prowizji. Prowizję płaci wyłącznie właściciel; najemca płaci 0 zł prowizji.",
        "Obowiązek zapłaty prowizji powstaje dopiero po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy.",
        "Przy pierwszej współpracy pierwszą ratę Split (lub całą prowizję Solo) płacisz w ciągu 7 dni od przekazania mieszkania. Kolejne raty płacisz zgodnie z uzgodnionym miesięcznym harmonogramem. Split nie zwiększa standardowej prowizji.",
      ],
      detailsLabel: "Szczegóły rozliczeń",
      details: [
        "Dopóki nie zostaną spełnione oba warunki (zawarcie uzgodnionej umowy najmu i faktyczne przekazanie mieszkania), wynagrodzenie za skuteczne pośrednictwo nie powstaje. Oddzielnie mogą być rozliczane wcześniej uzgodnione koszty dodatkowe oraz świadczenia podlegające rozliczeniu zgodnie z przepisami prawa.",
        "Przy zmiennym czynszu podstawę prowizji obliczamy według średniej określonej w umowie. Sposób płatności i harmonogram ustalamy w umowie pośrednictwa.",
      ],
      exclusiveHeading: "Jasne zasady współpracy",
      exclusiveSummary: ["Początkowy okres współpracy na wyłączność wynosi 30 dni kalendarzowych. Następnie umowa automatycznie przedłuża się na czas nieoznaczony na tych samych warunkach, jeżeli nie została wcześniej rozwiązana.", "Każda ze stron może zakończyć współpracę w dowolnym momencie, również w ciągu pierwszych 30 dni, bez okresu wypowiedzenia, z zachowaniem ustawowych uprawnień klienta."],
      exclusiveDetails: ["Wyłączność pozwala uniknąć dublowania ogłoszeń oraz zachować spójne warunki publikacji oferty i komunikacji z kandydatami. Przed samodzielnym ogłoszeniem lub rozpoczęciem współpracy z inną agencją należy zakończyć współpracę na wyłączność.", "Wcześniej powstałe zobowiązania pozostają w mocy. Umowa przewiduje 60-dniowy okres dotyczący kandydatów obsługiwanych wcześniej przez agencję. Szczegółowe warunki określa umowa."],
    },
    discount: {
      heading: "Rabat przy ponownym wynajmie",
      intro: "Najemca wyprowadził się wcześniej? Przy ponownym wynajęciu tego samego mieszkania możesz otrzymać rabat do 100% na nową prowizję, zgodnie z warunkami umowy.",
      conditions: [
        "Wcześniejsze zakończenie najmu nie anuluje poprzedniej prowizji ani nie wstrzymuje harmonogramu płatności.",
        "Rabat obliczamy na dzień faktycznego przekazania mieszkania nowemu najemcy, a nie na dzień wyprowadzki poprzedniego najemcy czy podpisania nowej umowy. Czas poszukiwania nowego najemcy wlicza się do okresu rozliczeniowego.",
        "Rabat obniża wyłącznie koszt nowej usługi i nie stanowi zwrotu poprzedniej prowizji w związku z wcześniejszą wyprowadzką.",
        "Warunki: to samo mieszkanie, odrębna umowa pośrednictwa, spełnienie jej warunków oraz brak zaległych zobowiązań wobec agencji w dniu przekazania mieszkania nowemu najemcy.",
        "Kalkulator pokazuje przykład jednego wcześniejszego harmonogramu przy niezmienionym bazowym czynszu najmu.",
      ],
      detailsLabel: "Wcześniejsza spłata i kolejne harmonogramy",
      details: [
        "Rabat jest dostępny w obu modelach płatności. W Split podstawą są rzeczywiste harmonogramy rat; jednorazowo opłaconą prowizję Solo dzielimy na 12 części wyłącznie na potrzeby obliczenia rabatu.",
        "Uwzględniamy przyszłe części wszystkich mających zastosowanie wcześniejszych harmonogramów dla tego mieszkania, również raty opłacone przed terminem. Przy kolejnym obliczeniu uwzględniamy też części użyte wcześniej do ustalenia rabatu, jeżeli według pierwotnych harmonogramów nadal są przyszłe.",
        "Suma przyszłych części może pokryć całą nową prowizję. Gdy wyliczony rabat jest co najmniej równy nowej prowizji, po rabacie wynosi ona 0 zł. Niewykorzystany rabat nie jest wypłacany ani przenoszony jako odrębne saldo. Przyjęcie kolejnego zlecenia wymaga uzgodnienia z agencją i spełnienia warunków umowy.",
        "Kolejne harmonogramy płatności dotyczące tego samego mieszkania nie nakładają się. Nową prowizję spłacasz na zasadach umowy po zakończeniu wcześniejszych harmonogramów mających zastosowanie. Wcześniejsza spłata poprzedniej prowizji nie przyspiesza terminów kolejnych rat; wyprowadzka, pustostan, poszukiwanie i przygotowanie nowej umowy nie wstrzymują wcześniejszych harmonogramów.",
        "Jeżeli wcześniejsze harmonogramy zakończyły się przed przekazaniem mieszkania nowemu najemcy, pierwsza nowa rata jest płatna w ciągu 7 dni od przekazania.",
      ],
    },
    services: {
      heading: "Na czym polega pośrednictwo w wynajmie?",
      intro: "Zgłaszasz mieszkanie, uzgadniamy warunki współpracy i organizujemy cały proces. Ty ustalasz cenę, wybierasz najemcę i akceptujesz warunki umowy.",
      expand: "Szczegóły", collapse: "Zwiń", expandAll: "Rozwiń wszystkie etapy", collapseAll: "Zwiń wszystkie etapy",
      stages: [
        {title: "Ustalenie ceny najmu", summary: "Porównujemy podobne mieszkania w Warszawie i proponujemy uzasadnioną stawkę najmu. Ostateczną cenę ustalasz Ty.", details: ["Analizujemy warunki rynkowe, stan, atuty i ograniczenia mieszkania.", "Doradzamy, jak przygotować mieszkanie i jakie ulepszenia mogą zwiększyć jego atrakcyjność teraz lub przy kolejnym wynajmie."]},
        {title: "Przygotowanie i promocja oferty", summary: "Przygotowujemy zdjęcia, wideo, rzut 2D i opis. Publikujemy oraz promujemy ogłoszenie.", details: ["Prezentujemy atuty mieszkania i przygotowujemy ofertę do pokazów. Rzut 2D i standardowa promocja są w cenie pośrednictwa.", "Dodatkowe płatne promocje, spacer 3D, sprzątanie i inne prace przygotowawcze uzgadniamy osobno."]},
        {title: "Poszukiwanie i weryfikacja najemcy", summary: "Obsługujemy zapytania, organizujemy prezentacje, przeprowadzamy wstępną selekcję i pomagamy ocenić zdolność płatniczą kandydatów.", details: ["Zbieramy podstawowe informacje, pomagamy sprawdzać dokumenty, przedstawiamy rekomendacje i koordynujemy negocjacje, również z kandydatami zagranicznymi.", "Dodatkową weryfikację przez simpl.rent lub inne dostępne narzędzie i jej koszty uzgadniamy indywidualnie. Weryfikacja nie gwarantuje przyszłych płatności. Ostateczny wybór należy do Ciebie."]},
        {title: "Indywidualna umowa najmu", summary: "Przygotowujemy umowę dostosowaną do mieszkania i uzgodnionych warunków najmu, w ramach pośrednictwa.", details: ["Uwzględniamy zasady płatności, kaucję, rozliczenia mediów, korzystanie z mieszkania i odpowiedzialność stron. Pomagamy zrozumieć kwestie formalne i przygotować dokumentację.", "Gdy jest to odpowiednie, pomagamy przy najmie okazjonalnym i koordynujemy wizytę u notariusza. Koszty zewnętrzne uzgadniamy osobno."]},
        {title: "Przekazanie mieszkania", summary: "Przygotowujemy protokół zdawczo-odbiorczy, dokumentujemy stan mieszkania i organizujemy przekazanie kluczy.", details: ["Spis wyposażenia, dokumentacja fotograficzna i odczyty liczników pomagają uporządkować stan mieszkania przy przekazaniu.", "14 dni wsparcia po faktycznym przekazaniu mieszkania w cenie pośrednictwa."]},
      ],
      link: "Zobacz pełny zakres obsługi wynajmu",
    },
    support: {
      heading: "Wsparcie po przekazaniu mieszkania",
      items: [
        {title: "14 dni wsparcia", summary: "W cenie pośrednictwa. Doraźna pomoc w pilnych sprawach związanych z przekazaniem mieszkania, przygotowaną dokumentacją i rozpoczęciem najmu.", details: ["Nie jest to stałe zarządzanie najmem ani całodobowy serwis awaryjny."]},
        {title: "Strefa Najmu", summary: "Bezpłatny dostęp dla właścicieli, którzy wynajęli mieszkanie przez naszą agencję.", details: ["Informacje o najmie, harmonogram prowizji, płatności najemcy, dokumenty i możliwość zgłoszenia dodatkowych usług."], link: "Zobacz Strefę Najmu"},
        {title: "Asystent Najmu", summary: "Opcjonalna usługa miesięczna, rozliczana oddzielnie od pośrednictwa: 5% miesięcznego bazowego czynszu najmu. VAT w cenie.", details: ["Kontakt z najemcą, monitorowanie płatności, koordynacja drobnych napraw i przypomnienia o terminach umowy. Koszty napraw i usług zewnętrznych uzgadniamy osobno. Nie jest to kompleksowe zarządzanie najmem."], link: "Poznaj Asystenta Najmu"},
        {title: "Przedłużenie umowy najmu", summary: "Możemy pomóc w przedłużeniu umowy z obecnym najemcą na indywidualnie uzgodnionych warunkach.", details: ["Przedłużenie z obecnym najemcą to odrębna usługa od poszukiwania nowego najemcy. Możemy omówić kolejną stawkę, warunki najmu i przygotowanie dokumentacji."]},
      ],
    },
    standalone: {
      heading: "Wynajmujesz samodzielnie?",
      intro: "Wybrane usługi możesz zamówić osobno. Umowa najmu i rzut 2D są już w cenie kompleksowego pośrednictwa.",
      items: [
        {title: "Indywidualna umowa najmu", summary: "Projekt umowy dostosowany do Twojego mieszkania oraz pomoc w formalnościach i przygotowaniu dokumentów.", details: [], link: "Poznaj usługę przygotowania umowy", path: "umowa-najmu"},
        {title: "Rzut mieszkania 2D", summary: "Czytelny plan do wykorzystania w ogłoszeniu wynajmu lub sprzedaży.", details: [], link: "Poznaj usługę rzutu 2D", path: "rzut-mieszkania"},
        {title: "Spacer 3D i dodatkowe usługi", summary: "Spacer wirtualny od 500 zł, VAT w cenie. Sprzątanie i inne dodatkowe usługi są płatne osobno.", details: ["Dodatkową weryfikację, koszty notarialne, ubezpieczenie w razie potrzeby, płatną promocję, tłumaczenia, specjalistyczną dokumentację i pozostałe koszty zewnętrzne uzgadniamy wcześniej."], link: "Zobacz spacer 3D", path: "spacer-3d"},
      ],
    },
    faqHeading: "Najczęstsze pytania",
    faq: [
      qa("Czym jest Najem Split i czym różni się od Najem Solo?", "To samo pośrednictwo, ten sam zakres usług, wsparcie i warunki rabatu przy ponownym wynajmie. W Solo prowizja jest płatna jednorazowo, w Split w 12 miesięcznych ratach bez odsetek."),
      qa("Ile wynosi prowizja i kto ją płaci?", "Standardowo 100% jednomiesięcznego bazowego czynszu najmu, z VAT. Nie wliczamy opłat administracyjnych, mediów ani innych kosztów dodatkowych. Przy zmiennym czynszu podstawę wyliczamy według średniej określonej w umowie. Prowizję płaci tylko właściciel; najemca płaci 0 zł prowizji."),
      qa("Jak obliczana jest miesięczna rata?", "Łączną prowizję dzielimy na 12 miesięcznych rat. Ostatnia rata może się różnić, tak aby suma rat odpowiadała dokładnie prowizji. Kalkulator pokazuje pełny harmonogram dla podanej kwoty."),
      qa("Kiedy płacę pierwszą ratę i co, jeśli nie znajdzie się najemca?", "Przy pierwszym pośrednictwie pierwsza rata jest płatna w ciągu 7 dni od faktycznego przekazania mieszkania, po zawarciu umowy najmu na uzgodnionych warunkach. Bez spełnienia obu warunków wynagrodzenie za skuteczne pośrednictwo nie powstaje. Osobno mogą podlegać rozliczeniu uzgodnione koszty dodatkowe oraz świadczenia podlegające rozliczeniu zgodnie z prawem."),
      qa("Kiedy płacę kolejne raty i jak wybieram sposób płatności?", "Sposób rozliczenia i dokładne terminy miesięcznych rat ustalamy w umowie pośrednictwa. Kolejne harmonogramy dotyczące tego samego mieszkania nie nakładają się; spłata nowej prowizji rozpoczyna się po zakończeniu wcześniejszych mających zastosowanie harmonogramów, według warunków umowy. Jeżeli zakończyły się przed przekazaniem mieszkania nowemu najemcy, pierwsza nowa rata jest płatna w ciągu 7 dni od przekazania."),
      qa("Co się stanie, jeśli najemca wyprowadzi się wcześniej?", "Poprzednia prowizja pozostaje należna, a harmonogram płatności nie zostaje wstrzymany. Przy ponownym wynajmie tego samego mieszkania możesz otrzymać rabat na nową prowizję. Opłacona prowizja nie jest zwracana z powodu wcześniejszej wyprowadzki."),
      qa("Jak obliczany jest rabat przy ponownym wynajmie?", "Na dzień faktycznego przekazania mieszkania nowemu najemcy sumujemy przyszłe części wszystkich mających zastosowanie wcześniejszych harmonogramów. Okres poszukiwania nowego najemcy wlicza się do rozliczenia. Rabat do 100% dotyczy nowej usługi dla tego samego mieszkania, na podstawie odrębnej umowy, przy spełnieniu jej warunków i braku zaległych zobowiązań wobec agencji."),
      qa("Czy mogę spłacić prowizję wcześniej bez utraty rabatu?", "Tak. Raty opłacone przed terminem mogą nadal być uwzględnione, jeżeli ich pierwotne terminy pozostają przyszłe w dniu przekazania mieszkania nowemu najemcy. Wcześniejsza spłata nie przyspiesza kolejnego harmonogramu."),
      qa("Co jeśli czynsz się zmieni lub mieszkanie będzie wynajmowane ponownie kilka razy?", "Podstawę nowej prowizji i zastosowanie rabatu określa odrębna umowa. Uwzględniamy wszystkie mające zastosowanie wcześniejsze harmonogramy, także części wykorzystane przy wcześniejszym rabacie, jeśli według pierwotnych harmonogramów nadal są przyszłe. Gdy rabat jest równy lub wyższy od nowej prowizji, wynosi ona 0 zł; nadwyżka rabatu nie jest wypłacana ani przenoszona jako odrębne saldo."),
      qa("Co obejmuje pośrednictwo i kto wybiera najemcę?", "Przygotowanie i promocję oferty, zdjęcia, wideo, rzut 2D, prezentacje, wstępny wybór i pomoc w weryfikacji kandydatów, indywidualną umowę oraz udokumentowane przekazanie mieszkania. Właściciel zatwierdza stawkę najmu, warunki umowy i ostatecznie wybiera najemcę. Nie gwarantujemy wynajęcia w określonym terminie ani przyszłego wykonywania zobowiązań przez najemcę."),
      qa("Czy wsparcie po przekazaniu i Strefa Najmu są w cenie?", "Tak. Po faktycznym przekazaniu zapewniamy 14 dni doraźnej pomocy w sprawach rozpoczęcia najmu. Właściciele, którzy wynajęli mieszkanie przez naszą agencję, otrzymują bezpłatny dostęp do Strefy Najmu."),
      qa("Czy Split obejmuje 12 miesięcy zarządzania najmem?", "Nie. 12 miesięcy dotyczy harmonogramu płatności prowizji. Asystent Najmu to odrębna, opcjonalna usługa miesięczna za 5% bazowego czynszu najmu, z VAT; obejmuje kontakt z najemcą, monitorowanie płatności, koordynację drobnych napraw i przypomnienia o umowie."),
      qa("Jakie usługi i koszty rozliczane są osobno?", "Rozłożenie prowizji na raty nie zwiększa jej ceny. Asystent Najmu, spacer 3D, sprzątanie, koszty dodatkowej weryfikacji, płatnych promocji, tłumaczeń, notariusza, ubezpieczenia w razie potrzeby, specjalistycznej dokumentacji i innych usług zewnętrznych uzgadniamy osobno. W przypadku opóźnień mogą być naliczane odsetki ustawowe za opóźnienie."),
      qa("Czy współpraca jest na wyłączność i czy mogę ją zakończyć wcześniej?", "Początkowy okres wyłączności wynosi 30 dni kalendarzowych. Umowa następnie automatycznie trwa na tych samych warunkach na czas nieoznaczony, chyba że została zakończona wcześniej. Każda strona może ją zakończyć w dowolnym momencie, także w pierwszych 30 dniach, bez okresu wypowiedzenia. Przed samodzielnym ogłoszeniem lub współpracą z inną agencją należy zakończyć wyłączność. Wcześniej powstałe zobowiązania i ustawowe prawa klienta pozostają w mocy."),
      qa("Czy mogę wynająć mieszkanie, mieszkając za granicą?", "Tak, jeżeli mieszkanie znajduje się w Warszawie. Dostęp do mieszkania, przekazanie kluczy, dokumenty i formalności uzgadniamy indywidualnie. Obsługujemy klientów po polsku, rosyjsku, ukraińsku i angielsku."),
      qa("Co w przypadku przedłużenia umowy najmu lub niestandardowego okresu najmu?", "Przedłużenie umowy z obecnym najemcą to odrębna usługa na indywidualnie uzgodnionych warunkach. Jeśli planujesz niestandardowy okres najmu, omówimy warunki pośrednictwa indywidualnie przed rozpoczęciem współpracy."),
      qa("Czy po zakończeniu współpracy mogą nadal obowiązywać zasady dotyczące prowizji?", "Tak. Umowa przewiduje 60-dniowy okres dotyczący kandydatów obsługiwanych wcześniej przez agencję. Szczegółowe warunki określa umowa."),
    ],
    contact: {
      heading: "Porozmawiajmy o wynajmie Twojego mieszkania",
      text: "Opowiedz nam o mieszkaniu w Warszawie, jego lokalizacji i planowanym terminie wynajmu. Omówimy warunki współpracy i sposób rozliczenia prowizji. Jeżeli mieszkasz poza Warszawą lub za granicą, indywidualnie uzgodnimy dostęp do mieszkania, przekazanie kluczy, dokumenty i niezbędne formalności.",
      languages: "Obsługujemy klientów w języku polskim, rosyjskim, ukraińskim i angielskim.",
      cta: "Wyślij zgłoszenie dotyczące Najem Split", note: "W wiadomości napisz „Najem Split”.",
      pilot: "Najem Split jest obecnie na etapie pilotażowym. Zgłoszenie nie oznacza zawarcia umowy ani gwarancji przyjęcia zlecenia.",
    },
  },
  ru: {
    hero: {
      eyebrow: "Для собственников квартир в Варшаве",
      h1: ["Тариф Split", "Комиссия в рассрочку на 12 месяцев без процентов"],
      lead: "Сдайте квартиру с профессиональной поддержкой и распределите расходы на услуги агентства на целый год без необходимости оплачивать всю комиссию сразу.",
      emphasis: "Одна услуга. Одна комиссия. 12 платежей.",
      benefits: ["0 zł комиссии для арендатора.", "Возможность получить скидку до 100% на новую комиссию при повторной сдаче на условиях договора.", "14 дней поддержки после передачи квартиры."],
      primary: "Рассчитать платёж", secondary: "Обсудить сдачу квартиры",
      commission: "Стандартная комиссия составляет 100% базовой арендной платы за один месяц. НДС включён.",
    },
    payment: {
      heading: "Когда и как оплачивается комиссия?",
      summary: [
        "Стандартная комиссия составляет 100% месячной базовой арендной платы с НДС. Административные, коммунальные и другие дополнительные платежи в расчёт не входят. Комиссию оплачивает только собственник; для арендатора комиссия составляет 0 zł.",
        "Обязанность оплатить комиссию возникает только после заключения договора аренды на согласованных условиях и фактической передачи квартиры арендатору.",
        "При первоначальном сотрудничестве первый платёж Split (или вся комиссия Solo) вносится в течение 7 дней после передачи квартиры. Последующие платежи вносятся по согласованному ежемесячному графику. Выбор Split не увеличивает стандартную комиссию.",
      ],
      detailsLabel: "Подробнее о расчётах",
      details: [
        "Если договор аренды на согласованных условиях не заключён или квартира фактически не передана, обязанность оплатить комиссию за успешное посредничество не возникает. Отдельно могут оплачиваться заранее согласованные дополнительные расходы, а также услуги, подлежащие оплате в соответствии с законодательством.",
        "Если арендная плата меняется, в расчёте используется средняя величина, определённая в договоре. Способ оплаты и график платежей согласовываем в договоре с агентством.",
      ],
      exclusiveHeading: "Понятные условия сотрудничества",
      exclusiveSummary: ["Первоначальный срок эксклюзивного сотрудничества составляет 30 календарных дней. Затем договор автоматически продлевается на неопределённый срок на тех же условиях, если он не был расторгнут ранее.", "Каждая сторона может прекратить сотрудничество в любой момент, включая первые 30 дней, без предварительного уведомления, с сохранением предусмотренных законом прав клиента."],
      exclusiveDetails: ["Эксклюзивное сотрудничество позволяет избежать дублирования объявлений, сохранять единые условия предложения и упорядочить общение с кандидатами. Перед самостоятельной публикацией объявления или началом сотрудничества с другим агентством необходимо прекратить эксклюзивное сотрудничество.", "Ранее возникшие обязательства сохраняются. Договор предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство. Подробные условия устанавливаются договором."],
    },
    discount: {
      heading: "Скидка при повторной сдаче квартиры",
      intro: "Арендатор съехал раньше срока? При повторной сдаче той же квартиры вы можете получить скидку до 100% на новую комиссию согласно условиям договора.",
      conditions: [
        "Досрочное прекращение аренды не отменяет предыдущую комиссию и не приостанавливает график платежей.",
        "Скидка рассчитывается на дату фактической передачи квартиры новому арендатору, а не на дату выезда предыдущего арендатора или подписания нового договора аренды. Время поиска нового арендатора учитывается при расчёте.",
        "Скидка уменьшает только стоимость новой услуги и не является возвратом предыдущей комиссии в связи с досрочным выездом арендатора.",
        "Условия: та же квартира, отдельный договор с агентством, соблюдение его условий и отсутствие просроченных обязательств перед агентством на дату передачи квартиры новому арендатору.",
        "Калькулятор показывает пример для одного предыдущего графика при неизменной базовой арендной плате.",
      ],
      detailsLabel: "Досрочная оплата и последующие графики",
      details: [
        "Скидка доступна по обоим тарифам. В Split учитываются фактические графики платежей; единовременную комиссию Solo условно делим на 12 частей только для расчёта скидки.",
        "Мы учитываем будущие части всех применимых предыдущих графиков по этой квартире, включая досрочно оплаченные платежи. При следующем расчёте также учитываем части, которые уже использовались для определения скидки, если по первоначальным графикам они всё ещё относятся к будущим периодам.",
        "Сумма будущих частей может полностью покрыть новую комиссию. Если расчётная скидка равна новой комиссии или превышает её, комиссия после скидки составляет 0 zł. Неиспользованная скидка не выплачивается и не переносится в качестве отдельного остатка. Принятие следующего заказа требует согласования с агентством и соблюдения условий договора.",
        "Последующие графики платежей по одной квартире не накладываются друг на друга. Оплата новой комиссии начинается по условиям договора после завершения применимых предыдущих графиков. Досрочная оплата предыдущей комиссии не ускоряет сроки последующих платежей; выезд арендатора, простой, поиск и подготовка нового договора не приостанавливают предыдущие графики.",
        "Если предыдущие графики завершились до передачи квартиры новому арендатору, первый новый платёж вносится в течение 7 дней после передачи.",
      ],
    },
    services: {
      heading: "Что входит в услугу по сдаче квартиры?",
      intro: "Вы сообщаете нам о квартире, мы согласовываем условия сотрудничества и организуем весь процесс. Вы определяете цену, выбираете арендатора и утверждаете условия договора.",
      expand: "Подробнее", collapse: "Свернуть", expandAll: "Раскрыть все этапы", collapseAll: "Свернуть все этапы",
      stages: [
        {title: "Оценка арендной ставки", summary: "Сравниваем похожие квартиры в Варшаве и предлагаем обоснованную стоимость аренды. Окончательную цену определяете вы.", details: ["Анализируем рыночные условия, состояние, преимущества и ограничения квартиры.", "Даём рекомендации по подготовке квартиры и улучшениям, которые могут повысить её привлекательность сейчас или при следующей сдаче."]},
        {title: "Подготовка и продвижение объявления", summary: "Готовим фотографии, видео, планировку 2D и описание. Публикуем и продвигаем объявление.", details: ["Показываем преимущества квартиры и готовим предложение к показам. Планировка 2D и стандартное продвижение включены в стоимость.", "Дополнительное платное продвижение, 3D-тур, уборку и другие подготовительные работы согласовываем отдельно."]},
        {title: "Поиск и проверка арендатора", summary: "Отвечаем на обращения, организуем показы, проводим предварительный отбор и помогаем оценить платёжеспособность кандидатов.", details: ["Собираем основные сведения, помогаем проверять документы, представляем рекомендации и координируем переговоры, в том числе с иностранными кандидатами.", "Дополнительную проверку через simpl.rent или другие доступные инструменты и её стоимость согласовываем индивидуально. Проверка не гарантирует будущие платежи. Окончательный выбор за вами."]},
        {title: "Индивидуальный договор аренды", summary: "В рамках посредничества готовим договор с учётом особенностей квартиры и согласованных условий найма.", details: ["Учитываем порядок оплаты, залог, расчёт коммунальных услуг, правила пользования квартирой и ответственность сторон. Помогаем разобраться в формальностях и подготовить документы.", "При необходимости помогаем с договором найма особого типа (najem okazjonalny) и координируем посещение нотариуса. Внешние расходы согласовываем отдельно."]},
        {title: "Передача квартиры", summary: "Готовим акт приёма-передачи, фиксируем состояние квартиры и организуем передачу ключей.", details: ["Опись имущества, фотографии и показания счётчиков помогают зафиксировать состояние квартиры при передаче.", "14 дней поддержки после фактической передачи квартиры включены в комиссию."]},
      ],
      link: "Посмотреть полный объём услуг для собственника",
    },
    support: {
      heading: "Поддержка после передачи квартиры",
      items: [
        {title: "14 дней поддержки", summary: "Входит в стоимость посредничества. Оперативная помощь в неотложных вопросах, связанных с передачей квартиры, подготовленными документами и началом аренды.", details: ["Это не постоянное управление квартирой и не круглосуточная аварийная служба."]},
        {title: "Личный кабинет собственника", summary: "Бесплатный доступ для собственников, которые сдали квартиру через наше агентство.", details: ["Информация об аренде, график платежей по комиссии, платежи арендатора, документы и возможность заказать дополнительные услуги."], link: "Посмотреть личный кабинет"},
        {title: "Сопровождение аренды", summary: "Дополнительная ежемесячная услуга, оплачиваемая отдельно от посредничества: 5% базовой арендной платы в месяц. НДС включён.", details: ["Общение с арендатором, контроль платежей, координация мелкого ремонта и напоминания о сроках договора. Расходы на ремонт и внешние услуги согласовываются отдельно. Это не комплексное управление квартирой."], link: "Подробнее о сопровождении аренды"},
        {title: "Продление договора аренды", summary: "Можем помочь с продлением договора с действующим арендатором на индивидуально согласованных условиях.", details: ["Продление с действующим арендатором - отдельная услуга, отличная от поиска нового арендатора. Можем обсудить новую ставку, условия аренды и подготовку документов."]},
      ],
    },
    standalone: {
      heading: "Сдаёте квартиру самостоятельно?",
      intro: "Отдельные услуги можно заказать самостоятельно. Договор аренды и планировка 2D уже входят в комплексное посредничество.",
      items: [
        {title: "Индивидуальный договор аренды", summary: "Проект договора с учётом вашей квартиры, помощь с формальностями и подготовкой документов.", details: [], link: "Подробнее об оформлении договора", path: "umowa-najmu"},
        {title: "Планировка квартиры 2D", summary: "Наглядный план для объявления о сдаче или продаже.", details: [], link: "Подробнее о планировке 2D", path: "rzut-mieszkania"},
        {title: "3D-тур и дополнительные услуги", summary: "Виртуальный тур от 500 zł, НДС включён. Уборка и другие дополнительные услуги оплачиваются отдельно.", details: ["Дополнительную проверку, нотариальные расходы, страхование при необходимости, платное продвижение, переводы, специальную документацию и другие внешние расходы согласовываем заранее."], link: "Посмотреть 3D-тур", path: "spacer-3d"},
      ],
    },
    faqHeading: "Частые вопросы",
    faq: [
      qa("Что такое тариф Split и чем он отличается от Solo?", "Та же услуга посредничества, тот же объём услуг, поддержка и условия скидки при повторной сдаче. В Solo комиссия оплачивается одним платежом, в Split - 12 ежемесячными платежами без процентов."),
      qa("Как рассчитывается комиссия и кто её оплачивает?", "Стандартно 100% базовой арендной платы за один месяц с НДС. Административные, коммунальные и другие дополнительные расходы не учитываются. При переменной арендной плате используется средняя величина, определённая в договоре. Комиссию оплачивает только собственник; для арендатора комиссия составляет 0 zł."),
      qa("Как рассчитывается ежемесячный платёж?", "Общая комиссия делится на 12 ежемесячных платежей. Последний платёж может отличаться, чтобы сумма платежей точно соответствовала комиссии. Калькулятор показывает полный график для указанной суммы."),
      qa("Когда нужно внести первый платёж и что будет, если арендатор не найден?", "При первом сотрудничестве первый платёж вносится в течение 7 дней после фактической передачи квартиры, после заключения договора аренды на согласованных условиях. Пока не выполнены оба условия, обязанность оплатить вознаграждение за успешное посредничество не возникает. Отдельно могут оплачиваться согласованные дополнительные расходы и услуги, подлежащие оплате согласно законодательству."),
      qa("Когда вносятся последующие платежи и как выбирается способ оплаты?", "Способ расчёта и точные сроки ежемесячных платежей согласовываются в договоре с агентством. Последующие графики по одной квартире не пересекаются; оплата новой комиссии начинается после завершения применимых предыдущих графиков на условиях договора. Если они завершились до передачи квартиры новому арендатору, первый новый платёж вносится в течение 7 дней после передачи."),
      qa("Что произойдёт, если арендатор съедет раньше срока?", "Предыдущая комиссия остаётся обязательной, график платежей сохраняется. При повторной сдаче той же квартиры возможна скидка на новую комиссию. Ранее оплаченная комиссия из-за досрочного выезда не возвращается."),
      qa("Как рассчитывается скидка при повторной сдаче квартиры?", "На дату фактической передачи квартиры новому арендатору суммируются будущие части всех применимых предыдущих графиков. Время поиска нового арендатора учитывается. Скидка до 100% относится к новой услуге для той же квартиры, на основании отдельного договора, при выполнении его условий и отсутствии просроченных обязательств перед агентством."),
      qa("Могу ли я досрочно оплатить комиссию без потери скидки?", "Да. Досрочно оплаченные платежи могут учитываться, если их первоначальные сроки оплаты ещё не наступили на дату передачи квартиры новому арендатору. Досрочная оплата не ускоряет последующий график."),
      qa("Что делать, если стоимость аренды изменится или квартира будет сдаваться повторно несколько раз?", "Основу новой комиссии и применение скидки определяет отдельный договор. Учитываются все применимые предыдущие графики, в том числе части, использованные для предыдущей скидки, если их сроки по первоначальным графикам ещё не наступили. Если скидка равна новой комиссии или превышает её, комиссия составит 0 zł; остаток скидки не выплачивается и не переносится как отдельный остаток."),
      qa("Что входит в услугу и кто выбирает арендатора?", "Подготовка и продвижение объявления, фото, видео, планировка 2D, показы, предварительный отбор и помощь в проверке кандидатов, индивидуальный договор и документированная передача квартиры. Собственник утверждает арендную ставку, условия договора и окончательно выбирает арендатора. Мы не гарантируем сдачу в определённый срок или последующее исполнение обязательств арендатором."),
      qa("Включены ли поддержка после передачи и личный кабинет?", "Да. После фактической передачи квартиры предусмотрено 14 дней оперативной помощи с началом аренды. Собственники, сдавшие квартиру через агентство, получают бесплатный доступ к личному кабинету."),
      qa("Включает ли Split 12 месяцев управления квартирой?", "Нет. 12 месяцев относятся к графику оплаты комиссии. Сопровождение аренды - отдельная ежемесячная услуга по желанию собственника за 5% базовой арендной платы с НДС: общение с арендатором, контроль платежей, координация мелкого ремонта и напоминания о сроках договора."),
      qa("Какие услуги и расходы оплачиваются отдельно?", "Разделение комиссии на платежи не увеличивает её размер. Дополнительное сопровождение, 3D-тур, уборку, внешнюю проверку, расходы на платное продвижение, переводы, нотариуса, страхование при необходимости, специальную документацию и другие внешние услуги согласовываем отдельно. При просрочке могут начисляться предусмотренные законом проценты за просрочку."),
      qa("Предусмотрено ли эксклюзивное сотрудничество и можно ли прекратить его раньше срока?", "Первоначальный срок составляет 30 календарных дней. Затем договор автоматически продлевается на неопределённый срок на тех же условиях, если не был расторгнут ранее. Каждая сторона может прекратить сотрудничество в любой момент, включая первые 30 дней, без предварительного уведомления. Перед самостоятельной публикацией или работой с другим агентством необходимо прекратить эксклюзивное сотрудничество. Ранее возникшие обязательства и предусмотренные законом права клиента сохраняются."),
      qa("Могу ли я сдать квартиру, если живу за границей?", "Да, если квартира находится в Варшаве. Доступ к квартире, передачу ключей, документы и формальности согласовываем индивидуально. Общаемся на польском, русском, украинском и английском языках."),
      qa("Что происходит при продлении договора или нестандартном сроке аренды?", "Продление с действующим арендатором - отдельная услуга на индивидуально согласованных условиях. Если вы планируете нестандартный срок аренды, обсудим условия посредничества индивидуально до начала сотрудничества."),
      qa("Могут ли условия о комиссии действовать после окончания сотрудничества?", "Да. Договор предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство. Подробные условия устанавливаются договором."),
    ],
    contact: {
      heading: "Обсудим сдачу вашей квартиры",
      text: "Расскажите о квартире в Варшаве, её расположении и планируемом сроке сдачи. Обсудим условия сотрудничества и оплату комиссии. Если вы живёте за пределами Варшавы или за границей, индивидуально согласуем доступ к квартире, передачу ключей, документы и необходимые формальности.",
      languages: "Общаемся на польском, русском, украинском и английском языках.",
      cta: "Отправить заявку по тарифу Split", note: "В сообщении укажите «Тариф Split».",
      pilot: "Тариф Split сейчас действует в пилотном режиме. Подача заявки не означает заключения договора и не гарантирует, что агентство примет заказ.",
    },
  },
  en: {
    hero: {
      eyebrow: "For Apartment Owners in Warsaw",
      h1: ["Split Plan", "Commission in 12 interest-free instalments"],
      lead: "Let your apartment with professional support and spread the brokerage fee over a full year without paying the entire commission upfront.",
      emphasis: "One service. One commission. 12 instalments.",
      benefits: ["No agency commission for the tenant.", "A potential discount of up to 100% on the new commission when reletting, subject to the agreement.", "14 days of support after handover."],
      primary: "Calculate Your Instalment", secondary: "Discuss Letting Your Apartment",
      commission: "The standard commission is one month's base rent. VAT is included.",
    },
    payment: {
      heading: "How and When Do You Pay the Commission?",
      summary: [
        "The standard commission equals 100% of one month's base rent, including VAT. Administrative charges, utilities and other additional costs are excluded from the commission base. Only the landlord pays the agency commission; the tenant pays none.",
        "The obligation to pay the commission arises only once the tenancy agreement has been concluded on the agreed terms and the apartment has actually been handed over to the tenant.",
        "For initial cooperation, the first Split instalment (or the full Solo commission) is payable within 7 days of actual handover. Subsequent instalments follow the agreed monthly schedule. Choosing Split does not increase the standard commission.",
      ],
      detailsLabel: "Payment Details",
      details: [
        "If the tenancy agreement is not concluded on the agreed terms or the apartment is not actually handed over, no commission for successful brokerage arises. Additional costs agreed in advance and any amounts payable under applicable law may be settled separately.",
        "If the base rent varies, we use the average specified in the brokerage agreement. The payment method and schedule are agreed in the brokerage agreement.",
      ],
      exclusiveHeading: "Clear Terms of Cooperation",
      exclusiveSummary: ["The initial period of exclusive cooperation is 30 calendar days. The agreement then automatically continues indefinitely on the same terms unless terminated earlier.", "Either party may end the agreement at any time, including during the first 30 days, without prior notice, subject to the customer's statutory rights."],
      exclusiveDetails: ["Exclusive cooperation helps prevent duplicate listings and maintain consistent listing terms and communication with prospective tenants. Before advertising independently or engaging another agency, the exclusive arrangement must be terminated.", "Previously incurred obligations remain in force. The agreement provides for a 60-day period covering applicants the agency previously assisted. The agreement sets out the detailed terms."],
    },
    discount: {
      heading: "Reletting Discount",
      intro: "Has your tenant moved out early? When reletting the same apartment, you may qualify for a discount of up to 100% on the new commission under the agreement.",
      conditions: [
        "Early termination of the tenancy does not cancel the previous commission or suspend its payment schedule.",
        "The calculation date is the actual handover to the new tenant, not the previous tenant's departure or the signing of the new tenancy agreement. The tenant search period counts towards the calculation.",
        "The discount reduces only the new commission; it does not refund the previous commission because the tenant moved out early.",
        "Eligibility requires the same apartment, a separate brokerage agreement, satisfaction of its conditions and no overdue obligations to the agency on the actual handover date to the new tenant.",
        "The calculator illustrates one previous payment schedule at the same monthly base rent.",
      ],
      detailsLabel: "Early Repayment and Subsequent Schedules",
      details: [
        "Both payment plans are eligible. For Split we use the actual payment schedules; a one-off Solo commission is divided into 12 portions solely for calculating the discount.",
        "We count future portions of all applicable previous schedules for the apartment, including instalments paid early. When calculating a further discount we also count portions used for a previous discount if their dates under the original schedules are still in the future.",
        "Future portions may cover the entire new commission. If the calculated discount equals or exceeds the new commission, the new commission after discount is PLN 0. Unused discount is neither paid out nor carried forward as a separate balance. Acceptance of another instruction must be agreed with the agency and the agreement's conditions must be satisfied.",
        "Successive payment schedules for the same apartment do not overlap. You begin paying the new commission under the agreement after the applicable previous schedules have ended. Early repayment does not bring forward the due dates for subsequent instalments; departure, vacancy, tenant search and preparation of a new agreement do not suspend earlier schedules.",
        "If the previous schedules ended before the apartment was handed over to the new tenant, the first new instalment is payable within 7 days of handover.",
      ],
    },
    services: {
      heading: "What Is Included in the Letting Service?",
      intro: "Tell us about your apartment, agree the terms of cooperation with us and we organise the entire process. You set the rental price, choose the tenant and approve the tenancy terms.",
      expand: "More Details", collapse: "Show Less", expandAll: "Expand All Stages", collapseAll: "Collapse All Stages",
      stages: [
        {title: "Rental Appraisal", summary: "We compare similar Warsaw apartments and recommend a realistic monthly rent. You decide the final price.", details: ["We assess market conditions, the condition of the apartment, its strengths and limitations.", "We recommend ways to prepare the apartment and improvements that may increase its attractiveness now or for a future tenancy."]},
        {title: "Preparing and Promoting the Listing", summary: "We prepare photographs, video, a 2D floor plan and a description, then publish and promote the listing.", details: ["We highlight the apartment's strengths and prepare the listing for viewings. A 2D floor plan and standard promotion are included in brokerage.", "Additional paid promotions, a 3D virtual tour, cleaning and other preparation work are agreed separately."]},
        {title: "Finding and Screening Tenants", summary: "We handle enquiries, arrange viewings, shortlist applicants and help assess their ability to pay.", details: ["We collect basic information, help check documents, recommend candidates and coordinate negotiations, including with international applicants.", "Additional screening through simpl.rent or another available tool and its costs are agreed individually. Screening does not guarantee future payments. You make the final selection."]},
        {title: "Tailored Rental Agreement", summary: "As part of brokerage, we prepare an individual agreement reflecting the apartment and the agreed tenancy terms.", details: ["We address payment terms, deposit, utility settlements, property-use conditions and the parties' responsibilities. We help you understand formalities and prepare relevant documents.", "Where appropriate, we assist with an occasional tenancy agreement (najem okazjonalny) and coordinate a notary appointment. External expenses are agreed separately."]},
        {title: "Apartment Handover", summary: "We prepare the handover report, document the apartment's condition and coordinate the key handover.", details: ["An inventory, photographs and meter readings help record the condition of the apartment at handover.", "14 days of support after actual handover are included in the brokerage fee."]},
      ],
      link: "Explore Our Full Letting Service",
    },
    support: {
      heading: "Support After Handover",
      items: [
        {title: "14 Days of Support", summary: "Included in the brokerage fee. Practical assistance with urgent matters relating to handover, prepared documents and the start of the tenancy.", details: ["This is not ongoing property management or a 24-hour emergency service."]},
        {title: "Rental Portal", summary: "Free access for landlords who let their apartment through our agency.", details: ["Tenancy information, commission payment schedules, tenant payments, documentation and requests for additional services."], link: "Explore the Rental Portal"},
        {title: "Rental Assistance", summary: "Optional monthly service charged separately from brokerage: 5% of monthly base rent. VAT included.", details: ["Communication with the tenant, payment monitoring, coordination of minor repairs and agreement reminders. Repair expenses and external services are agreed separately. This is not comprehensive property management."], link: "Explore Rental Assistance"},
        {title: "Tenancy Renewal", summary: "We can help renew the rental agreement with your existing tenant on individually agreed terms.", details: ["Renewal with the existing tenant is a separate service from finding a new tenant. We can discuss the next rental price, terms and preparation of the necessary documentation."]},
      ],
    },
    standalone: {
      heading: "Letting Your Apartment Yourself?",
      intro: "Selected services can be ordered separately. A tailored rental agreement and a 2D floor plan are already included in full brokerage.",
      items: [
        {title: "Tailored Rental Agreement", summary: "An agreement tailored to your apartment, with help preparing documentation and understanding formalities.", details: [], link: "Explore Rental Agreement Preparation", path: "umowa-najmu"},
        {title: "2D Floor Plan", summary: "A clear property floor plan for use in rental or sales listings.", details: [], link: "Explore 2D Floor Plans", path: "rzut-mieszkania"},
        {title: "3D Virtual Tour and Extra Services", summary: "Virtual tours from PLN 500, VAT included. Cleaning and other optional services are charged separately.", details: ["Additional screening, notarial work, insurance where applicable, paid promotions, translations, specialist documentation and other external costs are agreed in advance."], link: "Explore 3D Virtual Tours", path: "spacer-3d"},
      ],
    },
    faqHeading: "Frequently Asked Questions",
    faq: [
      qa("What is the Split Plan and how does it differ from Solo?", "The same brokerage service, service scope, support and reletting discount conditions. Solo is paid in one payment, while Split is paid in 12 interest-free monthly instalments."),
      qa("How is the total commission calculated and who pays?", "The standard commission equals 100% of one month's base rent, including VAT. Administrative charges, utilities and other additional costs are excluded. If the base rent varies, we use the average specified in the agreement. Only the landlord pays the agency commission; there is no tenant agency commission."),
      qa("How is the monthly instalment calculated?", "The total commission is divided into 12 monthly instalments. The final instalment may differ so that the sum of all instalments equals the exact commission. The calculator shows the complete schedule for the amount entered."),
      qa("When is the first instalment due and what if no tenant is found?", "For the initial engagement, the first instalment is payable within 7 days of actual handover, after the tenancy agreement has been concluded on agreed terms. Without both conditions being met, no successful brokerage commission arises. Agreed additional expenses and any amounts payable under applicable law may be settled separately."),
      qa("When are subsequent instalments due and how do I choose a payment method?", "The method of payment and exact monthly due dates are agreed in the brokerage agreement. Successive schedules for the same apartment do not overlap; payment of the new commission starts after the applicable previous schedules have ended, under the agreement. If they ended before handover to the new tenant, the first new instalment is payable within 7 days of handover."),
      qa("What happens if my tenant moves out early?", "The previous commission remains payable and its payment schedule continues. You may qualify for a discount on the new commission when reletting the same apartment. Commission already paid is not refunded because of early departure."),
      qa("How is the reletting discount calculated?", "We add the future portions of all applicable earlier schedules on the actual handover date to the new tenant. The tenant search period counts. The discount of up to 100% applies to the new service for the same apartment under a separate agreement, subject to its conditions and the absence of overdue obligations to the agency."),
      qa("Can I repay the commission early without losing discount eligibility?", "Yes. Instalments paid early can still count if their original due dates are in the future when the apartment is handed over to the new tenant. Early repayment does not bring forward a subsequent schedule."),
      qa("What if the rent changes or the apartment is relet several times?", "The new commission base and application of the discount are governed by a separate agreement. All applicable earlier schedules are considered, including portions used for earlier discounts if their original dates are still in the future. If the discount equals or exceeds the new commission, the new commission is PLN 0; unused discount is neither paid out nor carried forward as a separate balance."),
      qa("What is included in brokerage and who chooses the tenant?", "Listing preparation and promotion, photographs, video, a 2D floor plan, viewings, shortlisting and assistance with screening, a tailored agreement and documented apartment handover. The landlord approves the rental price, the terms and the final choice of tenant. We cannot guarantee letting within a specified time or that the tenant will fulfil future obligations."),
      qa("Are post-handover support and Rental Portal access included?", "Yes. We provide 14 days of practical support after actual handover. Landlords who let through our agency receive free Rental Portal access."),
      qa("Does Split include 12 months of property management?", "No. The 12 months refer to the commission payment schedule. Rental Assistance is a separate optional monthly service for 5% of base rent including VAT, covering tenant communication, payment monitoring, coordination of minor repairs and agreement reminders."),
      qa("Which services and costs are charged separately?", "Paying in instalments does not increase the commission. Rental Assistance, 3D virtual tours, cleaning, additional external screening, paid promotions, translations, notarial work, insurance where applicable, specialist documentation and other external services are agreed separately. Statutory late-payment interest may apply to overdue payments."),
      qa("Is cooperation exclusive and can I terminate the agreement early?", "Initial exclusivity lasts 30 calendar days. The agreement then automatically continues indefinitely on the same terms unless terminated earlier. Either party may terminate at any time, including during the initial 30 days, without prior notice. End exclusive cooperation before advertising independently or engaging another agency. Previously incurred obligations and the customer's statutory rights remain in force."),
      qa("Can I use the Split Plan if I live abroad?", "Yes, if your apartment is in Warsaw. Property access, key handover, documentation and formalities are agreed individually. We communicate in Polish, Russian, Ukrainian and English."),
      qa("What happens if the tenancy is renewed or has a non-standard duration?", "Renewal with the existing tenant is a separate service on individually agreed terms. If you are planning a non-standard tenancy duration, we discuss the brokerage arrangements individually before cooperation begins."),
      qa("Can commission terms still apply after the brokerage agreement ends?", "Yes. The agreement provides for a 60-day period covering applicants the agency previously assisted. The agreement sets out the detailed terms."),
    ],
    contact: {
      heading: "Let’s Talk About Letting Your Apartment",
      text: "Tell us about your apartment in Warsaw, its location and when you would like to let it. We will discuss the terms of cooperation and payment of the commission. If you live outside Warsaw or abroad, we will agree property access, key handover, documentation and any necessary formalities individually.",
      languages: "We communicate in Polish, Russian, Ukrainian and English.",
      cta: "Send an Enquiry About the Split Plan", note: "Mention the Split Plan in your message.",
      pilot: "The Split Plan is currently offered as a pilot service. Submitting an enquiry does not create an agreement or guarantee that we will accept the instruction.",
    },
  },
};
