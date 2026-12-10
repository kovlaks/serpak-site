import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "../landlord/FaqAccordion";

const title = "Индивидуальный договор аренды квартиры | SERPAKOWSKI";
const description =
  "Индивидуальный проект договора аренды с учётом особенностей вашей квартиры и условий аренды. Услугу можно заказать отдельно или в рамках тарифов Solo и Split.";
const canonical = "https://www.serpakowski.pl/ru/umowa-najmu";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
    languages: {
      pl: "https://www.serpakowski.pl/pl/umowa-najmu",
      ru: canonical,
      en: "https://www.serpakowski.pl/en/umowa-najmu",
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "SERPAKOWSKI Nieruchomości",
    type: "website",
    locale: "ru_RU",
  },
  twitter: { card: "summary", title, description },
};

const heroBenefits = [
  "Договор с учётом особенностей вашей квартиры.",
  "Индивидуальные условия аренды.",
  "Чётко определённые права и обязанности сторон.",
  "Возможность заказать услугу без посредничества в сдаче квартиры.",
];

const templateConsiderations = [
  {
    title: "У каждой квартиры свои особенности",
    description:
      "Оснащение, техническое состояние, порядок расчётов за коммунальные услуги и правила пользования недвижимостью могут потребовать отдельных положений договора.",
  },
  {
    title: "Разные финансовые условия",
    description:
      "Размер арендной платы, сроки платежей, залог и дополнительные платежи должны быть чётко определены.",
  },
  {
    title: "Непредвиденные ситуации",
    description:
      "Стоит заранее определить порядок действий на случай аварий, повреждений, задолженности или прекращения аренды.",
  },
  {
    title: "Чёткие обязанности сторон",
    description:
      "Точные договорённости помогают снизить риск недопонимания между собственником и арендатором.",
  },
];

const templatePoints = [
  "Универсальное содержание.",
  "Стандартные положения.",
  "Необходимость самостоятельно адаптировать шаблон.",
  "Ограниченный учёт индивидуальных договорённостей.",
];

const individualAgreementPoints = [
  "Содержание с учётом особенностей конкретной недвижимости.",
  "Учёт согласованных условий.",
  "Согласованные правила оплаты и пользования квартирой.",
  "Чёткое определение обязанностей сторон.",
];

const agreementTopics = [
  {
    title: "Финансовые условия",
    points: [
      "Размер арендной платы.",
      "Сроки и способ оплаты.",
      "Административные платежи.",
      "Расчёты за коммунальные услуги.",
      "Порядок расчётов при задолженности.",
    ],
  },
  {
    title: "Залог",
    points: [
      "Размер залога.",
      "Срок и способ внесения залога.",
      "Порядок расчётов по залогу.",
      "Условия возврата.",
    ],
  },
  {
    title: "Срок аренды",
    points: [
      "Срок действия договора.",
      "Дата начала аренды.",
      "Порядок продления договора.",
      "Условия прекращения сотрудничества в соответствии с действующим законодательством.",
    ],
  },
  {
    title: "Пользование квартирой",
    points: [
      "Правила пользования недвижимостью.",
      "Количество проживающих в квартире.",
      "Содержание домашних животных.",
      "Курение.",
      "Субаренда и предоставление квартиры другим лицам.",
    ],
  },
  {
    title: "Ответственность и обязанности сторон",
    points: [
      "Обязанности собственника.",
      "Обязанности арендатора.",
      "Уведомление о неисправностях.",
      "Порядок проведения ремонта.",
      "Ответственность за повреждения.",
    ],
  },
  {
    title: "Передача и возврат квартиры",
    points: [
      "Состояние недвижимости.",
      "Оснащение квартиры.",
      "Показания счётчиков.",
      "Количество переданных ключей.",
      "Порядок документального оформления передачи и возврата жилого помещения.",
    ],
  },
];

const tailoringFactors = [
  "Особенности недвижимости.",
  "Индивидуальные финансовые условия.",
  "Договорённости об оснащении.",
  "Правила пользования квартирой.",
  "Ожидания собственника.",
  "Договорённости с арендатором.",
];

