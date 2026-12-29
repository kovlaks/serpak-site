import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { FloorPlanHeader } from "./FloorPlanHeader";
import { FloorPlanFaq, FloorPlanScope } from "./FloorPlanDisclosures";
import { FloorPlanCalculator } from "./FloorPlanCalculator";
import { FloorPlanExample } from "./FloorPlanExample";
import { floorPlanCopy } from "./floor-plan-copy";
import { type FloorPlanLocale } from "./floor-plan-pricing";
import { FloorPlanStructuredData } from "./floor-plan-seo";

const panel = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8";
const heading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 " + focus;
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10 " + focus;
const linkClass = "inline-flex min-h-11 items-center font-semibold text-amber-100 underline underline-offset-4 " + focus;

export function FloorPlanPage({locale}: {locale: FloorPlanLocale}) {
  const t = floorPlanCopy[locale];
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const exampleId = locale === "en" ? "example" : "przyklad";
  const scopeId = locale === "en" ? "scope" : "zakres";
  const contactId = locale === "en" ? "contact" : "kontakt";
  return <div lang={locale} className={homeStyles.home}>
    <FloorPlanStructuredData locale={locale}/>
    <FloorPlanHeader locale={locale}/>
    <main className="mx-auto grid max-w-6xl items-start gap-8 px-4 pb-20 pt-20 min-[375px]:pt-24 sm:gap-12 sm:px-6 sm:pt-28 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-6 lg:px-8">
      <section aria-labelledby="floor-plan-hero-title" className="min-w-0 self-stretch rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-4 min-[375px]:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-8 lg:flex lg:flex-col lg:justify-center lg:p-10">
        <p className="text-xs uppercase tracking-[0.12em] text-amber-200/80">{t.hero.eyebrow}</p>
        <h1 id="floor-plan-hero-title" className="mt-3 font-serif text-3xl leading-tight text-white sm:text-5xl">{t.hero.name}</h1>
        <p className="mt-3 font-serif text-xl leading-snug text-white sm:text-2xl">{t.hero.subtitle}</p>
        <p className={"mt-3 " + body}>{t.hero.lead}</p>
        <p className="mt-4 text-xl font-semibold text-amber-100 sm:text-2xl">{t.hero.price}</p>
        <p className="mt-1 text-sm leading-relaxed text-neutral-200">{t.hero.included}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href={`#${calculatorId}`} className={primary}>{t.hero.primary}</a><a href={`#${exampleId}`} className={secondary}>{t.hero.secondary}</a></div>
        <p className="mt-3 text-sm leading-relaxed text-neutral-200">{t.hero.independent}</p>
        <p className="mt-4 border-t border-white/10 pt-3 text-sm leading-relaxed text-neutral-200">{t.hero.brokerage}</p>
      </section>
      <FloorPlanExample locale={locale} copy={t.example}/>
      <FloorPlanCalculator locale={locale} copy={t.calculator}/>
      <FloorPlanScope copy={t.scope} sectionId={scopeId}/>
      <section aria-labelledby="floor-plan-process-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="floor-plan-process-title" className={heading}>{t.process.heading}</h2>
        <ol className="grid gap-4 md:grid-cols-2">{t.process.steps.map(([title,text],i) => <li key={title} className={panel}><div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100">{String(i+1).padStart(2,"0")}</span><h3 className="min-w-0 self-center font-serif text-xl leading-tight text-white sm:text-2xl">{title}</h3></div><p className={"mt-3 " + body}>{text}</p></li>)}</ol>
        <p className={"max-w-3xl " + body}>{t.process.remote}</p>
      </section>
      <section aria-labelledby="floor-plan-comparison-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="floor-plan-comparison-title" className={heading}>{t.comparison.heading}</h2>
        <div className="grid gap-4 md:grid-cols-3">{t.comparison.items.map(([title,text],i)=><article key={title} className={panel}><h3 className="font-serif text-2xl leading-tight text-amber-100">{title}</h3><p className={"mt-3 " + body}>{text}</p>{i===2 && <a className={"mt-3 " + linkClass} href={`/${locale}/spacer-3d`}>{t.comparison.tour}</a>}</article>)}</div>
        <div className={panel + " space-y-3"}><h3 className="font-serif text-2xl text-white">{t.comparison.brokerageTitle}</h3><p className={body}>{t.comparison.brokerage}</p><p className={body}>{t.comparison.agency}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">{["landlord","najem-solo","najem-split"].map((path,i) => <a key={path} href={`/${locale}/${path}`} className={linkClass}>{t.comparison.links[i]}</a>)}<CommercialLink locale={locale}/></div>
        </div>
      </section>
      <FloorPlanFaq faq={t.faq} heading={t.faqHeading}/>
      <section id={contactId} tabIndex={-1} aria-labelledby="floor-plan-contact-title" className="scroll-mt-24 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 ring-1 ring-white/10 sm:p-10 lg:col-span-2">
        <h2 id="floor-plan-contact-title" className={heading}>{t.contact.heading}</h2><p className={"mt-4 max-w-4xl " + body}>{t.contact.text}</p><p className={"mt-3 " + body}>{t.contact.independent}</p><p className={"mt-3 " + body}>{t.contact.languages}</p>
        <a className={"mt-5 " + primary} href={`/${locale}/landlord#contact`}>{t.contact.cta}</a><p className="mt-4 text-sm leading-relaxed text-neutral-200">{t.contact.helper}</p><p className="mt-2 text-sm leading-relaxed text-neutral-200">{t.contact.boundary}</p>
      </section>
    </main>
    {locale === "en" ? <SiteFooterEn/> : locale === "ru" ? <SiteFooterPl locale="ru"/> : <SiteFooterPl/>}
  </div>;
}
