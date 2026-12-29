import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { EpcHeader } from "./EpcHeader";
import { EpcFaq } from "./EpcFaq";
import { EpcExamples } from "./EpcExamples";
import { EpcStructuredData } from "./epc-seo";
import { epcCopy } from "./epc-copy";
import { EPC_PRICES, formatPrice, type EpcLocale } from "./epc-pricing";

const panel = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8";
const heading = "break-words font-serif text-[1.65rem] leading-tight text-white min-[375px]:text-3xl sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 " + focus;
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10 " + focus;
const linkClass = "inline-flex min-h-11 items-center font-semibold text-amber-100 underline underline-offset-4 " + focus;
const listClass = "list-disc space-y-2 pl-5 marker:text-amber-300 " + body;
const heroTerms = {
  pl: { vat: "z VAT", flat: "za mieszkanie", house: "za dom jednorodzinny", details: "Warunki realizacji" },
  ru: { vat: "с НДС", flat: "за квартиру", house: "за частный дом", details: "Условия оформления" },
  en: { vat: "including VAT", flat: "for a flat", house: "for a single-family house", details: "Preparation conditions" },
};

export function EpcPage({ locale }: { locale: EpcLocale }) {
  const t = epcCopy[locale];
  const h = heroTerms[locale];
  const price = (amount: number) => formatPrice(amount, locale);
  return (
    <div lang={locale} className={homeStyles.home}>
      <EpcStructuredData locale={locale}/>
      <EpcHeader locale={locale}/>
      <main className="mx-auto grid max-w-6xl min-w-0 grid-cols-1 gap-8 px-4 pb-20 pt-20 min-[375px]:pt-24 sm:gap-12 sm:px-6 sm:pt-28 lg:px-8">
        <section aria-labelledby="epc-hero-title" className="min-w-0 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-4 min-[375px]:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-8 lg:p-10">
          <h1 id="epc-hero-title" className="max-w-4xl font-serif text-[1.65rem] leading-tight text-white min-[375px]:text-3xl sm:text-5xl">{t.hero.title}</h1>
          <p className={"mt-3 max-w-3xl " + body}>{t.hero.lead}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-base text-white sm:text-lg">
            {EPC_PRICES.map(item => <p key={item.type}><strong className="whitespace-nowrap text-xl text-amber-100 sm:text-2xl">{price(item.total)}</strong> {h.vat} {h[item.type]}</p>)}
          </div>
          <p className="mt-3 font-semibold text-white">{t.hero.timing}</p>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-neutral-200">{t.hero.timingNote} <a href="#epc-delivery" className="font-semibold text-amber-100 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">{h.details}</a></p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#epc-contact" className={primary}>{t.hero.primary}</a>
            <a href="#epc-process" className={secondary}>{t.hero.secondary}</a>
          </div>
        </section>

        <section aria-labelledby="epc-intro-title" className="space-y-4">
          <h2 id="epc-intro-title" className={heading}>{t.intro.heading}</h2>
          <p className={"max-w-4xl " + body}>{t.intro.text}</p>
        </section>

        <div className="grid items-start gap-4 md:grid-cols-2 sm:gap-5">
          <section aria-labelledby="epc-required-title" className={panel + " space-y-4"}>
            <h2 id="epc-required-title" className="font-serif text-2xl leading-tight text-white sm:text-3xl">{t.required.heading}</h2>
            <p className={body}>{t.required.text}</p>
            <ul className={listClass}>{t.required.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          <section aria-labelledby="epc-exceptions-title" className={panel + " space-y-4"}>
            <h2 id="epc-exceptions-title" className="font-serif text-2xl leading-tight text-white sm:text-3xl">{t.exceptions.heading}</h2>
            <p className={body}>{t.exceptions.text}</p>
            <ul className={listClass}>{t.exceptions.items.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="rounded-xl bg-[#0A2530] p-3 font-medium leading-relaxed text-amber-100">{t.exceptions.smallFlat}</p>
          </section>
        </div>

        <div className="space-y-4">
          <EpcExamples locale={locale}/>
          <dl className={panel + " grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3"}>
            {t.intro.indicators.map(indicator => <div key={indicator.title} className="min-w-0"><dt className="font-semibold text-amber-100">{indicator.title}</dt><dd className={"mt-1 text-sm " + body}>{indicator.text}</dd></div>)}
          </dl>
        </div>

        <section aria-labelledby="epc-information-title" className="space-y-4">
          <h2 id="epc-information-title" className={heading}>{t.information.heading}</h2>
          <div className={panel + " space-y-4"}>
            <p className={body}>{t.information.text}</p>
            <ul className={listClass + " grid gap-x-8 sm:grid-cols-2"}>{t.information.items.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="text-sm leading-relaxed text-neutral-200">{t.information.note}</p>
          </div>
        </section>

        <section id="epc-process" tabIndex={-1} aria-labelledby="epc-process-title" className="scroll-mt-24 space-y-4">
          <h2 id="epc-process-title" className={heading}>{t.workflow.heading}</h2>
          <ol className="grid gap-3 md:grid-cols-2">
            {t.workflow.steps.map((item,index) => <li key={item.title} className={panel}><div className="flex items-start gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100">{String(index+1).padStart(2,"0")}</span><div className="min-w-0"><h3 className="font-serif text-xl leading-tight text-white">{item.title}</h3><p className={"mt-2 text-sm " + body}>{item.text}</p></div></div></li>)}
          </ol>
        </section>

        <section id="epc-pricing" tabIndex={-1} aria-labelledby="epc-pricing-title" className="scroll-mt-24 space-y-4">
          <h2 id="epc-pricing-title" className={heading}>{t.pricing.heading}</h2>
          <div className={panel + " space-y-4"}>
            <table role="table" aria-labelledby="epc-pricing-title" className="block w-full text-left sm:table">
              <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group"><tr role="row">{[t.pricing.property,t.pricing.price,t.pricing.advance,t.pricing.balance].map(label => <th role="columnheader" scope="col" key={label} className="p-3 text-sm text-neutral-200">{label}</th>)}</tr></thead>
              <tbody role="rowgroup" className="block space-y-3 sm:table-row-group sm:space-y-0">
                {EPC_PRICES.map(item => <tr role="row" key={item.type} className="grid grid-cols-3 gap-2 rounded-2xl bg-[#0A2530] p-3 sm:table-row sm:rounded-none sm:p-0">
                  <th role="rowheader" scope="row" className="col-span-3 min-w-0 font-semibold text-white sm:p-4">{t.pricing[item.type]}</th>
                  {([[t.pricing.price,item.total],[t.pricing.advance,item.advance],[t.pricing.balance,item.balance]] as const).map(([label,amount],i) => <td role="cell" key={label} className="min-w-0 sm:p-4"><span aria-hidden="true" className="mb-1 block break-words text-xs leading-tight text-neutral-200 sm:hidden">{label}</span><strong className={`whitespace-nowrap tabular-nums text-sm sm:text-base ${i===0 ? "text-amber-100" : "text-white"}`}>{price(amount)}</strong></td>)}
                </tr>)}
              </tbody>
            </table>
            <p className={body}>{t.pricing.nonstandard}</p>
            <p className={body}>{t.pricing.payment}</p>
            <CommercialLink locale={locale}/>
            <h3 className="font-serif text-xl text-white sm:text-2xl">{t.pricing.includesHeading}</h3>
            <ul className={listClass}>{t.pricing.includes.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="border-t border-white/10 pt-4 whitespace-pre-line text-sm leading-relaxed text-neutral-200">{t.pricing.cancellation}</p>
          </div>
        </section>

        <section id="epc-delivery" tabIndex={-1} aria-labelledby="epc-delivery-title" className="scroll-mt-24 space-y-4">
          <h2 id="epc-delivery-title" className={heading}>{t.delivery.heading}</h2>
          <div className={panel + " space-y-3"}><p className={body}>{t.delivery.text}</p><p className={body}>{t.delivery.validity}</p><p className={body}>{t.delivery.paper}</p></div>
        </section>

        <section aria-labelledby="epc-verification-title" className="space-y-4">
          <h2 id="epc-verification-title" className={heading}>{t.verification.heading}</h2>
          <div className={panel + " space-y-3"}>
            <p className={body}>{t.verification.text}</p><p className={body}>{t.verification.certificateNumber}</p><p className={body}>{t.verification.specialistNumber}</p>
            <a href="#epc-sources" className={linkClass}>{t.sources.heading}</a>
          </div>
        </section>

        <section aria-labelledby="epc-responsibility-title" className="space-y-4">
          <h2 id="epc-responsibility-title" className={heading}>{t.responsibility.heading}</h2>
          <div className={panel + " space-y-3"}><p className={body}>{t.responsibility.text}</p><ul className={listClass}>{t.responsibility.items.map(item => <li key={item}>{item}</li>)}</ul></div>
        </section>

        <section aria-labelledby="epc-nationwide-title" className={panel + " space-y-3"}>
          <h2 id="epc-nationwide-title" className={heading}>{t.nationwide.heading}</h2><p className={body}>{t.nationwide.text}</p>
        </section>

        <section aria-labelledby="epc-related-title" className="space-y-4">
          <h2 id="epc-related-title" className={heading}>{t.related.heading}</h2><p className={body}>{t.related.text}</p>
          <div className="grid gap-3 sm:grid-cols-2">{t.related.links.map(item => <article key={item.path} className={panel}><h3 className="font-serif text-xl text-white"><a className={linkClass} href={`/${locale}/${item.path.replace(/^\//,"")}`}>{item.label}</a></h3><p className={"mt-2 text-sm " + body}>{item.text}</p></article>)}</div>
          <div className="rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10"><p className={body}>{t.related.brokerage}</p><div className="mt-2 flex flex-wrap gap-x-5 gap-y-1"><a className={linkClass} href={`/${locale}/landlord`}>{t.related.brokerageLabel}</a><a className={linkClass} href={`/${locale}/najem-split`}>{t.related.splitLabel}</a></div></div>
        </section>

        <section id="epc-sources" tabIndex={-1} aria-labelledby="epc-sources-title" className="scroll-mt-24 space-y-4">
          <h2 id="epc-sources-title" className={heading}>{t.sources.heading}</h2>
          <div className={panel + " space-y-3"}><p className={body}>{t.sources.text}</p><ul className="space-y-1">{t.sources.links.map(item => <li key={item.url}><a href={item.url} className={linkClass}>{item.label}</a></li>)}</ul></div>
        </section>

        <EpcFaq heading={t.faq.heading} items={t.faq.items}/>

        <section id="epc-contact" tabIndex={-1} aria-labelledby="epc-contact-title" className="scroll-mt-24 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 ring-1 ring-white/10 sm:p-10">
          <h2 id="epc-contact-title" className={heading}>{t.contact.heading}</h2><p className={"mt-4 max-w-4xl " + body}>{t.contact.text}</p>
          <a className={"mt-5 " + primary} href={`/${locale}#contact`}>{t.contact.cta}</a>
        </section>
      </main>
      {locale === "en" ? <SiteFooterEn/> : locale === "ru" ? <SiteFooterPl locale="ru"/> : <SiteFooterPl/>}
    </div>
  );
}
