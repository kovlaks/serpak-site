import HomeContactForm from "../../../components/common/HomeContactForm";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { createSeoMetadata, seoAlternates } from "../../seo";
import { FaqAccordion } from "./FaqAccordion";

export const metadata = createSeoMetadata({
  title: "Сдать квартиру в Варшаве | SERPAKOWSKI Nieruchomości",
  description: "Поддержка собственников квартир в Варшаве. Помощь с подготовкой объявления, проверкой арендаторов, договором аренды и актом приёма-передачи для безопасной сдачи квартиры.",
  canonicalPath: "/ru/landlord",
  languages: seoAlternates.landlord,
  locale: "ru_RU",
});

type ContentSection = {
  eyebrow?: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  points?: string[];
  closing?: string;
  ctaIntro?: string;
  cta?: string;
  ctaHref?: string;
};

type FaqItem = {
  question: string;
  answer: string[];
};

const serviceSections: ContentSection[] = [
  {
    eyebrow: "Процесс без хаоса",
    title: "Сдача квартиры требует большего, чем публикация объявления",
    paragraphs: [
      "На первый взгляд кажется, что сдать квартиру просто. Нужно сделать фотографии, разместить объявление и выбрать арендатора. На практике собственнику часто приходится справляться с десятками сообщений, переносами показов, неподходящими кандидатами, переговорами и вопросами о документах. В такой ситуации легко принять решение слишком быстро.",
      "Наша задача - провести процесс спокойно и поэтапно, от оценки квартиры до подписания договора и передачи ключей.",
    ],
  },
  {
    eyebrow: "Организация сдачи",
    title: "Что мы берём на себя",
    intro: "Мы организуем весь процесс сдачи квартиры.",
    points: [
      "оцениваем рыночную арендную плату",
      "сравниваем квартиру с похожими предложениями",
      "готовим рекомендации перед публикацией",
      "помогаем повысить привлекательность квартиры",
      "готовим фото, видео и описание",
      "публикуем объявление",
      "общаемся с кандидатами",
      "организуем показы",
      "собираем базовую информацию об арендаторах",
      "помогаем проверить кандидата",
      "согласовываем договор, залог и эксплуатационные расходы",
      "готовим передачу квартиры и акт приёма-передачи",
    ],
    closing: "Собственник сохраняет контроль и принимает окончательное решение. Организацией всех деталей занимаемся мы.",
    cta: "Получить план сдачи квартиры",
    ctaHref: "#contact",
  },
  {
    eyebrow: "Арендная плата",
    title: "Оценим квартиру и поможем не сдать дешевле рынка",
    paragraphs: [
      "Перед публикацией стоит сравнить квартиру с другими предложениями в Варшаве, чтобы понять, какая цена реалистична, что может помешать сдаче и какие улучшения могут повысить интерес арендаторов.",
      "Мы также можем предложить решения, которые помогут повысить арендную плату как при первой сдаче, так и на следующий срок аренды, особенно если арендатор захочет продлить договор. Возможность такого повышения зависит от квартиры, конкуренции и текущей ситуации на рынке.",
    ],
    points: [
      "определить рыночную арендную плату",
      "сравнить квартиру с похожими объектами",
      "понять сильные и слабые стороны квартиры",
      "подготовить рекомендации перед показами",
      "определить, что может повысить цену или привлекательность предложения",
    ],
    cta: "Оценить квартиру",
    ctaHref: "#contact",
  },
  {
    eyebrow: "Публикация",
    title: "Подготовим квартиру и объявление к публикации",
    intro: "Хорошее объявление должно показать квартиру и ясно объяснить её ценность для арендатора.",
    points: [
      "фото- и видеоматериалы",
      "понятное описание квартиры",
      "акценты на преимуществах объекта",
      "рекомендации по подготовке квартиры к показам",
      "объявление для публикации",
    ],
    closing: "При необходимости мы можем дополнительно организовать уборку, мелкий ремонт или подготовку квартиры к съёмке и показам.",
    ctaIntro: "Также можно заказать виртуальный тур 3D как дополнительную услугу по презентации недвижимости.",
    cta: "Подробнее о виртуальном туре 3D",
    ctaHref: "/ru/spacer-3d",
  },
  {
    eyebrow: "Кандидаты",
    title: "Найдём и отберём подходящих кандидатов",
    paragraphs: [
      "После публикации объявления собственник часто получает много сообщений. Требованиям к аренде соответствуют лишь некоторые заявки.",
      "Мы ищем тех, кто хочет снять квартиру, и помогаем выбрать арендатора, с которым аренда будет понятной и безопасной.",
    ],
    intro: "Мы берём на себя общение с кандидатами на первом этапе.",
    points: [
      "отвечаем на вопросы кандидатов",
      "организуем показы",
      "уточняем базовую информацию",
      "отсеиваем неподходящие заявки",
      "представляем собственнику кандидатов, которые соответствуют условиям аренды",
    ],
  },
  {
    eyebrow: "Проверка арендатора",
    title: "Поможем проверить арендатора до подписания договора",
    paragraphs: [
      "Первого впечатления недостаточно. Перед подписанием договора важно понять, кто будет жить в квартире, насколько кандидат соответствует условиям собственника и готов ли он выполнять финансовые обязательства.",
      "Такой подход снижает риск недоразумений, задержек с платежами и проблем после заселения.",
    ],
    intro: "Вот в чём мы можем помочь.",
    points: [
      "собрать базовую информацию о кандидате",
      "проверить документы и основные данные",
      "проанализировать платёжеспособность",
      "использовать Simple.rent или другой инструмент, доступный в конкретной ситуации",
      "уточнить условия аренды до подписания договора",
      "организовать общение с иностранными арендаторами, если это необходимо",
    ],
    cta: "Обсудить безопасную сдачу квартиры",
    ctaHref: "#contact",
  },
  {
    eyebrow: "Договор и передача",
    title: "Поможем с договором аренды, оказиональным договором и передачей квартиры",
    paragraphs: [
      "Когда арендатор выбран, важно правильно оформить условия аренды и зафиксировать состояние квартиры.",
      "Мы тщательно организуем весь процесс сдачи квартиры, чтобы собственник нашёл арендатора, согласовал понятные условия и зафиксировал договорённости документально.",
    ],
    intro: "На этом этапе можно обратиться к нам за помощью.",
    points: [
      "подготовкой или согласованием договора аренды",
      "согласованием условий по залогу, платежам и эксплуатационным расходам",
      "оформлением оказионального договора, если такой формат подходит для конкретной ситуации",
      "координацией работы с нотариусом",
      "подготовкой акта приёма-передачи квартиры",
      "фиксацией состояния квартиры",
      "передачей ключей",
    ],
  },
  {
    eyebrow: "Контроль процесса",
    title: "Контроль остаётся у вас на каждом этапе",
    paragraphs: [
      "Даже если собственник участвует не во всех разговорах, ему важно знать, что происходит с квартирой.",
      "В процессе вы видите, как идёт сдача квартиры, какие кандидаты появляются, какие вопросы возникают и почему мы рекомендуем тот или иной следующий шаг.",
    ],
    intro: "Мы можем кратко сообщать о результатах каждого ключевого этапа.",
    points: [
      "после подготовки квартиры",
      "после публикации объявления",
      "после первых заявок",
      "после показов",
      "после отбора кандидатов",
      "после выбора арендатора",
      "после подписания договора и передачи квартиры",
    ],
  },
];

