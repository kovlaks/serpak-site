import { Container } from "../../components/layout/Container";

const labels = {
  pl: "Wszystkie usługi i ceny SERPAKOWSKI",
  ru: "Все услуги и цены SERPAKOWSKI",
  en: "All SERPAKOWSKI services and prices",
};

export default function HomePricingStrip({ locale }: { locale: keyof typeof labels }) {
  return (
    <a
      href={`/${locale}/cennik`}
      id="pricing-strip"
      className="block border-y border-[var(--home-border)] bg-[var(--home-deep)] py-5 text-amber-300 hover:bg-[#123746] hover:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-300 sm:py-7"
    >
      <Container>
        <span className="flex min-h-11 items-center justify-center gap-3 text-center font-serif text-xl leading-tight sm:text-2xl md:text-3xl">
          <span className="min-w-0 break-words">{labels[locale]}</span><span aria-hidden="true" className="shrink-0">→</span>
        </span>
      </Container>
    </a>
  );
}
