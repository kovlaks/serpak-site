import HomeContactForm from "../../components/common/HomeContactForm";
import styles from "./home-inquiry-faq.module.css";

export default function HomeInquiry() {
  return (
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
  );
}
