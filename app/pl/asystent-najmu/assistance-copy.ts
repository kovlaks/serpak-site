export type AssistanceLocale = "pl" | "ru" | "en";
type ScopeItem = { title: string; summary: string; details: string };
type SupportItem = { title: string; summary: string; links?: { label: string; href: string }[] };
type Faq = { question: string; answer: string };
type Copy = {
  hero: { eyebrow: string; name: string; subtitle: string; lead: string; price: string; primary: string; secondary: string; scopeLink: string };
  optional: string;
  cancellation: string;
  calculator: { heading: string; intro: string; label: string; helper: string; sliderLabel: string; sliderHint: string; initial: string; personalised: string; rate: string; vat: string; cta: string; invalid: string; neutral: string };
  scope: { heading: string; expand: string; collapse: string; expandAll: string; collapseAll: string; items: ScopeItem[]; quiet: string };
  control: { heading: string; paragraphs: string[] };
  support: { heading: string; items: SupportItem[] };
  start: { heading: string; ownTenant: string; steps: string[]; terms: string; remote: string };
  faqHeading: string;
  faq: Faq[];
  contact: { heading: string; text: string; languages: string; cta: string; helper: string };
};

const cancellation = {
  pl: "Abonament możesz zakończyć w dowolnym momencie. Jeżeli termin uzgodnionej płatności za dany okres już nastąpił, płatność ta pozostaje należna.",
  ru: "Вы можете отказаться от подписки в любое время. Если согласованный срок оплаты за расчётный период уже наступил, этот платёж остаётся обязательным.",
  en: "You can cancel the subscription at any time. If the agreed payment due date for a billing period has already been reached, that payment remains payable.",
};

