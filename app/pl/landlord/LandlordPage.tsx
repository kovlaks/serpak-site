import HomeContactForm from "../../../components/common/HomeContactForm";
import { LandlordHeader } from "../../../components/layout/LandlordHeader";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import { LandlordCommissionCalculator } from "../HomeSplitCalculator";
import homeStyles from "../home.module.css";
import { FaqAccordion } from "./FaqAccordion";
import { landlordCopy } from "./landlord-copy";
import { LandlordStructuredData } from "./landlord-seo";

type Locale = keyof typeof landlordCopy;
const primaryCtaClass = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]";
const secondaryCtaClass = "inline-flex min-h-11 items-center justify-center rounded-2xl px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10";
const card = "min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8";
const sectionHeading = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const bodyCopy = "leading-relaxed text-neutral-200/90";
const linkClass = "font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white";
const privacy = {
  pl: { before: "Wysyłając formularz, potwierdzasz, że zapoznałeś(-aś) się z", href: "/pl/polityka-prywatnosci", label: "polityką prywatności" },
  ru: { before: "Отправляя форму, вы подтверждаете, что ознакомились с", href: "/ru/privacy", label: "политикой конфиденциальности" },
  en: { before: "By submitting the form, you confirm that you have read the", href: "/en/privacy", label: "Privacy Policy" },
};

export function LandlordPage({ locale }: { locale: Locale }) {
  const text = landlordCopy[locale];
  const policy = privacy[locale];

  return (
    <div lang={locale} className={homeStyles.home}>
      <LandlordStructuredData locale={locale} />
      <LandlordHeader locale={locale} />
      <main className="mx-auto max-w-6xl space-y-14 px-4 pb-20 pt-24 sm:space-y-20 sm:px-6 sm:pt-28 lg:px-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/10 sm:p-12">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,193,7,0.12),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.08),transparent_35%)]" />
          <div className="max-w-4xl space-y-5 sm:space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">{text.hero.eyebrow}</p>
            <h1 className="font-serif text-4xl leading-tight text-white [text-wrap:balance] sm:text-5xl">{text.hero.title}</h1>
            <p className={`max-w-3xl text-lg ${bodyCopy}`}>{text.hero.main}</p>
            <p className={`max-w-3xl ${bodyCopy}`}>{text.hero.support}</p>
            <p className="max-w-3xl text-sm font-semibold leading-relaxed text-amber-200">{text.hero.highlight}</p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <a href="#contact" className={primaryCtaClass}>{text.hero.primary}</a>
              <a href="#pricing" className={secondaryCtaClass}>{text.hero.secondary}</a>
            </div>
          </div>
        </section>

        <LandlordCommissionCalculator locale={locale} baseExclusion={text.pricing.baseExclusion} payment={text.pricing.payment} />

        <section id="process" tabIndex={-1} aria-labelledby="process-title" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-3">
            <h2 id="process-title" className={sectionHeading}>{text.process.title}</h2>
            <p className={bodyCopy}>{text.process.intro}</p>
          </div>
          {text.process.stages.map((stage, index) => (
            <article key={stage.title} id={index === 0 ? "valuation" : undefined} className={`scroll-mt-24 ${card}`}>
              <div className="flex items-start gap-3 sm:gap-4">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="min-w-0 self-center font-serif text-2xl leading-tight text-white sm:text-3xl">{stage.title}</h3>
              </div>
              <p className={`mt-4 ${bodyCopy}`}>{stage.intro}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {stage.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex min-w-0 gap-2 rounded-xl bg-[#0A2530] px-4 py-3 text-sm leading-relaxed text-neutral-100 ring-1 ring-white/10">
                    <span aria-hidden="true" className="shrink-0 text-amber-200">•</span>
                    <span className="min-w-0">{typeof point === "string" ? point : <>{point.text}<a className={linkClass} href={point.link.href}>{point.link.label}</a>{point.after}</>}</span>
                  </li>
                ))}
              </ul>
              {stage.closing && <p className={`mt-5 ${bodyCopy}`}>{stage.closing}</p>}
            </article>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" aria-label={text.terms.title}>
          <div className={card}>
            <h2 className={sectionHeading}>{text.control.title}</h2>
            <div className={`mt-5 space-y-3 ${bodyCopy}`}>
              {text.control.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className={card}>
            <h2 className={sectionHeading}>{text.terms.title}</h2>
            <div className={`mt-5 space-y-3 ${bodyCopy}`}>
              {text.terms.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section aria-labelledby="support-title" className="space-y-6">
          <h2 id="support-title" className={sectionHeading}>{text.support.title}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {text.support.cards.map((service) => (
              <article key={service.title} className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-2xl leading-tight text-amber-100 sm:text-3xl">{service.title}</h3>
                <div className={`mt-4 space-y-3 ${bodyCopy}`}>
                  {service.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
                {service.link && <a className={`mt-5 block w-fit ${linkClass}`} href={service.link.href}>{service.link.label}</a>}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="discount-title" className="rounded-3xl bg-gradient-to-r from-[#0F3A4D] to-[#0A2530] p-5 ring-1 ring-amber-200/25 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-10">
          <h2 id="discount-title" className="max-w-3xl font-serif text-3xl leading-tight text-amber-200 sm:text-4xl">{text.discount.title}</h2>
          <div className={`mt-5 max-w-4xl space-y-4 ${bodyCopy}`}>
            {text.discount.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a className={`mt-5 inline-block ${linkClass}`} href={text.discount.link.href}>{text.discount.link.label}</a>
        </section>

        <section aria-labelledby="landlord-faq-title" className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-amber-200/80">FAQ</p>
            <h2 id="landlord-faq-title" className={`mt-3 ${sectionHeading}`}>{text.faq.title}</h2>
          </div>
          <FaqAccordion items={text.faq.items} />
        </section>

        <section className={card}>
          <h2 className={sectionHeading}>{text.overseas.title}</h2>
          <div className={`mt-4 max-w-4xl space-y-3 ${bodyCopy}`}>
            {text.overseas.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section id="contact" tabIndex={-1} className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0A2530] p-5 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-10">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div>
              <h2 className={sectionHeading}>{text.contact.title}</h2>
              <p className={`mt-4 max-w-md ${bodyCopy}`}>{text.contact.intro}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-200">{text.contact.languages}</p>
              <p className="mt-5 text-xs leading-relaxed text-neutral-200/80">
                {policy.before}{" "}<a href={policy.href} className="underline underline-offset-2 hover:text-white">{policy.label}</a>.
              </p>
            </div>
            <div className="min-w-0 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:p-6">
              <HomeContactForm
                variant="landlord"
                language={locale}
                sourcePage={`/${locale}/landlord`}
                nameLabel={text.contact.name}
                phoneLabel={text.contact.phone}
                messageLabel={text.contact.message}
                messagePlaceholder={text.contact.placeholder}
                submitLabel={text.contact.submit}
              />
            </div>
          </div>
        </section>
      </main>
      {locale === "en" ? <SiteFooterEn /> : locale === "ru" ? <SiteFooterPl locale="ru" /> : <SiteFooterPl />}
    </div>
  );
}
