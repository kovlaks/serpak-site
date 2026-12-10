import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "../landlord/FaqAccordion";

const title = "Виртуальный тур 3D в Варшаве - от 500 zł | SERPAKOWSKI";
const description =
  "Виртуальные туры 3D по квартирам и домам в Варшаве. Интерактивная презентация недвижимости для продажи и аренды. Цена от 500 zł с НДС.";
const canonical = "https://www.serpakowski.pl/ru/spacer-3d";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
    languages: {
      pl: "https://www.serpakowski.pl/pl/spacer-3d",
      en: "https://www.serpakowski.pl/en/spacer-3d",
      ru: canonical,
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "SERPAKOWSKI Nieruchomości",
    locale: "ru_RU",
    type: "website",
  },
};

const heroBenefits = [
  "Интерактивная презентация недвижимости.",
  "Возможность дистанционного осмотра.",
  "Материал для объявлений о продаже и аренде.",
  "Доступно как отдельная услуга.",
];

const benefits = [
  {
    title: "Дистанционный осмотр недвижимости",
    description: "Потенциальный клиент может ознакомиться с интерьером без необходимости сразу приезжать на осмотр.",
  },
  {
    title: "Более полное представление о пространстве",
    description: "Виртуальный тур помогает понять планировку и взаимное расположение помещений.",
  },
  {
    title: "Современная презентация",
    description: "Интерактивная презентация дополняет обычные фотографии недвижимости.",
  },
  {
    title: "Удобство для заинтересованных клиентов",
    description: "Клиент может подробнее ознакомиться с предложением, прежде чем договариваться о показе.",
  },
  {
    title: "Поддержка при продаже и аренде",
    description: "Виртуальный тур может дополнить показ квартир и домов, предлагаемых к продаже или в аренду.",
  },
  {
    title: "Профессиональные маркетинговые материалы",
    description: "Дополнительный визуальный материал позволяет полнее представить недвижимость.",
  },
];

const presentationTools = [
  {
    title: "Фотографии недвижимости",
    description: "Показывают интерьер, оснащение и самые важные детали.",
  },
  {
    title: "Планировка квартиры 2D",
    description: "Показывает расположение помещений и организацию пространства.",
    link: { href: "/ru/rzut-mieszkania", label: "Подробнее о планировке 2D" },
  },
  {
    title: "Виртуальный тур 3D",
    description: "Позволяет осмотреть недвижимость с помощью интерактивной презентации интерьера.",
  },
];

const audiences = [
  {
    title: "Собственники квартир и домов, выставленных на продажу",
    description: "Представьте недвижимость потенциальным покупателям в современной и наглядной форме.",
  },
  {
    title: "Собственники недвижимости, сдаваемой в аренду",
    description: "Дайте потенциальным арендаторам возможность подробнее ознакомиться с квартирой до показа.",
  },
  {
    title: "Агенты по недвижимости",
    description: "Дополните свои объявления интерактивной презентацией недвижимости.",
  },
  {
    title: "Агентства недвижимости",
    description: "Расширьте набор маркетинговых материалов, которые вы используете при работе с недвижимостью.",
  },
];

const uses = [
  "Объявления о продаже.",
  "Объявления об аренде.",
  "Сайты.",
  "Маркетинговые материалы.",
  "Презентации предложений для клиентов.",
  "Дистанционное общение с заинтересованными лицами.",
];

const cooperationSteps = [
  {
    title: "Связь и оценка стоимости",
    description: "Вы сообщаете основные сведения о недвижимости. Мы определяем объём работ и рассчитываем стоимость индивидуально.",
  },
  {
    title: "Согласование даты",
    description: "Согласовываем дату подготовки материалов и уточняем сведения о недвижимости.",
  },
  {
    title: "Выполнение работ",
    description: "Подготавливаем материалы, необходимые для создания виртуального тура.",
  },
  {
    title: "Предоставление доступа к презентации",
    description: "Вы получаете готовую презентацию на согласованных условиях сотрудничества.",
  },
];

const priceFactors = [
  "Площадь недвижимости.",
  "Количество помещений.",
  "Количество этажей.",
  "Сложность планировки объекта.",
  "Объём работ.",
  "Согласованные условия предоставления доступа к презентации.",
];

