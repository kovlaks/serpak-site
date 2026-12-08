import { homeContactLinks, PhoneIcon } from "./home-contact-links";
import styles from "./home-mobile-bar.module.css";
import homeStyles from "./home.module.css";

export function HomeMobileBar() {
  return (
    <>
      <div aria-hidden className={`lg:hidden ${styles.spacer}`} />
      <nav
        aria-label="Szybki kontakt"
        className={`fixed inset-x-0 bottom-0 z-40 lg:hidden ${styles.bar}`}
      >
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <a
            href="#contact"
            className={`min-w-0 flex-1 ${homeStyles.primaryButton}`}
          >
            Zgłoś mieszkanie
          </a>
          <a href={homeContactLinks.phone.href} aria-label="Zadzwoń" className={`inline-flex w-14 shrink-0 self-stretch items-center justify-center ${styles.contact}`}>
            <PhoneIcon className="h-5 w-5" />
          </a>
        </div>
      </nav>
    </>
  );
}