const ownerProfiles = [
  {
    title: "Собственники, которые сдают квартиру самостоятельно",
    description: "У вас уже есть арендатор и вам нужен договор, подготовленный с учётом условий аренды.",
  },
  {
    title: "Те, кто сдаёт квартиру впервые",
    description: "Вы хотите определить правила сотрудничества ещё до передачи квартиры.",
  },
  {
    title: "Собственники, которые меняют арендатора",
    description: "Вам нужен новый договор с учётом актуальных условий аренды.",
  },
  {
    title: "Собственники нескольких объектов недвижимости",
    description: "Вам нужны согласованные между собой документы с учётом особенностей каждой квартиры.",
  },
];

const preparationSteps = [
  {
    title: "Связь с нами",
    description: "Вы описываете свою ситуацию и передаёте основную информацию о квартире.",
  },
  {
    title: "Согласование условий",
    description: "Мы обсуждаем условия аренды и вопросы, которые следует отразить в договоре.",
  },
  {
    title: "Подготовка проекта",
    description: "Мы готовим индивидуальный проект договора на основе предоставленной информации и договорённостей.",
  },
  {
    title: "Обсуждение документа",
    description: "Мы обсуждаем подготовленный проект и вопросы, которые нужно дополнительно согласовать до подписания.",
  },
];

