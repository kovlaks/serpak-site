"use client";

import { useRef, useState, useEffect } from "react";
import type { splitCopy } from "./split-copy";

type Copy = (typeof splitCopy)[keyof typeof splitCopy];
const linkClass = "font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white";
const control = "min-h-11 rounded-lg text-sm font-semibold text-amber-100 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200";

export function SplitStages({ locale, copy }: { locale: keyof typeof splitCopy; copy: Copy["services"] }) {
  const panels = useRef<Array<HTMLDetailsElement | null>>([]);
  const [ready, setReady] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const everyOpen = () => copy.stages.every((_, index) => panels.current[index]?.open === true);
  function toggleAll() {
    const next = !everyOpen();
    panels.current.forEach(panel => { if (panel) panel.open = next; });
    setAllOpen(next);
  }
  return (
    <section id="services" tabIndex={-1} aria-labelledby="split-services-title" className="scroll-mt-24 space-y-4 sm:space-y-5">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
        <h2 id="split-services-title" className="min-w-0 font-serif text-3xl leading-tight text-white sm:text-4xl">{copy.heading}</h2>
        <button type="button" disabled={!ready} onClick={toggleAll}
          aria-controls={copy.stages.map((_, index) => `split-stage-${index + 1}-panel`).join(" ")}
          className={`${control} shrink-0 disabled:hidden`}>{allOpen ? copy.collapseAll : copy.expandAll}</button>
      </div>
      <p className="max-w-3xl leading-relaxed text-neutral-200/90">{copy.intro}</p>
      {copy.stages.map((stage, index) => {
        const panelId = `split-stage-${index + 1}-panel`;
        return (
          <article key={stage.title} className="min-w-0 rounded-3xl bg-[#123746] px-5 py-4 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:px-8 sm:py-5">
            <div className="flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="min-w-0 self-center font-serif text-2xl leading-tight text-white sm:text-3xl">{stage.title}</h3>
            </div>
            <p className="mt-3 leading-relaxed text-neutral-200/90">{stage.summary}</p>
            <details className="group mt-1 min-w-0" ref={element => { panels.current[index] = element; }} onToggle={() => setAllOpen(everyOpen())}>
              <summary aria-controls={panelId} className={`${control} inline-flex w-fit max-w-full cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden`}>
                <span aria-hidden="true" className="shrink-0 text-lg text-amber-200"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
                <span><span className="group-open:hidden">{copy.expand}</span><span className="hidden group-open:inline">{copy.collapse}</span><span className="sr-only">: {stage.title}</span></span>
              </summary>
              <ul id={panelId} className="mt-2 grid gap-3 border-t border-white/10 pb-2 pt-4 sm:grid-cols-2">
                {stage.details.map(point => <li key={point} className="flex min-w-0 gap-2 rounded-xl bg-[#0A2530] px-4 py-3 text-sm leading-relaxed text-neutral-100 ring-1 ring-white/10"><span aria-hidden="true" className="shrink-0 text-amber-200">•</span><span className="min-w-0">{point}</span></li>)}
              </ul>
            </details>
          </article>
        );
      })}
      <a className={`inline-flex min-h-11 items-center ${linkClass}`} href={`/${locale}/landlord#process`}>{copy.link}</a>
    </section>
  );
}

export function SplitFaq({ faq, faqHeading }: Pick<Copy, "faq" | "faqHeading">) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section aria-labelledby="split-faq-title" className="space-y-5">
      <h2 id="split-faq-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{faqHeading}</h2>
      <div className="space-y-3">
        {faq.map((item, index) => {
          const expanded = open.includes(index);
          const buttonId = `split-faq-${index + 1}-button`;
          const panelId = `split-faq-${index + 1}-panel`;
          return (
            <article key={item.question} className="overflow-hidden rounded-2xl bg-[#123746]/90 ring-1 ring-white/10 focus-within:ring-amber-200/50">
              <h3><button type="button" id={buttonId} aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(current => current.includes(index) ? current.filter(i => i !== index) : [...current, index])}
                className="flex w-full min-h-11 items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-200 sm:px-6">
                <span className="font-serif text-lg leading-snug text-white sm:text-xl">{item.question}</span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-300/15 text-2xl leading-none text-amber-100 ring-1 ring-amber-200/25">{expanded ? "−" : "+"}</span>
              </button></h3>
              <div id={panelId} aria-labelledby={buttonId} hidden={!expanded} className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-neutral-200/90 sm:px-6">
                {item.answer.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
