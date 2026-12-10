import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "../landlord/FaqAccordion";

const title = "Планировка квартиры 2D для объявления | SERPAKOWSKI";
const description =
  "Наглядные планировки квартир 2D для объявлений о продаже и аренде недвижимости. Отдельная услуга для собственников, агентов по недвижимости и агентств недвижимости.";
const canonical = "https://www.serpakowski.pl/ru/rzut-mieszkania";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
    languages: {
      pl: "https://www.serpakowski.pl/pl/rzut-mieszkania",
      en: "https://www.serpakowski.pl/en/rzut-mieszkania",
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
  "Наглядная планировка помещений.",
  "Более наглядная презентация недвижимости.",
  "Материал для объявлений о продаже и аренде.",
  "Доступно как отдельная услуга.",
];

const benefits = [
  {
    title: "Более полное представление о пространстве",
    description: "Потенциальный клиент может увидеть, как расположены помещения и как они связаны между собой.",
  },
  {
    title: "Более наглядное объявление",
    description: "Планировка дополняет фотографии и описание недвижимости.",
  },
  {
    title: "Проще оценить квартиру",
    description: "Арендатор или покупатель может заранее оценить, соответствует ли планировка его потребностям.",
  },
  {
    title: "Профессиональная презентация",
    description: "Согласованные визуальные материалы помогают наглядно представить недвижимость.",
  },
];

const planDetails = [
  "Расположение помещений.",
  "Расположение стен.",
  "Расположение дверей и окон.",
  "Названия помещений.",
  "Примерное размещение мебели и оборудования.",
  "Дополнительные сведения о пространстве при наличии соответствующих данных.",
];

const audiences = [
  {
    title: "Собственники квартир, сдаваемых в аренду",
    description: "Вы хотите показать планировку квартиры потенциальным арендаторам ещё до показа.",
  },
  {
    title: "Собственники, продающие недвижимость",
    description: "Вы хотите дополнить объявление о продаже наглядной планировкой квартиры.",
  },
  {
    title: "Агенты по недвижимости",
    description: "Вам нужен дополнительный визуальный материал для презентации объектов, с которыми вы работаете.",
  },
  {
    title: "Агентства недвижимости",
    description: "Вы хотите дополнить свои объявления наглядными планировками квартир в едином стиле.",
  },
];

const uses = [
  "Объявления на порталах недвижимости.",
  "Сайты.",
  "Информационные материалы для клиентов.",
  "Презентации предложений.",
  "Общение с потенциальными арендаторами и покупателями.",
];

const steps = [
  {
    title: "Связь с нами",
    description: "Вы сообщаете основные сведения о недвижимости.",
  },
  {
    title: "Определение объёма работ",
    description: "Уточняем, какие материалы доступны, какие сведения потребуются и какой объём работ ожидается.",
  },
  {
    title: "Подготовка планировки",
    description: "Создаём наглядное изображение планировки квартиры на основе согласованных данных.",
  },
  {
    title: "Передача материала",
    description: "Вы получаете готовую планировку в соответствии с согласованным объёмом работ.",
  },
];

