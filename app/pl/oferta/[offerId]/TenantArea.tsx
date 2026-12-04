import { getRentalAccess } from "../../../../lib/rental-access";
import OwnerPinForm from "./OwnerPinForm";
import RentalPortal from "./RentalPortal";
import { signInTenant, signOutTenant } from "./rental-actions";
import styles from "./owner-area.module.css";

export default async function TenantArea({ offerId }: { offerId: string }) {
  const access = await getRentalAccess(offerId, "tenant");
  if (access.kind === "unavailable") return null;

  return (
    <section id="strefa-najemcy" aria-labelledby="tenant-title" className={styles.ownerArea}>
      <div className={styles.access}>
        <div>
          <h2 id="tenant-title">Strefa najemcy</h2>
          {access.kind === "signedOut" && <p>Wpisz kod PIN, aby otworzyć Strefę najmu.</p>}
        </div>
        {access.kind === "ready" ? (
          <form action={signOutTenant.bind(null, offerId)}>
            <button type="submit" className={styles.button}>Wyloguj się</button>
          </form>
        ) : (
          <OwnerPinForm signIn={signInTenant.bind(null, offerId)} role="tenant" submitLabel="Otwórz strefę" />
        )}
      </div>
      {access.kind === "ready" && <RentalPortal offerId={offerId} role="tenant" tenancy={access.tenancy} />}
    </section>
  );
}