const afterRentalSections: ContentSection[] = [
  {
    eyebrow: "После сдачи квартиры",
    title: "Можно подключить сопровождение аренды",
    paragraphs: [
      "Помощь собственнику может понадобиться и при поиске арендатора, и после подписания договора, когда нужно общаться с арендатором по текущим вопросам.",
      "Это особенно полезно для собственников, которые не хотят самостоятельно поддерживать постоянную связь с арендатором. Такой формат обсуждается отдельно как расширенное сопровождение и не включается автоматически в базовую услугу.",
    ],
    intro: "В расширенном формате можно обсудить следующие задачи.",
    points: [
      "контроль поступления платежей",
      "общение с арендатором",
      "координацию мелкого ремонта",
      "периодические осмотры квартиры",
      "отчёты для собственника",
      "помощь в текущих вопросах",
      "напоминания о важных сроках по договору",
    ],
    cta: "Узнать о сопровождении аренды",
    ctaHref: "#contact",
  },
  {
    eyebrow: "Продление или новый арендатор",
    title: "Подготовим следующий шаг до окончания договора",
    paragraphs: [
      "Хорошая аренда не должна заканчиваться неожиданно в последний день договора. Лучше заранее понимать, будет ли продление, нужно ли менять цену и когда начинать поиск следующего арендатора.",
      "Цель - снизить риск простоя квартиры и заранее подготовить следующий шаг.",
    ],
    intro: "Мы можем помочь со следующими задачами.",
    points: [
      "анализ ситуации перед окончанием договора",
      "переговоры о продлении",
      "перезаключение договора",
      "пересмотр арендной платы",
      "подготовка квартиры к следующему периоду аренды",
      "заблаговременный поиск нового арендатора, если текущий арендатор не продлевает договор",
    ],
  },
];

