import HomeContactForm from "../../components/common/HomeContactForm";
import { homeContactLinks, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./home-contact-links";
import detailStyles from "./home-inquiry-faq.module.css";
import homeStyles from "./home.module.css";

const messengerOptions = [
  { label: "Telegram", href: homeContactLinks.telegram.href, Icon: TelegramIcon, gradient: "from-[#229ED9] via-[#1c94cb] to-[#178abf]" },
  { label: "WhatsApp", href: homeContactLinks.whatsapp.href, Icon: WhatsAppIcon, gradient: "from-[#25D366] via-[#1fb95a] to-[#199f4f]" },
];

const inquiryCopy = {
  pl: {
    name: "Imię",
    phone: "Numer telefonu",
    submit: "Oddzwonimy do Ciebie",
    notice: "Wysłanie zgłoszenia nie zobowiązuje do zawarcia umowy.",
    privacyNotice: "Wysyłając formularz, potwierdzasz zapoznanie się z",
    privacyLink: "polityką prywatności",
    privacyPath: "/pl/polityka-prywatnosci",
    call: "Zadzwoń",
  },
  ru: {
    name: "Имя",
    phone: "Номер телефона",
    submit: "Мы вам перезвоним",
    notice: "Отправка заявки не обязывает вас заключать договор.",
    privacyNotice: "Отправляя форму, вы подтверждаете, что ознакомились с",
    privacyLink: "политикой конфиденциальности",
    privacyPath: "/ru/privacy",
    call: "Позвонить",
  },
  en: {
    name: "Name",
    phone: "Phone number",
    submit: "We Will Call You Back",
    notice: "Submitting an enquiry does not commit you to signing an agreement.",
    privacyNotice: "By submitting this form, you confirm that you have read our",
    privacyLink: "Privacy Policy",
    privacyPath: "/en/privacy",
    call: "Call Us",
  },
};

export default function HomeInquiry({ locale = "pl" }: { locale?: "pl" | "ru" | "en" }) {
  const copy = inquiryCopy[locale];

  return (
    <>
      <div className={`bg-[#123746] p-5 sm:p-7 ${homeStyles.panel} ${detailStyles.inquiry}`}>
        <HomeContactForm
          variant="owner-inquiry"
          language={locale}
          sourcePage={`/${locale}`}
          nameLabel={copy.name}
          phoneLabel={copy.phone}
          submitLabel={copy.submit}
        />
        <p className="mt-3 text-sm text-neutral-200/75">{copy.notice}</p>
        <p className="mt-2 text-sm text-neutral-200/75">
          {copy.privacyNotice}{" "}
          <a href={copy.privacyPath} className="underline underline-offset-2 hover:text-white">
            {copy.privacyLink}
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
              <span className="block text-xs uppercase tracking-[0.1em] text-neutral-100/70">{copy.call}</span>
              <span className="block text-base font-semibold">+48 453 053 969</span>
            </span>
          </a>
        </li>
      </ul>
    </>
  );
}
