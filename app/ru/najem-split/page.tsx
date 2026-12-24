import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { createSeoMetadata } from "../../seo";
import { FaqAccordion } from "../landlord/FaqAccordion";
import { NajemDetailDiscount, NajemDetailPayment, NajemDetailProvider } from "../../pl/NajemDetailWidgets";

export const metadata: Metadata = {
  ...createSeoMetadata({
    title: "Тариф Split - комиссия в 12 платежей | SERPAKOWSKI",
    description:
      "Тариф Split: комиссия в 12 платежей без процентов, 0 zł комиссии для арендатора и возможность получить скидку при повторной сдаче квартиры.",
    canonicalPath: "/ru/najem-split",
    languages: {
      pl: "https://www.serpakowski.pl/pl/najem-split",
      ru: "https://www.serpakowski.pl/ru/najem-split",
      en: "https://www.serpakowski.pl/en/najem-split",
      "x-default": "https://www.serpakowski.pl/pl/najem-split",
    },
    locale: "ru_RU",
  }),
  robots: { index: true, follow: true },
};

const benefits = [
  {
    figure: "12 платежей",
    title: "без процентов",
    description: "Одна комиссия делится на 12 ежемесячных платежей.",
  },
  {
    figure: "0 zł",
    title: "для арендатора",
    description: "Мы не взимаем с арендатора комиссию за аренду вашей квартиры.",
  },
  {
    figure: "До 100%",
    title: "скидки",
    description: "Возможность получить скидку на новую комиссию при повторной сдаче квартиры на условиях, предусмотренных договором.",
  },
  {
    figure: "14 дней",
    title: "поддержки",
    description: "Помощь по мере необходимости в срочных вопросах, связанных с началом аренды.",
  },
];

const heroBenefits = [
  "0 zł комиссии для арендатора",
  "Скидка при повторной сдаче квартиры",
  "14 дней поддержки после передачи квартиры",
];

const exampleAmounts = [
  ["Новая стандартная комиссия", "4 800 zł"],
  ["Скидка", "1 200 zł"],
  ["Новая комиссия после скидки", "3 600 zł"],
];

const discountConditions = [
  "Скидка применяется при повторной сдаче той же квартиры.",
  "Для каждого следующего заказа необходимо заключить отдельный договор с агентством.",
  "Размер скидки рассчитывается на дату фактической передачи квартиры новому арендатору.",
  "При расчёте учитываются будущие части всех применимых предыдущих графиков, в том числе платежи, оплаченные досрочно.",
  "На дату фактической передачи квартиры новому арендатору у собственника не должно быть просроченных обязательств перед агентством.",
  "Размер скидки может составлять до 100% новой комиссии.",
];

const serviceScope: ({ title: string; points: string[] } | { title: string; paragraphs: string[] })[] = [
  {
    title: "Подготовка предложения",
    points: [
      "Анализ условий аренды.",
      "Консультация по цене.",
      "Подготовка описания.",
      "Фотосъёмка.",
      "Подготовка 2D-плана квартиры.",
      "Публикация объявлений.",
    ],
  },
  {
    title: "Поиск арендатора",
    points: [
      "Обработка запросов.",
      "Организация показов.",
      "Предварительная проверка кандидатов.",
      "Рекомендации по кандидатам.",
      "Координация переговоров.",
    ],
  },
  {
    title: "Индивидуальный договор аренды",
    paragraphs: [
      "Готовим проект договора с учётом особенностей вашей квартиры, индивидуальных условий аренды и интересов собственника.",
      "Помогаем согласовать порядок оплаты и внесения залога, правила пользования квартирой и ответственность сторон.",
    ],
  },
  {
    title: "Организационно-правовая поддержка",
    paragraphs: [
      "Помогаем разобраться в организационных и правовых вопросах аренды и подготовить соответствующие документы.",
    ],
  },
  {
    title: "Передача квартиры",
    points: [
      "Акт приёма-передачи.",
      "Опись имущества.",
      "Фотофиксация.",
      "Показания счётчиков.",
      "Передача ключей.",
    ],
  },
];

