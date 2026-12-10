import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "../landlord/FaqAccordion";
import SubscriptionCalculator from "../../pl/asystent-najmu/SubscriptionCalculator";

const title = "Сопровождение аренды - 5% ежемесячно | SERPAKOWSKI";
const description =
  "Сопровождение аренды - дополнительная поддержка собственников квартир на протяжении аренды. Ежемесячная абонентская плата составляет 5% базовой арендной платы.";
const canonical = "https://www.serpakowski.pl/ru/asystent-najmu";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
    languages: {
      pl: "https://www.serpakowski.pl/pl/asystent-najmu",
      ru: canonical,
      en: "https://www.serpakowski.pl/en/asystent-najmu",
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
  "Поддержка на протяжении аренды.",
  "Прозрачная ежемесячная абонентская плата.",
  "Помощь в текущих вопросах.",
  "Индивидуально согласованный объём услуг.",
];

const billingTerms = [
  "Ежемесячная абонентская плата составляет 5%.",
  "Указанная стоимость включает НДС.",
  "Административные платежи и коммунальные услуги не учитываются при расчёте абонентской платы.",
  "Услуга оплачивается отдельно от комиссии по тарифам Solo и Split.",
];

const billingExamples = [
  ["2 000 zł", "100 zł"],
  ["3 000 zł", "150 zł"],
  ["4 000 zł", "200 zł"],
  ["5 000 zł", "250 zł"],
  ["6 000 zł", "300 zł"],
];

const supportAreas = [
  {
    title: "Общение с арендатором",
    description: "Поддержка в текущем общении и решении вопросов, связанных со сдачей квартиры.",
  },
  {
    title: "Контроль платежей",
    description: "Помощь в отслеживании сроков платежей и сведений о расчётах по аренде.",
  },
  {
    title: "Координация мелкого ремонта",
    description: "Организационная помощь при неисправностях и необходимости мелкого ремонта.",
  },
  {
    title: "Контроль состояния недвижимости",
    description: "Возможность согласовать периодические осмотры квартиры.",
  },
  {
    title: "Отчёты для собственника",
    description: "Предоставление информации о текущей ситуации с арендой.",
  },
  {
    title: "Важные сроки",
    description: "Напоминания о важных сроках, предусмотренных договором аренды.",
  },
  {
    title: "Текущие вопросы",
    description: "Организационная поддержка по другим согласованным вопросам, связанным со сдаваемой недвижимостью.",
  },
];

const ownerProfiles = [
  {
    title: "Собственники, живущие за границей",
    description: "Поддержка в текущих вопросах, связанных со сдаваемой недвижимостью.",
  },
  {
    title: "Собственники, живущие в другом городе",
    description: "Организационная помощь, если вы не можете лично заниматься вопросами аренды.",
  },
  {
    title: "Занятые собственники",
    description: "Возможность тратить меньше времени на текущие вопросы аренды.",
  },
  {
    title: "Собственники нескольких квартир",
    description: "Дополнительная помощь в организации дел, связанных со сдаваемой недвижимостью.",
  },
];

const brokerageServices = [
  {
    title: "Тариф Solo",
    linkLabel: "Подробнее о тарифе Solo",
    paragraphs: [
      "100% базовой арендной платы за один месяц.",
      "Единовременная оплата за комплексную услугу посредничества.",
    ],
    href: "/ru/najem-solo",
  },
  {
    title: "Тариф Split",
    linkLabel: "Подробнее о тарифе Split",
    paragraphs: ["Та же комиссия, разделённая на 12 ежемесячных платежей без процентов."],
    href: "/ru/najem-split",
  },
];

const initialSupport = [
  "В рамках тарифов Solo и Split.",
  "Помощь в срочных вопросах, связанных с началом аренды.",
  "В течение 14 дней с момента передачи квартиры.",
  "Без отдельной оплаты в рамках согласованного объёма посреднических услуг.",
];

const subscriptionSupport = [
  "Отдельная услуга с абонентской платой.",
  "5% базовой арендной платы ежемесячно.",
  "Поддержка на протяжении аренды.",
  "Индивидуально согласованный объём услуг.",
];

const cooperationSteps = [
  {
    title: "Связь с нами",
    description: "Вы сообщаете сведения о недвижимости и текущей ситуации с арендой.",
  },
  {
    title: "Обсуждение потребностей",
    description: "Обсуждаем вопросы, в которых вам нужна поддержка.",
  },
  {
    title: "Договор",
    description: "Определяем объём услуг и подробные условия ежемесячной абонентской платы.",
  },
  {
    title: "Регулярная поддержка",
    description: "Выполняем согласованные задачи в течение всего периода сотрудничества.",
  },
];

