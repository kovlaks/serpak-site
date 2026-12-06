import { homeContactLinks, PhoneIcon, WhatsAppIcon } from "./home-contact-links";
import styles from "./home-mobile-bar.module.css";

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const contactClass = `inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-200 ring-1 ring-white/15 hover:bg-white/15 ${focusClass}`;

export function HomeMobileBar() {
  return (
    <>
      <div aria-hidden className={`lg:hidden ${styles.spacer}`} />
      <nav
        aria-label="Szybki kontakt"
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A2530]/95 backdrop-blur lg:hidden ${styles.bar}`}
      >
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <a
            href="#contact"
            className={`inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-xl bg-amber-400 px-2 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 ${focusClass}`}
          >
            Zgłoś mieszkanie
          </a>
          <a href={homeContactLinks.whatsapp.href} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={contactClass}>
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a href={homeContactLinks.phone.href} aria-label="Zadzwoń" className={contactClass}>
            <PhoneIcon className="h-5 w-5" />
          </a>
        </div>
      </nav>
    </>
  );
}
