import type { RentalTenancy } from "../../../../lib/rental-data";
import RentalPortal from "./RentalPortal";
import styles from "./property-access.module.css";

export default function TenantArea({ offerId, tenancy }: { offerId: string; tenancy: RentalTenancy }) {
  return (
    <section id="strefa-najemcy-panel" aria-labelledby="tenant-dashboard-title" className={styles.dashboard} tabIndex={-1}>
      <h2 id="tenant-dashboard-title">Strefa najemcy</h2>
      <RentalPortal offerId={offerId} role="tenant" tenancy={tenancy} />
    </section>
  );
}
