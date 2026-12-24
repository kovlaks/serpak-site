import propertyStyles from "../oferta/[offerId]/property.module.css";
import { DemoOwnerSections, DemoRentalStatus } from "./DemoOwnerContent";
import { demoCopy, translateDemoLabel } from "./demo-copy";
import { fullDemoOwnerData } from "./full-demo-data";

export default function FullDemoOwnerPage({ locale = "pl", exitHref }: {
  locale?: keyof typeof demoCopy;
  exitHref: string;
}) {
  const copy = demoCopy[locale];
  const { property, rental } = fullDemoOwnerData;

  return (
    <div className={propertyStyles.page}>
      <header className={propertyStyles.masthead}>
        <div className={`${propertyStyles.container} ${propertyStyles.mastheadInner}`}>
          <a className={propertyStyles.brand} href={`/${locale}`}>
            <img src="/logo-header.png" alt="" width={42} height={42} />
            <span>SERPAKOWSKI <small>Nieruchomości</small></span>
          </a>
          <a className={propertyStyles.mastheadLink} href={exitHref}>{copy.exitDemo}</a>
        </div>
      </header>
      <main className={`${propertyStyles.container} grid gap-5 pt-6 sm:gap-6 sm:pt-9`}>
        <header>
          <h1 className="font-serif text-3xl leading-tight sm:text-4xl">{copy.pageTitle}</h1>
          <p className="mt-2 text-sm text-[#506168] sm:text-base">{copy.demoNotice}</p>
          <p className="mt-3 font-semibold">{translateDemoLabel(property.name, locale)} <span className="font-normal text-[#506168]">· {translateDemoLabel(property.location, locale)}</span></p>
        </header>
        <DemoRentalStatus rental={rental} locale={locale} />
        <DemoOwnerSections locale={locale} />
      </main>
    </div>
  );
}
