import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { AssistanceHeader } from "./AssistanceHeader";
import { AssistanceFaq, AssistanceScope } from "./AssistanceDisclosures";
import SubscriptionCalculator from "./SubscriptionCalculator";
import { assistanceCopy, type AssistanceLocale } from "./assistance-copy";
import { AssistanceStructuredData } from "./assistance-seo";

const card = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8";
const sectionHeading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const link = "inline-flex min-h-11 w-fit items-center font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-amber-300";
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10";

export function AssistancePage({ locale }: { locale: AssistanceLocale }) {
  const text = assistanceCopy[locale];
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const scopeId = locale === "en" ? "scope" : "zakres";
  const contactId = locale === "en" ? "contact" : "kontakt";

  return (
    <div lang={locale} className={homeStyles.home}>
      <AssistanceStructuredData locale={locale} />
      <AssistanceHeader locale={locale} />
      <main className="mx-auto max-w-6xl space-y-10 px-4 pb-20 pt-24 sm:space-y-14 sm:px-6 sm:pt-28 lg:px-8">
        <section aria-labelledby="assistance-hero-title" className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.12em] text-amber-200/80">{text.hero.eyebrow}</p>
            <h1 id="assistance-hero-title" className="font-serif text-4xl leading-tight text-white sm:text-5xl">
              <span className="block">{text.hero.name}</span>{" "}
              <span className="mt-2 block font-sans text-base font-medium leading-snug text-white/90 sm:text-lg">{text.hero.subtitle}</span>
            </h1>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-8">
              <div className="space-y-4 lg:row-span-2">
                <p className={`text-base sm:text-lg ${body}`}>{text.hero.lead}</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={`#${contactId}`} className={primary}>{text.hero.primary}</a>
                  <a href={`#${calculatorId}`} className={secondary}>{text.hero.secondary}</a>
                </div>
                <a className={`${link} text-sm`} href={`#${scopeId}`}>{text.hero.scopeLink}</a>
              </div>
              <div className="min-w-0 space-y-2 rounded-2xl bg-[#0A2530]/70 p-4 ring-1 ring-amber-200/25 sm:p-5">
                <p className="text-lg font-semibold leading-snug text-amber-100">{text.hero.price}</p>
                <p className="text-sm leading-relaxed text-neutral-200/90">{text.optional}</p>
                <p className="border-t border-white/10 pt-2 text-sm leading-relaxed text-neutral-200/90">{text.cancellation}</p>
              </div>
            </div>
          </div>
        </section>

        <SubscriptionCalculator locale={locale} text={{ calculator: text.calculator, optional: text.optional, cancellation: text.cancellation }} />

        <AssistanceScope copy={text.scope} sectionId={scopeId} />

        <section aria-labelledby="assistance-control-title" className={`${card} space-y-4`}>
          <h2 id="assistance-control-title" className={sectionHeading}>{text.control.heading}</h2>
          <div className={`max-w-4xl space-y-3 ${body}`}>{text.control.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>

        <section aria-labelledby="assistance-support-title" className="space-y-4 sm:space-y-5">
          <h2 id="assistance-support-title" className={sectionHeading}>{text.support.heading}</h2>
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {text.support.items.map((item, index) => (
              <article key={item.title} className={`${card} ${index === 2 ? "ring-amber-200/30" : ""}`}>
                <h3 className="font-serif text-2xl leading-tight text-amber-100">{item.title}</h3>
                <p className={`mt-3 ${body}`}>{item.summary}</p>
                {item.links && <div className="mt-2 flex flex-wrap gap-x-4">{item.links.map(itemLink => <a key={itemLink.href} href={itemLink.href} className={`${link} text-sm`}>{itemLink.label}</a>)}</div>}
              </article>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1"><CommercialLink locale={locale} target="landlord"/><CommercialLink locale={locale} target="umowa-najmu"/><CommercialLink locale={locale}/></div>
        </section>

        <section aria-labelledby="assistance-start-title" className="space-y-4 sm:space-y-5">
          <h2 id="assistance-start-title" className={sectionHeading}>{text.start.heading}</h2>
          <p className={`max-w-4xl ${body}`}>{text.start.ownTenant}</p>
          <ol className="grid gap-3 md:grid-cols-3">
            {text.start.steps.map((step, index) => (
              <li key={step} className="flex min-w-0 items-start gap-3 rounded-2xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-5">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100">{index + 1}</span>
                <p className={body}>{step}</p>
              </li>
            ))}
          </ol>
          <div className={`max-w-4xl space-y-3 ${body}`}><p>{text.start.terms}</p><p>{text.start.remote}</p></div>
        </section>

        <AssistanceFaq faq={text.faq} heading={text.faqHeading} />

        <section id={contactId} tabIndex={-1} aria-labelledby="assistance-contact-title" className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
          <h2 id="assistance-contact-title" className={sectionHeading}>{text.contact.heading}</h2>
          <p className={`mt-4 max-w-4xl ${body}`}>{text.contact.text}</p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-200">{text.contact.languages}</p>
          <a className={`mt-5 ${primary}`} href={`/${locale}/landlord#contact`}>{text.contact.cta}</a>
          <p className="mt-4 text-sm leading-relaxed text-neutral-200/90">{text.contact.helper}</p>
        </section>
      </main>
      {locale === "en" ? <SiteFooterEn /> : locale === "ru" ? <SiteFooterPl locale="ru" /> : <SiteFooterPl />}
    </div>
  );
}