const paymentModels = [
  {
    name: "Тариф Solo",
    eyebrow: "Стандартная оплата",
    amount: "100%",
    frequency: "Единовременно",
    description: "Комплексное посредничество при сдаче квартиры с единовременной оплатой комиссии.",
    paymentBenefit: "Один платёж.",
    cta: "Подробнее о тарифе Solo",
    href: "/ru/najem-solo",
  },
  {
    name: "Тариф Split",
    eyebrow: "Гибкая оплата",
    amount: "8,33%*",
    frequency: "Ежемесячно в течение 12 месяцев",
    description: "Тот же объём услуг и та же общая комиссия, разделённая на 12 ежемесячных платежей без процентов.",
    paymentBenefit: "12 платежей без процентов.",
    cta: "Подробнее о тарифе Split",
    href: "/ru/najem-split",
  },
];

const sharedPaymentBenefits = [
  "0 zł комиссии для арендатора.",
  "До 100% скидки при повторной сдаче квартиры.",
  "Полный объём услуг.",
  "14 дней дополнительной поддержки.",
];

const faqItems: FaqItem[] = [
  {
    question: "Зачем обращаться в агентство, если можно сдать квартиру самостоятельно?",
    answer: [
      "Квартиру можно сдать самостоятельно. В этом случае собственник сам оценивает стоимость аренды, публикует объявление, отвечает на сообщения, проводит показы, отбирает кандидатов, проверяет документы, оформляет договор и передаёт квартиру.",
      "Мы берём на себя организацию процесса и помогаем снизить риск необдуманных решений.",
    ],
  },
  {
    question: "Кто выбирает арендатора?",
    answer: [
      "Окончательное решение принимает собственник. Мы собираем информацию, проверяем кандидатов с помощью доступных инструментов, даём рекомендации и согласовываем выбор арендатора с собственником квартиры.",
    ],
  },
  {
    question: "Как вы проверяете арендаторов?",
    answer: [
      "Мы собираем базовую информацию, проверяем документы, анализируем платёжеспособность и можем использовать Simple.rent или другой инструмент, доступный в конкретной ситуации.",
      "Также мы заранее уточняем важные условия аренды, чтобы снизить риск недоразумений после подписания договора.",
    ],
  },
  {
    question: "Помогаете ли вы с оказиональным договором?",
    answer: [
      "Да, если этот формат подходит для конкретной ситуации, мы можем помочь с оформлением оказионального договора. Мы поможем определить порядок действий, подготовить стороны и скоординировать работу с нотариусом.",
    ],
  },
  {
    question: "Что входит в стоимость услуги?",
    answer: [
      "В стоимость входит организация процесса сдачи квартиры. Мы оцениваем стоимость аренды, готовим предложение, публикуем объявление, общаемся с кандидатами, проводим показы и помогаем с выбором и проверкой арендатора, договором и передачей квартиры.",
    ],
  },
  {
    question: "Кто платит комиссию?",
    answer: [
      "Комиссию за посредничество при сдаче квартиры оплачивает исключительно собственник. Арендатор не платит комиссию агентству.",
    ],
  },
  {
    question: "Каков размер комиссии?",
    answer: [
      "Стандартная комиссия с НДС равна базовой арендной плате за один месяц. Её можно оплатить единовременно по тарифу Solo или 12 ежемесячными платежами без процентов по тарифу Split.",
    ],
  },
  {
    question: "Чем тариф Solo отличается от тарифа Split?",
    answer: [
      "В обоих тарифах предусмотрены один и тот же объём услуг и одинаковые дополнительные преимущества. Отличается только способ оплаты.",
    ],
  },
  {
    question: "Можно ли получить скидку при повторной сдаче квартиры?",
    answer: [
      "Да. Скидка доступна в обоих тарифах. Её размер зависит от будущих частей предыдущих графиков расчётов на дату фактической передачи квартиры новому арендатору и от условий договора с агентством.",
    ],
  },
  {
    question: "Можно ли подключить сопровождение после сдачи квартиры?",
    answer: [
      "Да. После подписания договора можно обсудить расширенное сопровождение, в том числе общение с арендатором, контроль платежей, мелкий ремонт, отчёты и напоминания по договору.",
    ],
  },
];