const cooperationSteps = [
  {
    title: "Вы оставляете заявку на сдачу квартиры.",
    description: "Вы сообщаете основные сведения о квартире, которую хотите сдать.",
  },
  {
    title: "Мы согласовываем условия сотрудничества.",
    description: "Обсуждаем условия аренды, порядок оказания посреднических услуг и оплаты комиссии.",
  },
  {
    title: "Мы готовим предложение и ищем арендатора.",
    description: "Готовим объявление, обрабатываем запросы и организуем показы.",
  },
  {
    title: "Вы выбираете арендатора.",
    description: "Мы даём рекомендации, а вы принимаете окончательное решение.",
  },
  {
    title: "Мы готовим документы и передаём квартиру.",
    description: "Готовим индивидуальный проект договора и акт приёма-передачи, а также координируем передачу ключей.",
  },
  {
    title: "Вы оплачиваете комиссию в 12 ежемесячных платежей.",
    description: "Вы вносите платежи без процентов по графику, предусмотренному договором.",
  },
];

const standaloneServices = [
  {
    title: "Индивидуальный договор аренды",
    description: "Проект договора с учётом особенностей вашей недвижимости, ситуации и условий аренды.",
  },
  {
    title: "Организационно-правовая поддержка",
    description: "Помощь в подготовке документов и разъяснение формальностей, связанных с арендой.",
  },
  {
    title: "Планировка квартиры 2D",
    description: "Наглядный план недвижимости для объявлений о сдаче или продаже.",
  },
];