export const assistanceCopy: Record<AssistanceLocale, Copy> = {
  pl: {
    hero: {
      eyebrow: "Dla właścicieli mieszkań w Warszawie",
      name: "Asystent Najmu",
      subtitle: "Bieżące wsparcie dla właścicieli mieszkań w Warszawie",
      lead: "Najemca już mieszka w Twoim mieszkaniu, ale nadal trzeba odpowiadać na pytania, pilnować płatności i organizować drobne naprawy. Pomagamy Ci w tych sprawach i przypominamy o ważnych terminach umowy. Ty zachowujesz kontrolę nad najważniejszymi decyzjami.",
      price: "5% miesięcznego bazowego czynszu najmu. VAT w cenie.",
      primary: "Porozmawiajmy o obsłudze najmu",
      secondary: "Sprawdź koszt miesięczny",
      scopeLink: "Poznaj zakres wsparcia",
    },
    optional: "Opcjonalna usługa miesięczna, rozliczana oddzielnie od pośrednictwa.",
    cancellation: cancellation.pl,
    calculator: {
      heading: "Oblicz koszt Asystenta Najmu",
      intro: "Podaj bazowy czynsz najmu swojego mieszkania, aby sprawdzić miesięczny koszt wsparcia.",
      label: "Miesięczny bazowy czynsz najmu",
      helper: "Bez opłat administracyjnych, mediów i innych dodatkowych kosztów.",
      sliderLabel: "Miesięczny bazowy czynsz najmu (suwak)",
      sliderHint: "Możesz wpisać kwotę spoza zakresu suwaka.",
      initial: "Przykład dla bazowego czynszu najmu",
      personalised: "Przy podanym bazowym czynszu najmu",
      rate: "Stawka abonamentu",
      vat: "VAT w cenie.",
      cta: "Zapytaj o Asystenta Najmu",
      invalid: "Podaj poprawną kwotę od 0 zł z dokładnością do pełnych groszy.",
      neutral: "Podaj przewidywany czynsz, aby zobaczyć koszt usługi.",
    },
    scope: {
      heading: "W czym możemy Ci pomóc?",
      expand: "Szczegóły", collapse: "Zwiń", expandAll: "Pokaż wszystkie szczegóły", collapseAll: "Zwiń wszystkie szczegóły",
      items: [
        { title: "Kontakt z najemcą", summary: "Pomagamy w bieżącej komunikacji dotyczącej wynajmowanego mieszkania.", details: "Gdy najemca ma pytanie lub zgłasza problem, pomagamy uzgodnić kolejne kroki w ramach ustalonego zakresu. Zasady komunikacji uzgadniamy przed rozpoczęciem współpracy." },
        { title: "Monitorowanie płatności", summary: "Pomagamy śledzić terminy płatności i dostępne informacje o rozliczeniach najmu.", details: "Jeśli termin płatności minął, a dostępne informacje nie potwierdzają wpłaty, pomagamy wyjaśnić sytuację w uzgodnionym zakresie. Monitorowanie nie jest gwarancją zapłaty ani windykacją." },
        { title: "Koordynacja drobnych napraw", summary: "Pomagamy w organizacji drobnych napraw w mieszkaniu.", details: "Na przykład przy usterce kranu lub drobnym problemie ze sprzętem pomagamy skoordynować potrzebne działania. Koszty materiałów, robocizny i usług zewnętrznych uzgadniamy osobno. Koordynacja nie oznacza, że agencja finansuje naprawę lub że wykonują ją nasi pracownicy." },
        { title: "Ważne terminy umowy", summary: "Przypominamy o istotnych terminach związanych z umową najmu.", details: "Gdy zbliża się koniec umowy, przypominamy o terminie. Decyzja o dalszym najmie pozostaje po Twojej stronie. Przedłużenie umowy z obecnym najemcą jest odrębną usługą." },
      ],
      quiet: "Nawet w spokojnych miesiącach przydatne są uzgodniony kontakt z najemcą, monitorowanie płatności i przypomnienia o terminach. Abonament nie jest opłatą za określoną liczbę napraw.",
    },
    control: { heading: "Ty decydujesz", paragraphs: [
      "Ważne decyzje dotyczące mieszkania, warunków najmu i wydatków pozostają po Twojej stronie. Asystent Najmu pomaga w uzgodnionych bieżących sprawach; nie jest kompleksowym zarządzaniem nieruchomością. Nie gwarantujemy wpływu czynszu ani wykonania zobowiązań przez najemcę.",
      "Koszty napraw, materiałów i usług zewnętrznych uzgadniamy odrębnie. Szczegółowy zakres zadań, uprawnienia, częstotliwość działań, sposób kontaktu, monitorowania płatności i odpowiedzialność określa odrębna umowa.",
      "Możemy indywidualnie uzgodnić dodatkowe czynności, w tym przeglądy mieszkania, przekazywanie dodatkowych informacji właścicielowi lub inne sprawy organizacyjne. Nie stanowią one automatycznej części abonamentu. Usługa nie oznacza całodobowej gotowości awaryjnej ani określonego czasu reakcji.",
    ] },
    support: { heading: "Trzy rodzaje wsparcia", items: [
      { title: "14 dni wsparcia po przekazaniu mieszkania", summary: "W cenie pośrednictwa Najem Solo lub Najem Split. Przez 14 dni od faktycznego przekazania mieszkania pomagamy w pilnych sprawach związanych z przekazaniem, przygotowaną dokumentacją i początkiem najmu. Nie jest to stałe zarządzanie najmem ani całodobowa pomoc awaryjna." },
      { title: "Strefa Najmu", summary: "Właściciele, którzy wynajęli mieszkanie z naszym pośrednictwem, otrzymują bezpłatny dostęp do informacji o najmie, rozliczeniach prowizji, płatnościach najemcy, dokumentach i zgłoszeniach dodatkowych usług. Abonament nie jest warunkiem tego dostępu.", links: [{ label: "Zobacz podgląd Strefy Najmu", href: "/pl#podglad-strefy-najmu" }] },
      { title: "Asystent Najmu", summary: "Opcjonalne wsparcie podczas trwania najmu za 5% miesięcznego bazowego czynszu najmu, z VAT, rozliczane oddzielnie. Najem Solo i Najem Split to ta sama kompleksowa usługa pośrednictwa: standardowa prowizja z VAT wynosi 100% jednomiesięcznego bazowego czynszu, płatna jednorazowo lub w 12 miesięcznych ratach bez odsetek. Żaden z tych sposobów płatności nie obejmuje automatycznie abonamentu Asystenta Najmu.", links: [{label:"Poznaj Najem Solo",href:"/pl/najem-solo"},{label:"Poznaj Najem Split",href:"/pl/najem-split"}] },
    ] },
    start: {
      heading: "Jak rozpocząć współpracę?",
      ownTenant: "Masz już najemcę, także znalezionego samodzielnie? Możesz skontaktować się z nami w sprawie samego wsparcia. Możliwość rozpoczęcia współpracy i jej szczegóły uzgodnimy indywidualnie.",
      steps: ["Opowiedz nam o mieszkaniu i trwającym najmie.", "Uzgodnimy, jakiego wsparcia potrzebujesz, zasady komunikacji, wydatków i rozliczeń.", "Po uzgodnieniu warunków i zawarciu odrębnej umowy realizujemy uzgodniony zakres wsparcia."],
      terms: "Moment rozpoczęcia usługi, terminy płatności i zasady zakończenia współpracy określa odrębna umowa. Wysłanie zapytania nie uruchamia abonamentu, nie oznacza zawarcia umowy ani przyjęcia zlecenia.",
      remote: "Jeżeli mieszkasz poza Warszawą lub za granicą albo masz kilka mieszkań, możesz omówić z nami swoją sytuację. W przypadku mieszkań w Warszawie dostęp, klucze, dokumenty i formalności uzgadniamy indywidualnie.",
    },
    faqHeading: "Najczęstsze pytania",
    faq: [
      { question: "Czym jest Asystent Najmu?", answer: "To opcjonalna, osobno rozliczana usługa dla właścicieli mieszkań w Warszawie w trakcie najmu. Pomagamy w kontakcie z najemcą, monitorowaniu płatności, koordynacji drobnych napraw i przypomnieniach o terminach umowy." },
      { question: "Ile kosztuje Asystent Najmu i czy VAT jest w cenie?", answer: "Abonament wynosi 5% miesięcznego bazowego czynszu najmu, bez opłat administracyjnych, mediów i innych dodatkowych kosztów. VAT jest w cenie. Przykład: przy bazowym czynszu 4 800 zł abonament wynosi 240 zł miesięcznie." },
      { question: "Dlaczego abonament jest odrębny od prowizji?", answer: "Prowizja Najem Solo lub Najem Split dotyczy skutecznego wynajęcia mieszkania, w tym 14 dni wsparcia od jego faktycznego przekazania. Asystent Najmu to odrębne, dobrowolne wsparcie podczas trwającej umowy najmu." },
      { question: "Za co płacę w miesiącu bez usterek?", answer: "Abonament obejmuje uzgodnione bieżące wsparcie, a nie określoną liczbę napraw. Kontakt z najemcą, monitorowanie płatności i przypomnienia o terminach pozostają przydatne również w spokojnych miesiącach." },
      { question: "Czy mogę skorzystać z usługi, jeśli samodzielnie znalazłem najemcę?", answer: "Tak, możesz się do nas zwrócić. Możliwość współpracy, jej zakres i moment rozpoczęcia ustalamy indywidualnie." },
      { question: "Jak wygląda kontakt z najemcą?", answer: "Pomagamy w bieżącej komunikacji związanej z mieszkaniem. Sposób kontaktu i zakres spraw uzgadniamy z właścicielem przed rozpoczęciem współpracy." },
      { question: "Czy monitorujecie płatności i co jeśli najemca płaci z opóźnieniem?", answer: "Pomagamy śledzić terminy i dostępne informacje o wpłatach. Sposób monitorowania i dalsze działania przy opóźnieniu uzgadniamy indywidualnie. Nie gwarantujemy zapłaty ani odzyskania długu." },
      { question: "Czy koszt napraw jest wliczony w abonament?", answer: "Nie. Abonament obejmuje uzgodnioną pomoc w organizacji drobnych napraw. Materiały, robociznę i usługi wykonawców rozlicza się według odrębnych ustaleń." },
      { question: "Kto podejmuje decyzje o mieszkaniu i wydatkach?", answer: "Najważniejsze decyzje pozostają po stronie właściciela. Uprawnienia i zasady akceptacji wydatków ustalamy przed rozpoczęciem współpracy." },
      { question: "Czy Asystent Najmu zastępuje kompleksowe zarządzanie najmem?", answer: "Nie. To wsparcie w uzgodnionych sprawach. Nie oznacza automatycznie pobierania czynszu, całodobowej pomocy przy awariach ani regularnych przeglądów. Ewentualny dodatkowy zakres ustalamy indywidualnie." },
      { question: "Czy mam dostęp do Strefy Najmu bez abonamentu?", answer: "Tak. Właściciele, którzy wynajęli mieszkanie z naszym pośrednictwem, otrzymują bezpłatny dostęp do Strefy Najmu. Wykupienie abonamentu nie jest warunkiem tego dostępu." },
      { question: "Jak rozpocząć abonament?", answer: "Skontaktuj się z nami, aby omówić najem i potrzeby. Po uzgodnieniu warunków i zawarciu odrębnej umowy realizujemy uzgodnione wsparcie. Samo zapytanie nie uruchamia usługi." },
      { question: "Czy mogę zakończyć abonament w dowolnym momencie?", answer: cancellation.pl },
      { question: "Co jeśli termin płatności już nastąpił?", answer: "Rezygnacja nie znosi należnej płatności za okres, którego uzgodniony termin płatności już nastąpił. Pozostałe warunki rozliczenia i zakończenia usługi określa umowa." },
      { question: "Czy mogę korzystać ze wsparcia, mieszkając za granicą?", answer: "Tak, w przypadku mieszkania w Warszawie możemy współpracować zdalnie. Dostęp do mieszkania, klucze, dokumenty i formalności uzgadniamy indywidualnie." },
      { question: "W jakich językach mogę się kontaktować?", answer: "Po polsku, rosyjsku, ukraińsku i angielsku." },
      { question: "Czy przedłużenie umowy z obecnym najemcą jest w abonamencie?", answer: "Przypomnienia o ważnych terminach są wliczone w abonament. Przedłużenie najmu jest odrębną usługą, której zakres i warunki uzgadniamy indywidualnie." },
      { question: "Co jeśli najemca się wyprowadzi i potrzebuję kolejnego?", answer: "Znalezienie i wprowadzenie kolejnego najemcy jest odrębną usługą pośrednictwa. Ewentualny rabat na nową prowizję zależy od warunków właściwej umowy. Dalsze warunki Asystenta Najmu uzgadniamy osobno." },
    ],
    contact: { heading: "Porozmawiajmy o obsłudze najmu Twojego mieszkania", text: "Opowiedz nam o mieszkaniu w Warszawie, trwającym najmie i sprawach, w których potrzebujesz pomocy. Omówimy możliwość współpracy, zakres wsparcia i miesięczne rozliczenie. Jeżeli mieszkasz poza Warszawą lub za granicą, indywidualnie uzgodnimy dostęp do mieszkania, klucze, dokumenty i formalności.", languages: "Obsługujemy klientów w języku polskim, rosyjskim, ukraińskim i angielskim.", cta: "Zapytaj o Asystenta Najmu", helper: "W wiadomości napisz „Asystent Najmu”." },
  },
  ru: {
    hero: {
      eyebrow: "Для собственников квартир в Варшаве",
      name: "Сопровождение аренды",
      subtitle: "Помощь собственникам квартир в Варшаве",
      lead: "Арендатор уже заселился, но по-прежнему нужно отвечать на вопросы, следить за платежами и организовывать мелкий ремонт. Мы помогаем с этими задачами и напоминаем о важных сроках договора. Важные решения остаются за вами.",
      price: "5% месячной базовой арендной платы. НДС включён.",
      primary: "Обсудить сопровождение аренды", secondary: "Рассчитать стоимость в месяц", scopeLink: "Узнать объём услуг",
    },
    optional: "Дополнительная ежемесячная услуга по желанию собственника, оплачивается отдельно от посредничества.",
    cancellation: cancellation.ru,
    calculator: {
      heading: "Рассчитайте стоимость сопровождения аренды",
      intro: "Укажите базовую арендную плату за вашу квартиру, чтобы рассчитать ежемесячную стоимость сопровождения.",
      label: "Базовая арендная плата в месяц", helper: "Без административных, коммунальных и иных дополнительных расходов.",
      sliderLabel: "Базовая арендная плата в месяц (ползунок)", sliderHint: "Можно ввести сумму за пределами диапазона ползунка.",
      initial: "Пример для базовой арендной платы", personalised: "При указанной базовой арендной плате",
      rate: "Ставка подписки", vat: "НДС включён.", cta: "Узнать о сопровождении аренды",
      invalid: "Укажите корректную сумму от 0 zł с точностью до гроша.",
      neutral: "Укажите предполагаемую арендную плату, чтобы увидеть стоимость услуги.",
    },
    scope: {
      heading: "В чём можем помочь?",
      expand: "Подробнее", collapse: "Свернуть", expandAll: "Раскрыть все подробности", collapseAll: "Свернуть все подробности",
      items: [
        {title:"Общение с арендатором",summary:"Помогаем решать текущие вопросы, связанные с арендой квартиры.",details:"Если у арендатора возникает вопрос или он сообщает о проблеме, помогаем согласовать дальнейшие действия в пределах установленного объёма задач. Порядок связи определяем перед началом сотрудничества."},
        {title:"Контроль платежей",summary:"Помогаем отслеживать сроки платежей и доступную информацию о расчётах по аренде.",details:"Если срок оплаты прошёл, а доступная информация не подтверждает поступление, помогаем уточнить ситуацию в согласованных пределах. Контроль платежей не является гарантией их получения или взысканием задолженности."},
        {title:"Координация мелкого ремонта",summary:"Помогаем организовать устранение небольших неисправностей в квартире.",details:"Например, при проблеме с краном или небольшой неисправности бытовой техники помогаем скоординировать необходимые действия. Стоимость материалов, работ и сторонних услуг согласовывается отдельно. Координация не означает выполнения ремонта сотрудниками агентства или его финансирования агентством."},
        {title:"Важные сроки договора",summary:"Напоминаем о важных датах, предусмотренных договором аренды.",details:"Когда приближается окончание договора, напоминаем об этом. Решение о дальнейшей аренде остаётся за вами. Продление договора с действующим арендатором является отдельной услугой."},
      ],
      quiet:"Даже в спокойные месяцы полезны согласованная связь с арендатором, контроль платежей и напоминания о сроках. Подписка не является оплатой определённого количества ремонтов.",
    },
    control:{heading:"Вы принимаете решения",paragraphs:[
      "Важные решения, касающиеся квартиры, условий аренды и расходов, остаются за вами. Сопровождение помогает с согласованными текущими вопросами, но не является комплексным управлением недвижимостью. Мы не гарантируем поступление арендной платы или выполнение арендатором обязательств.",
      "Расходы на ремонт, материалы и услуги сторонних исполнителей согласовываются отдельно. Конкретный объём задач, полномочия, частота действий, способ связи и контроля платежей, а также ответственность определяются отдельным договором.",
      "Дополнительные действия, в том числе осмотры квартиры, предоставление собственнику дополнительной информации и другие организационные вопросы, можно согласовать индивидуально. Они не входят в подписку автоматически. Услуга не означает круглосуточную аварийную помощь или определённое время реакции.",
    ]},
    support:{heading:"Три вида поддержки",items:[
      {title:"14 дней поддержки после передачи квартиры",summary:"Включены в комиссию за посредничество Solo или Split. В течение 14 дней с фактической передачи квартиры помогаем со срочными вопросами передачи, подготовленной документации и начала аренды. Это не постоянное управление недвижимостью и не круглосуточная аварийная служба."},
      {title:"Личный кабинет собственника",summary:"Собственники, сдавшие квартиру через агентство, получают бесплатный доступ к информации об аренде, расчётам по комиссии, платежам арендатора, документам и запросам дополнительных услуг. Платная подписка для такого доступа не требуется.",links:[{label:"Посмотреть личный кабинет",href:"/ru#podglad-strefy-najmu"}]},
      {title:"Сопровождение аренды",summary:"Дополнительная помощь по желанию собственника при действующей аренде за 5% месячной базовой арендной платы с НДС, оплачивается отдельно. Solo и Split предоставляют одну и ту же комплексную услугу посредничества: стандартная комиссия с НДС составляет 100% месячной базовой арендной платы, оплачивается одним платежом или 12 ежемесячными платежами без процентов. Ни один из этих способов оплаты не включает подписку автоматически.",links:[{label:"Подробнее о тарифе Solo",href:"/ru/najem-solo"},{label:"Подробнее о тарифе Split",href:"/ru/najem-split"}]},
    ]},
    start:{
      heading:"Как начать сотрудничество?",
      ownTenant:"У вас уже есть арендатор, которого вы нашли самостоятельно? Вы можете обратиться к нам отдельно за сопровождением аренды. Возможность сотрудничества и подробные условия согласуем индивидуально.",
      steps:["Расскажите нам о квартире и текущей аренде.","Обсудим, какая помощь вам нужна, порядок связи, расходов и расчётов.","После согласования условий и заключения отдельного договора выполняем согласованные задачи."],
      terms:"Момент начала услуги, сроки платежей и условия прекращения сотрудничества определяются отдельным договором. Отправка заявки не активирует подписку, не означает заключение договора и не гарантирует принятие заявки.",
      remote:"Если вы живёте за пределами Варшавы или за границей либо у вас несколько квартир, вы можете обсудить с нами свою ситуацию. Для квартир в Варшаве доступ, ключи, документы и формальности согласуем индивидуально.",
    },
    faqHeading:"Частые вопросы",
    faq:[
      {question:"Что такое сопровождение аренды?",answer:"Это дополнительная, отдельно оплачиваемая услуга для собственников квартир в Варшаве при действующей аренде. Помогаем с текущей связью, контролем платежей, координацией мелкого ремонта и напоминаниями о сроках договора."},
      {question:"Сколько стоит сопровождение и включён ли НДС?",answer:"Подписка составляет 5% месячной базовой арендной платы, без административных, коммунальных и других дополнительных расходов. НДС включён. Пример: при базовой аренде 4 800 zł стоимость составляет 240 zł в месяц."},
      {question:"Почему сопровождение оплачивается отдельно от комиссии?",answer:"Комиссия Solo или Split относится к успешной сдаче квартиры, включая 14 дней поддержки с фактической передачи. Сопровождение - отдельная добровольная помощь при действующем договоре."},
      {question:"За что я плачу в месяц без поломок?",answer:"Подписка касается согласованного объёма текущей помощи, а не количества ремонтов. Связь с арендатором, контроль платежей и напоминания о сроках актуальны и в спокойный период."},
      {question:"Можно ли обратиться, если я сам нашёл арендатора?",answer:"Да. Возможность сотрудничества, объём и момент начала согласуем индивидуально."},
      {question:"Как организовано общение с арендатором?",answer:"Помогаем с текущей коммуникацией по вопросам квартиры. Порядок связи и перечень вопросов согласуем с собственником до начала сотрудничества."},
      {question:"Контролируете ли вы платежи и что, если арендатор опаздывает с оплатой?",answer:"Помогаем следить за сроками и доступной информацией о поступлениях. Метод контроля и дальнейшие действия при просрочке согласуем индивидуально. Мы не гарантируем поступление денег и взыскание задолженности."},
      {question:"Входит ли стоимость ремонта в подписку?",answer:"Нет. Подписка покрывает согласованную организационную помощь при координации мелкого ремонта. Материалы, работы и сторонние услуги согласовываются отдельно."},
      {question:"Кто принимает решения о квартире и расходах?",answer:"Важные решения остаются за собственником. Полномочия и порядок согласования затрат определяем перед началом сотрудничества."},
      {question:"Заменяет ли сопровождение комплексное управление недвижимостью?",answer:"Нет. Это помощь в согласованных текущих вопросах. Она не включает автоматически сбор арендной платы, круглосуточную помощь при авариях или регулярные осмотры. Дополнительный объём обсуждается индивидуально."},
      {question:"Доступен ли личный кабинет без подписки?",answer:"Да. Собственники, сдавшие квартиру через наше агентство, получают бесплатный доступ к личному кабинету. Покупка сопровождения не является условием этого доступа."},
      {question:"Как подключить подписку?",answer:"Обратитесь к нам, чтобы обсудить ситуацию с арендой и ваши потребности. После согласования условий и заключения отдельного договора выполняем согласованные задачи. Заявка не активирует услугу автоматически."},
      {question:"Можно ли отменить подписку в любое время?",answer:cancellation.ru},
      {question:"Что, если срок платежа уже наступил?",answer:"Отказ от подписки не отменяет обязательный платёж за период, согласованный срок оплаты которого уже наступил. Остальные условия расчёта и прекращения услуги определяются договором."},
      {question:"Можно ли сотрудничать, если я живу за границей?",answer:"Да, для квартиры в Варшаве возможна дистанционная работа. Доступ, ключи, документы и формальности согласуем индивидуально."},
      {question:"На каких языках можно общаться?",answer:"На польском, русском, украинском и английском."},
      {question:"Входит ли в подписку продление договора с действующим арендатором?",answer:"Напоминания о важных сроках договора входят в подписку. Продление - отдельная услуга, объём и условия которой согласуются индивидуально."},
      {question:"Что делать, если арендатор выезжает и нужен новый?",answer:"Поиск и представление нового арендатора - отдельная услуга посредничества. Возможная скидка на новую комиссию зависит от условий соответствующего договора. Дальнейшие условия сопровождения согласуем отдельно."},
    ],
    contact:{heading:"Обсудим сопровождение аренды вашей квартиры",text:"Расскажите о квартире в Варшаве, текущей аренде и вопросах, с которыми нужна помощь. Обсудим возможность сотрудничества, объём услуг и ежемесячную оплату. Если вы живёте за пределами Варшавы или за границей, индивидуально согласуем доступ к квартире, передачу ключей, документы и необходимые формальности.",languages:"Общаемся на польском, русском, украинском и английском языках.",cta:"Оставить заявку на сопровождение аренды",helper:"В сообщении укажите «Сопровождение аренды»."},
  },
  en: {
    hero:{
      eyebrow:"For Apartment Owners in Warsaw",name:"Rental Assistance",subtitle:"Ongoing Tenancy Support for Warsaw Landlords",
      lead:"Your tenant has moved in, but everyday questions, payments and minor repairs still need attention. We help with these tasks and remind you about important tenancy agreement deadlines. You retain control over important decisions.",
      price:"5% of monthly base rent. VAT included.",primary:"Discuss Rental Assistance",secondary:"Calculate Your Monthly Fee",scopeLink:"Explore the Scope of Support",
    },
    optional:"Optional monthly service, charged separately from letting brokerage.",
    cancellation:cancellation.en,
    calculator:{
      heading:"Calculate Your Rental Assistance Fee",intro:"Enter your apartment's monthly base rent to estimate the monthly cost of support.",
      label:"Monthly Base Rent",helper:"Excluding administrative charges, utilities and other additional costs.",sliderLabel:"Monthly Base Rent (slider)",sliderHint:"You can enter an amount outside the slider range.",
      initial:"Example based on monthly base rent",personalised:"Based on your monthly base rent",rate:"Subscription rate",vat:"VAT included.",cta:"Enquire About Rental Assistance",
      invalid:"Enter a valid amount of at least PLN 0, with up to two decimal places.",neutral:"Enter your expected base rent to see the service fee.",
    },
    scope:{
      heading:"How Can We Help?",expand:"More Details",collapse:"Show Less",expandAll:"Expand All Details",collapseAll:"Collapse All Details",
      items:[
        {title:"Tenant Communication",summary:"We help with everyday communication about the rented apartment.",details:"When the tenant has a question or reports a problem, we help arrange the next steps within the agreed scope. We agree the communication arrangements before cooperation begins."},
        {title:"Payment Monitoring",summary:"We help track payment deadlines and available information about tenancy payments.",details:"If a payment date has passed and the available information does not confirm receipt, we help clarify the situation within the agreed scope. Monitoring is not a payment guarantee or debt recovery service."},
        {title:"Coordination of Minor Repairs",summary:"We help organise minor repairs in the apartment.",details:"For example, when a tap develops a problem or an appliance needs a minor repair, we help coordinate the necessary arrangements. Materials, labour and third-party services are agreed separately. Coordination does not mean that our employees perform the repair or that the agency finances it."},
        {title:"Agreement Reminders",summary:"We remind you about important deadlines in the tenancy agreement.",details:"When the agreement is approaching its end, we remind you of the date. You decide what to do next. Renewal with the existing tenant is a separate service."},
      ],
      quiet:"Even in quiet months, agreed tenant communication, payment monitoring and deadline reminders remain useful. The subscription is not a fee for a specified number of repairs.",
    },
    control:{heading:"You Stay in Control",paragraphs:[
      "You retain control over important property, tenancy and spending decisions. Rental Assistance helps with agreed ongoing tenancy matters; it is not comprehensive property management. We do not guarantee rental income or fulfilment of the tenant's obligations.",
      "Repair, material and external service costs are agreed separately. The detailed scope, authority, frequency of activities, communication, payment monitoring arrangements and responsibilities are set out in a separate agreement.",
      "Additional activities such as property inspections, additional updates for the owner and other organisational matters may be agreed individually. They are not automatically included in the subscription. The service does not promise round-the-clock emergency assistance or a specific response time.",
    ]},
    support:{heading:"Three Types of Support",items:[
      {title:"14 Days of Included Support",summary:"Included in Solo or Split brokerage. For 14 days from actual apartment handover, we help with urgent matters relating to the handover, prepared documentation and the beginning of the tenancy. This is not ongoing property management or a 24-hour emergency service."},
      {title:"Rental Portal",summary:"Owners who let their apartment through our agency receive free access to tenancy information, commission payment records, tenant payment information, documents and additional service requests. This access does not require the paid Rental Assistance subscription.",links:[{label:"Explore the Rental Portal",href:"/en#podglad-strefy-najmu"}]},
      {title:"Rental Assistance",summary:"Optional monthly support during an ongoing tenancy, charged separately at 5% of monthly base rent including VAT. Solo and Split provide the same comprehensive letting brokerage service. The standard total commission including VAT is 100% of one month's base rent, paid once or in 12 interest-free monthly instalments. Neither payment option automatically includes a Rental Assistance subscription.",links:[{label:"Explore the Solo Plan",href:"/en/najem-solo"},{label:"Explore the Split Plan",href:"/en/najem-split"}]},
    ]},
    start:{
      heading:"How Do We Get Started?",ownTenant:"Already have a tenant, including one you found yourself? You can contact us about Rental Assistance separately. We assess each enquiry individually and agree on the scope and start of the service.",
      steps:["Tell us about your apartment and the ongoing tenancy.","We agree on the support you need and the communication, spending and payment arrangements.","Once the terms have been agreed and a separate agreement concluded, we provide the agreed support."],
      terms:"The start of the service, payment dates and arrangements for ending the service are set out in the separate agreement. Sending an enquiry does not activate a subscription, conclude an agreement or guarantee acceptance.",
      remote:"If you live outside Warsaw or abroad, or own several apartments, you can discuss your circumstances with us. For apartments in Warsaw, property access, keys, documentation and formalities are arranged individually.",
    },
    faqHeading:"Frequently Asked Questions",
    faq:[
      {question:"What is Rental Assistance?",answer:"It is an optional, separately charged service for Warsaw apartment owners during an ongoing tenancy. We help with tenant communication, payment monitoring, minor repair coordination and agreement reminders."},
      {question:"How much does Rental Assistance cost, and is VAT included?",answer:"The monthly subscription is 5% of monthly base rent, excluding administrative charges, utilities and other additional costs. VAT is included. Example: for monthly base rent of PLN 4,800, the fee is PLN 240 per month."},
      {question:"Why is the subscription separate from the brokerage commission?",answer:"Solo or Split commission covers successful letting brokerage, including 14 days of support from actual handover. Rental Assistance is optional separate support during the ongoing tenancy."},
      {question:"What am I paying for in a month without repairs?",answer:"The subscription covers the agreed scope of ongoing support, rather than a specified number of repairs. Communication, payment monitoring and deadline reminders remain relevant in quiet months."},
      {question:"Can I enquire if I found my own tenant?",answer:"Yes. We agree the possibility of cooperation, its scope and the start individually."},
      {question:"How do you communicate with the tenant?",answer:"We help with ongoing communication about the property. Contact arrangements and matters within our scope are agreed with the owner before cooperation begins."},
      {question:"Do you monitor payments, and what happens if rent is late?",answer:"We help track deadlines and available payment information. The monitoring method and the actions to take in the event of a delay are agreed individually. We do not guarantee payment or debt recovery."},
      {question:"Are repair costs included in the subscription?",answer:"No. The subscription covers agreed organisational help coordinating minor repairs. Materials, labour and third-party services are agreed separately."},
      {question:"Who makes decisions about the property and spending?",answer:"Important decisions remain with the owner. We agree the authority and expense approval arrangements before cooperation begins."},
      {question:"Is Rental Assistance comprehensive property management?",answer:"No. It is support with agreed ongoing tenancy matters. It does not automatically include rent collection, round-the-clock emergency assistance or periodic inspections. Any additional scope is discussed individually."},
      {question:"Can I access the Rental Portal without the subscription?",answer:"Yes. Owners who let through our agency receive free Rental Portal access. The paid Rental Assistance subscription is not a condition of that access."},
      {question:"How do I start the subscription?",answer:"Contact us to discuss the tenancy and your needs. Once the terms have been agreed and a separate agreement concluded, we provide the agreed support. An enquiry does not automatically activate the service."},
      {question:"Can I cancel the subscription at any time?",answer:cancellation.en},
      {question:"What if the payment due date has already been reached?",answer:"Cancelling does not cancel the payment already due for that billing period. The remaining payment and termination arrangements follow the agreement."},
      {question:"Can I use the service if I live abroad?",answer:"Yes, remote cooperation is possible for apartments in Warsaw. We agree property access, keys, documentation and formalities individually."},
      {question:"Which languages can we communicate in?",answer:"Polish, Russian, Ukrainian and English."},
      {question:"Is renewal with the existing tenant included?",answer:"Reminders about important agreement deadlines are included. Tenancy renewal is a separate service, with its scope and terms agreed individually."},
      {question:"What if my tenant moves out and I need a replacement?",answer:"Finding and introducing another tenant is a separate letting brokerage service. Any potential discount on the new commission depends on the applicable agreement. We discuss the subsequent Rental Assistance arrangements separately."},
    ],
    contact:{heading:"Let's Talk About Rental Assistance for Your Apartment",text:"Tell us about your Warsaw apartment, the ongoing tenancy and the matters you need help with. We will discuss the scope of support, the monthly fee and how we can work together. If you live outside Warsaw or abroad, we will agree on property access, keys, documentation and any necessary formalities individually.",languages:"We communicate in Polish, Russian, Ukrainian and English.",cta:"Enquire About Rental Assistance",helper:"Please mention “Rental Assistance” in your message."},
  },
};
