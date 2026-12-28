import type { ReactNode } from "react";
import type { PublicLanguage } from "../components/layout/PublicLanguageSelector";
import { privacyPolicies, privacyVersion } from "./_privacy-policy";

const linkClasses = "break-words text-amber-300 underline underline-offset-2 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const displayVersion = privacyVersion.split("-").reverse().join(".");

export function PrivacyPolicyPage({
  locale,
  header,
  footer,
}: {
  locale: PublicLanguage;
  header: ReactNode;
  footer: ReactNode;
}) {
  const policy = privacyPolicies[locale];

  return (
    <div className="min-h-screen bg-[#0C2D3A] text-neutral-100">
      {header}
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <article className="rounded-3xl bg-white/5 px-5 py-7 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-10">
          <h1 className="font-serif text-3xl text-white sm:text-4xl">{policy.title}</h1>
          <p className="mt-3 text-sm text-neutral-300">
            {policy.versionLabel}: <time dateTime={privacyVersion}>{displayVersion}</time>
          </p>
          <p className="mt-6 leading-relaxed text-neutral-200/90">{policy.intro}</p>

          <details className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5">
            <summary className="cursor-pointer rounded-sm font-serif text-lg text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">
              {policy.contentsLabel}
            </summary>
            <nav aria-label={policy.contentsLabel} className="mt-4">
              <ol className="grid list-decimal gap-x-8 gap-y-2 pl-6 text-sm sm:grid-cols-2">
                {policy.sections.map(({ id, title }) => (
                  <li key={id}><a href={`#${id}`} className={linkClasses}>{title}</a></li>
                ))}
              </ol>
            </nav>
          </details>

          <div className="mt-10 space-y-9 break-words leading-relaxed text-neutral-200/90">
            {policy.sections.map(({ id, title, paragraphs, links }, index) => (
              <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
                <h2 id={`${id}-heading`} className="mb-3 font-serif text-2xl leading-snug text-white">
                  {index + 1}. {title}
                </h2>
                <div className="space-y-3">
                  {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                  {(id === "controller" || id === "rights" || id === "google-forms") && (
                    <ul className="list-disc space-y-1 pl-6">
                      <li><a className={linkClasses} href="mailto:kontakt@serpakowski.pl">kontakt@serpakowski.pl</a></li>
                      <li><a className={linkClasses} href="tel:+48453053969">+48 453 053 969</a></li>
                    </ul>
                  )}
                  {links && (
                    <ul className="list-disc space-y-1 pl-6 text-sm">
                      {links.map(({ label, href }) => <li key={href}><a className={linkClasses} href={href}>{label}</a></li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      {footer}
    </div>
  );
}