const faqItems = [
  {
    question: "Что такое виртуальный тур 3D?",
    answer: ["Это интерактивная презентация недвижимости, которая позволяет дистанционно ознакомиться с интерьером и расположением помещений."],
  },
  {
    question: "Сколько стоит виртуальный тур 3D?",
    answer: ["Цена начинается от 500 zł с НДС. Итоговая стоимость определяется индивидуально в зависимости от площади недвижимости, количества помещений и объёма работ."],
  },
  {
    question: "Вы создаёте виртуальные туры по квартирам и домам?",
    answer: ["Да. Объём работ и стоимость определяем индивидуально для каждого объекта."],
  },
  {
    question: "Можно ли заказать виртуальный тур без посреднических услуг?",
    answer: ["Да. Виртуальный тур 3D доступен как отдельная услуга."],
  },
  {
    question: "Можно ли использовать виртуальный тур в объявлении о продаже или аренде?",
    answer: ["Да, если это позволяют технические возможности площадки, на которой размещается объявление."],
  },
  {
    question: "Сколько времени занимает создание виртуального тура?",
    answer: ["Срок выполнения работ согласовываем индивидуально до начала сотрудничества."],
  },
  {
    question: "Как долго виртуальный тур будет доступен в интернете?",
    answer: ["Срок доступности и условия предоставления доступа к презентации согласовываем индивидуально."],
  },
  {
    question: "Заменяет ли виртуальный тур обычный показ?",
    answer: ["Нет. Это дополнительный инструмент, который позволяет заранее ознакомиться с недвижимостью."],
  },
  {
    question: "Могу ли я дополнительно заказать планировку квартиры 2D?",
    answer: ["Да. Планировка квартиры 2D доступна как отдельная услуга и может дополнить виртуальный тур."],
  },
  {
    question: "Вы сотрудничаете с другими агентствами недвижимости?",
    answer: ["Да. Услуга также предназначена для агентов по недвижимости и агентств недвижимости. Условия сотрудничества согласовываем индивидуально."],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyClass = "leading-relaxed text-neutral-200/90";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

function TourIllustration() {
  return (
    <figure className="min-w-0 rounded-3xl bg-gradient-to-br from-[#123746] to-[#0A2530] p-3 ring-1 ring-white/10 sm:p-5">
      <svg
        viewBox="0 0 680 378"
        role="img"
        aria-labelledby="tour-illustration-title tour-illustration-description"
        className="block h-auto w-full"
      >
        <title id="tour-illustration-title">Переходы между помещениями</title>
        <desc id="tour-illustration-description">
          Схема интерьера с отмеченным маршрутом из гостиной через коридор в спальню.
        </desc>
        <path d="M250 63 646 198 412 365 16 230Z" fill="#0A2530" />
        <g transform="matrix(.88 .30 -.65 .43 250 50)">
          <path d="M0 0H450V360H0Z" fill="#0F3A4D" stroke="white" strokeOpacity=".28" strokeWidth="2" />
          <path d="M0 0H165V360H0ZM280 0H450V360H280Z" fill="#123746" />
          <path d="M0 90H450M0 180H450M0 270H450M82 0V360M355 0V360" stroke="white" strokeOpacity=".14" strokeWidth="2" />
          <rect x="26" y="134" width="116" height="180" rx="14" fill="#0A2530" stroke="white" strokeOpacity=".28" strokeWidth="2" />
        </g>
        <path d="M16 205 250 50 646 185V150L250 15 16 170Z" fill="#123746" />
        <path d="M250 15 16 170V205L250 50Z" fill="#0F3A4D" />
        <path d="M16 170 250 15 646 150M250 15V50" fill="none" stroke="white" strokeOpacity=".35" strokeWidth="2" />
        <path d="M276 41 365 71M497 116 601 151" stroke="white" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
        <g transform="matrix(.88 .30 -.65 .43 250 50)">
          <g transform="translate(0 10)" fill="#0A2530">
            <rect x="23" y="147" width="45" height="151" rx="10" />
            <rect x="87" y="152" width="45" height="57" rx="12" />
            <rect x="320" y="153" width="105" height="160" rx="10" />
          </g>
          <rect x="23" y="147" width="45" height="151" rx="10" fill="white" fillOpacity=".43" />
          <path d="M34 160V284M35 204H63M35 244H63" fill="none" stroke="#123746" strokeWidth="3" />
          <rect x="87" y="152" width="45" height="57" rx="12" fill="#0F3A4D" />
          <rect x="320" y="153" width="105" height="160" rx="10" fill="white" fillOpacity=".43" />
          <path d="M323 210H422V302Q422 310 414 310H331Q323 310 323 302Z" fill="#0F3A4D" />
          <rect x="329" y="163" width="38" height="35" rx="6" fill="white" fillOpacity=".58" />
          <rect x="378" y="163" width="38" height="35" rx="6" fill="white" fillOpacity=".58" />
        </g>
        <g fill="#0F3A4D" stroke="white" strokeOpacity=".35" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M395.2 99.5 266.5 184.6V163.6L395.2 78.5ZM215.8 218.1 161.2 254.3V233.3L215.8 197.1Z" />
          <path d="M496.4 134 451.6 163.7V142.7L496.4 113ZM405.4 194.2 262.4 288.8V267.8L405.4 173.2Z" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-amber-300">
          <path d="M167 185 280.5 224 372 163 500 207" strokeDasharray="4 8" />
          <path d="m226 200 10 9-13 1m197-32 10 9-13 1" />
        </g>
        <g fill="#0A2530" stroke="currentColor" strokeWidth="3" className="text-amber-300">
          <circle cx="167" cy="185" r="9" />
          <circle cx="329" cy="192" r="9" />
          <circle cx="500" cy="207" r="9" />
        </g>
        <g fill="currentColor" className="text-amber-300">
          <circle cx="167" cy="185" r="3" />
          <circle cx="329" cy="192" r="3" />
          <circle cx="500" cy="207" r="3" />
        </g>
      </svg>
      <figcaption className="px-2 pb-2 text-center text-sm text-neutral-200/90">Иллюстрация для наглядности.</figcaption>
    </figure>
  );
}

export default function Spacer3DPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
            <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-x-12">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">SERPAKOWSKI NIERUCHOMOŚCI</p>
                <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Виртуальный тур 3D</h1>
                <p className="font-serif text-2xl text-white sm:text-3xl">Покажите недвижимость так, словно клиент находится на месте.</p>
              </div>
              <div className={`space-y-3 ${bodyClass}`}>
                <p>Виртуальный тур позволяет потенциальным покупателям и арендаторам дистанционно знакомиться с недвижимостью, осматривать отдельные помещения и лучше понимать их расположение.</p>
                <p>Это современный способ презентации квартир и домов, который дополняет традиционные фотографии и описания в объявлениях о недвижимости.</p>
              </div>
              <div className="rounded-3xl bg-[#0A2530] p-5 ring-1 ring-amber-200/25 sm:p-6 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
                <p className="font-serif text-4xl leading-tight text-amber-300 sm:text-5xl">От 500 zł с НДС</p>
                <p className={`mt-3 text-sm ${bodyClass}`}>
                  Итоговая стоимость определяется индивидуально в зависимости от площади недвижимости, количества помещений и объёма работ.
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm font-semibold text-amber-100">
                  {heroBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span aria-hidden="true" className="text-amber-300">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href="#kontakt" className={primaryCtaClass}>Заказать виртуальный тур</a>
                <a href="#szczegoly" className={secondaryCtaClass}>Узнать подробности</a>
              </div>
            </div>
          </section>

          <section className="grid items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <div className="space-y-4">
              <h2 className={headingClass}>Увидеть больше, чем на обычных фотографиях</h2>
              <p className={bodyClass}>
                Виртуальный тур по квартире или дому позволяет переходить из одного помещения в другое. На схеме маршрут ведёт из гостиной через коридор в спальню и показывает, как эти помещения связаны между собой.
              </p>
            </div>
            <TourIllustration />
          </section>

          <section id="szczegoly" className="scroll-mt-28 space-y-6">
            <h2 className={`max-w-3xl ${headingClass}`}>Позвольте клиентам осмотреть недвижимость из любой точки</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={`space-y-6 ${panelClass}`}>
            <h2 className={headingClass}>Фотографии, планировка 2D или виртуальный тур?</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {presentationTools.map(({ title, description, link }) => (
                <article key={title} className={`flex flex-col items-start gap-3 ${cardClass}`}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`grow ${bodyClass}`}>{description}</p>
                  {link ? <a href={link.href} className={secondaryCtaClass}>{link.label}</a> : null}
                </article>
              ))}
            </div>
            <p className="max-w-3xl font-semibold leading-relaxed text-amber-100">
              У каждого из этих инструментов своя функция. Вместе они позволяют представить недвижимость более полно.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Для кого предназначен виртуальный тур 3D?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {audiences.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
            <p className="font-semibold leading-relaxed text-amber-100">
              Мы создаём виртуальные туры по квартирам и домам в Варшаве. Вы можете заказать виртуальный тур 3D как отдельную услугу без полного комплекса посреднических услуг.
            </p>
          </section>

          <section className={`space-y-5 ${panelClass}`}>
            <h2 className={headingClass}>Одна презентация. Множество возможностей.</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {uses.map((use) => (
                <li key={use} className={`flex items-start gap-3 ${cardClass}`}>
                  <span aria-hidden="true" className="text-amber-300">✓</span>
                  {use}
                </li>
              ))}
            </ul>
            <p className={`max-w-3xl ${bodyClass}`}>
              Возможность добавить виртуальный тур к объявлению на стороннем сайте зависит от технических требований площадки.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как создаётся виртуальный тур?</h2>
            <ol role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cooperationSteps.map(({ title, description }, index) => (
                <li key={title} className={cardClass}>
                  <span aria-hidden="true" className="font-serif text-2xl text-amber-300">0{index + 1}.</span>
                  <h3 className="mt-2 font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid items-center gap-6 rounded-3xl bg-gradient-to-r from-[#123746] to-[#0A2530] p-6 ring-1 ring-amber-200/25 sm:p-10 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4">
              <h2 className={headingClass}>Сколько стоит виртуальный тур 3D?</h2>
              <p className="font-serif text-4xl leading-tight text-amber-300 sm:text-5xl">От 500 zł с НДС</p>
              <p className={bodyClass}>Стоимость виртуального тура зависит от особенностей недвижимости и объёма работ.</p>
              <p className="font-semibold leading-relaxed text-white">Окончательную стоимость согласовываем индивидуально до начала работ.</p>
              <a href="#kontakt" className={primaryCtaClass}>Запросить стоимость</a>
            </div>
            <div className={cardClass}>
              <h3 className="font-serif text-xl text-white">От чего зависит стоимость?</h3>
              <ul className={`mt-3 list-disc space-y-2 pl-5 marker:text-amber-300 ${bodyClass}`}>
                {priceFactors.map((factor) => <li key={factor}>{factor}</li>)}
              </ul>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Комплексная презентация вашей недвижимости</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              <article className={panelClass}>
                <h3 className="font-serif text-2xl text-white">Планировка квартиры 2D</h3>
                <p className={`mt-3 ${bodyClass}`}>Наглядный план объекта дополняет фотографии и виртуальный тур.</p>
                <a href="/ru/rzut-mieszkania" className={`mt-5 ${secondaryCtaClass}`}>Подробнее об услуге</a>
              </article>
              <article className={panelClass}>
                <h3 className="font-serif text-2xl text-white">Нужна помощь в сдаче квартиры?</h3>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="/ru/najem-solo" className={secondaryCtaClass}>Подробнее о тарифе Solo</a>
                  <a href="/ru/najem-split" className={secondaryCtaClass}>Подробнее о тарифе Split</a>
                </div>
              </article>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Представьте свою недвижимость по-современному</h2>
            <p className={`mt-4 max-w-2xl text-lg ${bodyClass}`}>
              Расскажите нам о своей недвижимости. Мы рассчитаем стоимость виртуального тура и согласуем детали работ.
            </p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Хочу заказать виртуальный тур 3D</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении напишите «Виртуальный тур 3D» и укажите приблизительную площадь недвижимости.</p>
          </section>
        </Container>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
