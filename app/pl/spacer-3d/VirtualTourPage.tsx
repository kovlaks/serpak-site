import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { VirtualTourHeader } from "./VirtualTourHeader";
import { VirtualTourFaq } from "./VirtualTourFaq";
import { VirtualTourCalculator } from "./VirtualTourCalculator";
import { TourIllustration } from "./TourIllustration";
import { virtualTourCopy } from "./virtual-tour-copy";
import type { VirtualTourLocale } from "./virtual-tour-pricing";
import { VirtualTourStructuredData } from "./virtual-tour-seo";

const panel = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8";
const heading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 " + focus;
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10 " + focus;
const linkClass = "inline-flex min-h-11 items-center font-semibold text-amber-100 underline underline-offset-4 " + focus;

export function VirtualTourPage({ locale }: { locale: VirtualTourLocale }) {
  const t = virtualTourCopy[locale];
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const detailsId = locale === "en" ? "details" : "szczegoly";
  const contactId = locale === "en" ? "contact" : "kontakt";
  return <div lang={locale} className={homeStyles.home}>
    <VirtualTourStructuredData locale={locale}/>
    <VirtualTourHeader locale={locale}/>
    <main className="mx-auto grid max-w-6xl items-start gap-8 px-4 pb-20 pt-20 min-[375px]:pt-24 sm:gap-12 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:gap-x-6 lg:px-8">
      <section aria-labelledby="virtual-tour-hero-title" className="min-w-0 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-4 min-[375px]:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-8 lg:col-span-2 lg:p-10">
        <p className="text-xs uppercase tracking-[0.12em] text-amber-200/80">{t.hero.eyebrow}</p>
        <h1 id="virtual-tour-hero-title" className="mt-3 max-w-4xl font-serif text-[1.65rem] leading-tight text-white min-[375px]:text-3xl sm:text-5xl">{t.hero.name}</h1>
        <p className="mt-3 font-serif text-lg leading-snug text-white sm:text-2xl">{t.hero.subtitle}</p>
        <p className={"mt-3 max-w-3xl " + body}>{t.hero.lead}</p>
        <p className="mt-4 text-xl font-semibold text-amber-100 sm:text-2xl">{t.hero.price}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href={`#${calculatorId}`} className={primary}>{t.hero.primary}</a><a href={`#${detailsId}`} className={secondary}>{t.hero.secondary}</a></div>
      </section>
      <VirtualTourCalculator locale={locale} copy={t.calculator}/>
      <section id={detailsId} tabIndex={-1} aria-labelledby="virtual-tour-details-title" className="scroll-mt-24 space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-details-title" className={heading}>{t.details.heading}</h2>
        <div className="grid items-center gap-5 lg:grid-cols-2">
          <div className={panel + " space-y-3"}><p className={body}>{t.details.text}</p><p className={body}>{t.details.boundary}</p></div>
          <TourIllustration copy={t.details.illustration}/>
        </div>
      </section>
      <section aria-labelledby="virtual-tour-scope-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-scope-title" className={heading}>{t.scope.heading}</h2>
        <div className="grid gap-4 md:grid-cols-3">{t.scope.items.map(([title,text]) => <article key={title} className={panel}><h3 className="font-serif text-xl leading-tight text-white sm:text-2xl">{title}</h3><p className={"mt-3 " + body}>{text}</p></article>)}</div>
      </section>
      <section aria-labelledby="virtual-tour-process-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-process-title" className={heading}>{t.process.heading}</h2>
        <ol className="grid gap-4 md:grid-cols-2">{t.process.steps.map(([title,text],i) => <li key={title} className={panel}><div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100">{String(i+1).padStart(2,"0")}</span><h3 className="min-w-0 self-center font-serif text-xl leading-tight text-white sm:text-2xl">{title}</h3></div><p className={"mt-3 " + body}>{text}</p></li>)}</ol>
        <p className={"max-w-3xl " + body}>{t.process.remote}</p>
      </section>
      <section aria-labelledby="virtual-tour-prep-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-prep-title" className={heading}>{t.preparation.heading}</h2>
        <ul className={panel + " grid list-disc gap-x-8 gap-y-3 pl-10 leading-relaxed text-neutral-200/90 marker:text-amber-300 sm:pl-12 md:grid-cols-2"}>{t.preparation.items.map(text => <li key={text}>{text}</li>)}</ul>
      </section>
      <section aria-labelledby="virtual-tour-access-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-access-title" className={heading}>{t.access.heading}</h2>
        <div className={panel + " space-y-3"}><p className={body}>{t.access.text}</p><p className={body}>{t.access.portals}</p></div>
      </section>
      <section aria-labelledby="virtual-tour-comparison-title" className="space-y-4 sm:space-y-5 lg:col-span-2">
        <h2 id="virtual-tour-comparison-title" className={heading}>{t.comparison.heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{t.comparison.items.map(([title,text],i) => <article key={title} className={panel}><h3 className="font-serif text-xl leading-tight text-amber-100 sm:text-2xl">{title}</h3><p className={"mt-3 " + body}>{text}</p>{i===2 && <a className={"mt-3 " + linkClass} href={`/${locale}/rzut-mieszkania`}>{t.comparison.floor}</a>}</article>)}</div>
        <div className={panel + " space-y-3"}><h3 className="font-serif text-2xl text-white">{t.comparison.brokerageTitle}</h3><p className={body}>{t.comparison.brokerage}</p><p className={body}>{t.comparison.agency}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">{["landlord","najem-solo","najem-split"].map((path,i) => <a key={path} href={`/${locale}/${path}`} className={linkClass}>{t.comparison.links[i]}</a>)}<CommercialLink locale={locale}/></div>
        </div>
      </section>
      <VirtualTourFaq faq={t.faq} heading={t.faqHeading}/>
      <section id={contactId} tabIndex={-1} aria-labelledby="virtual-tour-contact-title" className="scroll-mt-24 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 ring-1 ring-white/10 sm:p-10 lg:col-span-2">
        <h2 id="virtual-tour-contact-title" className={heading}>{t.contact.heading}</h2><p className={"mt-4 max-w-4xl " + body}>{t.contact.text}</p><p className={"mt-3 " + body}>{t.contact.callback}</p><p className={"mt-3 " + body}>{t.contact.languages}</p>
        <a className={"mt-5 " + primary} href={`/${locale}#contact`}>{t.contact.cta}</a><p className="mt-4 text-sm leading-relaxed text-neutral-200">{t.contact.boundary}</p>
      </section>
    </main>
    {locale === "en" ? <SiteFooterEn/> : locale === "ru" ? <SiteFooterPl locale="ru"/> : <SiteFooterPl/>}
  </div>;
}