const faqItems = [
  {
    question: "Могу ли я заказать только планировку квартиры?",
    answer: ["Да. Планировка квартиры 2D доступна как отдельная услуга."],
  },
  {
    question: "Подходит ли планировка для объявления о продаже квартиры?",
    answer: ["Да. Планировка может дополнять объявления о продаже и аренде недвижимости."],
  },
  {
    question: "Обязательно ли пользоваться посредническими услугами?",
    answer: ["Нет. Вы можете заказать подготовку планировки отдельно от наших посреднических услуг."],
  },
  {
    question: "Какие сведения нужны для подготовки планировки?",
    answer: ["Перечень необходимых сведений зависит от доступных материалов и особенностей недвижимости. Определяем его индивидуально."],
  },
  {
    question: "Сколько стоит подготовка планировки?",
    answer: ["Стоимость рассчитываем индивидуально с учётом площади недвижимости и объёма работ."],
  },
  {
    question: "Сколько времени занимает подготовка планировки?",
    answer: ["Срок выполнения работ согласовываем индивидуально до начала сотрудничества."],
  },
  {
    question: "Заменяет ли планировка техническую документацию квартиры?",
    answer: ["Нет. Этот материал предназначен прежде всего для презентации недвижимости."],
  },
  {
    question: "Вы сотрудничаете с другими агентами по недвижимости и агентствами недвижимости?",
    answer: ["Услуга также предназначена для агентов по недвижимости и агентств недвижимости. Условия сотрудничества согласовываем индивидуально."],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyClass = "leading-relaxed text-neutral-200/90";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

function ExampleFloorPlan() {
  return (
    <figure className="-mx-2 min-w-0 rounded-2xl bg-[#0A2530] ring-1 ring-white/10 sm:mx-auto sm:w-full sm:max-w-lg sm:p-4">
      <svg
        className="block h-auto w-full rounded-2xl bg-neutral-100"
        viewBox="8 8 424 336"
        role="img"
        aria-labelledby="rzut-mieszkania-svg-title"
        aria-describedby="rzut-mieszkania-svg-description"
      >
        <title id="rzut-mieszkania-svg-title">Пример планировки квартиры с балконом</title>
        <desc id="rzut-mieszkania-svg-description">
          Вход в квартиру ведёт в прихожую, из которой можно попасть в гостиную, спальню, кухню и ванную комнату.
          Раздвижные двери в гостиной ведут на балкон.
        </desc>

        {/* Pomieszczenia */}
        <path className="fill-neutral-200" d="M18 18h195v60H18z M298 227h124v107H298z" />
        <path className="fill-amber-50" d="M18 78h195v149H18z" />
        <path className="fill-amber-100" d="M213 78h209v149H213z M18 227h129v107H18z" />
        <path className="fill-neutral-50" d="M147 227h151v107H147z" />

        <g className="fill-neutral-50" stroke="#123746" strokeWidth="1.5" strokeLinejoin="round">
          {/* Balkon */}
          <circle cx="174" cy="46" r="9" />
          <rect x="169" y="59" width="10" height="9" rx="2" />
          <rect x="189" y="40" width="10" height="12" rx="2" />

          {/* Salon */}
          <rect x="76" y="102" width="54" height="57" rx="5" className="fill-amber-100" stroke="none" />
          <rect x="31" y="108" width="35" height="72" rx="5" />
          <path d="M40 109v70m0-47h25m-25 22h25" fill="none" />
          <rect x="87" y="117" width="27" height="27" rx="5" />
          <rect x="177" y="102" width="21" height="57" rx="2" />
          <path d="M189 113v35" fill="none" strokeWidth="2.5" />
          <rect x="108" y="194" width="26" height="8" rx="3" />
          <rect x="108" y="215" width="26" height="8" rx="3" />
          <rect x="99" y="200" width="44" height="17" rx="4" />

          {/* Sypialnia */}
          <rect x="222" y="90" width="50" height="22" rx="2" />
          <path d="M247 90v22" fill="none" />
          <rect x="284" y="97" width="15" height="18" rx="2" />
          <rect x="380" y="97" width="15" height="18" rx="2" />
          <rect x="306" y="94" width="67" height="79" rx="4" />
          <rect x="311" y="100" width="26" height="17" rx="3" />
          <rect x="342" y="100" width="26" height="17" rx="3" />
          <rect x="306" y="123" width="67" height="50" rx="3" className="fill-amber-50" />

          {/* Kuchnia */}
          <path d="M28 236h109v22H49v34H28z" />
          <rect x="34" y="241" width="25" height="12" rx="3" fill="none" />
          <path d="M46 240v6m28-10v22m49-22v22" fill="none" />
          <circle cx="98" cy="243" r="2.3" />
          <circle cx="110" cy="243" r="2.3" />
          <circle cx="98" cy="251" r="2.3" />
          <circle cx="110" cy="251" r="2.3" />

          {/* Przedpokój */}
          <rect x="157" y="237" width="22" height="14" rx="2" />
          <rect x="267" y="303" width="20" height="23" rx="2" />
          <path d="M277 303v23" fill="none" />

          {/* Łazienka */}
          <rect x="340" y="235" width="72" height="22" rx="5" />
          <rect x="346" y="239" width="60" height="14" rx="6" fill="none" />
          <rect x="305" y="235" width="25" height="17" rx="3" />
          <ellipse cx="317.5" cy="244" rx="7" ry="4" fill="none" />
          <rect x="386" y="264" width="22" height="7" rx="2" />
          <path d="M389 271h16v7a8 8 0 0 1-16 0z" />
        </g>

        {/* Ściany i balustrada */}
        <path
          d="M18 78V18h195v60m-189-5V24h183v49"
          fill="none"
          stroke="#123746"
          strokeWidth="1.5"
        />
        <g fill="none" stroke="#0C2D3A" strokeLinecap="square" strokeWidth="5.5">
          <path d="M18 103V78h42m78 0h139m83 0h62v256H247m-40 0H18v-35m0-26V158" />
          <path d="M18 227h145m42 0h40m42 0h135M213 78v149" />
          <path d="M147 227v31m0 33v43M298 227v34m0 33v40" />
        </g>

        {/* Okna, drzwi balkonowe i kierunki otwierania drzwi */}
        <g fill="none" stroke="#0F3A4D" strokeWidth="1.5">
          <path d="M277 75h83v6h-83zm0 3h83" />
          <path d="M15 103h6v55h-6zm3 0v55M15 273h6v26h-6zm3 0v26" />
          <path d="M60 75h78m-78 2h43v3H60zm35 3h43v3H95z" />
          <path d="M205 227v-42a42 42 0 0 0-42 42m82 0v-42a42 42 0 0 1 42 42" />
          <path d="M147 291h-33a33 33 0 0 1 33-33M298 261h33a33 33 0 0 1-33 33" />
          <path d="M247 334v-40a40 40 0 0 0-40 40" />
        </g>

        <g className="fill-[#0C2D3A] font-sans font-semibold" textAnchor="middle" fontSize="25">
          <text x="102" y="56">Балкон</text>
          <text x="117" y="182">Гостиная</text>
          <text x="346" y="207">Спальня</text>
          <text x="82.5" y="321">Кухня</text>
          <text x="222.5" y="280">Прихожая</text>
          <text x="360" y="321">Ванная</text>
        </g>
      </svg>
      <figcaption className="px-3 py-3 text-center text-sm text-amber-100 sm:px-0 sm:pb-0">
        Наглядный пример планировки квартиры.
      </figcaption>
    </figure>
  );
}

export default function RzutMieszkaniaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="grid items-center gap-8 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] px-4 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0 space-y-5">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">SERPAKOWSKI NIERUCHOMOŚCI</p>
                <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Планировка квартиры 2D</h1>
                <p className="font-serif text-2xl text-white sm:text-3xl">Покажите, как устроена квартира, в дополнение к фотографиям.</p>
              </div>
              <div className={`space-y-3 ${bodyClass}`}>
                <p>Наглядная планировка квартиры помогает потенциальным арендаторам и покупателям лучше понять расположение помещений ещё до того, как они договорятся о показе.</p>
                <p>Мы готовим планировки объектов для объявлений о продаже и аренде недвижимости.</p>
              </div>
              <ul className="space-y-2 text-sm font-semibold text-amber-100">
                {heroBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-amber-300">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className={primaryCtaClass}>Заказать планировку квартиры</a>
            </div>
            <ExampleFloorPlan />
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Фотографии показывают интерьер. Планировка показывает расположение помещений.</h2>
            <div className={`max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Фотографии показывают, как выглядит квартира, но по ним не всегда понятно, как связаны между собой отдельные помещения.</p>
              <p>Планировка 2D дополняет объявление сведениями о функциональности и организации пространства.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Что может отображать планировка квартиры?</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {planDetails.map((detail) => (
                <li key={detail} className={`flex items-start gap-3 ${cardClass}`}>
                  <span aria-hidden="true" className="text-amber-300">✓</span>
                  <span className={bodyClass}>{detail}</span>
                </li>
              ))}
            </ul>
            <p className={`mt-5 ${bodyClass}`}>Перечень сведений, которые будут отражены на планировке, согласовываем индивидуально.</p>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Для кого предназначена эта услуга?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {audiences.map(({ title, description }) => (
                <article key={title} className={panelClass}>
                  <h3 className="font-serif text-2xl text-white">{title}</h3>
                  <p className={`mt-3 ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-10">
            <h2 className={headingClass}>Одна планировка. Множество способов применения.</h2>
            <ul className={`list-disc space-y-2 pl-5 marker:text-amber-300 ${bodyClass}`}>
              {uses.map((use) => <li key={use}>{use}</li>)}
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как создаётся планировка квартиры?</h2>
            <ol role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ title, description }, index) => (
                <li key={title} className={cardClass}>
                  <span aria-hidden="true" className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Сколько стоит планировка квартиры 2D?</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Стоимость определяется индивидуально с учётом площади недвижимости, доступных материалов и объёма работ.</p>
              <p>Условия сотрудничества согласовываем индивидуально до начала работ.</p>
            </div>
            <a href="#kontakt" className={`mt-6 ${primaryCtaClass}`}>Запросить стоимость</a>
          </section>

          <section className="space-y-5">
            <h2 className={headingClass}>Вам необязательно заказывать полный комплекс услуг агентства.</h2>
            <p className={`max-w-3xl ${bodyClass}`}>
              Вы можете заказать планировку квартиры 2D как отдельную услугу, в том числе если самостоятельно продаёте или сдаёте недвижимость.
            </p>
            <div className="rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8">
              <h3 className="font-serif text-2xl text-white">Нужна комплексная помощь в сдаче квартиры?</h3>
              <p className={`mt-2 ${bodyClass}`}>Ознакомьтесь с двумя способами оплаты наших посреднических услуг.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="/ru/najem-solo" className={secondaryCtaClass}>Подробнее о тарифе Solo</a>
                <a href="/ru/najem-split" className={secondaryCtaClass}>Подробнее о тарифе Split</a>
              </div>
            </div>
          </section>

          <section className={panelClass}>
            <h2 className="font-serif text-2xl text-white">Хотите показать больше, чем расположение помещений?</h2>
            <p className={`mt-2 max-w-3xl ${bodyClass}`}>
              Ознакомьтесь с виртуальным туром 3D и дайте потенциальным клиентам возможность осмотреть недвижимость дистанционно.
            </p>
            <a href="/ru/spacer-3d" className={`mt-5 ${secondaryCtaClass}`}>Подробнее о виртуальном туре 3D</a>
          </section>

          <section className={panelClass}>
            <h2 className="font-serif text-2xl text-white">Назначение планировки</h2>
            <div className={`mt-3 max-w-3xl space-y-2 ${bodyClass}`}>
              <p>Планировка квартиры 2D предназначена прежде всего для демонстрации расположения помещений в информационных и маркетинговых материалах.</p>
              <p>Она не заменяет архитектурную документацию, строительный проект или специализированные технические замеры.</p>
              <p>Она не является официальной технической документацией.</p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Покажите планировку своей квартиры</h2>
            <p className={`mt-4 max-w-2xl text-lg ${bodyClass}`}>
              Свяжитесь с нами и расскажите о своей недвижимости. Мы согласуем объём работ по подготовке планировки и условия сотрудничества.
            </p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Хочу заказать планировку квартиры</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении напишите «Планировка квартиры 2D».</p>
          </section>
        </Container>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
