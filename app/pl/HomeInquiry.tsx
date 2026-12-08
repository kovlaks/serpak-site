import HomeContactForm from "../../components/common/HomeContactForm";
import { homeContactLinks, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./home-contact-links";
import styles from "./home-inquiry-faq.module.css";

const messengerOptions = [
  { label: "Telegram", href: homeContactLinks.telegram.href, Icon: TelegramIcon, colorClass: styles.telegram },
  { label: "WhatsApp", href: homeContactLinks.whatsapp.href, Icon: WhatsAppIcon, colorClass: styles.whatsapp },
];

export default function HomeInquiry() {
  return (
    <>
      <div className={styles.inquiry}>
        <HomeContactForm
          variant="owner-inquiry"
          language="pl"
          sourcePage="/pl"
          nameLabel="Imię"
          phoneLabel="Numer telefonu"
          submitLabel="Oddzwonimy do Ciebie"
        />
        <p className="mt-4 text-sm leading-relaxed">Wysłanie zgłoszenia nie zobowiązuje do zawarcia umowy.</p>
        <p className="mt-2 text-sm leading-relaxed">
          Wysyłając formularz, potwierdzasz zapoznanie się z{" "}
          <a href="/pl/polityka-prywatnosci" className={styles.privacy}>
            polityką prywatności
          </a>.
        </p>
      </div>
      <ul className={`mt-5 grid gap-3 ${styles.contactOptions}`}>
        {messengerOptions.map(({ label, href, Icon, colorClass }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`group flex items-center justify-between gap-3 rounded-2xl px-5 py-4 font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.25)] ring-1 ring-white/20 ${styles.messenger} ${colorClass}`}
            >
              <span className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                  <Icon className="size-5" />
                </span>
                {label}
              </span>
              <span aria-hidden="true" className="text-lg motion-safe:transition motion-safe:group-hover:translate-x-1">→</span>
            </a>
          </li>
        ))}
        <li className="col-span-full">
          <a
            href={homeContactLinks.phone.href}
            className={`flex items-center gap-3 rounded-2xl px-5 py-4 font-semibold ${styles.call}`}
          >
            <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/20 ${styles.callIcon}`}>
              <PhoneIcon className="size-5" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-neutral-100/70">Zadzwoń</span>
              <span className="block">+48 453 053 969</span>
            </span>
          </a>
        </li>
      </ul>
    </>
  );
}
