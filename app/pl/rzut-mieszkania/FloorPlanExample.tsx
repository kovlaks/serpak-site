"use client";

import { useRef, useState } from "react";
import type { floorPlanCopy } from "./floor-plan-copy";
import type { FloorPlanLocale } from "./floor-plan-pricing";

import { floorPlanImage } from "./floor-plan-image";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";
const control = "inline-flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold ring-1 ring-current/30 " + focus;

export function FloorPlanExample({ locale, copy }: { locale: FloorPlanLocale; copy: (typeof floorPlanCopy)[FloorPlanLocale]["example"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [fullSize, setFullSize] = useState(false);

  function show() {
    setOpen(true);
    setFullSize(false);
    dialog.current?.showModal();
    closeButton.current?.focus();
  }

  return <section id={locale === "en" ? "example" : "przyklad"} tabIndex={-1} aria-labelledby="floor-plan-example-title" className="scroll-mt-24 min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-6">
    <h2 id="floor-plan-example-title" className="font-serif text-2xl leading-tight text-white sm:text-3xl">{copy.heading}</h2>
    <figure className="mt-4">
      <div className="mx-auto max-w-[360px] rounded-xl bg-neutral-50 p-1.5 sm:p-2">
        {/* The existing original transparent PNG remains independently addressable. */}
        <img {...floorPlanImage} className="block h-auto w-full" alt={copy.alt} loading="eager" decoding="async" />
      </div>
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-neutral-200">{copy.caption}</figcaption>
    </figure>
    <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-amber-100">
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-controls="floor-plan-viewer" className={control} onClick={show}>{copy.enlarge}</button>
      <a href={floorPlanImage.src} target="_blank" rel="noopener" className={control}>{copy.original}</a>
    </div>
    <dialog
      id="floor-plan-viewer"
      ref={dialog}
      aria-labelledby="floor-plan-viewer-title"
      onClose={() => { setOpen(false); setFullSize(false); trigger.current?.focus(); }}
      className="m-auto w-[calc(100%_-_1rem)] max-w-5xl max-h-[calc(100dvh_-_1rem)] overflow-auto overscroll-contain rounded-2xl bg-neutral-50 text-[#0C2D3A] backdrop:bg-[#0A2530]/90"
    >
      <div className="sticky top-0 z-10 space-y-2 border-b border-[#0C2D3A]/15 bg-neutral-50 p-3 sm:p-4">
        <p id="floor-plan-viewer-title" className="font-semibold leading-snug">{copy.caption}</p>
        <div className="flex flex-wrap gap-2">
          <button ref={closeButton} type="button" className={control} onClick={() => dialog.current?.close()}>{copy.close}</button>
          <button type="button" className={control} aria-pressed={fullSize} onClick={() => setFullSize(value => !value)}>{fullSize ? copy.fit : copy.zoom}</button>
          <a className={control} href={floorPlanImage.src} target="_blank" rel="noopener">{copy.original}</a>
        </div>
      </div>
      {open && <div className="overflow-auto p-2 sm:p-4" tabIndex={0} aria-label={copy.heading}>
        <img {...floorPlanImage} alt={copy.alt} className={fullSize ? "block h-auto w-[1280px] max-w-none" : "mx-auto block h-auto w-full max-w-[1280px]"} />
      </div>}
    </dialog>
  </section>;
}
