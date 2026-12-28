"use client";

import { useState } from "react";
import type { floorPlanCopy } from "./floor-plan-copy";

type Copy = (typeof floorPlanCopy)[keyof typeof floorPlanCopy];
const control = "inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-amber-100 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200";

export function FloorPlanScope({ copy, sectionId }: { copy: Copy["scope"]; sectionId: string }) {
  const [open, setOpen] = useState<number[]>([]);
  const allOpen = open.length === copy.items.length;

  return (
    <section id={sectionId} tabIndex={-1} aria-labelledby="floor-plan-scope-title" className="scroll-mt-24 space-y-4 sm:space-y-5 lg:col-span-2">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
        <h2 id="floor-plan-scope-title" className="min-w-0 font-serif text-3xl leading-tight text-white sm:text-4xl">{copy.heading}</h2>
        <button type="button" className={control} aria-controls={copy.items.map((_, i) => `floor-plan-scope-${i + 1}-panel`).join(" ")}
          aria-expanded={allOpen} onClick={() => setOpen(allOpen ? [] : copy.items.map((_, i) => i))}>{allOpen ? copy.collapseAll : copy.expandAll}</button>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {copy.items.map((item, index) => {
          const expanded = open.includes(index);
          const panelId = `floor-plan-scope-${index + 1}-panel`;
          const buttonId = `floor-plan-scope-${index + 1}-button`;
          return (
            <article key={item.title} className="min-w-0 rounded-3xl bg-[#123746] px-5 py-4 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:px-7 sm:py-5">
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="min-w-0 self-center font-serif text-2xl leading-tight text-white sm:text-3xl">{item.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-neutral-200/90">{item.summary}</p>
              <button id={buttonId} type="button" className={`mt-1 ${control}`} aria-expanded={expanded} aria-controls={panelId}
                onClick={() => setOpen(current => current.includes(index) ? current.filter(i => i !== index) : [...current, index])}>
                <span aria-hidden="true" className="text-lg">{expanded ? "−" : "+"}</span>{expanded ? copy.collapse : copy.expand}<span className="sr-only">: {item.title}</span>
              </button>
              <div id={panelId} aria-labelledby={buttonId} hidden={!expanded} className="mt-2 border-t border-white/10 pt-3 text-sm leading-relaxed text-neutral-200/90"><p>{item.details}</p></div>
            </article>
          );
        })}
      </div>
      <p className="rounded-2xl bg-[#0A2530]/70 p-4 leading-relaxed text-neutral-200/90 sm:p-5">{copy.boundary}</p>
    </section>
  );
}

export function FloorPlanFaq({ faq, heading }: { faq: Copy["faq"]; heading: string }) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section aria-labelledby="floor-plan-faq-title" className="space-y-5 lg:col-span-2">
      <h2 id="floor-plan-faq-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{heading}</h2>
      <div className="space-y-3">
        {faq.map((item, index) => {
          const expanded = open.includes(index);
          const buttonId = `floor-plan-faq-${index + 1}-button`;
          const panelId = `floor-plan-faq-${index + 1}-panel`;
          return (
            <article key={item.question} className="overflow-hidden rounded-2xl bg-[#123746]/90 ring-1 ring-white/10 focus-within:ring-amber-200/50">
              <h3><button type="button" id={buttonId} aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(current => current.includes(index) ? current.filter(i => i !== index) : [...current, index])}
                className="flex w-full min-h-11 items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-200 sm:px-6">
                <span className="font-serif text-lg leading-snug text-white sm:text-xl">{item.question}</span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-300/15 text-2xl leading-none text-amber-100 ring-1 ring-amber-200/25">{expanded ? "−" : "+"}</span>
              </button></h3>
              <div id={panelId} aria-labelledby={buttonId} hidden={!expanded} className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-neutral-200/90 sm:px-6"><p>{item.answer}</p></div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
