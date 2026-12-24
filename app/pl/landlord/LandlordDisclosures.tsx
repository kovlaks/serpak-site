"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { landlordCopy } from "./landlord-copy";
import { refinementCopy } from "./landlord-refinement-copy";

type Locale = keyof typeof landlordCopy;
const bodyCopy = "leading-relaxed text-neutral-200/90";
const linkClass = "font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white";
const disclosureControl = "inline-flex min-h-11 w-fit max-w-full cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-semibold text-amber-100 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 [&::-webkit-details-marker]:hidden";

function DisclosureControl({ label, closeLabel, context, controls }: {
  label: string;
  closeLabel: string;
  context?: string;
  controls: string;
}) {
  return (
    <summary className={disclosureControl} aria-controls={controls}>
      <span className="shrink-0 text-lg leading-none text-amber-200" aria-hidden="true">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
      <span>
        <span className="group-open:hidden">{label}</span>
        <span className="hidden group-open:inline">{closeLabel}</span>
        {context && <span className="sr-only">{": "}{context}</span>}
      </span>
    </summary>
  );
}

/** Native disclosure keeps content in the initial document and lets the browser
 * hide collapsed descendants from keyboard navigation, even without JavaScript. */
export function LandlordDetails({ label, closeLabel, context, children }: {
  label: string;
  closeLabel: string;
  context?: string;
  children: ReactNode;
}) {
  const panelId = useId();
  return (
    <details className="group mt-3 min-w-0">
      <DisclosureControl label={label} closeLabel={closeLabel} context={context} controls={panelId} />
      <div id={panelId} className={`space-y-3 pb-1 pt-2 ${bodyCopy}`}>
        {children}
      </div>
    </details>
  );
}

export function LandlordProcess({ locale }: { locale: Locale }) {
  const process = landlordCopy[locale].process;
  const copy = refinementCopy[locale];
  const panels = useRef<Array<HTMLDetailsElement | null>>([]);
  const [allOpen, setAllOpen] = useState(false);
  const [interactive, setInteractive] = useState(false);

  function isEveryStageOpen() {
    return process.stages.every((_, index) => panels.current[index]?.open === true);
  }

  function syncExpansion() {
    setAllOpen(isEveryStageOpen());
  }

  function toggleAll() {
    const next = !isEveryStageOpen();
    for (const panel of panels.current) {
      if (panel) panel.open = next;
    }
    setAllOpen(next);
  }

  useEffect(() => {
    // All details can be used without scripting; the collective control is
    // enabled only when the page is hydrated.
    setInteractive(true);
    function openHashTarget() {
      const hash = window.location.hash;
      if (!hash) return;
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      for (const panel of panels.current) {
        if (!panel || !panel.contains(target) || panel.open) continue;
        panel.open = true;
        // A fragment targeting a hidden detail needs a second scroll after
        // opening its native panel. Normal disclosure clicks never scroll.
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
      }
      if (id === "valuation" && panels.current[0]) {
        panels.current[0].open = true;
      }
      setAllOpen(process.stages.every((_, index) => panels.current[index]?.open === true));
    }
    openHashTarget();
    window.addEventListener("hashchange", openHashTarget);
    return () => window.removeEventListener("hashchange", openHashTarget);
  }, [process.stages]);

  return (
    <section id="process" tabIndex={-1} aria-labelledby="process-title" className="scroll-mt-24 space-y-4 sm:space-y-5">
      <div className="space-y-3">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
          <h2 id="process-title" className="min-w-0 font-serif text-3xl leading-tight text-white sm:text-4xl">{process.title}</h2>
          <button type="button" disabled={!interactive} onClick={toggleAll}
            aria-controls={process.stages.map((_, index) => `landlord-stage-${index + 1}-panel`).join(" ")}
            className="min-h-11 shrink-0 rounded-lg text-sm font-semibold text-amber-100 hover:text-white disabled:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200">
            {allOpen ? copy.collapseAll : copy.expandAll}
          </button>
        </div>
        <p className={`max-w-3xl ${bodyCopy}`}>{process.intro}</p>
      </div>

      {process.stages.map((stage, index) => {
        const panelId = `landlord-stage-${index + 1}-panel`;
        return (
          <article key={stage.title} id={index === 0 ? "valuation" : undefined}
            className="min-w-0 scroll-mt-24 rounded-3xl bg-[#123746] px-5 py-4 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:px-8 sm:py-5">
            <div className="flex items-start gap-3 sm:gap-4">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="min-w-0 self-center font-serif text-2xl leading-tight text-white sm:text-3xl">{stage.title}</h3>
            </div>
            <p className={`mt-3 ${bodyCopy}`}>{copy.stages[index]}</p>
            <details className="group mt-1 min-w-0" ref={element => { panels.current[index] = element; }} onToggle={syncExpansion}>
              <DisclosureControl label={copy.more} closeLabel={copy.less} context={stage.title} controls={panelId} />
              <div id={panelId} className="scroll-mt-24 border-t border-white/10 pb-2 pt-4">
                <p className={bodyCopy}>{stage.intro}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {stage.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex min-w-0 gap-2 rounded-xl bg-[#0A2530] px-4 py-3 text-sm leading-relaxed text-neutral-100 ring-1 ring-white/10">
                      <span aria-hidden="true" className="shrink-0 text-amber-200">•</span>
                      <span className="min-w-0">{typeof point === "string" ? point : <>{point.text}<a className={linkClass} href={point.link.href}>{point.link.label}</a>{point.after}</>}</span>
                    </li>
                  ))}
                </ul>
                {stage.closing && <p className={`mt-4 ${bodyCopy}`}>{stage.closing}</p>}
              </div>
            </details>
          </article>
        );
      })}
    </section>
  );
}
