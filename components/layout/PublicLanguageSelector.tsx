"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export const publicLanguages = [
  { code: "pl", name: "Polski" },
  { code: "ru", name: "Русский" },
  { code: "en", name: "English" },
] as const;

export type PublicLanguage = (typeof publicLanguages)[number]["code"];
export type PublicLanguageLinks = Record<PublicLanguage, string>;

const labels: Record<PublicLanguage, string> = {
  pl: "Język strony",
  ru: "Язык сайта",
  en: "Website language",
};

/**
 * Disclosure navigation, not an ARIA menu: destinations are ordinary links and
 * Tab follows the natural document order. The mobile panel expands within its
 * scrollable navigation so no language option is clipped by the menu viewport.
 */
export function PublicLanguageSelector({
  locale,
  links,
  mobile = false,
}: {
  locale: PublicLanguage;
  links: PublicLanguageLinks;
  mobile?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const panelId = useId();
  const currentName = publicLanguages.find((language) => language.code === locale)?.name;

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || !containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnResize = () => setOpen(false);
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      // Escape closes this disclosure first, without closing the outer mobile menu.
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }

    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const atButton = event.target === buttonRef.current;
    if (atButton && (event.key === "Home" || event.key === "End")) return;
    event.preventDefault();
    if (atButton && !open) {
      setOpen(true);
      const focusLast = event.key === "ArrowUp";
      requestAnimationFrame(() => {
        const anchors = listRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
        if (anchors?.length) anchors[focusLast ? anchors.length - 1 : 0]?.focus();
      });
      return;
    }
    const anchors = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    if (!anchors.length || !open) return;
    const index = anchors.findIndex((anchor) => anchor === event.target);
    const next = event.key === "Home" ? 0
      : event.key === "End" ? anchors.length - 1
        : event.key === "ArrowUp" ? (index <= 0 ? anchors.length - 1 : index - 1)
          : (index + 1) % anchors.length;
    anchors[next]?.focus();
  }

  return (
    <div
      ref={containerRef}
      className={`relative shrink-0 ${mobile ? "self-start" : "self-center"}`}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${labels[locale]}: ${currentName}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex min-w-11 items-center justify-center gap-1.5 rounded-md px-2 text-xs uppercase tracking-widest text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${mobile ? "h-11" : "h-10"}`}
      >
        {locale.toUpperCase()}
        <svg aria-hidden="true" focusable="false" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={open ? "rotate-180" : undefined}>
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <ul
        ref={listRef}
        id={panelId}
        hidden={!open}
        className={`min-w-[9rem] rounded-xl border border-white/15 bg-[#0C2D3A] p-1 text-sm text-neutral-100 shadow-lg ${mobile ? "mt-1" : "absolute right-0 top-full z-[60] mt-1"}`}
      >
        {publicLanguages.map(({ code, name }) => (
          <li key={code}>
            <a
              href={links[code]}
              hrefLang={code}
              lang={code}
              aria-current={code === locale ? "true" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 py-2 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              <span>{name}</span>
              {code === locale && (
                <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-200">
                  <path d="m3.5 8 3 3 6-6" />
                </svg>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
