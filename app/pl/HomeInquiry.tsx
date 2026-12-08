import HomeContactForm from "../../components/common/HomeContactForm";
import { homeContactLinks, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./home-contact-links";
import detailStyles from "./home-inquiry-faq.module.css";
import homeStyles from "./home.module.css";

const messengerOptions = [
  { label: "Telegram", href: homeContactLinks.telegram.href, Icon: TelegramIcon, gradient: "from-[#229ED9] via-[#1c94cb] to-[#178abf]" },
  { label: "WhatsApp", href: homeContactLinks.whatsapp.href, Icon: WhatsAppIcon, gradient: "from-[#25D366] via-[#1fb95a] to-[#199f4f]" },
];

export default function HomeInquiry() {
  return (
    <>
      <div className={`bg-[#123746] p-5 sm:p-7 ${homeStyles.panel} ${detailStyles.inquiry}`}>
        <HomeContactForm
          variant="owner-inquiry"
          language="pl"
          sourcePage="/pl"
          nameLabel="Imię"
          phoneLabel="Numer telefonu"
          submitLabel="Oddzwonimy do Ciebie"
        />
        <p className="mt-3 text-sm text-neutral-200/75">Wysłanie zgłoszenia nie zobowiązuje do zawarcia umowy.</p>
        <p className="mt-2 text-sm text-neutral-200/75">
          Wysyłając formularz, potwierdzasz zapoznanie się z{" "}
          <a href="/pl/polityka-prywatnosci" className="underline underline-offset-2 hover:text-white">
            polityką prywatności
          </a>.
        </p>
      </div>
      <ul className={`mt-6 grid gap-3 ${detailStyles.contactOptions}`}>
        {messengerOptions.map(({ label, href, Icon, gradient }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`group flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r ${gradient} px-5 py-4 text-base font-semibold text-[#04171f] shadow-[0_10px_30px_rgba(0,0,0,0.25)] ring-1 ring-white/20 motion-safe:transition motion-safe:hover:scale-[1.02]`}
            >
              <span className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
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
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-white motion-safe:transition hover:border-amber-300/50 hover:bg-white/10 hover:text-amber-200"
          >
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/90 text-[#0C2D3A] ring-1 ring-white/20">
              <PhoneIcon className="size-5" />
            </span>
            <span className="text-left">
              <span className="block text-xs uppercase tracking-[0.1em] text-neutral-100/70">Zadzwoń</span>
              <span className="block text-base font-semibold">+48 453 053 969</span>
            </span>
          </a>
        </li>
      </ul>
    </>
  );
}
