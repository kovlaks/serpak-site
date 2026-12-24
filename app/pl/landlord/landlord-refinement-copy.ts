type LandlordRefinementCopy = {
  pricing: {
    heading: string;
    description: string;
    inputLabel: string;
    baseExclusion: string;
  };
  assistance: {
    rate: string;
    subscription: string;
    period: string;
    defaultText: string;
    personalisedText: string;
    changeAmount: string;
  };
  stages: [string, string, string, string, string];
  expandAll: string;
  collapseAll: string;
  more: string;
  less: string;
  supportSummaries: [string, string, string, string];
  portalDetails: string;
  cooperation: { summary: string[]; label: string };
  discount: { summary: string[]; label: string };
};

export const refinementCopy: Record<"pl" | "ru" | "en", LandlordRefinementCopy> = {
  pl: {
    pricing: {
      heading: "Dostosuj obliczenia do swojego mieszkania",
      description: "Podaj przewidywany miesięczny czynsz najmu, a automatycznie obliczymy koszt naszych usług dla Twojego mieszkania.",
      inputLabel: "Miesięczny bazowy czynsz najmu",
      baseExclusion: "Bez opłat administracyjnych, mediów i innych dodatkowych kosztów.",
    },
    assistance: {
      rate: "5% miesięcznego bazowego czynszu najmu",
      subscription: "Opcjonalny abonament miesięczny",
      period: "zł / miesiąc",
      defaultText: "Przykład dla czynszu najmu {rent} zł. VAT w cenie.",
      personalisedText: "Przy podanym czynszu najmu {rent} zł. VAT w cenie.",
      changeAmount: "Zmień kwotę czynszu",
    },
    stages: [
      "Analizujemy rynek w Warszawie, porównujemy podobne mieszkania i proponujemy uzasadnioną stawkę najmu. Ostateczną cenę ustalasz Ty.",
      "Przygotowujemy zdjęcia, wideo, rzut mieszkania 2D i opis. Publikujemy oraz promujemy ogłoszenie.",
      "Odpowiadamy na zgłoszenia, organizujemy prezentacje, przeprowadzamy wstępną selekcję i pomagamy zweryfikować zdolność płatniczą kandydatów.",
      "Przygotowujemy indywidualną umowę najmu, uwzględniając specyfikę mieszkania, Twoje oczekiwania i uzgodnione warunki.",
      "Przygotowujemy protokół zdawczo-odbiorczy, dokumentujemy stan mieszkania i organizujemy przekazanie kluczy.",
    ],
    expandAll: "Rozwiń wszystkie etapy",
    collapseAll: "Zwiń wszystkie etapy",
    more: "Szczegóły",
    less: "Zwiń",
    supportSummaries: [
      "W cenie pośrednictwa. Pomagamy w sprawach związanych z przekazaniem mieszkania i rozpoczęciem najmu.",
      "Bezpłatny dostęp dla właścicieli, którzy wynajęli mieszkanie przez naszą agencję.",
      "",
      "Możemy pomóc w przedłużeniu umowy z obecnym najemcą na indywidualnie uzgodnionych warunkach.",
    ],
    portalDetails: "W jednym miejscu znajdziesz informacje o najmie, harmonogram spłat prowizji, płatności najemcy i dokumenty. Możesz również zamówić dodatkowe usługi.",
    cooperation: {
      summary: [
        "30 dni kalendarzowych współpracy na wyłączność.",
        "Następnie umowa automatycznie przedłuża się na czas nieoznaczony na tych samych warunkach, jeżeli nie została wcześniej rozwiązana.",
        "Każda ze stron może zakończyć współpracę w dowolnym momencie, również w ciągu pierwszych 30 dni, bez okresu wypowiedzenia.",
      ],
      label: "Szczegóły współpracy",
    },
    discount: {
      summary: [
        "Przy ponownym wynajęciu tego samego mieszkania możesz otrzymać do 100% rabatu na nową prowizję. Rabat jest dostępny w obu modelach płatności, zgodnie z warunkami umowy.",
        "Obliczamy go na dzień faktycznego przekazania mieszkania nowemu najemcy. Poprzednie zobowiązania pozostają w mocy.",
      ],
      label: "Jak obliczamy rabat?",
    },
  },
  ru: {
    pricing: {
      heading: "Настройте расчёты под свою квартиру",
      description: "Укажите предполагаемую стоимость аренды, и мы автоматически рассчитаем стоимость наших услуг для вашей квартиры.",
      inputLabel: "Базовая арендная плата в месяц",
      baseExclusion: "Без административных, коммунальных и других дополнительных платежей.",
    },
    assistance: {
      rate: "5% базовой арендной платы ежемесячно",
      subscription: "Дополнительная ежемесячная подписка",
      period: "zł / месяц",
      defaultText: "Пример при арендной плате {rent} zł. НДС включён.",
      personalisedText: "При указанной вами арендной плате {rent} zł. НДС включён.",
      changeAmount: "Изменить сумму аренды",
    },
    stages: [
      "Анализируем рынок Варшавы, сравниваем похожие квартиры и предлагаем обоснованную стоимость аренды. Окончательную цену определяете вы.",
      "Готовим фотографии, видео, планировку 2D и описание квартиры. Публикуем и продвигаем объявление.",
      "Общаемся с кандидатами, организуем показы, проводим предварительный отбор и помогаем проверить платёжеспособность арендаторов.",
      "Готовим индивидуальный договор аренды с учётом особенностей квартиры, ваших требований и согласованных условий.",
      "Готовим акт приёма-передачи, фиксируем состояние квартиры и организуем передачу ключей.",
    ],
    expandAll: "Раскрыть все этапы",
    collapseAll: "Свернуть все этапы",
    more: "Подробнее",
    less: "Свернуть",
    supportSummaries: [
      "Входит в стоимость посредничества. Помогаем с вопросами передачи квартиры и начала аренды.",
      "Бесплатный доступ для собственников, которые сдали квартиру через наше агентство.",
      "",
      "Можем помочь с продлением договора с действующим арендатором на индивидуально согласованных условиях.",
    ],
    portalDetails: "В одном месте доступны информация об аренде, график платежей по комиссии, платежи арендатора и документы. Также можно заказать дополнительные услуги.",
    cooperation: {
      summary: [
        "30 календарных дней эксклюзивного сотрудничества.",
        "Затем договор автоматически продлевается на неопределённый срок на тех же условиях, если он не был расторгнут ранее.",
        "Каждая сторона может прекратить сотрудничество в любой момент, включая первые 30 дней, без предварительного уведомления.",
      ],
      label: "Подробнее об условиях сотрудничества",
    },
    discount: {
      summary: [
        "При повторной сдаче той же квартиры вы можете получить скидку до 100% на новую комиссию. Скидка доступна по обоим тарифам при выполнении условий договора.",
        "Расчёт производится на дату фактической передачи квартиры новому арендатору. Предыдущие обязательства сохраняются.",
      ],
      label: "Как рассчитывается скидка?",
    },
  },
  en: {
    pricing: {
      heading: "Personalise Your Calculations",
      description: "Enter your expected monthly rent and we will automatically calculate the cost of our services for your apartment.",
      inputLabel: "Monthly Base Rent",
      baseExclusion: "Excluding administrative charges, utilities and other additional costs.",
    },
    assistance: {
      rate: "5% of monthly base rent",
      subscription: "Optional monthly subscription",
      period: "/ month",
      defaultText: "Example based on monthly rent of PLN {rent}. VAT included.",
      personalisedText: "Based on your monthly rent of PLN {rent}. VAT included.",
      changeAmount: "Change Rental Amount",
    },
    stages: [
      "We assess the Warsaw rental market, compare similar apartments and recommend a realistic monthly rent. You decide the final price.",
      "We prepare photographs, video, a 2D floor plan and a property description, then publish and promote the listing.",
      "We handle enquiries, arrange viewings, shortlist applicants and help assess their ability to pay.",
      "We prepare a tailored rental agreement reflecting your apartment, your requirements and the agreed tenancy terms.",
      "We prepare the handover report, document the apartment’s condition and coordinate the key handover.",
    ],
    expandAll: "Expand All Stages",
    collapseAll: "Collapse All Stages",
    more: "More Details",
    less: "Show Less",
    supportSummaries: [
      "Included in the brokerage fee. We help with matters relating to the handover and the start of the tenancy.",
      "Free access for landlords who let their apartment through our agency.",
      "",
      "We can help renew the rental agreement with your existing tenant on individually agreed terms.",
    ],
    portalDetails: "In one place, you can find tenancy information, the commission payment schedule, tenant payments and rental documents. You can also request additional services.",
    cooperation: {
      summary: [
        "30 calendar days of exclusive cooperation.",
        "The agreement then automatically continues indefinitely on the same agreed terms unless terminated earlier.",
        "Either party may end the agreement at any time, including during the first 30 days, without prior notice.",
      ],
      label: "Cooperation Details",
    },
    discount: {
      summary: [
        "When reletting the same apartment, you may qualify for up to 100% off the new commission. The discount is available under both payment plans, subject to the agreement terms.",
        "It is calculated on the actual handover date to the new tenant. Previous payment obligations remain in force.",
      ],
      label: "How Is the Discount Calculated?",
    },
  },
};