const faqItems = [
  {
    question: "Можно ли заказать договор без услуги посредничества?",
    answer: [
      "Да. Подготовку индивидуального проекта договора аренды можно заказать как отдельную услугу.",
    ],
  },
  {
    question: "Нужно ли заранее выбрать арендатора?",
    answer: [
      "Нет. Мы можем начать с согласования условий аренды. В окончательном проекте должны быть указаны данные сторон и согласованные условия сотрудничества.",
    ],
  },
  {
    question: "Чем индивидуальный договор отличается от готового шаблона?",
    answer: [
      "Мы готовим проект с учётом особенностей конкретной недвижимости, ситуации собственника и индивидуальных договорённостей об аренде.",
    ],
  },
  {
    question: "Можно ли учесть в договоре мои индивидуальные требования?",
    answer: ["Да, в пределах, допускаемых действующим законодательством и договорённостями сторон."],
  },
  {
    question: "Входит ли подготовка договора в тарифы Solo и Split?",
    answer: ["Да. Подготовка индивидуального проекта договора входит в оба тарифа комплексного посредничества."],
  },
  {
    question: "Сколько стоит подготовка договора?",
    answer: ["Мы определяем стоимость индивидуально после изучения вашей ситуации и необходимого объёма услуги."],
  },
  {
    question: "Сколько времени занимает подготовка договора?",
    answer: ["Мы определяем срок индивидуально в зависимости от содержания документа и наличия необходимой информации."],
  },
  {
    question: "Может ли договор полностью устранить риски, связанные с арендой?",
    answer: [
      "Нет. Правильно подготовленный договор помогает упорядочить правила сотрудничества и снизить риск недопонимания. При этом он не гарантирует отсутствия споров или надлежащего исполнения обязательств.",
    ],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyClass = "leading-relaxed text-neutral-200/90";
const eyebrowClass = "text-xs uppercase tracking-[0.18em] text-amber-200/80";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const bulletListClass = `mt-3 list-disc space-y-1 pl-5 marker:text-amber-300 ${bodyClass}`;
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

export default function UmowaNajmuPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
            <div className="space-y-3">
              <p className={eyebrowClass}>SERPAKOWSKI NIERUCHOMOŚCI</p>
              <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
                Индивидуальный договор аренды
              </h1>
              <p className="font-serif text-2xl text-white sm:text-3xl">
                Ваша квартира. Ваши условия. Индивидуальный договор.
              </p>
            </div>
            <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
              <p className={`text-lg ${bodyClass}`}>
                У каждой квартиры свои особенности, а условия аренды могут различаться. Поэтому мы готовим индивидуальные проекты договоров аренды с учётом конкретной недвижимости, ситуации собственника и согласованных условий сотрудничества с арендатором.
              </p>
              <ul role="list" className="space-y-2 rounded-2xl bg-[#0A2530] p-5 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/25 sm:p-6">
                {heroBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-amber-300">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <a href="#kontakt" className={`mt-6 ${primaryCtaClass}`}>Заказать индивидуальный договор</a>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Почему готового шаблона договора может быть недостаточно?</h2>
            <p className={`max-w-3xl ${bodyClass}`}>
              Готовый шаблон договора из интернета можно взять за основу. Он не всегда учитывает индивидуальные потребности собственника, особенности квартиры и договорённости с арендатором.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {templateConsiderations.map(({ title, description }) => (
                <article key={title} className={panelClass}>
                  <h3 className="font-serif text-xl leading-tight text-white">{title}</h3>
                  <p className={`mt-3 text-sm ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Готовый шаблон или индивидуальный договор?</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <article className={cardClass}>
                <h3 className="font-serif text-2xl text-white">Готовый шаблон</h3>
                <ul className={bulletListClass}>
                  {templatePoints.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
              <article className="rounded-2xl bg-amber-300/10 p-5 ring-1 ring-amber-200/30">
                <h3 className="font-serif text-2xl text-amber-200">Индивидуальный договор</h3>
                <ul className={bulletListClass}>
                  {individualAgreementPoints.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Что может включать ваш договор аренды?</h2>
            <p className={bodyClass}>Мы определяем содержание проекта индивидуально с учётом квартиры и условий аренды.</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {agreementTopics.map(({ title, points }) => (
                <article key={title} className={panelClass}>
                  <h3 className="font-serif text-2xl leading-tight text-white">{title}</h3>
                  <ul className={bulletListClass}>
                    {points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-8">
            <div>
              <h2 className={headingClass}>Договор, подготовленный для конкретной квартиры</h2>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p>Перед подготовкой проекта мы знакомимся с вашей недвижимостью, договорённостями с арендатором и условиями, которые будут действовать в период аренды.</p>
                <p>Мы не ограничиваемся внесением данных в универсальную форму.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#123746] p-5 ring-1 ring-amber-200/20 sm:p-6">
              <p className="font-serif text-2xl leading-snug text-amber-100">
                Хороший договор должен отражать фактические условия аренды.
              </p>
              <ul className={bulletListClass}>
                {tailoringFactors.map((factor) => <li key={factor}>{factor}</li>)}
              </ul>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Для кого предназначена эта услуга?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {ownerProfiles.map(({ title, description }) => (
                <article key={title} className={panelClass}>
                  <h3 className="font-serif text-2xl leading-tight text-white">{title}</h3>
                  <p className={`mt-3 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как проходит подготовка договора?</h2>
            <ol role="list" className="grid list-none gap-4 sm:grid-cols-2">
              {preparationSteps.map(({ title, description }, index) => (
                <li key={title} className={`flex items-start gap-4 ${cardClass}`}>
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Сколько стоит индивидуальный договор аренды?</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Объём услуги и стоимость подготовки договора мы определяем индивидуально с учётом ситуации и потребностей собственника.</p>
              <p>Свяжитесь с нами, расскажите о своих потребностях и узнайте условия сотрудничества.</p>
            </div>
            <a href="#kontakt" className={`mt-6 ${primaryCtaClass}`}>Запросить стоимость</a>
          </section>

          <section className="rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8">
            <p className={eyebrowClass}>В рамках комплексного посредничества</p>
            <h2 className={`mt-3 ${headingClass}`}>Индивидуальный договор аренды уже включён в стоимость</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Если вы пользуетесь комплексным посредничеством SERPAKOWSKI Nieruchomości по тарифу Solo или Split, подготовка индивидуального проекта договора аренды входит в основную услугу.</p>
              <p>Заказывать эту услугу отдельно не нужно.</p>
              <p className="font-semibold text-amber-100">Оба тарифа включают один и тот же объём услуг и различаются только способом оплаты комиссии.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/ru/najem-solo" className={secondaryCtaClass}>Подробнее о тарифе Solo</a>
              <a href="/ru/najem-split" className={secondaryCtaClass}>Подробнее о тарифе Split</a>
            </div>
          </section>

          <section className="max-w-3xl space-y-4">
            <h2 className={headingClass}>Объём самостоятельной услуги</h2>
            <div className={`space-y-3 ${bodyClass}`}>
              <p>Мы готовим индивидуальный проект обычного договора аренды жилого помещения на основе предоставленной информации и условий, согласованных сторонами.</p>
              <p>Если вам нужна специализированная юридическая консультация, вы можете обсудить проект с адвокатом или юридическим советником.</p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Нужен договор с учётом особенностей вашей квартиры?</h2>
            <p className={`mt-4 max-w-3xl text-lg ${bodyClass}`}>
              Расскажите нам о вашей недвижимости и условиях аренды. Мы подготовим индивидуальное предложение о сотрудничестве.
            </p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Хочу заказать индивидуальный договор</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении напишите «Индивидуальный договор аренды».</p>
          </section>
        </Container>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