const faqItems = [
  {
    question: "Каков размер комиссии?",
    answer: [
      "Общая стандартная комиссия с НДС равна базовой арендной плате за один месяц и делится на 12 ежемесячных платежей без процентов.",
    ],
  },
  {
    question: "Составляет ли вся комиссия 8,33%?",
    answer: ["Около 8,33% базовой месячной арендной платы составляет один из 12 платежей, а не общую сумму комиссии."],
  },
  {
    question: "Начисляется ли НДС дополнительно к комиссии?",
    answer: ["Нет. Указанная сумма комиссии уже включает НДС."],
  },
  {
    question: "Учитываются ли при расчёте комиссии административные платежи и коммунальные услуги?",
    answer: [
      "Нет. Комиссия рассчитывается только от базовой арендной платы. Если арендная плата меняется, в расчёте используется средняя величина, определённая в договоре.",
    ],
  },
  {
    question: "Когда нужно внести первый платёж?",
    answer: ["При первой услуге посредничества первый платёж вносится в течение 7 дней с даты фактической передачи квартиры арендатору."],
  },
  {
    question: "Нужно ли платить комиссию, если квартира не будет сдана?",
    answer: [
      "Право на вознаграждение за успешное посредничество возникает после заключения договора аренды на условиях, предусмотренных договором с агентством, и фактической передачи квартиры. Отдельно могут оплачиваться заранее согласованные дополнительные расходы, а также услуги, подлежащие оплате в соответствии с законодательством.",
    ],
  },
  {
    question: "Платит ли арендатор комиссию?",
    answer: ["Нет. Комиссию агентства оплачивает собственник."],
  },
  {
    question: "Что произойдёт, если арендатор съедет раньше срока?",
    answer: [
      "При досрочном прекращении аренды обязательства по предыдущей комиссии и график платежей сохраняются. Размер скидки на следующую комиссию рассчитывается на дату фактической передачи квартиры новому арендатору. Время поиска нового арендатора входит в расчётный период.",
    ],
  },
  {
    question: "Может ли скидка составить 100%?",
    answer: [
      "Да. Если рассчитанная скидка равна новой комиссии или превышает её, комиссия за новую услугу составит 0 zł. Неиспользованная сумма скидки не выплачивается и не переносится в качестве отдельного остатка на последующие услуги. Предыдущие обязательства сохраняются, а оплаченная комиссия не возвращается.",
    ],
  },
  {
    question: "Могу ли я оплатить комиссию досрочно?",
    answer: [
      "Да. Будущие платежи, внесённые досрочно, по-прежнему могут учитываться при расчёте скидки. Досрочная оплата предыдущей комиссии не ускоряет наступление сроков последующих платежей.",
    ],
  },
  {
    question: "Предусмотрено ли эксклюзивное сотрудничество?",
    answer: [
      "Да. Первоначальный срок эксклюзивного сотрудничества составляет 30 календарных дней с сохранением предусмотренных законом прав клиента. Затем договор продлевается на неопределённый срок и может быть расторгнут без срока предварительного уведомления.",
    ],
  },
  {
    question: "Могут ли условия о комиссии действовать после окончания сотрудничества?",
    answer: [
      "Да. Договор предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство. Подробные условия устанавливаются договором.",
    ],
  },
  {
    question: "Могу ли я самостоятельно выбрать арендатора?",
    answer: ["Да. Окончательное решение принимает собственник."],
  },
  {
    question: "Готовите ли вы индивидуальный договор аренды?",
    answer: ["Да. Подготовка индивидуального проекта договора входит в услугу посредничества."],
  },
  {
    question: "Управляете ли вы квартирой в течение всех 12 месяцев?",
    answer: [
      "Нет. Тариф Split предусматривает услугу посредничества с оплатой в 12 платежей. Более длительную поддержку можно согласовать отдельно.",
    ],
  },
  {
    question: "Возможны ли дополнительные расходы?",
    answer: [
      "Разделение комиссии на платежи не увеличивает её размер. Расходы на сторонние услуги, платное продвижение, переводы, услуги нотариуса или подготовку специальной документации должны быть предварительно согласованы. При просрочке могут начисляться предусмотренные законом проценты за просрочку.",
    ],
  },
  {
    question: "Гарантируете ли вы, что найдёте арендатора?",
    answer: ["Мы не гарантируем сдачу квартиры в определённый срок или последующее исполнение обязательств арендатором."],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyClass = "leading-relaxed text-neutral-200/90";
const eyebrowClass = "text-xs uppercase tracking-[0.18em] text-amber-200/80";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

export default function NajemSplitPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <NajemDetailProvider locale="ru">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
            <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div className="space-y-3">
                <p className={eyebrowClass}>SERPAKOWSKI NIERUCHOMOŚCI</p>
                <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
                  <span className="block">Тариф Split</span>{" "}
                  <span className="mt-2 block font-sans text-base font-medium leading-snug text-white/90 sm:text-lg">Комиссия в рассрочку на 12 месяцев без процентов</span>
                </h1>
                <p className="font-serif text-2xl text-white sm:text-3xl">Комиссия делится на платежи. Качество остаётся прежним.</p>
              </div>
              <p className="self-center rounded-3xl bg-[#0A2530] p-5 text-lg font-semibold text-white ring-1 ring-amber-200/25 sm:p-6 lg:row-span-2">
                <strong className="block font-serif text-5xl font-normal leading-none text-amber-300 sm:text-7xl">8,33%</strong>
                <span className="mt-3 block">арендной платы в месяц*</span>
              </p>
              <div className="space-y-5">
                <p className={`text-lg ${bodyClass}`}>
                  Сдайте квартиру с профессиональным посредником. Вы можете разделить комиссию на 12 ежемесячных платежей без процентов вместо единовременной оплаты.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-amber-100">
                  {heroBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="text-amber-300" aria-hidden="true">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <a href="#kalkulator" className={primaryCtaClass}>Рассчитать платёж</a>
                  <a href="#kontakt" className={secondaryCtaClass}>Сдать квартиру</a>
                </div>
              </div>
            </div>
            <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-neutral-200/90">
              * Около 8,33% базовой месячной арендной платы составляет один из 12 платежей, а не общую сумму комиссии. Общая стандартная комиссия с НДС равна базовой арендной плате за один месяц и делится на 12 ежемесячных платежей без процентов. Платежи остаются обязательными и при досрочном прекращении аренды.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Аренда на новых условиях</h2>
            <p className={`max-w-3xl ${bodyClass}`}>
              Тарифы Solo и Split предусматривают одинаковый объём услуг, одинаковую общую комиссию и одинаковые дополнительные преимущества. Они различаются только способом оплаты.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ figure, title, description }) => (
                <article key={figure} className={panelClass}>
                  <h3 className="font-semibold text-white">
                    <span className="mb-2 block font-serif text-3xl font-normal leading-tight text-amber-300">{figure}</span>{" "}
                    {title}
                  </h3>
                  <p className={`mt-3 text-sm ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Одна комиссия. <span className="text-amber-300">12 платежей.</span> 0% процентов.</h2>
            <div className={`mt-5 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>При традиционном способе расчёта комиссия агентства часто оплачивается единовременно.</p>
              <p>Тариф Split позволяет распределить эти расходы на 12 месяцев без увеличения комиссии за разделение оплаты на платежи.</p>
              <p>Комиссия рассчитывается только от базовой арендной платы, причитающейся собственнику, без учёта административных платежей, коммунальных услуг и других дополнительных платежей.</p>
              <p>Все указанные суммы комиссии включают НДС.</p>
              <p>При первой услуге посредничества первый платёж вносится в течение 7 дней с даты фактической передачи квартиры арендатору.</p>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className={cardClass}>
                <dt className="text-sm text-neutral-200/90">Единовременная оплата</dt>
                <dd className="mt-2 font-serif text-2xl text-white sm:text-3xl">3 600 zł</dd>
              </div>
              <div className="rounded-2xl bg-amber-300/10 p-5 ring-1 ring-amber-200/30">
                <dt className="text-sm font-semibold text-amber-100">Тариф Split</dt>
                <dd className="mt-2 font-serif text-2xl text-amber-300 sm:text-3xl">12 платежей по 300 zł</dd>
              </div>
            </dl>
            <p className={`mt-4 text-sm ${bodyClass}`}>В примере сумма комиссии одинакова при обоих способах оплаты.</p>
          </section>

          <section id="kalkulator" className="scroll-mt-28 space-y-5">
            <h2 className={headingClass}>Рассчитайте свой ежемесячный платёж</h2>
            <p className={bodyClass}>Узнайте, какой будет стандартная комиссия по тарифу Split при вашей арендной плате.</p>
            <NajemDetailPayment />
          </section>

          <section className="grid gap-5 rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-8">
            <div>
              <h2 className={headingClass}><span className="text-amber-300">0 zł</span> комиссии для арендатора</h2>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p>Первый платёж за аренду, залог и расходы на переезд уже составляют значительную сумму для тех, кто ищет квартиру.</p>
                <p>По тарифу Split арендатор не платит нашему агентству дополнительную комиссию за аренду вашей квартиры.</p>
                <p>Это может сделать ваше предложение привлекательнее для потенциальных арендаторов.</p>
                <p>Комиссию за посредничество оплачивает только собственник, в 12 ежемесячных платежей.</p>
              </div>
            </div>
            <p className="rounded-2xl bg-[#123746] p-5 font-serif text-2xl leading-snug text-amber-100 ring-1 ring-amber-200/20 sm:p-6">
              Меньше расходов для арендатора. Больше возможностей для собственника.
            </p>
          </section>

          <section id="rabat" className="scroll-mt-28 space-y-6">
            <div className="max-w-3xl">
              <h2 className={headingClass}>Арендатор съехал раньше срока?</h2>
              <p className="mt-4 text-lg font-semibold text-amber-100">При повторной сдаче квартиры вам не обязательно снова платить полную комиссию.</p>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p>Обстоятельства могут изменить планы. Арендатор может сменить работу, переехать в другой город или прекратить аренду раньше, чем предполагалось.</p>
                <p>В обоих тарифах можно получить скидку на новую комиссию при повторной сдаче той же квартиры. Скидка равна сумме будущих частей предыдущих графиков на дату фактической передачи квартиры новому арендатору. Дата передачи остаётся определяющей, даже если договор аренды был подписан раньше.</p>
                <p>В тарифе Split скидку рассчитываем по фактическим графикам платежей. Единовременную комиссию Solo условно делим на 12 частей только для расчёта скидки.</p>
                <p>Досрочное прекращение аренды, простой квартиры, поиск нового арендатора и подготовка нового договора не приостанавливают расчётный период и графики платежей. Время поиска нового арендатора входит в расчётный период.</p>
                <p>Скидка уменьшает только новую комиссию. Предыдущие обязательства сохраняются, а оплаченная комиссия не возвращается.</p>
              </div>
            </div>
            <NajemDetailDiscount previousPlan="split" />
            <details className={panelClass}>
              <summary className="cursor-pointer font-serif text-2xl text-white">Пример для 4 800 zł</summary>
              <div className={`mt-3 space-y-2 ${bodyClass}`}>
                <p>Базовая арендная плата: <strong className="text-white">4 800 zł</strong>.</p>
                <p>Первая комиссия: <strong className="text-white">12 платежей по 400 zł</strong>.</p>
                <p>Арендатор съезжает через 8 месяцев. Новый арендатор получает ключи через месяц, после срока оплаты 9-го платежа. Остаются 3 будущих платежа по 400 zł, что даёт скидку 1 200 zł.</p>
              </div>
              <figure className={`my-6 ${cardClass}`}>
                <div aria-hidden="true" className="grid grid-cols-6 gap-1 sm:grid-cols-12 sm:gap-2">
                  {Array.from({ length: 12 }, (_, index) => (
                    <span
                      key={index}
                      className={`flex h-9 items-center justify-center rounded text-[10px] font-semibold sm:h-11 sm:rounded-lg sm:text-sm ${
                        index < 8
                          ? "bg-white/10 text-white ring-1 ring-inset ring-white/15"
                          : index === 8
                            ? "bg-amber-300/20 text-amber-100 ring-1 ring-inset ring-amber-200/30"
                            : "bg-amber-300 text-[#0C2D3A]"
                      }`}
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
                <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                  <span className="text-neutral-100">Месяцы 1-8 · предыдущая аренда</span>
                  <span className="text-amber-100">Месяц 9 · поиск арендатора и передача ключей</span>
                  <span className="text-amber-300">Месяцы 10-12 · 3 будущих платежа</span>
                </figcaption>
              </figure>
              <dl className="grid gap-3 sm:grid-cols-3">
                {exampleAmounts.map(([label, amount]) => (
                  <div key={label} className={cardClass}>
                    <dt className="text-sm text-neutral-200/90">{label}</dt>
                    <dd className="mt-2 font-serif text-2xl text-white">{amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 font-serif text-2xl text-amber-300">Тариф Split: сначала 3 оставшихся платежа по старой комиссии по 400 zł, затем 9 новых платежей по 400 zł</p>
              <p className="mt-2 font-serif text-xl text-white">Тариф Solo · единовременный платёж 3 600 zł</p>
              <p className={`mt-3 text-sm ${bodyClass}`}>
                В примере предполагается, что базовая арендная плата остаётся прежней, просроченных платежей нет, а отдельный договор с агентством заключён и его условия выполнены. Предыдущие платежи остаются обязательными согласно графику, а сроки новых платежей определяются договором.
              </p>
            </details>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>До <span className="text-amber-300">100%</span> скидки на новую комиссию</h2>
            <p className={`mt-4 max-w-3xl ${bodyClass}`}>Сумма будущих частей из нескольких предыдущих графиков может полностью покрыть новую комиссию. При следующем расчёте мы также учитываем части, которые уже использовались для определения скидки, если по первоначальным графикам эти части всё ещё относятся к будущим периодам.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {discountConditions.map((condition) => (
                <li key={condition} className={`flex items-start gap-3 ${cardClass} ${bodyClass}`}>
                  <span aria-hidden="true" className="text-amber-300">✓</span>
                  {condition}
                </li>
              ))}
            </ul>
            <p className={`mt-5 max-w-3xl ${bodyClass}`}>
              Если рассчитанная скидка равна новой комиссии или превышает её, комиссия после скидки составляет 0 zł. Неиспользованная сумма скидки не выплачивается и не переносится в качестве отдельного остатка на последующие услуги. Принятие следующего заказа требует согласования с агентством, а для получения скидки необходимо выполнить остальные условия договора с агентством.
            </p>
          </section>

          <section className="max-w-3xl space-y-4">
            <h2 className={headingClass}>Последующие комиссии без наложения графиков платежей</h2>
            <div className={`space-y-3 ${bodyClass}`}>
              <p>Графики оплаты последующих комиссий по одной и той же квартире не накладываются друг на друга.</p>
              <p>Оплата новой комиссии начинается по условиям договора после завершения применимых предыдущих графиков.</p>
              <p>Досрочная оплата предыдущей комиссии не ускоряет наступление сроков последующих платежей.</p>
              <p>Выезд арендатора и простой квартиры не приостанавливают предыдущие графики.</p>
              <p>Если предыдущие графики завершились до передачи квартиры новому арендатору, первый новый платёж вносится в течение 7 дней с даты передачи.</p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Комплексная помощь в сдаче квартиры</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {serviceScope.map((service) => (
                <article key={service.title} className={panelClass}>
                  <h3 className="font-serif text-2xl text-white">{service.title}</h3>
                  {"points" in service ? (
                    <ul className={`mt-3 list-disc space-y-1 pl-5 marker:text-amber-300 ${bodyClass}`}>
                      {service.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  ) : (
                    <div className={`mt-3 space-y-2 ${bodyClass}`}>
                      {service.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  )}
                </article>
              ))}
              <p className="self-center rounded-2xl bg-[#0A2530] p-6 font-semibold leading-relaxed text-amber-100 ring-1 ring-white/10 sm:p-8">
                Окончательное решение о выборе арендатора и условиях договора всегда принимает собственник.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как работает тариф Split?</h2>
            <ol role="list" className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cooperationSteps.map(({ title, description }, index) => (
                <li key={title} className={`flex items-start gap-4 ${cardClass}`}>
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">{index + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className={panelClass}>
              <h2 className="font-serif text-3xl leading-tight text-white">Наша помощь не заканчивается передачей ключей</h2>
              <p className="mt-4 font-serif text-2xl text-white"><strong className="font-normal text-amber-300">14 дней</strong> дополнительной поддержки</p>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p>В течение 14 дней после передачи квартиры мы по мере необходимости помогаем в срочных вопросах, связанных с началом аренды, передачей недвижимости и подготовленными документами.</p>
                <p>Поддержка входит в услугу посредничества.</p>
                <p>Поддержка не включает постоянное управление арендой или круглосуточное аварийное обслуживание.</p>
              </div>
            </section>
            <section className="self-start rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8">
              <p className={eyebrowClass}>Дополнительная услуга</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-white">Индивидуальное сопровождение аренды</h2>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p className="font-semibold text-white">Нужна поддержка и на протяжении аренды?</p>
                <p>Воспользуйтесь дополнительной помощью по текущим вопросам, связанным со сдачей квартиры.</p>
                <p>Объём сотрудничества согласовывается индивидуально.</p>
                <p>Услуга оплачивается отдельно и не входит в комиссию по тарифу Split.</p>
              </div>
            </section>
          </div>

          <section className="space-y-5">
            <h2 className={headingClass}>Сдаёте квартиру самостоятельно?</h2>
            <p className={bodyClass}>Вам необязательно заказывать полный комплекс услуг агентства. Вы можете заказать отдельные услуги.</p>
            <div className="grid gap-4 md:grid-cols-3">
              {standaloneServices.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={`${panelClass} gap-6 lg:flex lg:items-center lg:justify-between`}>
            <div className="max-w-3xl">
              <p className={eyebrowClass}>Другой способ оплаты</p>
              <h2 className={`mt-2 ${headingClass}`}>Предпочитаете оплатить комиссию единовременно?</h2>
              <p className={`mt-3 ${bodyClass}`}>
                Выберите тариф Solo, чтобы получить тот же объём услуг и те же преимущества, оплатив комиссию одним платежом.
              </p>
            </div>
            <a href="/ru/najem-solo" className={`mt-5 shrink-0 lg:mt-0 ${secondaryCtaClass}`}>Подробнее о тарифе Solo</a>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Хотите сдать квартиру?</h2>
            <p className={`mt-4 text-lg ${bodyClass}`}>Узнайте больше о тарифе Split и оплачивайте посредничество на новых условиях.</p>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-amber-100">
              12 ежемесячных платежей без процентов. 0 zł комиссии для арендатора. Возможность получить скидку при повторной сдаче квартиры.
            </p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Хочу узнать больше о тарифе Split</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении укажите «Тариф Split».</p>
            <p className={`mt-4 max-w-2xl border-t border-white/10 pt-4 text-sm ${bodyClass}`}>
              Тариф Split сейчас действует в пилотном режиме. Подача заявки не означает заключения договора и не гарантирует, что агентство примет заказ.
            </p>
          </section>
        </Container>
        </NajemDetailProvider>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
