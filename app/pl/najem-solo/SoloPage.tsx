import { CommercialLink } from "../../../components/layout/CommercialLink";
import { SoloHeader } from "../../../components/layout/SoloHeader";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import { LandlordDetails } from "../landlord/LandlordDisclosures";
import homeStyles from "../home.module.css";
import { SoloFinancialProvider, SoloCommission, SoloRelettingCalculator, SoloAssistanceExample } from "./SoloFinancial";
import { SplitStages } from "../najem-split/SplitDisclosures";
import { SoloFaq } from "./SoloFaq";
import { soloCopy } from "./solo-copy";
import { SoloStructuredData } from "./solo-seo";

type Locale = keyof typeof soloCopy;
const card = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8";
const sectionHeading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const body = "leading-relaxed text-neutral-200/90";
const link = "inline-flex min-h-11 w-fit items-center font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white";
const primary = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-amber-300";
const secondary = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/10";

export function SoloPage({ locale }: { locale: Locale }) {
  const text = soloCopy[locale];
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const contactId = locale === "en" ? "contact" : "kontakt";
  const supportPaths = [null, `/${locale}#podglad-strefy-najmu`, `/${locale}/asystent-najmu`, null];

  return (
    <div lang={locale} className={homeStyles.home}>
      <SoloStructuredData locale={locale} />
      <SoloHeader locale={locale} />
      <SoloFinancialProvider locale={locale}>
        <main className="mx-auto max-w-6xl space-y-12 px-4 pb-20 pt-24 sm:space-y-16 sm:px-6 sm:pt-28 lg:px-8">
          <section className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-10">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">{text.hero.eyebrow}</p>
                <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
                  <span className="block">{text.hero.h1[0]}</span>{" "}
                  <span className="mt-2 block font-sans text-base font-medium leading-snug text-white/90 sm:text-lg">{text.hero.h1[1]}</span>
                </h1>
                <p className={`text-lg ${body}`}>{text.hero.lead}</p>
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                  <a href={`#${contactId}`} className={primary}>{text.hero.primary}</a>
                  <a href={`#${calculatorId}`} className={secondary}>{text.hero.secondary}</a>
                </div>
              </div>
              <div className="space-y-4 rounded-2xl bg-[#0A2530]/70 p-4 ring-1 ring-white/10 sm:p-6 lg:self-center">
                <p className="font-semibold leading-relaxed text-white">{text.hero.commission}</p>
                <ul className="space-y-3 text-sm font-medium leading-relaxed text-amber-100">
                  {text.hero.benefits.map(benefit => <li key={benefit} className="flex gap-2"><span className="shrink-0 text-amber-300" aria-hidden="true">✓</span><span>{benefit}</span></li>)}
                </ul>
              </div>
            </div>
          </section>

          <SoloCommission />

          <section className="space-y-4" aria-labelledby="solo-payment-title">
            <h2 id="solo-payment-title" className={sectionHeading}>{text.payment.heading}</h2>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <div className={card}>
                <div className={`space-y-3 ${body}`}>{text.payment.summary.map(p => <p key={p}>{p}</p>)}</div>
                <CommercialLink locale={locale}/>
                <LandlordDetails label={text.payment.detailsLabel} closeLabel={text.services.collapse}>
                  {text.payment.details.map(p => <p key={p}>{p}</p>)}
                  <a className={link} href={text.payment.splitLink.href}>{text.payment.splitLink.label}</a>
                </LandlordDetails>
              </div>
              <div className={card}>
                <h3 className="font-serif text-2xl leading-tight text-white sm:text-3xl">{text.payment.exclusiveHeading}</h3>
                <div className={`mt-3 space-y-3 ${body}`}>{text.payment.exclusiveSummary.map(p => <p key={p}>{p}</p>)}</div>
                <LandlordDetails label={text.payment.detailsLabel} closeLabel={text.services.collapse} context={text.payment.exclusiveHeading}>
                  {text.payment.exclusiveDetails.map(p => <p key={p}>{p}</p>)}
                </LandlordDetails>
              </div>
            </div>
          </section>

          <section id="rabat" tabIndex={-1} aria-labelledby="solo-discount-title" className="scroll-mt-28 space-y-5">
            <h2 id="solo-discount-title" className={sectionHeading}>{text.discount.heading}</h2>
            <p className={`max-w-4xl text-lg ${body}`}>{text.discount.intro}</p>
            <div className={`rounded-3xl bg-gradient-to-r from-[#0F3A4D] to-[#0A2530] p-5 ring-1 ring-amber-200/25 sm:p-8 ${body}`}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {text.discount.conditions.map(p => <li key={p} className="flex min-w-0 gap-2"><span className="shrink-0 text-amber-200" aria-hidden="true">•</span><span>{p}</span></li>)}
              </ul>
            </div>
            <SoloRelettingCalculator />
            <div className={card}>
              <LandlordDetails label={text.discount.detailsLabel} closeLabel={text.services.collapse}>
                {text.discount.details.map(p => <p key={p}>{p}</p>)}
                <a className={link} href={text.discount.splitLink.href}>{text.discount.splitLink.label}</a>
              </LandlordDetails>
            </div>
          </section>

          <SplitStages locale={locale} copy={text.services} />

          <section aria-labelledby="solo-support-title" className="space-y-5">
            <h2 id="solo-support-title" className={sectionHeading}>{text.support.heading}</h2>
            <div className="grid items-start gap-4 md:grid-cols-2">
              {text.support.items.map((service, index) => (
                <article key={service.title} className={card}>
                  <h3 className="font-serif text-2xl leading-tight text-amber-100 sm:text-3xl">{service.title}</h3>
                  <p className={`mt-3 ${body}`}>{service.summary}</p>
                  {index === 2 && <SoloAssistanceExample />}
                  {service.link && supportPaths[index] && <a className={`mt-3 ${link}`} href={supportPaths[index]!}>{service.link}</a>}
                  {service.details.length > 0 && <LandlordDetails label={text.services.expand} closeLabel={text.services.collapse} context={service.title}>
                    {service.details.map(p => <p key={p}>{p}</p>)}
                  </LandlordDetails>}
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="solo-standalone-title" className="space-y-5">
            <h2 id="solo-standalone-title" className={sectionHeading}>{text.standalone.heading}</h2>
            <p className={`max-w-4xl ${body}`}>{text.standalone.intro}</p>
            <p className={`max-w-4xl ${body}`}>{text.standalone.certificate.before}<a className="font-semibold text-amber-100 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300" href={`/${locale}/swiadectwo-energetyczne`}>{text.standalone.certificate.label}</a>{text.standalone.certificate.after}</p>
            <div className="grid items-start gap-4 lg:grid-cols-3 md:grid-cols-2">
              {text.standalone.items.map(service => (
                <article key={service.title} className={card}>
                  <h3 className="font-serif text-xl leading-tight text-white sm:text-2xl">{service.title}</h3>
                  <p className={`mt-3 ${body}`}>{service.summary}</p>
                  {service.link && service.path && <a className={`mt-3 ${link}`} href={`/${locale}/${service.path.replace(/^\//, "")}`}>{service.link}</a>}
                  {service.details.length > 0 && <LandlordDetails label={text.services.expand} closeLabel={text.services.collapse} context={service.title}>
                    {service.details.map(p => <p key={p}>{p}</p>)}
                  </LandlordDetails>}
                </article>
              ))}
            </div>
          </section>

          <SoloFaq faq={text.faq} faqHeading={text.faqHeading} />

          <section id={contactId} tabIndex={-1} className="scroll-mt-28 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-10">
            <h2 className={sectionHeading}>{text.contact.heading}</h2>
            <p className={`mt-4 max-w-4xl ${body}`}>{text.contact.text}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-200">{text.contact.languages}</p>
            <a className={`mt-5 ${primary}`} href={`/${locale}/landlord#contact`}>{text.contact.cta}</a>
            <div className="mt-4 max-w-4xl space-y-2 text-sm leading-relaxed text-neutral-200/90">
              <p>{text.contact.note}</p>
            </div>
          </section>
        </main>
      </SoloFinancialProvider>
      {locale === "en" ? <SiteFooterEn /> : locale === "ru" ? <SiteFooterPl locale="ru" /> : <SiteFooterPl />}
    </div>
  );
}