const faqItems = [
  {
    question: "Сколько стоит сопровождение аренды?",
    answer: ["Ежемесячная абонентская плата с НДС составляет 5% базовой месячной арендной платы."],
  },
  {
    question: "Начисляется ли НДС сверх абонентской платы?",
    answer: ["Нет. Указанная абонентская плата включает НДС."],
  },
  {
    question: "Учитываются ли административные платежи и коммунальные услуги при расчёте абонентской платы?",
    answer: ["Нет. Абонентская плата рассчитывается только от базовой арендной платы, причитающейся собственнику."],
  },
  {
    question: "Сопровождение аренды - это отдельная услуга?",
    answer: ["Да. Это отдельная услуга с ежемесячной абонентской платой."],
  },
  {
    question: "Можно ли заказать услугу, если я самостоятельно нашёл арендатора?",
    answer: ["Да. Возможность сотрудничества и его объём определяем индивидуально."],
  },
  {
    question: "Чем сопровождение аренды отличается от тарифов Solo и Split?",
    answer: [
      "Тарифы Solo и Split предусматривают комплексную услугу посредничества при сдаче квартиры. Сопровождение аренды даёт дополнительную поддержку на протяжении аренды.",
    ],
  },
  {
    question: "Входит ли стоимость ремонта в абонентскую плату?",
    answer: [
      "В абонентскую плату входят согласованные действия по сопровождению аренды. Стоимость материалов, ремонта и услуг сторонних исполнителей согласовывается отдельно.",
    ],
  },
  {
    question: "Гарантирует ли сопровождение аренды своевременные платежи арендатора?",
    answer: ["Нет. Сопровождение аренды не гарантирует, что арендатор выполнит свои обязательства."],
  },
  {
    question: "Можно ли согласовать объём услуг индивидуально?",
    answer: ["Да. Подробный перечень услуг закрепляется в отдельном договоре."],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const cardHeadingClass = "font-serif text-2xl leading-snug text-white";
const bodyClass = "leading-relaxed text-neutral-200/90";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const highlightedCardClass = "rounded-2xl bg-amber-300/10 p-5 ring-1 ring-amber-200/30";
const bulletListClass = `list-disc space-y-2 pl-5 marker:text-amber-300 ${bodyClass}`;
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

export default function AsystentNajmuPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="grid items-start gap-6 rounded-3xl bg-gradient-to-r from-[#0F3A4D] to-[#0C2D3A] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-x-10">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">SERPAKOWSKI NIERUCHOMOŚCI</p>
              <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Сопровождение аренды</h1>
              <p className="font-serif text-2xl text-white sm:text-3xl">Ваша квартира. Наша поддержка. Ваше спокойствие.</p>
            </div>
            <div className="self-center rounded-3xl bg-[#0A2530] p-5 ring-1 ring-amber-200/25 sm:p-8 lg:row-span-2">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-2xl text-white sm:text-3xl">
                <strong className="text-6xl font-normal leading-none text-amber-300 sm:text-8xl">5%</strong>{" "}
                ежемесячно
              </p>
              <p className="mt-4 font-semibold text-white">Ежемесячная абонентская плата от базовой арендной платы.</p>
              <p className={`mt-4 border-t border-white/10 pt-4 text-sm ${bodyClass}`}>
                При арендной плате 3 000 zł ежемесячная стоимость сопровождения составляет 150 zł с НДС.
              </p>
            </div>
            <div className="space-y-5">
              <p className={`text-lg ${bodyClass}`}>
                Сдача квартиры - только начало сотрудничества с арендатором. Сопровождение аренды даёт собственнику дополнительную поддержку в текущих вопросах, связанных со сдаваемой недвижимостью.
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
                <a href="#kalkulator" className={primaryCtaClass}>Рассчитать абонентскую плату</a>
                <a href="#zakres" className={secondaryCtaClass}>Узнать, что входит в услугу</a>
              </div>
            </div>
          </section>

          <section className={`grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-8 ${panelClass}`}>
            <div className="space-y-4">
              <h2 className={headingClass}>Постоянная поддержка. Простая оплата.</h2>
              <p className={bodyClass}>
                Сопровождение аренды оплачивается ежемесячно. Размер платы составляет 5% базовой месячной арендной платы, причитающейся собственнику.
              </p>
              <ul className={bulletListClass}>
                {billingTerms.map((term) => <li key={term}>{term}</li>)}
              </ul>
            </div>
            <div className="min-w-0 rounded-2xl bg-[#0A2530] ring-1 ring-white/10">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="border-b border-white/10 text-amber-100">
                  <tr>
                    <th scope="col" className="px-3 py-3 align-bottom sm:px-5">Базовая арендная плата</th>
                    <th scope="col" className="px-3 py-3 align-bottom sm:px-5">Ежемесячная абонентская плата</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 tabular-nums">
                  {billingExamples.map(([rent, subscription]) => (
                    <tr key={rent}>
                      <td className="px-3 py-2 text-neutral-200 sm:px-5">{rent}</td>
                      <td className="px-3 py-2 font-semibold text-white sm:px-5">{subscription}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="kalkulator" className="scroll-mt-28 space-y-5">
            <h2 className={headingClass}>Рассчитайте ежемесячную абонентскую плату</h2>
            <SubscriptionCalculator locale="ru" />
          </section>

          <section className="max-w-3xl space-y-4">
            <h2 className={headingClass}>Арендатор уже заселился. Что дальше?</h2>
            <div className={`space-y-3 ${bodyClass}`}>
              <p>После передачи квартиры собственник по-прежнему отвечает за многие вопросы, связанные с арендой. У него не всегда есть время или возможность самостоятельно решать каждый из этих вопросов.</p>
              <p>Сопровождение аренды помогает организовать решение текущих вопросов, связанных со сдаваемой недвижимостью.</p>
              <p>Благодаря регулярной поддержке вы можете поручить нам согласованные задачи и тратить меньше времени на организацию аренды.</p>
            </div>
          </section>

          <section id="zakres" className="scroll-mt-28 space-y-6">
            <h2 className={headingClass}>Чем помогает сопровождение аренды?</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supportAreas.map(({ title, description }) => (
                <article key={title} className={panelClass}>
                  <h3 className={cardHeadingClass}>{title}</h3>
                  <p className={`mt-3 ${bodyClass}`}>{description}</p>
                </article>
              ))}
              <p className={`flex items-center lg:col-span-2 ${cardClass} font-semibold leading-relaxed text-amber-100`}>
                Подробный перечень услуг, периодичность работ и условия ответственности определяем в отдельном договоре.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Для кого предназначена эта услуга?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {ownerProfiles.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className={cardHeadingClass}>{title}</h3>
                  <p className={`mt-3 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`max-w-3xl ${headingClass}`}>Найти арендатора - одно. Сопровождать аренду - другое.</h2>
            <p className={`max-w-3xl ${bodyClass}`}>
              Сопровождение аренды - отдельная услуга поддержки на протяжении аренды. Если вы ещё ищете арендатора и вам нужна комплексная услуга посредничества, выберите тариф Solo или Split.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {brokerageServices.map(({ title, linkLabel, paragraphs, href }) => (
                <article key={title} className={`flex flex-col ${cardClass}`}>
                  <h3 className={cardHeadingClass}>{title}</h3>
                  <div className={`mt-3 flex-1 space-y-2 ${bodyClass}`}>
                    {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <a href={href} className={`mt-5 self-start ${secondaryCtaClass}`}>{linkLabel}</a>
                </article>
              ))}
              <article className={`flex flex-col ${highlightedCardClass}`}>
                <h3 className={cardHeadingClass}>Сопровождение аренды</h3>
                <div className={`mt-3 flex-1 space-y-2 ${bodyClass}`}>
                  <p className="font-semibold text-amber-200">5% базовой арендной платы ежемесячно.</p>
                  <p>Регулярная поддержка на протяжении аренды.</p>
                </div>
                <a href="#kontakt" className={`mt-5 self-start ${primaryCtaClass}`}>Узнать о сопровождении аренды</a>
              </article>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>14 дней поддержки или постоянное сопровождение аренды?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className={panelClass}>
                <h3 className={cardHeadingClass}>14 дней дополнительной поддержки</h3>
                <ul className={`mt-4 ${bulletListClass}`}>
                  {initialSupport.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
              <article className={panelClass}>
                <h3 className={cardHeadingClass}>Сопровождение аренды</h3>
                <ul className={`mt-4 ${bulletListClass}`}>
                  {subscriptionSupport.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            </div>
            <p className={bodyClass}>Абонентское обслуживание начинается после индивидуального согласования условий сотрудничества и заключения отдельного договора.</p>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>У вас уже есть арендатор? Вы можете заказать только сопровождение.</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Чтобы заказать сопровождение аренды, не обязательно ранее пользоваться тарифом Solo или Split. Если вы самостоятельно нашли арендатора, вы также можете связаться с нами по вопросу сотрудничества.</p>
              <p>Возможность начала сотрудничества и подробный перечень услуг определяем индивидуально.</p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как работает сопровождение аренды?</h2>
            <ol role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cooperationSteps.map(({ title, description }, index) => (
                <li key={title} className={cardClass}>
                  <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-semibold text-white">{title}</h3>
                  <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="max-w-3xl space-y-4">
            <h2 className={headingClass}>Прозрачные условия сотрудничества</h2>
            <p className={bodyClass}>
              Конкретные обязанности, полномочия, периодичность работ и условия ответственности определяются отдельным договором. Мы вместе согласовываем перечень услуг до начала сотрудничества.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Получите дополнительную поддержку на протяжении аренды</h2>
            <p className="mt-4 font-serif text-3xl leading-snug text-amber-100">
              <strong className="font-normal text-amber-300">5%</strong> месячной арендной платы
            </p>
            <p className={`mt-4 max-w-2xl ${bodyClass}`}>
              Свяжитесь с нами, расскажите о своей недвижимости и узнайте о возможностях сотрудничества в рамках сопровождения аренды.
            </p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Заказать сопровождение аренды</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении напишите «Сопровождение аренды».</p>
          </section>
        </Container>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
