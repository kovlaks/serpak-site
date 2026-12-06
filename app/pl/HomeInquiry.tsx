import HomeContactForm from "../../components/common/HomeContactForm";

export default function HomeInquiry() {
  return (
    <div>
      <HomeContactForm
        variant="owner-inquiry"
        language="pl"
        sourcePage="/pl"
        nameLabel="Imię"
        phoneLabel="Numer telefonu"
        submitLabel="Oddzwonimy do Ciebie"
      />
      <p className="mt-3 text-sm text-neutral-200/85">Wysłanie zgłoszenia nie zobowiązuje do zawarcia umowy.</p>
      <p className="mt-2 text-sm text-neutral-200/85">
        Wysyłając formularz, potwierdzasz zapoznanie się z{" "}
        <a href="/pl/polityka-prywatnosci" className="underline underline-offset-2 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
          polityką prywatności
        </a>.
      </p>
    </div>
  );
}
