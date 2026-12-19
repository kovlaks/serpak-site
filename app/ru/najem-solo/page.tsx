import type { Metadata } from "next";
import { Container } from "../../../components/layout/Container";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "../landlord/FaqAccordion";

const title = "Тариф Solo - единовременная оплата комиссии | SERPAKOWSKI";
const description =
  "Тариф Solo - комплексная помощь в сдаче квартиры, единовременная оплата комиссии, 0 zł комиссии для арендатора и возможность получить скидку при повторной сдаче квартиры.";
const canonical = "https://www.serpakowski.pl/ru/najem-solo";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
    languages: {
      pl: "https://www.serpakowski.pl/pl/najem-solo",
      ru: canonical,
      en: "https://www.serpakowski.pl/en/najem-solo",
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
  "Единовременная оплата.",
  "0 zł комиссии для арендатора.",
  "До 100% скидки при повторной сдаче квартиры.",
  "14 дней поддержки после передачи квартиры.",
];

const benefits = [
  {
    title: "Комплексная помощь в сдаче квартиры",
    description: "От подготовки объявления до индивидуального проекта договора аренды и передачи ключей.",
  },
  {
    title: "0 zł комиссии для арендатора",
    description: "Комиссию агентства оплачивает только собственник квартиры.",
  },
  {
    title: "До 100% скидки при повторной сдаче квартиры",
    description: "При повторной сдаче той же квартиры вы можете уменьшить новую комиссию на условиях, предусмотренных договором.",
  },
  {
    title: "14 дней дополнительной поддержки",
    description: "Помощь по мере необходимости в срочных вопросах, связанных с началом аренды.",
  },
];

const paymentExample = [
  ["Базовая арендная плата", "3 600 zł"],
  ["Комиссия по тарифу Solo", "3 600 zł с НДС"],
  ["Количество платежей", "1"],
];

const discountExample = [
  ["Новая стандартная комиссия", "4 800 zł"],
  ["Скидка", "1 200 zł"],
  ["Новая комиссия после скидки", "3 600 zł"],
];

const discountConditions = [
  "Повторная сдача той же квартиры.",
  "Заключение отдельного договора с агентством.",
  "Отсутствие просроченных обязательств перед агентством на дату определения скидки.",
  "Фактическая передача квартиры новому арендатору.",
  "Соблюдение остальных условий договора с агентством.",
];

