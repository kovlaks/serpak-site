"use client";

import { useState } from "react";
import type { soloCopy } from "./solo-copy";

type Copy = (typeof soloCopy)[keyof typeof soloCopy];
export function SoloFaq({ faq, faqHeading }: Pick<Copy, "faq" | "faqHeading">) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section aria-labelledby="solo-faq-title" className="space-y-5">
      <h2 id="solo-faq-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{faqHeading}</h2>
      <div className="space-y-3">
        {faq.map((item, index) => {
          const expanded = open.includes(index);
          const buttonId = `solo-faq-${index + 1}-button`;
          const panelId = `solo-faq-${index + 1}-panel`;
          return (
            <article key={item.question} className="overflow-hidden rounded-2xl bg-[#123746]/90 ring-1 ring-white/10 focus-within:ring-amber-200/50">
              <h3><button type="button" id={buttonId} aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(current => current.includes(index) ? current.filter(i => i !== index) : [...current, index])}
                className="flex w-full min-h-11 items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-200 sm:px-6">
                <span className="font-serif text-lg leading-snug text-white sm:text-xl">{item.question}</span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-300/15 text-2xl leading-none text-amber-100 ring-1 ring-amber-200/25">{expanded ? "−" : "+"}</span>
              </button></h3>
              <div id={panelId} aria-labelledby={buttonId} hidden={!expanded} className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-neutral-200/90 sm:px-6">
                {item.answer.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                {item.link && <a className="inline-flex min-h-11 items-center font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white" href={item.link.href}>{item.link.label}</a>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
