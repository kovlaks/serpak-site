"use client";

import { useId, useRef, useState } from "react";

type Locale = "pl" | "ru" | "en";
type Example = "flat" | "building";

// First pages of official blank templates only, rendered without editing
// from Dziennik Ustaw 2023, item 697 (annex 2 p. 8 and annex 1 p. 3).
const source = "https://www.dziennikustaw.gov.pl/D2023000069701.pdf";
const examples = {
  flat: { src: "/swiadectwo-energetyczne/official-flat-template.webp", width: 1273, height: 1800, href: `${source}#page=8` },
  building: { src: "/swiadectwo-energetyczne/official-building-template.webp", width: 1273, height: 1800, href: `${source}#page=3` },
} as const;

const copy = {
  pl: {
    heading: "Oficjalne wzory świadectw",
    introduction: "Zobacz pierwsze strony aktualnych urzędowych wzorów w języku polskim. To niewypełnione formularze, a nie wystawione świadectwa ani dokumenty naszych klientów.",
    flat: "Mieszkanie (część budynku)", building: "Dom (budynek)",
    flatAlt: "Oficjalny pusty wzór świadectwa charakterystyki energetycznej części budynku, pierwsza strona z polami identyfikacji i wskaźnikami energii.",
    buildingAlt: "Oficjalny pusty wzór świadectwa charakterystyki energetycznej budynku, pierwsza strona z polami identyfikacji i wskaźnikami energii.",
    enlarge: "Powiększ wzór", original: "Otwórz pełny urzędowy wzór (PDF)", close: "Zamknij", zoom: "Pełny rozmiar", fit: "Dopasuj do szerokości",
    fallback: "Podgląd jest niedostępny. Możesz otworzyć urzędowy dokument PDF.",
    source: "Źródło: Dziennik Ustaw z 2023 r., poz. 697, załączniki nr 2 i nr 1.",
  },
  ru: {
    heading: "Официальные образцы сертификатов",
    introduction: "Здесь показаны первые страницы действующих официальных бланков на польском языке. Это незаполненные образцы, а не выданные сертификаты и не документы наших клиентов.",
    flat: "Квартира (часть здания)", building: "Дом (здание)",
    flatAlt: "Официальный пустой бланк сертификата энергоэффективности части здания, первая страница с идентификационными полями и энергетическими показателями.",
    buildingAlt: "Официальный пустой бланк сертификата энергоэффективности здания, первая страница с идентификационными полями и энергетическими показателями.",
    enlarge: "Увеличить образец", original: "Открыть полный официальный бланк (PDF)", close: "Закрыть", zoom: "Полный размер", fit: "По ширине экрана",
    fallback: "Предпросмотр недоступен. Вы можете открыть официальный документ PDF.",
    source: "Источник: Dziennik Ustaw за 2023 г., поз. 697, приложения № 2 и № 1.",
  },
  en: {
    heading: "Official certificate templates",
    introduction: "View the first pages of the current official templates in Polish. These are blank forms, not issued certificates or documents belonging to our clients.",
    flat: "Flat (part of a building)", building: "House (building)",
    flatAlt: "Official blank energy performance certificate template for part of a building, first page with identification fields and energy indicators.",
    buildingAlt: "Official blank energy performance certificate template for a building, first page with identification fields and energy indicators.",
    enlarge: "Enlarge template", original: "Open the full official template (PDF)", close: "Close", zoom: "Full size", fit: "Fit to width",
    fallback: "The preview is unavailable. You can open the official PDF document.",
    source: "Source: Polish Journal of Laws (Dziennik Ustaw), 2023, item 697, annexes 2 and 1.",
  },
} as const;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";
const control = "inline-flex min-h-11 max-w-full items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold ring-1 ring-current/30 " + focus;