const serviceScope: ({ title: string; points: string[] } | { title: string; paragraphs: string[] })[] = [
  {
    title: "Подготовка объявления",
    points: [
      "Анализ условий сдачи квартиры.",
      "Рекомендации по цене.",
      "Подготовка описания.",
      "Фотосъёмка.",
      "Подготовка 2D-плана квартиры.",
      "Публикация объявлений.",
    ],
  },
  {
    title: "Поиск арендатора",
    points: [
      "Ответы на запросы.",
      "Организация показов.",
      "Предварительная проверка кандидатов.",
      "Рекомендации по выбору арендатора.",
      "Координация переговоров.",
    ],
  },
  {
    title: "Индивидуальный договор аренды",
    paragraphs: [
      "Мы готовим проект договора с учётом особенностей вашей квартиры, индивидуальных условий аренды и интересов собственника.",
      "Помогаем согласовать порядок оплаты и внесения залога, правила пользования квартирой и ответственность сторон.",
    ],
  },
  {
    title: "Организационно-правовая поддержка",
    paragraphs: [
      "Помогаем разобраться в формальных и правовых вопросах, подготовить необходимые документы и организовать сдачу квартиры.",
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
    title: "Вы подаёте заявку на сдачу квартиры.",
    description: "Вы сообщаете основные сведения о квартире, которую хотите сдать.",
  },
  {
    title: "Согласовываем условия сотрудничества.",
    description: "Мы обсуждаем условия аренды, порядок оказания посреднических услуг и оплаты комиссии.",
  },
  {
    title: "Готовим объявление и ищем арендатора.",
    description: "Мы готовим объявление, отвечаем на запросы и организуем показы.",
  },
  {
    title: "Вы выбираете арендатора.",
    description: "Мы даём рекомендации, а вы принимаете окончательное решение.",
  },
  {
    title: "Готовим документы и передаём квартиру.",
    description: "Мы готовим индивидуальный проект договора и акт приёма-передачи, а также координируем передачу ключей.",
  },
  {
    title: "Вы оплачиваете комиссию единовременно.",
    description: "Вы вносите всю комиссию одним платежом на условиях, предусмотренных договором с агентством.",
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
    description: "Наглядный план недвижимости для объявлений об аренде или продаже.",
  },
];

const faqItems = [
  {
    question: "Какова комиссия по тарифу Solo?",
    answer: [
      "Стандартная комиссия составляет 100% базовой арендной платы за месяц и оплачивается единовременно. Для расчёта учитывается только базовая арендная плата, без административных платежей, коммунальных услуг и других дополнительных платежей. Если арендная плата меняется, мы рассчитываем базу по среднему значению, определённому в договоре.",
    ],
  },
  {
    question: "Включён ли НДС в комиссию?",
    answer: ["Да. Комиссия указана с НДС."],
  },
  {
    question: "Кто оплачивает комиссию?",
    answer: ["Комиссию агентства оплачивает только собственник квартиры."],
  },
  {
    question: "Платит ли арендатор комиссию?",
    answer: ["Комиссия агентства для арендатора составляет 0 zł."],
  },
  {
    question: "Что входит в тариф Solo?",
    answer: [
      "Подготовка и публикация объявления, поиск и предварительная проверка арендаторов, индивидуальный проект договора аренды, организационно-правовая поддержка, координация передачи квартиры и 14 дней дополнительной поддержки после передачи.",
    ],
  },
  {
    question: "Вы готовите индивидуальный договор аренды?",
    answer: [
      "Да. Мы готовим проект договора с учётом особенностей квартиры, условий аренды и интересов собственника.",
    ],
  },
  {
    question: "Я самостоятельно выбираю арендатора?",
    answer: ["Да. Мы даём рекомендации, а вы принимаете окончательное решение о выборе арендатора и условиях договора."],
  },
  {
    question: "Могу ли я получить скидку при повторной сдаче квартиры?",
    answer: [
      "Да. Скидка действует при повторной сдаче той же квартиры на основании отдельного договора с агентством. В день фактической передачи квартиры новому арендатору мы проверяем отсутствие просроченных обязательств перед агентством и определяем размер скидки в соответствии с договором.",
    ],
  },
  {
    question: "Как рассчитывается скидка по тарифу Solo?",
    answer: [
      "Мы делим единовременно оплаченную комиссию на 12 месячных частей исключительно для расчёта скидки. На дату фактической передачи квартиры новому арендатору мы суммируем будущие части всех применимых предыдущих графиков по этой квартире.",
    ],
  },
  {
    question: "Влияет ли срок поиска нового арендатора на размер скидки?",
    answer: [
      "Да. Расчётный период продолжается и во время поиска, поэтому на дату передачи квартиры для расчёта скидки может остаться меньше будущих частей.",
    ],
  },
  {
    question: "Может ли скидка составить 100%?",
    answer: [
      "Да. Если рассчитанная скидка равна сумме новой комиссии или превышает её, новая комиссия составляет 0 zł. Неиспользованная сумма скидки не выплачивается и не переносится в качестве отдельного остатка на последующие услуги.",
    ],
  },
  {
    question: "Могу ли я разделить комиссию на несколько платежей?",
    answer: ["Да. По тарифу Split комиссия делится на 12 ежемесячных платежей без процентов."],
  },
  {
    question: "Чем тариф Solo отличается от тарифа Split?",
    answer: [
      "Только способом оплаты. Объём услуг, стандарт обслуживания, общая стандартная комиссия и дополнительные преимущества одинаковы в обоих тарифах.",
    ],
  },
  {
    question: "Предусмотрено ли эксклюзивное сотрудничество?",
    answer: [
      "Да. Первоначальный срок эксклюзивного сотрудничества составляет 30 календарных дней с сохранением предусмотренных законом прав клиента. Затем договор продлевается на неопределённый срок, и его можно расторгнуть без соблюдения срока уведомления.",
      "После окончания сотрудничества договор предусматривает 60-дневный период в отношении кандидатов, с которыми ранее работало агентство. Подробные условия определяет договор.",
    ],
  },
  {
    question: "Получу ли я поддержку после передачи квартиры?",
    answer: [
      "Да. В течение 14 дней с момента передачи квартиры мы по мере необходимости помогаем в срочных вопросах, связанных с началом аренды, передачей недвижимости и подготовленными документами.",
    ],
  },
  {
    question: "Входит ли управление арендой в комиссию?",
    answer: [
      "Комиссия включает посреднические услуги и помощь по мере необходимости в течение 14 дней после передачи квартиры. Дополнительную помощь во время аренды можно согласовать и оплатить отдельно.",
    ],
  },
  {
    question: "Есть ли дополнительные расходы?",
    answer: [
      "Расходы на сторонние услуги, платное продвижение, переводы, услуги нотариуса или специализированную документацию необходимо согласовать заранее. При просрочке могут начисляться предусмотренные законом проценты за просрочку.",
    ],
  },
  {
    question: "Гарантируете ли вы, что найдёте арендатора?",
    answer: ["Мы не гарантируем сдачу квартиры в определённый срок или выполнение арендатором обязательств в будущем."],
  },
];

const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyClass = "leading-relaxed text-neutral-200/90";
const eyebrowClass = "text-xs uppercase tracking-[0.18em] text-amber-200/80";
const panelClass = "rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 sm:p-8";
const cardClass = "rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10";
const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

export default function NajemSoloPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto w-full max-w-6xl flex-1">
        <Container className="space-y-14 pb-20 pt-28 sm:space-y-20">
          <section className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
            <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div className="space-y-3">
                <p className={eyebrowClass}>SERPAKOWSKI NIERUCHOMOŚCI</p>
                <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">Тариф Solo</h1>
                <p className="font-serif text-2xl text-white sm:text-3xl">Одна комиссия. Один платёж.</p>
              </div>
              <p className="self-center rounded-3xl bg-[#0A2530] p-5 text-lg font-semibold text-white ring-1 ring-amber-200/25 sm:p-6 lg:row-span-2">
                <strong className="block font-serif text-5xl font-normal leading-none text-amber-300 sm:text-7xl">100%</strong>
                <span className="mt-3 block">месячной арендной платы</span>
              </p>
              <div className="space-y-5">
                <p className={`text-lg ${bodyClass}`}>
                  Комплексная помощь в сдаче квартиры с единовременной оплатой комиссии. Полный спектр услуг, индивидуальное обслуживание и дополнительные преимущества при повторной сдаче квартиры.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-amber-100">
                  {heroBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="text-amber-300" aria-hidden="true">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a href="#kontakt" className={primaryCtaClass}>Сдать квартиру</a>
              </div>
            </div>
            <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-neutral-200/90">
              Стандартная комиссия с НДС равна базовой арендной плате за один месяц, без административных платежей, коммунальных услуг и других дополнительных платежей.
            </p>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>Простая и прозрачная оплата</h2>
            <div className={`mt-5 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Стандартная комиссия составляет 100% базовой арендной платы за месяц. Сумма указана с НДС.</p>
              <p>Собственник оплачивает всю комиссию одним платежом. Комиссия для арендатора составляет 0 zł.</p>
              <p>Комиссия рассчитывается только от арендной платы, причитающейся собственнику, без административных платежей, коммунальных услуг и других дополнительных платежей.</p>
              <p>Обязанность оплатить успешно оказанные посреднические услуги возникает после заключения договора аренды и фактической передачи квартиры на условиях, предусмотренных договором с агентством.</p>
            </div>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              {paymentExample.map(([label, amount]) => (
                <div key={label} className={cardClass}>
                  <dt className="text-sm text-neutral-200/90">{label}</dt>
                  <dd className="mt-2 font-serif text-2xl text-white">{amount}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Всё необходимое для сдачи квартиры</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ title, description }) => (
                <article key={title} className={panelClass}>
                  <h3 className="font-serif text-2xl leading-tight text-amber-300">{title}</h3>
                  <p className={`mt-3 text-sm ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8">
            <h2 className={headingClass}><span className="text-amber-300">0 zł</span> комиссии для арендатора</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>Собственник полностью оплачивает услуги агентства. Арендатор не несёт дополнительных расходов на комиссию агентства.</p>
              <p>Отсутствие такой платы может сделать квартиру привлекательнее для тех, кто сравнивает предложения об аренде.</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="max-w-3xl">
              <h2 className={headingClass}>Арендатор съехал раньше срока? Вам не обязательно снова платить полную комиссию.</h2>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p>По тарифу Solo мы условно делим единовременно оплаченную комиссию на 12 месячных частей исключительно для расчёта скидки при повторной сдаче квартиры. Такое деление не означает оплату частями, не создаёт новых обязательств и не требует повторной оплаты комиссии. По тарифу Split расчёт ведётся на основе фактических графиков платежей.</p>
                <p>Размер скидки рассчитывается на дату фактической передачи квартиры новому арендатору, даже если договор аренды подписан раньше. Расчётный период продолжается без перерывов при досрочном выезде арендатора, расторжении договора аренды или простое квартиры. В него также входит время поиска следующего арендатора и подготовки нового договора.</p>
                <p>Сумма оставшихся будущих частей уменьшает новую комиссию за посредничество. Предыдущие обязательства сохраняются, а оплаченная комиссия не возвращается. Скидка не меняет арендную плату.</p>
              </div>
            </div>

            <div className={panelClass}>
              <h3 className="font-serif text-2xl text-white">Пример</h3>
              <div className={`mt-3 space-y-2 ${bodyClass}`}>
                <p>Базовая арендная плата составляет <strong className="text-white">4 800 zł</strong>, а стандартная комиссия - <strong className="text-white">4 800 zł с НДС</strong>. Каждая из 12 расчётных частей равна <strong className="text-white">400 zł</strong>.</p>
                <p>Арендатор съезжает через 8 месяцев. Новый арендатор получает ключи через месяц, по окончании 9 из 12 условных расчётных периодов. На дату передачи остаются 3 будущие части.</p>
              </div>
              <figure className={`my-6 ${cardClass}`}>
                <div aria-hidden="true" className="grid grid-cols-6 gap-1 sm:grid-cols-12 sm:gap-2">
                  {Array.from({ length: 12 }, (_, index) => (
                    <span
                      key={index}
                      className={`flex h-9 items-center justify-center rounded text-xs font-semibold sm:h-11 sm:rounded-lg sm:text-sm ${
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
                  <span className="text-neutral-100">Месяцы 1-8 · Предыдущая аренда</span>
                  <span className="text-amber-100">Месяц 9 · поиск арендатора и передача ключей</span>
                  <span className="text-amber-300">Месяцы 10-12 · Части, учтённые в скидке</span>
                </figcaption>
              </figure>
              <dl className="grid gap-3 sm:grid-cols-3">
                {discountExample.map(([label, amount], index) => (
                  <div key={label} className={cardClass}>
                    <dt className="text-sm text-neutral-200/90">{label}</dt>
                    <dd className={`mt-2 font-serif text-2xl ${index === 0 ? "text-white" : "text-amber-300"}`}>{amount}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-4 ${bodyClass}`}>Три будущие части по 400 zł дают <strong className="text-amber-300">1 200 zł скидки</strong>. Новая комиссия составляет <strong className="text-amber-300">3 600 zł вместо 4 800 zł</strong>.</p>
              <p className="mt-3 font-serif text-xl text-white">Тариф Solo · Единовременный платёж 3 600 zł.</p>
              <p className="mt-1 font-serif text-xl text-white">Тариф Split: 9 новых платежей по 400 zł. Предыдущая комиссия Solo была оплачена одним платежом, поэтому старых взносов к оплате нет.</p>
              <p className={`mt-4 text-sm ${bodyClass}`}>
                В примере базовая арендная плата остаётся прежней, просроченных платежей нет и условия договора с агентством соблюдены.
              </p>
            </div>
          </section>

          <section className={panelClass}>
            <h2 className={headingClass}>До <span className="text-amber-300">100% скидки</span> на следующую услугу посредничества</h2>
            <div className={`mt-4 max-w-3xl space-y-3 ${bodyClass}`}>
              <p>На дату фактической передачи квартиры новому арендатору мы суммируем будущие части всех применимых предыдущих графиков по этой квартире независимо от способа оплаты. Мы учитываем части, оплаченные досрочно, и части, учтённые в предыдущей скидке, по которым срок по первоначальному графику ещё не наступил.</p>
              <p>Размер скидки может составлять до 100% новой комиссии. Если сумма будущих частей равна новой комиссии или превышает её, новая комиссия составляет 0 zł. Неиспользованная сумма скидки не возвращается наличными и не переносится в качестве отдельного остатка на последующие услуги.</p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {discountConditions.map((condition) => (
                <li key={condition} className={`flex items-start gap-3 ${cardClass} ${bodyClass}`}>
                  <span aria-hidden="true" className="text-amber-300">✓</span>
                  {condition}
                </li>
              ))}
            </ul>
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
                Окончательное решение о выборе арендатора и условиях договора всегда остаётся за собственником.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Как работает тариф Solo?</h2>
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
                <p>В течение 14 дней с момента передачи квартиры мы по мере необходимости помогаем в срочных вопросах, связанных с началом аренды, передачей недвижимости и подготовленными документами.</p>
                <p>Поддержка входит в услугу посредничества.</p>
                <p>Поддержка не включает постоянное управление арендой или круглосуточную аварийную службу.</p>
              </div>
            </section>
            <section className="self-start rounded-3xl bg-[#0A2530] p-6 ring-1 ring-white/10 sm:p-8">
              <p className={eyebrowClass}>Дополнительная услуга</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-white">Индивидуальное сопровождение аренды</h2>
              <div className={`mt-4 space-y-3 ${bodyClass}`}>
                <p className="font-semibold text-white">Нужна ли вам поддержка и во время аренды?</p>
                <p>Вы можете получить дополнительную помощь в текущих вопросах сдачи квартиры.</p>
                <p>Объём услуг согласовываем индивидуально.</p>
                <p>Услуга оплачивается отдельно.</p>
              </div>
            </section>
          </div>

          <section className="space-y-5">
            <h2 className={headingClass}>Сдаёте квартиру самостоятельно?</h2>
            <p className={bodyClass}>Каждую из этих услуг можно заказать отдельно от комплексного посредничества.</p>
            <div className="grid gap-4 md:grid-cols-3">
              {standaloneServices.map(({ title, description }) => (
                <article key={title} className={cardClass}>
                  <h3 className="font-serif text-xl text-white">{title}</h3>
                  <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={panelClass}>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className={eyebrowClass}>Другой способ оплаты</p>
                <h2 className={`mt-3 ${headingClass}`}>Предпочитаете разделить комиссию на несколько платежей?</h2>
                <p className={`mt-3 ${bodyClass}`}>Выберите тариф Split, чтобы получить тот же объём услуг и разделить комиссию на 12 ежемесячных платежей без процентов.</p>
                <p className="mt-3 font-semibold text-amber-100">Та же услуга. Та же цена. Другой способ оплаты.</p>
              </div>
              <a href="/ru/najem-split" className={`self-start lg:shrink-0 lg:self-center ${secondaryCtaClass}`}>Подробнее о тарифе Split</a>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={headingClass}>Часто задаваемые вопросы</h2>
            <FaqAccordion items={faqItems} />
          </section>

          <section id="kontakt" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={headingClass}>Хотите сдать квартиру?</h2>
            <p className={`mt-4 text-lg ${bodyClass}`}>Воспользуйтесь профессиональными посредническими услугами в полном объёме с единовременной оплатой.</p>
            <a href="/ru/landlord#contact" className={`mt-6 ${primaryCtaClass}`}>Хочу узнать о тарифе Solo</a>
            <p className={`mt-3 text-sm ${bodyClass}`}>В сообщении напишите «Тариф Solo».</p>
          </section>
        </Container>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
