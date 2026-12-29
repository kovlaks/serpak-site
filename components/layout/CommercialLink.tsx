type Locale = "pl" | "ru" | "en";
const labels = {
  cennik: { pl: "Zobacz pełny cennik usług", ru: "Посмотреть все цены на услуги", en: "View all service prices" },
  landlord: { pl: "Poznaj kompleksowe pośrednictwo w wynajmie", ru: "Подробнее о комплексном посредничестве", en: "Explore comprehensive letting brokerage" },
  "najem-solo": { pl: "Poznaj Najem Solo", ru: "Подробнее о Najem Solo", en: "Explore Najem Solo" },
  "asystent-najmu": { pl: "Poznaj Asystenta Najmu", ru: "Подробнее о сопровождении аренды", en: "Explore Rental Assistance" },
  "umowa-najmu": { pl: "Poznaj usługę przygotowania umowy najmu", ru: "Подробнее о подготовке договора аренды", en: "Explore tailored rental agreement preparation" },
} as const;

/** A static contextual link for public commercial content only. */
export function CommercialLink({ locale, target = "cennik" }: { locale: Locale; target?: keyof typeof labels }) {
  return (
    <a href={`/${locale}/${target}`} className="inline-flex min-h-11 max-w-full items-center gap-1 font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
      <span className="min-w-0 break-words">{labels[target][locale]}</span><span aria-hidden="true" className="shrink-0">→</span>
    </a>
  );
}
