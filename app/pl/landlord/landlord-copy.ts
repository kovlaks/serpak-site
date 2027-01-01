type Link = { label: string; href: string };
type Point = string | { text: string; link: Link; after?: string };
type Stage = { title: string; intro: string; points: Point[]; closing?: string };

type LandlordCopy = {
  hero: { eyebrow: string; title: string; main: string; support: string; highlight: string; primary: string; secondary: string };
  pricing: { baseExclusion: string; payment: string };
  process: { title: string; intro: string; stages: Stage[] };
  control: { title: string; paragraphs: string[] };
  terms: { title: string; paragraphs: string[] };
  support: { title: string; cards: { title: string; paragraphs: string[]; link?: Link }[] };
  discount: { title: string; paragraphs: string[]; link: Link };
  faq: { title: string; items: { question: string; answer: string[] }[] };
  overseas: { title: string; paragraphs: string[] };
  contact: { title: string; intro: string; languages: string; submit: string; name: string; phone: string; message: string; placeholder: string };
};

export const landlordCopy: Record<"pl" | "ru" | "en", LandlordCopy> = {
  pl: {
    hero: {
      eyebrow: "Dla właścicieli nieruchomości",
      title: "Wynajmij swoje mieszkanie w Warszawie na korzystnych dla siebie warunkach",
      main: "Zajmujemy się przygotowaniem oferty, poszukiwaniem i weryfikacją najemców, organizacją prezentacji, przygotowaniem umowy oraz przekazaniem mieszkania.",
      support: "Ty ustalasz warunki i podejmujesz ostateczną decyzję.",
      highlight: "12 rat bez odsetek · 0 zł prowizji dla najemcy",
      primary: "Porozmawiajmy o wynajmie mieszkania",
      secondary: "Koszt usługi",
    },
    pricing: {
      baseExclusion: "Opłaty administracyjne, media i pozostałe koszty dodatkowe nie wchodzą do podstawy prowizji.",
      payment: "Obowiązek zapłaty prowizji powstaje po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy. Przy pierwszej współpracy w modelu Najem Solo prowizję należy zapłacić w ciągu 7 dni od przekazania mieszkania. W modelu Najem Split w tym samym terminie płatna jest pierwsza rata.",
    },
    process: {
      title: "Jak pomagamy wynająć mieszkanie",
      intro: "Organizujemy cały proces wynajmu mieszkania w Warszawie. Ustalamy z Tobą warunki współpracy, a decyzje dotyczące ceny i wyboru najemcy pozostają po Twojej stronie.",
      stages: [
        {
          title: "Ustalenie ceny najmu",
          intro: "Pomagamy określić realistyczną stawkę najmu na podstawie aktualnej sytuacji rynkowej i cech Twojego mieszkania.",
          points: [
            "Porównujemy mieszkanie z podobnymi ofertami w Warszawie.",
            "Oceniamy aktualne warunki rynkowe, atuty i ograniczenia mieszkania.",
            "Doradzamy, jak przygotować mieszkanie, oraz wskazujemy zmiany, które mogą zwiększyć jego atrakcyjność.",
            "Omawiamy realistyczną stawkę oraz możliwości poprawy warunków cenowych teraz lub przy kolejnym okresie najmu.",
          ],
          closing: "Ostateczną cenę najmu zatwierdzasz Ty.",
        },
        {
          title: "Przygotowanie i promocja oferty",
          intro: "Przygotowujemy materiały, które pomagają kandydatom poznać mieszkanie przed prezentacją.",
          points: [
            "Doradzamy, jak przygotować lokal do zdjęć i prezentacji.",
            { text: "Przygotowujemy zdjęcia, wideo i ", link: { label: "rzut mieszkania 2D", href: "/pl/rzut-mieszkania" }, after: " w cenie pośrednictwa." },
            "Tworzymy opis z uwzględnieniem atutów mieszkania, publikujemy i promujemy ogłoszenie.",
            { text: "Jako usługę dodatkową możesz zamówić ", link: { label: "wirtualny spacer 3D", href: "/pl/spacer-3d" }, after: " od 500 zł (VAT w cenie)." },
            { text: "Jeśli potrzebujesz dokumentu do wynajmu, możesz osobno zamówić ", link: { label: "świadectwo charakterystyki energetycznej", href: "/pl/swiadectwo-energetyczne" }, after: ". Usługa jest dodatkowo płatna." },
          ],
          closing: "Sprzątanie, dodatkowe przygotowanie mieszkania i koordynację drobnych napraw można uzgodnić osobno jako usługi płatne dodatkowo.",
        },
        {
          title: "Poszukiwanie i weryfikacja najemcy",
          intro: "Od pierwszego zgłoszenia do wyboru kandydata organizujemy kontakt i pomagamy Ci podjąć świadomą decyzję.",
          points: [
            "Odpowiadamy na zgłoszenia i pytania, organizujemy prezentacje, w razie potrzeby komunikujemy się również z kandydatami z zagranicy.",
            "Zbieramy podstawowe informacje i dokonujemy wstępnej selekcji kandydatów.",
            "Pomagamy sprawdzić dokumenty i ocenić zdolność płatniczą.",
            "W razie potrzeby organizujemy dodatkową weryfikację przez simpl.rent lub inne odpowiednie, dostępne narzędzie; koszty zewnętrzne uzgadniamy wcześniej.",
            "Przedstawiamy Ci kandydatów spełniających uzgodnione warunki.",
          ],
          closing: "Weryfikacja pomaga ocenić ryzyko, ale nie gwarantuje terminowych płatności. Ostateczny wybór najemcy należy do Ciebie.",
        },
        {
          title: "Indywidualna umowa najmu",
          intro: "Pomagamy uzgodnić warunki i przygotować dokumenty, aby obie strony wiedziały, na jakich zasadach rozpoczyna się najem.",
          points: [
            { text: "Przygotowujemy ", link: { label: "indywidualną umowę najmu", href: "/pl/umowa-najmu" }, after: " w cenie pośrednictwa." },
            "Uzgadniamy warunki najmu, kaucję, zasady płatności, rozliczenia administracyjne i media oraz postanowienia dotyczące konkretnego mieszkania.",
            "Jeśli najem okazjonalny odpowiada sytuacji, pomagamy przygotować dokumenty i skoordynować kontakt z notariuszem.",
          ],
          closing: "Koszty usług notarialnych i innych usług zewnętrznych uzgadniamy osobno. Warunki umowy zatwierdzasz Ty.",
        },
        {
          title: "Przekazanie mieszkania",
          intro: "Pomagamy uporządkować przekazanie lokalu, tak aby jego stan i najważniejsze ustalenia były udokumentowane.",
          points: [
            "Przygotowujemy protokół zdawczo-odbiorczy i dokumentujemy stan mieszkania.",
            "W razie potrzeby wykonujemy dokumentację fotograficzną oraz zapisujemy istotne informacje o lokalu.",
            "Koordynujemy przekazanie kluczy.",
            "Przez pierwsze 14 dni po przekazaniu wspieramy Cię w sprawach związanych z rozpoczęciem najmu.",
          ],
        },
      ],
    },
    control: {
      title: "Decyzje pozostają po Twojej stronie",
      paragraphs: [
        "Zajmujemy się organizacją procesu. Możesz śledzić jego przebieg, a ważne decyzje omawiamy z Tobą i przedstawiamy rekomendacje na kluczowych etapach.",
        "To Ty zatwierdzasz cenę najmu, wybierasz najemcę i akceptujesz warunki umowy.",
      ],
    },
    terms: {
      title: "Jasne zasady współpracy",
      paragraphs: [
        "Współpracujemy na wyłączność, aby zachować spójne warunki oferty, uporządkować kontakt z kandydatami i uniknąć dublowania ogłoszeń.",
        "Początkowy okres współpracy na wyłączność wynosi 30 dni kalendarzowych. Następnie umowa automatycznie przedłuża się na czas nieoznaczony na tych samych warunkach, jeżeli nie została wcześniej rozwiązana.",
        "Każda ze stron może rozwiązać umowę w dowolnym momencie, również w ciągu pierwszych 30 dni, bez okresu wypowiedzenia.",
        "Przed samodzielnym opublikowaniem ogłoszenia lub rozpoczęciem współpracy z inną agencją należy zakończyć współpracę na wyłączność. Wcześniej powstałe zobowiązania pozostają w mocy.",
      ],
    },
    support: {
      title: "Wsparcie po przekazaniu mieszkania",
      cards: [
        {
          title: "14 dni wsparcia",
          paragraphs: ["W cenie pośrednictwa zapewniamy 14 dni pomocy od faktycznego przekazania mieszkania w sprawach dotyczących przekazania i rozpoczęcia najmu."],
        },
        {
          title: "Strefa Najmu",
          paragraphs: ["Bezpłatny dostęp dla właścicieli, którzy wynajęli mieszkanie przez naszą agencję. W jednym miejscu znajdziesz informacje o najmie, harmonogram spłat prowizji, płatności najemcy i dokumenty. Możesz również zamówić dodatkowe usługi."],
          link: { label: "Zobacz Strefę Najmu", href: "/pl#podglad-strefy-najmu" },
        },
        {
          title: "Asystent Najmu",
          paragraphs: [
            "Opcjonalna usługa w miesięcznym abonamencie za 5% miesięcznego bazowego czynszu najmu (VAT w cenie).",
            "Kontakt z najemcą, monitorowanie płatności, koordynacja drobnych napraw, przypomnienia o ważnych terminach umowy i pomoc w uzgodnionych bieżących sprawach organizacyjnych. Koszty napraw i usług zewnętrznych uzgadniamy odrębnie.",
          ],
          link: { label: "Poznaj Asystenta Najmu", href: "/pl/asystent-najmu" },
        },
        {
          title: "Przedłużenie umowy najmu",
          paragraphs: [
            "Przed końcem najmu możemy omówić kontynuację współpracy z obecnym najemcą, warunki najmu, stawkę na kolejny okres i przygotowanie uzgodnionej dokumentacji.",
            "Przedłużenie umowy z obecnym najemcą to odrębna usługa od poszukiwania nowego najemcy. Jej warunki uzgadniamy osobno.",
          ],
        },
      ],
    },
    discount: {
      title: "Nawet do 100% rabatu przy ponownym wynajmie",
      paragraphs: [
        "Jeżeli najemca wyprowadzi się wcześniej, przy ponownym wynajęciu tego samego mieszkania za pośrednictwem naszej agencji możesz skorzystać z rabatu na nową prowizję.",
        "Rabat jest dostępny w obu modelach płatności i może wynieść do 100% nowej prowizji, zgodnie z warunkami odrębnej umowy i pod warunkiem braku zaległych zobowiązań wobec agencji.",
        "Wysokość rabatu obliczamy na dzień faktycznego przekazania mieszkania nowemu najemcy. Czas poszukiwania nowego najemcy wlicza się do okresu rozliczeniowego.",
        "Wcześniejsza spłata rat nie wyklucza ich z obliczenia rabatu, jeżeli ich pierwotny termin płatności jeszcze nie nadszedł w dniu przekazania mieszkania nowemu najemcy.",
        "Wcześniejsze zakończenie najmu nie anuluje poprzedniej prowizji ani nie wstrzymuje harmonogramu płatności. Rabat obniża koszt nowej usługi i nie stanowi zwrotu poprzedniej prowizji.",
      ],
      link: { label: "Zobacz zasady naliczania rabatu", href: "/pl/najem-split#rabat" },
    },
    faq: {
      title: "Najczęściej zadawane pytania",
      items: [
        { question: "Dlaczego warto skorzystać z agencji, skoro mogę wynająć mieszkanie samodzielnie?", answer: ["Organizujemy ocenę stawki, przygotowanie i promocję oferty, kontakt z kandydatami, prezentacje, wstępny wybór, dokumenty i przekazanie mieszkania. Ty nadal ustalasz warunki i decydujesz o wyborze najemcy."] },
        { question: "Jak ustalacie cenę najmu i ile trwa znalezienie najemcy?", answer: ["Porównujemy podobne oferty w Warszawie, uwzględniamy stan mieszkania i aktualny popyt, a następnie omawiamy z Tobą cenę. Ostateczną stawkę ustalasz Ty. Czas poszukiwania zależy od mieszkania, warunków i zainteresowania na rynku; nie gwarantujemy konkretnego terminu."] },
        { question: "Jak weryfikujecie najemców i kto podejmuje ostateczną decyzję?", answer: ["Zbieramy podstawowe informacje, pomagamy sprawdzić dokumenty i ocenić zdolność płatniczą kandydatów. W razie potrzeby organizujemy dodatkową weryfikację przez simpl.rent lub inne dostępne narzędzie; koszty uzgadniamy wcześniej. Weryfikacja pomaga ocenić ryzyko, ale nie gwarantuje przyszłych płatności. Ostateczny wybór należy do Ciebie."] },
        { question: "Czy pomagacie przy najmie okazjonalnym?", answer: ["Tak, jeśli ten rodzaj umowy odpowiada danej sytuacji. Pomagamy ustalić warunki, przygotować dokumenty i skoordynować kontakt z notariuszem. Koszty zewnętrzne uzgadniamy wcześniej."] },
        { question: "Co jest wliczone w cenę usługi?", answer: ["Ocena stawki najmu, rekomendacje przygotowania mieszkania, zdjęcia, wideo, rzut 2D, przygotowanie, publikacja i promocja ogłoszenia, kontakt z kandydatami, prezentacje, wstępna selekcja, pomoc w weryfikacji najemcy, indywidualna umowa, przekazanie mieszkania z protokołem i 14 dni wsparcia po przekazaniu."] },
        { question: "Ile kosztuje usługa i czym różni się Solo od Split?", answer: ["Standardowa prowizja to 100% jednomiesięcznego bazowego czynszu najmu, bez opłat administracyjnych, mediów i innych kosztów dodatkowych. VAT w cenie. Prowizję płaci wyłącznie właściciel; najemca płaci 0 zł prowizji agencyjnej. Zakres usługi i łączna standardowa prowizja są takie same. Solo to jedna płatność, Split to 12 miesięcznych rat bez odsetek za wybór tego modelu. Przykład: przy bazowym czynszu 4 800 zł łączna prowizja z VAT wynosi 4 800 zł w Solo lub 12 rat po 400 zł w Split."] },
        { question: "Kiedy płacę prowizję i co się stanie, jeśli nie znajdziecie najemcy?", answer: ["Obowiązek zapłaty prowizji powstaje dopiero po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy. Jeżeli nie dojdzie do tych dwóch zdarzeń, prowizja nie jest należna; indywidualnie uzgodnione dodatkowe koszty rozliczamy zgodnie z ustaleniami.", "Przy pierwszej współpracy prowizja Solo lub pierwsza rata Split są płatne w ciągu 7 dni od przekazania. Przy ponownym pośrednictwie obowiązują uzgodnione warunki rozliczenia."] },
        { question: "Czy współpraca jest na wyłączność i czy mogę rozwiązać umowę?", answer: ["Tak. Początkowo na 30 dni kalendarzowych, następnie umowa automatycznie przedłuża się na czas nieoznaczony na tych samych warunkach, o ile nie została wcześniej rozwiązana. Każda strona może rozwiązać ją w każdej chwili, również w pierwszych 30 dniach, bez okresu wypowiedzenia. Wcześniej powstałe zobowiązania pozostają w mocy."] },
        { question: "Co, jeśli najemca wyprowadzi się wcześniej lub spłacę prowizję z wyprzedzeniem?", answer: ["Poprzednia prowizja i harmonogram płatności pozostają bez zmian. Przy ponownym wynajmie tego samego mieszkania na podstawie odrębnej umowy możesz uzyskać rabat do 100% nowej prowizji zgodnie z warunkami umowy i przy braku zaległości wobec agencji.", "Rabat obliczamy na dzień faktycznego przekazania mieszkania nowemu najemcy na podstawie pierwotnych harmonogramów. Uwzględniamy części, których pierwotny termin płatności jeszcze nie nadszedł, także spłacone wcześniej. Czas poszukiwania wlicza się do rozliczenia. Rabat obniża nową prowizję, nie jest zwrotem poprzedniej prowizji z powodu wcześniejszej wyprowadzki najemcy."] },
        { question: "Które usługi są płatne osobno?", answer: ["Asystent Najmu, wirtualny spacer 3D, świadectwo charakterystyki energetycznej oraz sprzątanie są płatne osobno. Standardowy rzut 2D i indywidualna umowa najmu w uzgodnionym zakresie są w cenie pośrednictwa. Koszty dodatkowej weryfikacji, notariusza, ubezpieczenia (jeśli ma zastosowanie) i innych indywidualnie uzgodnionych usług zewnętrznych ustalamy wcześniej."] },
        { question: "Czy mogę wynająć mieszkanie w Warszawie, mieszkając za granicą?", answer: ["Tak, jeśli mieszkanie znajduje się w Warszawie. Zakres współpracy zdalnej, dostęp do lokalu, klucze, dokumenty i niezbędne formalności uzgadniamy indywidualnie."] },
        { question: "Jakie wsparcie otrzymam po przekazaniu mieszkania najemcy?", answer: ["14 dni wsparcia jest wliczone w cenę pośrednictwa, a właściciele, którzy wynajęli mieszkanie przez nas, otrzymują bezpłatny dostęp do Strefy Najmu.", "Opcjonalny Asystent Najmu to miesięczny abonament w wysokości 5% miesięcznego bazowego czynszu najmu. Cena abonamentu zawiera VAT. Usługa obejmuje m.in. komunikację z najemcą, monitorowanie płatności, koordynację drobnych napraw i przypomnienia o terminach umowy. Przed końcem najmu możemy omówić przedłużenie lub ponowny wynajem."] },
      ],
    },
    overseas: {
      title: "Mieszkasz poza Warszawą lub za granicą?",
      paragraphs: [
        "Jeżeli Twoje mieszkanie znajduje się w Warszawie, możemy pomóc Ci w jego wynajęciu również wtedy, gdy mieszkasz w innym mieście lub za granicą.",
        "Zakres współpracy zdalnej, dostęp do mieszkania, przekazanie kluczy, dokumenty i niezbędne formalności uzgadniamy indywidualnie.",
      ],
    },
    contact: {
      title: "Porozmawiajmy o wynajmie Twojego mieszkania",
      intro: "Opowiedz nam o mieszkaniu, jego lokalizacji i planowanym terminie wynajmu. Ustalimy szczegóły i omówimy plan działania.",
      languages: "Obsługujemy klientów w języku polskim, rosyjskim, ukraińskim i angielskim.",
      submit: "Wyślij zgłoszenie",
      name: "Imię",
      phone: "Telefon",
      message: "Opisz mieszkanie",
      placeholder: "Dzielnica, metraż, planowany termin wynajmu",
    },
  },
  ru: {
    hero: {
      eyebrow: "Для собственников недвижимости",
      title: "Сдайте квартиру в Варшаве на выгодных для вас условиях",
      main: "Мы берём на себя подготовку объявления, поиск и проверку арендаторов, организацию показов, оформление договора и передачу квартиры.",
      support: "Вы определяете условия и принимаете окончательное решение.",
      highlight: "12 платежей без процентов · 0 zł комиссии для арендатора",
      primary: "Обсудить сдачу квартиры",
      secondary: "Стоимость услуги",
    },
    pricing: {
      baseExclusion: "Административные платежи, коммунальные услуги и другие дополнительные расходы в расчёт комиссии не входят.",
      payment: "Обязанность оплатить комиссию возникает после заключения договора аренды на согласованных условиях и фактической передачи квартиры арендатору. При первоначальном сотрудничестве по тарифу Solo комиссия оплачивается в течение 7 дней после передачи квартиры. По тарифу Split в этот же срок вносится первый платёж.",
    },
    process: {
      title: "Как мы помогаем сдать квартиру",
      intro: "Мы организуем весь процесс сдачи квартиры в Варшаве. Согласовываем с вами условия сотрудничества, а решения о стоимости аренды и выборе арендатора остаются за вами.",
      stages: [
        {
          title: "Оценка арендной ставки",
          intro: "Помогаем определить реалистичную арендную ставку с учётом текущей ситуации на рынке и особенностей вашей квартиры.",
          points: [
            "Сравниваем квартиру с похожими предложениями в Варшаве.",
            "Оцениваем рыночные условия, преимущества и ограничения квартиры.",
            "Даём рекомендации по подготовке квартиры и предлагаем улучшения, которые могут сделать её привлекательнее.",
            "Обсуждаем реалистичную ставку и возможности улучшить ценовые условия сейчас или в следующий период аренды.",
          ],
          closing: "Окончательную арендную ставку утверждаете вы.",
        },
        {
          title: "Подготовка и продвижение объявления",
          intro: "Готовим материалы, которые помогают кандидатам познакомиться с квартирой ещё до показа.",
          points: [
            "Рекомендуем, как подготовить квартиру к съёмке и показам.",
            { text: "Готовим фотографии, видео и ", link: { label: "планировку квартиры 2D", href: "/ru/rzut-mieszkania" }, after: " в рамках комиссии за посредничество." },
            "Составляем описание с учётом преимуществ квартиры, публикуем и продвигаем объявление.",
            { text: "Дополнительно можно заказать ", link: { label: "виртуальный тур 3D", href: "/ru/spacer-3d" }, after: " от 500 zł (НДС включён)." },
            { text: "Если для аренды нужен документ, можно отдельно заказать ", link: { label: "сертификат энергоэффективности", href: "/ru/swiadectwo-energetyczne" }, after: ". Услуга оплачивается отдельно." },
          ],
          closing: "Уборку, дополнительную подготовку квартиры и координацию мелких ремонтов можно согласовать отдельно как платные услуги.",
        },
        {
          title: "Поиск и проверка арендатора",
          intro: "От первой заявки до выбора кандидата организуем общение и помогаем вам принять взвешенное решение.",
          points: [
            "Отвечаем на заявки и вопросы, организуем показы, при необходимости общаемся с иностранными кандидатами.",
            "Собираем основные сведения и проводим предварительный отбор кандидатов.",
            "Помогаем проверить документы и оценить платёжеспособность.",
            "При необходимости организуем дополнительные проверки через simpl.rent или другой подходящий доступный сервис; сторонние расходы согласовываем заранее.",
            "Представляем вам кандидатов, которые соответствуют согласованным условиям.",
          ],
          closing: "Проверка помогает оценить риск, но не гарантирует своевременные платежи. Окончательный выбор арендатора остаётся за вами.",
        },
        {
          title: "Индивидуальный договор аренды",
          intro: "Помогаем согласовать условия и оформить документы, чтобы обе стороны понимали, на каких условиях начинается аренда.",
          points: [
            { text: "Готовим ", link: { label: "индивидуальный договор аренды", href: "/ru/umowa-najmu" }, after: " в рамках комиссии за посредничество." },
            "Согласовываем условия аренды, залог, порядок платежей, расчёты за администрацию и коммунальные услуги, условия, связанные с конкретной квартирой.",
            "Если подходит договор найма особого типа (najem okazjonalny), помогаем подготовить документы и скоординировать обращение к нотариусу.",
          ],
          closing: "Расходы на нотариуса и другие внешние услуги согласовываем отдельно. Условия договора утверждаете вы.",
        },
        {
          title: "Передача квартиры",
          intro: "Помогаем организовать передачу квартиры так, чтобы её состояние и основные договорённости были зафиксированы.",
          points: [
            "Готовим акт приёма-передачи и документируем состояние квартиры.",
            "При необходимости оформляем фотодокументацию и фиксируем важную информацию о квартире.",
            "Координируем передачу ключей.",
            "В течение первых 14 дней после передачи помогаем с вопросами, связанными с началом аренды.",
          ],
        },
      ],
    },
    control: {
      title: "Контроль остаётся у вас",
      paragraphs: [
        "Мы берём на себя организацию процесса. Вы можете следить за его ходом, а важные решения мы обсуждаем с вами и предоставляем рекомендации на ключевых этапах.",
        "Вы утверждаете арендную ставку, выбираете арендатора и согласовываете условия договора.",
      ],
    },
    terms: {
      title: "Понятные условия сотрудничества",
      paragraphs: [
        "Мы работаем на эксклюзивных условиях, чтобы сохранять единую стоимость предложения, упорядочить общение с кандидатами и избежать дублирования объявлений.",
        "Первоначальный срок эксклюзивного сотрудничества составляет 30 календарных дней. Затем договор автоматически продлевается на неопределённый срок на тех же условиях, если он не был расторгнут ранее.",
        "Каждая сторона может расторгнуть договор в любой момент, включая первые 30 дней, без предварительного уведомления.",
        "Перед самостоятельной публикацией объявления или началом сотрудничества с другим агентством необходимо прекратить эксклюзивное сотрудничество. Ранее возникшие обязательства сохраняются.",
      ],
    },
    support: {
      title: "Поддержка после передачи квартиры",
      cards: [
        {
          title: "14 дней поддержки",
          paragraphs: ["В комиссию за посредничество входят 14 дней помощи с момента фактической передачи квартиры по вопросам передачи и начала аренды."],
        },
        {
          title: "Личный кабинет собственника",
          paragraphs: ["Бесплатный доступ для собственников, которые сдали квартиру через наше агентство. В одном месте доступны информация об аренде, график платежей по комиссии, платежи арендатора и документы. Также можно заказать дополнительные услуги."],
          link: { label: "Посмотреть личный кабинет", href: "/ru#podglad-strefy-najmu" },
        },
        {
          title: "Сопровождение аренды",
          paragraphs: [
            "Дополнительная услуга по ежемесячной подписке за 5% месячной базовой арендной платы (НДС включён).",
            "Общение с арендатором, мониторинг платежей, координация мелких ремонтов, напоминания о важных датах договора и помощь в согласованных текущих организационных вопросах. Стоимость ремонтов и внешних услуг согласовываем отдельно.",
          ],
          link: { label: "Подробнее о сопровождении аренды", href: "/ru/asystent-najmu" },
        },
        {
          title: "Продление договора аренды",
          paragraphs: [
            "До окончания аренды можем обсудить продолжение сотрудничества с действующим арендатором, условия аренды, ставку на следующий период и подготовку согласованных документов.",
            "Продление договора с действующим арендатором - отдельная услуга, отличная от поиска нового арендатора. Условия продления согласовываем отдельно.",
          ],
        },
      ],
    },
    discount: {
      title: "Скидка до 100% при повторной сдаче квартиры",
      paragraphs: [
        "Если арендатор съедет раньше срока, при повторной сдаче той же квартиры через наше агентство вы можете получить скидку на новую комиссию.",
        "Скидка доступна по обоим тарифам и может достигать 100% новой комиссии при выполнении условий отдельного договора и отсутствии просроченных обязательств перед агентством.",
        "Размер скидки рассчитывается на дату фактической передачи квартиры новому арендатору. Время поиска нового арендатора учитывается при расчёте.",
        "Досрочно оплаченные платежи также учитываются, если их первоначальный срок оплаты ещё не наступил на дату передачи квартиры новому арендатору.",
        "Досрочное прекращение аренды не отменяет предыдущую комиссию и не приостанавливает график платежей. Скидка уменьшает стоимость новой услуги и не является возвратом предыдущей комиссии.",
      ],
      link: { label: "Посмотреть условия расчёта скидки", href: "/ru/najem-split#rabat" },
    },
    faq: {
      title: "Часто задаваемые вопросы",
      items: [
        { question: "Зачем обращаться в агентство, если можно сдать квартиру самостоятельно?", answer: ["Мы организуем оценку ставки, подготовку и продвижение объявления, общение с кандидатами, показы, предварительный отбор, оформление документов и передачу квартиры. Условия аренды и окончательный выбор арендатора остаются за вами."] },
        { question: "Как вы определяете стоимость аренды и сколько времени занимает поиск арендатора?", answer: ["Сравниваем похожие предложения в Варшаве, учитываем состояние квартиры и текущий спрос, затем обсуждаем с вами цену. Окончательную ставку определяете вы. Срок поиска зависит от квартиры, условий и спроса на рынке; конкретного срока не гарантируем."] },
        { question: "Как вы проверяете арендаторов и кто принимает окончательное решение?", answer: ["Собираем основные сведения, помогаем проверить документы и оценить платёжеспособность кандидатов. При необходимости организуем дополнительные проверки через simpl.rent или другой доступный сервис; расходы согласовываем заранее. Проверка помогает оценить риск, но не гарантирует будущие платежи. Окончательный выбор остаётся за вами."] },
        { question: "Помогаете ли вы оформить najem okazjonalny?", answer: ["Да, если договор найма особого типа (najem okazjonalny) подходит ситуации. Помогаем согласовать условия, подготовить документы и скоординировать обращение к нотариусу. Сторонние расходы согласовываем заранее."] },
        { question: "Что входит в стоимость услуги?", answer: ["Оценка арендной ставки, рекомендации по подготовке квартиры, фотографии, видео, планировка 2D, подготовка, публикация и продвижение объявления, общение с кандидатами, показы, предварительный отбор, помощь в проверке арендатора, индивидуальный договор, передача квартиры по акту и 14 дней поддержки после передачи."] },
        { question: "Сколько стоит услуга и чем отличаются Solo и Split?", answer: ["Стандартная комиссия составляет 100% месячной базовой арендной платы без административных платежей, коммунальных услуг и других дополнительных расходов. НДС включён. Комиссию оплачивает исключительно собственник; арендатор платит 0 zł комиссии агентству. Объём услуг и общая стандартная комиссия одинаковы. Solo - один платёж, Split - 12 ежемесячных платежей без процентов за выбор тарифа. Пример: при базовой арендной плате 4 800 zł общая комиссия с НДС составляет 4 800 zł в Solo или 12 платежей по 400 zł в Split."] },
        { question: "Когда нужно оплачивать комиссию и что произойдёт, если арендатор не будет найден?", answer: ["Обязанность оплатить комиссию возникает только после заключения договора аренды на согласованных условиях и фактической передачи квартиры арендатору. Если эти два события не состоялись, комиссия не начисляется; индивидуально согласованные дополнительные расходы оплачиваются согласно договорённостям.", "При первоначальном сотрудничестве комиссия Solo или первый платёж Split оплачиваются в течение 7 дней после передачи квартиры. При повторном посредничестве действуют согласованные условия расчётов."] },
        { question: "Обязательно ли эксклюзивное сотрудничество и можно ли расторгнуть договор?", answer: ["Да. Первоначальный срок составляет 30 календарных дней, затем договор автоматически продлевается на неопределённый срок на тех же условиях, если не был расторгнут ранее. Каждая сторона может расторгнуть его в любой момент, включая первые 30 дней, без предварительного уведомления. Ранее возникшие обязательства сохраняются."] },
        { question: "Что произойдёт, если арендатор съедет раньше срока или я досрочно оплачу комиссию?", answer: ["Предыдущая комиссия и график платежей сохраняются. При повторной сдаче той же квартиры по отдельному договору скидка может достигать 100% новой комиссии при выполнении условий договора и отсутствии просроченных обязательств перед агентством.", "Скидка рассчитывается на дату фактической передачи квартиры новому арендатору по первоначальным графикам платежей. Учитываются части, первоначальный срок оплаты которых ещё не наступил, в том числе оплаченные досрочно. Время поиска учитывается. Скидка уменьшает новую комиссию и не является возвратом прежней комиссии из-за досрочного выезда арендатора."] },
        { question: "Какие услуги оплачиваются отдельно?", answer: ["Сопровождение аренды, виртуальный 3D-тур, сертификат энергоэффективности и уборка оплачиваются отдельно. Стандартный 2D-план и индивидуальный договор аренды в согласованном объёме включены в посредничество. Расходы на дополнительные проверки арендатора, нотариальные услуги, страхование (при необходимости) и другие индивидуально согласованные внешние услуги обсуждаем заранее."] },
        { question: "Можно ли сдать квартиру в Варшаве, находясь за границей?", answer: ["Да, если квартира находится в Варшаве. Формат дистанционного сотрудничества, доступ к квартире, передачу ключей, документы и необходимые формальности согласовываем индивидуально."] },
        { question: "Какая помощь доступна после передачи квартиры арендатору?", answer: ["14 дней поддержки входят в комиссию за посредничество, а собственники, сдавшие квартиру через нас, получают бесплатный доступ к личному кабинету.", "Добровольная ежемесячная подписка на сопровождение аренды стоит 5% месячной базовой арендной платы. НДС включён в стоимость подписки. Услуга охватывает общение с арендатором, мониторинг платежей, координацию мелких ремонтов и напоминания о сроках договора. До окончания аренды можем обсудить продление или повторную сдачу."] },
      ],
    },
    overseas: {
      title: "Живёте за пределами Варшавы или за границей?",
      paragraphs: [
        "Если ваша квартира находится в Варшаве, мы можем помочь со сдачей, даже если вы живёте в другом городе или другой стране.",
        "Формат дистанционного сотрудничества, доступ к квартире, передачу ключей, документы и необходимые формальности согласовываем индивидуально.",
      ],
    },
    contact: {
      title: "Обсудим сдачу вашей квартиры",
      intro: "Расскажите о квартире, её расположении и планируемом сроке сдачи. Уточним детали и обсудим план действий.",
      languages: "Общаемся на польском, русском, украинском и английском языках.",
      submit: "Отправить заявку",
      name: "Имя",
      phone: "Телефон",
      message: "Расскажите о квартире",
      placeholder: "Район, площадь, планируемый срок сдачи",
    },
  },
  en: {
    hero: {
      eyebrow: "For Property Owners",
      title: "Rent Out Your Apartment in Warsaw on Terms That Work for You",
      main: "We take care of preparing the listing, finding and screening prospective tenants, arranging viewings, preparing the rental agreement and handing over the apartment.",
      support: "You set the terms and make the final decision.",
      highlight: "12 interest-free instalments · No agency commission for tenants",
      primary: "Discuss Letting Your Apartment",
      secondary: "Our Brokerage Fee",
    },
    pricing: {
      baseExclusion: "Administrative charges, utilities and other additional expenses are excluded from the commission base.",
      payment: "The obligation to pay the commission arises once the rental agreement has been concluded on the agreed terms and the apartment has actually been handed over to the tenant. For initial cooperation on the Solo Plan, the commission is payable within 7 days of handover. On the Split Plan, the first instalment is payable within the same period.",
    },
    process: {
      title: "How We Help You Let Your Apartment",
      intro: "We organise the entire letting process in Warsaw. We agree the terms with you, while you retain control over the rental price and the final choice of tenant.",
      stages: [
        {
          title: "Rental Price Assessment",
          intro: "We help you establish a realistic rental price based on current market conditions and your apartment’s characteristics.",
          points: [
            "Compare your apartment with similar listings in Warsaw.",
            "Assess current market conditions and the property’s strengths and limitations.",
            "Recommend preparations and identify improvements that may make the apartment more appealing.",
            "Discuss a realistic rental price and changes that could support better rental terms now or in a subsequent tenancy period.",
          ],
          closing: "You approve the final rental price.",
        },
        {
          title: "Preparing and Promoting the Listing",
          intro: "We prepare materials that help applicants get to know the apartment before a viewing.",
          points: [
            "Recommend how to prepare the apartment for photographs and viewings.",
            { text: "Prepare photographs, video and a ", link: { label: "2D floor plan", href: "/en/rzut-mieszkania" }, after: " as part of the brokerage service." },
            "Create a description highlighting the apartment’s advantages, publish and promote the listing.",
            { text: "Optional paid extras include a ", link: { label: "3D virtual tour", href: "/en/spacer-3d" }, after: " from 500 zł (VAT included)." },
            { text: "If you need one for the letting, you can order an ", link: { label: "Energy Performance Certificate", href: "/en/swiadectwo-energetyczne" }, after: " as a separate paid service." },
          ],
          closing: "Cleaning, further property preparation and coordination of minor repairs can be arranged separately as paid services.",
        },
        {
          title: "Finding and Screening a Tenant",
          intro: "From the first enquiry to the final choice of tenant, we manage communications and help you make an informed decision.",
          points: [
            "Handle enquiries and questions, arrange viewings and communicate with international applicants when needed.",
            "Collect relevant basic information and shortlist applicants.",
            "Help check documents and assess the applicant’s ability to pay.",
            "Arrange additional screening through simpl.rent or another appropriate available service when necessary; external costs are agreed in advance.",
            "Present applicants who meet the agreed terms for your consideration.",
          ],
          closing: "Screening helps assess risk but cannot guarantee timely payments. You make the final tenant selection.",
        },
        {
          title: "Tailored Rental Agreement",
          intro: "We help agree and document the terms so both parties understand the arrangements at the start of the tenancy.",
          points: [
            { text: "Prepare a ", link: { label: "tailored rental agreement", href: "/en/umowa-najmu" }, after: " as part of the brokerage service." },
            "Agree letting conditions, the security deposit, payment arrangements, administrative and utility settlements and conditions specific to the apartment.",
            "Where an occasional tenancy agreement (najem okazjonalny) is appropriate, help prepare the documents and coordinate arrangements with a notary.",
          ],
          closing: "Notarial and other external service costs are agreed separately. You approve the agreement terms.",
        },
        {
          title: "Property Handover",
          intro: "We help organise handover so the apartment’s condition and key arrangements are documented.",
          points: [
            "Prepare the handover report and document the condition of the apartment.",
            "Take photographs where applicable and record relevant property information.",
            "Coordinate key handover.",
            "Provide support with matters relating to the start of the tenancy for the first 14 days after handover.",
          ],
        },
      ],
    },
    control: {
      title: "You Stay in Control",
      paragraphs: [
        "We take care of the organisational work. You can follow the progress, and we discuss important decisions with you and provide recommendations at key stages.",
        "You approve the rental price, make the final choice of tenant and agree the rental agreement terms.",
      ],
    },
    terms: {
      title: "Clear Terms of Cooperation",
      paragraphs: [
        "We work on an exclusive basis to maintain consistent listing terms, organise communication with prospective tenants and avoid duplicate listings.",
        "The initial period of exclusive cooperation is 30 calendar days. The agreement then automatically continues indefinitely on the same terms unless it has been terminated earlier.",
        "Either party may terminate the agreement at any time, including during the first 30 days, without prior notice.",
        "Before advertising independently or engaging another agency, the exclusive arrangement must be terminated. Previously incurred obligations remain in force.",
      ],
    },
    support: {
      title: "Support After Handover",
      cards: [
        {
          title: "14 Days of Support",
          paragraphs: ["The brokerage fee includes 14 days of assistance from actual handover with matters relating to handover and the start of the tenancy."],
        },
        {
          title: "Rental Portal",
          paragraphs: ["Free access for landlords who let through our agency. In one place, you can find tenancy information, the commission payment schedule, tenant payments and rental documents. You can also request additional services."],
          link: { label: "Explore the Rental Portal", href: "/en#podglad-strefy-najmu" },
        },
        {
          title: "Rental Assistance",
          paragraphs: [
            "An optional monthly subscription at 5% of the monthly base rent (VAT included).",
            "Tenant communication, payment monitoring, coordination of minor repairs, reminders about important agreement dates and help with agreed day-to-day organisational matters. Repair and external service costs are agreed separately.",
          ],
          link: { label: "Explore Rental Assistance", href: "/en/asystent-najmu" },
        },
        {
          title: "Rental Agreement Renewal",
          paragraphs: [
            "Before the tenancy ends, we can discuss continuing with your existing tenant, reviewing rental conditions, the rental price for the next period and preparing the agreed documentation.",
            "Renewal with the existing tenant is a separate service from finding a new tenant. Renewal terms are agreed separately.",
          ],
        },
      ],
    },
    discount: {
      title: "Up to 100% Off the New Commission When Reletting",
      paragraphs: [
        "If your tenant moves out early, you may qualify for a discount on the new commission when reletting the same apartment through our agency.",
        "The discount is available under both payment plans and may reach 100% of the new commission, subject to the terms of a separate agreement and the absence of overdue obligations to the agency.",
        "The discount is calculated on the actual handover date to the new tenant. The tenant search period counts towards the calculation.",
        "Instalments paid in advance are also taken into account if their original due dates have not yet been reached when the apartment is handed over to the new tenant.",
        "Early termination of the tenancy does not cancel the previous commission or suspend its payment schedule. The discount reduces the cost of the new service and does not constitute a refund of the previous commission.",
      ],
      link: { label: "Explore the discount terms", href: "/en/najem-split#rabat" },
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { question: "Why use an agency if I can let my apartment myself?", answer: ["We organise the rental price assessment, listing preparation and promotion, communication with applicants, viewings, shortlisting, documentation and handover. You retain control over the letting terms and the final choice of tenant."] },
        { question: "How do you assess the rental price and how long does finding a tenant take?", answer: ["We compare similar Warsaw listings, consider the apartment’s condition and current market demand, then discuss the rent with you. You set the final price. Timing depends on the property, terms and market interest; we cannot guarantee a specific timeframe."] },
        { question: "How do you screen tenants and who makes the final decision?", answer: ["We collect basic information, help check documents and assess applicants’ ability to pay. Where needed, we arrange additional screening through simpl.rent or another available service; costs are agreed in advance. Screening helps assess risk but cannot guarantee future payments. You make the final decision."] },
        { question: "Do you help arrange an occasional tenancy agreement (najem okazjonalny)?", answer: ["Yes, where that arrangement is appropriate. We help agree the terms, prepare the documents and coordinate arrangements with a notary. External costs are agreed in advance."] },
        { question: "What is included in the brokerage fee?", answer: ["Rental price assessment, preparation recommendations, photographs, video, a 2D floor plan, listing preparation, publication and promotion, communication with applicants, viewings, shortlisting, screening assistance, a tailored rental agreement, documented property handover and 14 days of post-handover support."] },
        { question: "How much does the service cost and how do Solo and Split differ?", answer: ["The standard commission is one month’s base rent (100%), excluding administrative charges, utilities and other additional expenses. VAT is included in the commission. Only the landlord pays; tenants pay no agency commission. The scope of service and total standard commission are the same. Solo is one payment; Split is 12 interest-free monthly instalments. Example: with PLN 4,800 monthly base rent, the total commission including VAT is PLN 4,800 in Solo or 12 payments of PLN 400 in Split."] },
        { question: "When is commission payable, and what happens if no tenant is found?", answer: ["The obligation to pay the commission arises only once the agreed rental agreement has been concluded and the apartment has actually been handed over to the tenant. If these conditions are not both met, no brokerage commission is due; separately agreed additional costs remain subject to the arrangements made.", "For initial cooperation, the Solo commission or the first Split instalment is payable within 7 days of handover. Repeat brokerage follows its applicable agreed payment arrangements."] },
        { question: "Is the arrangement exclusive, and can I terminate the agreement?", answer: ["Yes. The initial period is 30 calendar days, then the agreement automatically continues indefinitely on the same terms unless terminated earlier. Either party may terminate at any time, including the first 30 days, without prior notice. Previously incurred obligations remain in force."] },
        { question: "What happens if the tenant moves out early or I pay the commission in advance?", answer: ["The previous commission and payment schedule remain unchanged. When reletting the same apartment under a separate agreement, you may qualify for up to 100% off the new commission, subject to the agreement terms and absence of overdue obligations to the agency.", "The discount is calculated at actual handover to the new tenant, using the original payment schedules. Portions whose original payment dates have not yet been reached are taken into account, including those paid early. The search period counts towards the calculation. The discount reduces the new commission; it does not refund the previous commission because the tenant moved out early."] },
        { question: "Which services are charged separately?", answer: ["Rental Assistance, 3D virtual tours, Energy Performance Certificates and cleaning are charged separately. A standard 2D floor plan and tailored rental agreement within the agreed scope are included in brokerage. Additional screening, notarial work, insurance where applicable and other individually arranged external service costs are agreed in advance."] },
        { question: "Can I let my apartment in Warsaw while living abroad?", answer: ["Yes, provided your apartment is in Warsaw. The scope of remote cooperation, property access, keys, documentation and any necessary formalities are agreed individually."] },
        { question: "What support is available after the apartment has been handed over to the tenant?", answer: ["14 days of support are included in the brokerage fee, and landlords who let through us receive free Rental Portal access.", "Optional Rental Assistance is a monthly subscription at 5% of monthly base rent. VAT is included in the subscription fee. It covers tenant communication, payment monitoring, coordination of minor repairs and agreement reminders. Before the tenancy ends, we can discuss renewal or reletting."] },
      ],
    },
    overseas: {
      title: "Living Outside Warsaw or Abroad?",
      paragraphs: [
        "If your apartment is in Warsaw, we can help you let it even if you live in another city or another country.",
        "We agree the scope of remote cooperation, property access, key handover, documentation and any necessary formalities individually.",
      ],
    },
    contact: {
      title: "Let’s Talk About Letting Your Apartment",
      intro: "Tell us about your apartment, its location and when you would like to let it. We will discuss the details and agree on the next steps.",
      languages: "We speak Polish, Russian, Ukrainian and English.",
      submit: "Send Enquiry",
      name: "Name",
      phone: "Phone",
      message: "Tell Us About Your Apartment",
      placeholder: "District, apartment size and planned letting date",
    },
  },
};
