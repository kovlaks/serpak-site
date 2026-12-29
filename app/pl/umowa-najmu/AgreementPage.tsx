import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { AgreementHeader } from "./AgreementHeader";
import { AgreementFaq, AgreementScope } from "./AgreementDisclosures";
import { AgreementCalculator } from "./AgreementCalculator";
import { agreementCopy, type AgreementLocale } from "./agreement-copy";
import { AgreementStructuredData } from "./agreement-seo";

const panel = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8";
const heading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 " + focus;
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10 " + focus;

const certificateCopy = {
  pl: { before: "Jeśli potrzebujesz dokumentu do wynajmu, możesz również zamówić ", label: "świadectwo charakterystyki energetycznej", after: " jako odrębną, płatną usługę." },
  ru: { before: "Если для аренды нужен документ, также можно заказать ", label: "сертификат энергоэффективности", after: " как отдельную платную услугу." },
  en: { before: "If you need one for the letting, you can also order an ", label: "Energy Performance Certificate", after: " as a separate paid service." },
};


export function AgreementPage({locale}: {locale: AgreementLocale}) {
  const t = agreementCopy[locale];
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const scopeId = locale === "en" ? "scope" : "zakres";
  const contactId = locale === "en" ? "contact" : "kontakt";
  return <div lang={locale} className={homeStyles.home}>
    <AgreementStructuredData locale={locale}/>
    <AgreementHeader locale={locale}/>
    <main className="mx-auto max-w-6xl space-y-10 px-4 pb-20 pt-24 sm:space-y-14 sm:px-6 sm:pt-28 lg:px-8">
      <section aria-labelledby="agreement-hero-title" className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
        <p className="text-xs uppercase tracking-[0.12em] text-amber-200/80">{t.hero.eyebrow}</p>
        <h1 id="agreement-hero-title" className="mt-3 font-serif text-3xl leading-tight text-white sm:text-5xl"><span className="block">{t.hero.name}</span>{" "}<span className="mt-2 block font-sans text-base font-medium leading-snug text-white/90 sm:text-lg">{t.hero.subtitle}</span></h1>
        <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-8">
          <div className="space-y-3">
            <p className="font-semibold text-amber-100">{t.hero.supporting}</p>
            <p className={body}>{t.hero.lead}</p>
            <div className="space-y-1"><p className="font-semibold leading-snug text-amber-100 sm:text-lg">{t.hero.price}</p><p className="text-sm text-neutral-200">{t.hero.helper}</p></div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href={`#${calculatorId}`} className={primary}>{t.hero.primary}</a><a href={`#${contactId}`} className={secondary}>{t.hero.secondary}</a></div>
          </div>
          <div className="min-w-0 space-y-3 rounded-2xl bg-[#0A2530]/70 p-4 ring-1 ring-amber-200/25 sm:p-5">
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-white">{t.hero.benefits.map(b => <li key={b}>{b}</li>)}</ul>
            <p className="text-sm leading-relaxed text-neutral-200">{t.hero.deadline}</p>
            <p className="border-t border-white/10 pt-3 text-sm leading-relaxed text-neutral-200">{t.hero.brokerage}</p>
          </div>
        </div>
      </section>
      <AgreementCalculator locale={locale} copy={t.calculator}/>
      <section aria-labelledby="agreement-receives-title" className={panel + " space-y-5"}>
        <h2 id="agreement-receives-title" className={heading}>{t.receives.heading}</h2>
        <ul className={"list-disc space-y-2 pl-5 " + body}>{t.receives.items.map(item => <li key={item}>{item}</li>)}</ul>
        <p className={body}>{t.receives.note}</p>
        <h3 id="agreement-comparison-title" className="font-serif text-2xl leading-tight text-white sm:text-3xl">{t.comparison.heading}</h3>
        <p className={body}>{t.comparison.intro}</p>
        {/* On small viewports, display each comparison row as a self-labeling card.
            Keep explicit row and column semantics on the single table. */}
        <table role="table" aria-labelledby="agreement-comparison-title" className="block w-full table-fixed border-separate border-spacing-0 text-left text-sm sm:table">
          <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group"><tr role="row">{t.comparison.columns.map((col,i) => <th id={`agreement-comparison-col-${i}`} key={col} role="columnheader" scope="col" className={`p-3 text-amber-100 ${i === 0 ? "w-1/4" : ""}`}>{col}</th>)}</tr></thead>
          <tbody role="rowgroup" className="block space-y-3 sm:table-row-group sm:space-y-0">{t.comparison.rows.map(([label, generic, tailored],row) => <tr key={label} role="row" className="block rounded-xl bg-[#0A2530]/60 p-3 sm:table-row sm:bg-transparent sm:p-0">
            <th id={`agreement-comparison-row-${row}`} role="rowheader" scope="row" className="block pb-2 font-semibold text-white sm:table-cell sm:border-t sm:border-white/10 sm:p-3">{label}</th>
            {[generic,tailored].map((value,index) => <td headers={`agreement-comparison-row-${row} agreement-comparison-col-${index+1}`} key={index} role="cell" className="block py-1 leading-relaxed text-neutral-200 sm:table-cell sm:border-t sm:border-white/10 sm:p-3"><span aria-hidden="true" className="block font-semibold text-amber-100 sm:hidden">{t.comparison.columns[index+1]}</span>{value}</td>)}
          </tr>)}</tbody>
        </table>
      </section>
      <AgreementScope copy={t.scope} sectionId={scopeId}/>
      <section aria-labelledby="agreement-tenancy-title" className={panel + " space-y-4"}>
        <h2 id="agreement-tenancy-title" className={heading}>{t.tenancy.heading}</h2>
        <p className={body}>{t.tenancy.ordinary}</p><p className={body}>{t.tenancy.occasional}</p><p className={body}>{t.tenancy.legal}</p>
        <p className={body}>{certificateCopy[locale].before}<a className={"font-semibold text-amber-100 underline underline-offset-4 hover:text-white " + focus} href={`/${locale}/swiadectwo-energetyczne`}>{certificateCopy[locale].label}</a>{certificateCopy[locale].after}</p>
      </section>
      <section aria-labelledby="agreement-brokerage-title" className="space-y-4 sm:space-y-5">
        <h2 id="agreement-brokerage-title" className={heading}>{t.brokerage.heading}</h2>
        <div className="grid gap-4 md:grid-cols-2">{([[t.brokerage.standalone,t.brokerage.standaloneItems],[t.brokerage.full,t.brokerage.fullItems]] as const).map(([title,items]) => <article key={title} className={panel}><h3 className="font-serif text-2xl leading-tight text-amber-100">{title}</h3><ul className={"mt-3 list-disc space-y-2 pl-5 " + body}>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
        <p className={body}>{t.brokerage.summary}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">{["landlord","najem-solo","najem-split"].map((path,i) => <a key={path} href={`/${locale}/${path}`} className={"inline-flex min-h-11 items-center font-semibold text-amber-100 underline underline-offset-4 " + focus}>{t.brokerage.links[i]}</a>)}</div>
        <p className={body}>{t.brokerage.separate}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1"><CommercialLink locale={locale} target="asystent-najmu"/><CommercialLink locale={locale}/></div>
      </section>
      <section aria-labelledby="agreement-process-title" className="space-y-4 sm:space-y-5">
        <h2 id="agreement-process-title" className={heading}>{t.process.heading}</h2>
        <ol className="grid gap-4 md:grid-cols-2">{t.process.steps.map(([title,text],i) => <li key={title} className={panel}><div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100">{String(i+1).padStart(2,"0")}</span><h3 className="min-w-0 self-center font-serif text-xl leading-tight text-white sm:text-2xl">{title}</h3></div><p className={"mt-3 " + body}>{text}</p></li>)}</ol>
      </section>
      <AgreementFaq faq={t.faq} heading={t.faqHeading}/>
      <section id={contactId} tabIndex={-1} aria-labelledby="agreement-contact-title" className="scroll-mt-24 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 ring-1 ring-white/10 sm:p-10">
        <h2 id="agreement-contact-title" className={heading}>{t.contact.heading}</h2><p className={"mt-4 max-w-4xl " + body}>{t.contact.text}</p><p className={"mt-3 " + body}>{t.contact.remote} {t.contact.languages}</p>
        <a className={"mt-5 " + primary} href={`/${locale}/landlord#contact`}>{t.contact.cta}</a><p className="mt-4 text-sm leading-relaxed text-neutral-200">{t.contact.helper}</p><p className="mt-2 text-sm leading-relaxed text-neutral-200">{t.contact.boundary}</p>
      </section>
    </main>
    {locale === "en" ? <SiteFooterEn/> : locale === "ru" ? <SiteFooterPl locale="ru"/> : <SiteFooterPl/>}
  </div>;
}