export function EpcExamples({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const originals = useRef<Partial<Record<Example, HTMLAnchorElement | null>>>({});
  const [active, setActive] = useState<Example>("flat");
  const [open, setOpen] = useState(false);
  const [fullSize, setFullSize] = useState(false);
  const [broken, setBroken] = useState<Partial<Record<Example, boolean>>>({});
  const dialogId = useId();
  const titleId = useId();
  const alt = (item: Example) => item === "flat" ? t.flatAlt : t.buildingAlt;
  const fail = (item: Example) => setBroken((previous) => ({ ...previous, [item]: true }));

  function show(item: Example, button: HTMLButtonElement) {
    if (!dialog.current || dialog.current.open) return;
    trigger.current = button;
    setActive(item);
    setFullSize(false);
    setOpen(true);
    dialog.current.showModal();
    closeButton.current?.focus();
  }

  return (
    <section id="examples" tabIndex={-1} aria-labelledby="epc-examples-title" className="min-w-0 scroll-mt-24 space-y-4 sm:space-y-5 lg:col-span-2">
      <h2 id="epc-examples-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{t.heading}</h2>
      <p className="max-w-3xl leading-relaxed text-neutral-200/90">{t.introduction}</p>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {(["flat", "building"] as const).map((item) => {
          const { href, ...image } = examples[item];
          return (
            <article key={item} className="min-w-0 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 min-[375px]:p-5 sm:p-6">
              <h3 className="font-serif text-xl leading-tight text-white sm:text-2xl">{t[item]}</h3>
              <figure className="mt-4">
                <div className="mx-auto max-w-[320px] rounded-xl bg-neutral-50 p-1.5 sm:p-2">
                  {broken[item] ? <p className="p-3 text-center leading-relaxed text-[#0C2D3A]">{t.fallback}</p> : <img {...image} alt={alt(item)} className="block h-auto w-full" loading="lazy" decoding="async" onError={() => fail(item)} />}
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-neutral-200">{t.source}</figcaption>
              </figure>
              <div className="mt-4 flex flex-wrap gap-3 text-amber-100">
                {!broken[item] && <button type="button" aria-haspopup="dialog" aria-controls={dialogId} className={control} onClick={(event) => show(item, event.currentTarget)}>{t.enlarge}: {t[item]}</button>}
                <a ref={element => { originals.current[item] = element; }} href={href} target="_blank" rel="noopener" className={control}>{t.original}: {t[item]}</a>
              </div>
            </article>
          );
        })}
      </div>
      <dialog
        id={dialogId}
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          setFullSize(false);
          if (trigger.current?.isConnected) trigger.current.focus();
          else originals.current[active]?.focus();
        }}
        className="m-auto max-h-[calc(100dvh_-_1rem)] w-[calc(100%_-_1rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-2xl bg-neutral-50 text-[#0C2D3A] backdrop:bg-[#0A2530]/90"
      >
        <div className="sticky top-0 z-10 space-y-2 border-b border-[#0C2D3A]/15 bg-neutral-50 p-3 sm:p-4">
          <p id={titleId} className="font-semibold leading-snug">{t.heading}: {t[active]}</p>
          <div className="flex flex-wrap gap-2">
            <button ref={closeButton} type="button" className={control} onClick={() => dialog.current?.close()}>{t.close}</button>
            {!broken[active] && <button type="button" className={control} aria-pressed={fullSize} onClick={() => setFullSize(value => !value)}>{fullSize ? t.fit : t.zoom}</button>}
            <a className={control} href={examples[active].href} target="_blank" rel="noopener">{t.original}</a>
          </div>
        </div>
        {open && <div tabIndex={0} role="region" aria-label={alt(active)} className={`overflow-auto overscroll-contain p-2 sm:p-4 ${focus}`}>
          {broken[active] ? <p className="p-3 leading-relaxed">{t.fallback}</p> : <img src={examples[active].src} width={examples[active].width} height={examples[active].height} alt={alt(active)} onError={() => fail(active)} className={fullSize ? "block h-auto w-[1273px] max-w-none" : "mx-auto block h-auto w-full max-w-[1273px]"} />}
        </div>}
      </dialog>
    </section>
  );
}
