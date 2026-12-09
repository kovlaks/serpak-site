import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { getOwnerAccessConfig, ownerSessionCookie } from "../../../../lib/owner-access";
import { loadOwnerReport } from "../../../../lib/owner-reports";
import { getRentalAccess } from "../../../../lib/rental-access";
import AccessCards, { type AccessCardState } from "./AccessCards";
import OwnerArea from "./OwnerArea";
import TenantArea from "./TenantArea";
import { signInOwner, signOutOwner } from "./owner-actions";
import { signInTenant, signOutTenant } from "./rental-actions";
import styles from "./property-access.module.css";

export default async function PropertyClientAccess({ offerId, status }: { offerId: string; status: ReactNode }) {
  const token = (await cookies()).get(ownerSessionCookie)?.value;
  const [report, ownerRental, tenantRental] = await Promise.all([
    loadOwnerReport(offerId, token),
    getRentalAccess(offerId, "owner"),
    getRentalAccess(offerId, "tenant"),
  ]);
  const owner: AccessCardState = report.kind !== "unauthenticated"
    ? { kind: "signedIn", signOut: signOutOwner.bind(null, offerId) }
    : getOwnerAccessConfig(offerId)
      ? { kind: "signedOut", signIn: signInOwner.bind(null, offerId), allowDemo: offerId === "01U-1126" }
      : { kind: "unavailable" };
  const tenant: Exclude<AccessCardState, { kind: "unavailable" }> | null = tenantRental.kind === "ready"
    ? { kind: "signedIn", signOut: signOutTenant.bind(null, offerId) }
    : tenantRental.kind === "signedOut"
      ? { kind: "signedOut", signIn: signInTenant.bind(null, offerId) }
      : null;

  return (
    <div className={styles.accessArea}>
      <AccessCards status={status} owner={owner} tenant={tenant} />
      {report.kind !== "unauthenticated" && <OwnerArea offerId={offerId} report={report} rental={ownerRental} />}
      {tenantRental.kind === "ready" && <TenantArea offerId={offerId} tenancy={tenantRental.tenancy} />}
    </div>
  );
}