const primaryCtaClass = "inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";

function SectionCard({ section, index }: { section: ContentSection; index: number }) {
  return (
    <article className="rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">
          {index + 1}
        </div>
        {section.eyebrow ? <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">{section.eyebrow}</p> : null}
      </div>
      <h2 className="font-serif text-3xl text-white">{section.title}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-4 leading-relaxed text-neutral-200/90">
          {paragraph}
        </p>
      ))}
      {section.intro ? <p className="mt-5 font-semibold text-amber-100">{section.intro}</p> : null}
      {section.points ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.points.map((point) => (
            <li key={point} className="rounded-xl bg-[#0A2530] px-4 py-3 text-sm leading-relaxed text-neutral-100 ring-1 ring-white/10">
              • {section.eyebrow === "Договор и передача" && point === "подготовкой или согласованием договора аренды" ? (
                <>подготовкой или согласованием <a href="/ru/umowa-najmu" className="underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">договора аренды</a></>
              ) : point}
            </li>
          ))}
        </ul>
      ) : null}
      {section.closing ? <p className="mt-5 leading-relaxed text-neutral-200/90">{section.closing}</p> : null}
      {section.cta && section.ctaHref ? (
        <div className="mt-6">
          {section.ctaIntro ? <p className="mb-3 leading-relaxed text-neutral-200/90">{section.ctaIntro}</p> : null}
          <a href={section.ctaHref} className={secondaryCtaClass}>
            {section.cta}
          </a>
        </div>
      ) : null}
    </article>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl locale="ru" />
      <main className="mx-auto max-w-6xl space-y-20 px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,193,7,0.12),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.08),transparent_35%)]" />
          <div className="max-w-4xl space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">Поддержка собственников в Варшаве</p>
            <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
              Сдайте квартиру в Варшаве безопасно, выгодно и без лишней суеты
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-neutral-200/90">
              SERPAKOWSKI Nieruchomości помогает собственникам сдать квартиру. Мы оцениваем стоимость аренды, готовим объявление, находим и проверяем арендатора, согласовываем договор и помогаем спокойно передать квартиру.
            </p>
            <p className="max-w-3xl leading-relaxed text-neutral-200/85">
              Мы берём на себя организацию процесса, чтобы собственник не тратил время на случайные заявки, повторяющиеся вопросы, показы, документы и рискованные решения.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#contact" className={primaryCtaClass}>
                Узнать, за сколько можно сдать квартиру
              </a>
              <a href="#contact" className={secondaryCtaClass}>
                Обсудить сдачу квартиры
              </a>
            </div>
          </div>
        </section>

        <section id="process" className="space-y-6 scroll-mt-24">
          {serviceSections.map((section, index) => (
            <SectionCard key={section.title} section={section} index={index} />
          ))}
        </section>

        <section className="rounded-3xl bg-[#0A2530] p-8 text-center ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-10">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">Следующий этап</p>
          <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">После сдачи квартиры</h2>
        </section>

        <section className="space-y-6">
          {afterRentalSections.map((section, index) => (
            <SectionCard key={section.title} section={section} index={index + serviceSections.length} />
          ))}
        </section>

        <section id="pricing" className="scroll-mt-24 rounded-3xl bg-[#123746] p-6 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">Формат сотрудничества</p>
          <h2 className="mt-4 font-serif text-3xl text-white">Одна услуга. Два способа оплаты.</h2>
          <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-neutral-200/90">
            <p>SERPAKOWSKI Nieruchomości предлагает комплексное посредничество при сдаче квартиры с двумя способами оплаты.</p>
            <p>Какой бы тариф вы ни выбрали, объём услуг, преимущества и стандарт обслуживания будут одинаковыми.</p>
            <p>Комиссию оплачивает исключительно собственник. Арендатор не платит комиссию агентству.</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {paymentModels.map((model) => (
              <article key={model.name} className="flex flex-col rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10 sm:p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">{model.eyebrow}</p>
                <h3 className="mt-3 font-serif text-2xl text-white">{model.name}</h3>
                <p className="mt-4 text-4xl font-semibold text-amber-200 sm:text-5xl">{model.amount}</p>
                <p className="mt-1 text-sm font-semibold text-amber-100">{model.frequency}</p>
                <p className="mt-4 leading-relaxed text-neutral-200/90">{model.description}</p>
                <ul className="mb-6 mt-4 space-y-2 text-sm leading-relaxed text-neutral-100">
                  {[model.paymentBenefit, ...sharedPaymentBenefits].map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <span aria-hidden="true" className="text-amber-200">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <a href={model.href} className={`mt-auto self-start ${primaryCtaClass}`}>
                  {model.cta}
                </a>
              </article>
            ))}
          </div>
          <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-neutral-200/90">
            <p>Общая стандартная комиссия с НДС в обоих тарифах равна базовой арендной плате за один месяц.</p>
            <p>* Около 8,33% базовой месячной арендной платы составляет один из 12 платежей.</p>
            <p>В обоих тарифах можно получить скидку при повторной сдаче той же квартиры. Подробные условия определяет договор с агентством.</p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">FAQ</p>
            <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">Часто задаваемые вопросы</h2>
          </div>
          <FaqAccordion items={faqItems} />
        </section>

        <section id="contact" className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-8 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-10">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(46,107,127,0.18),transparent_60%)]" />
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">Следующий шаг</p>
              <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">Хотите сдать квартиру безопасно и без лишней нагрузки?</h2>
              <p className="mt-4 max-w-md leading-relaxed text-neutral-200/90">
                Оставьте заявку - мы уточним детали о квартире, оценим ситуацию и предложим понятный план действий.
              </p>
              <p className="mt-5 text-xs leading-relaxed text-neutral-200/70">
                Отправляя форму, вы подтверждаете, что ознакомились с{" "}
                <a href="/ru/privacy" className="underline underline-offset-2 hover:text-white">
                  политикой конфиденциальности
                </a>
                .
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <HomeContactForm
                language="ru"
                sourcePage="/ru/landlord"
                namePlaceholder="Имя"
                phonePlaceholder="Телефон"
                messagePlaceholder="Кратко опишите задачу, укажите район и сроки сдачи квартиры"
                submitLabel="Отправить"
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooterPl locale="ru" />
    </div>
  );
}
