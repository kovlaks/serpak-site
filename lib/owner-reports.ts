import "server-only";

import { getOwnerSessionScope } from "./owner-access";
import { isOwnerPinProtectionActive } from "./owner-pin-protection";
import { readGoogleOwnerReport } from "./owner-report-google";
import type { OwnerReportData } from "./owner-report-schema";
import { canonicalOfferIdFromRoute } from "./property-catalog-schema";

export type OwnerReportResult =
  | { kind: "demo" | "sheet"; data: OwnerReportData }
  | { kind: "unavailable" }
  | { kind: "unauthenticated" };

const demoReport: OwnerReportData = {
  statistics: {
    olxViews: 82,
    otodomViews: 46,
    inquiries: 9,
    scheduledViewings: 3,
    completedViewings: 2,
    updatedAt: "2026-10-15",
  },
  viewings: [
    {
      date: "2026-10-12",
      status: "Odbyta",
      feedback: "Osoba oglądająca poprosiła o więcej informacji o warunkach najmu.",
    },
    {
      date: "2026-10-14",
      status: "Odbyta",
      feedback: "Osoba oglądająca potrzebowała czasu na podjęcie decyzji.",
    },
    { date: "2026-10-16", status: "Zaplanowana", feedback: null },
  ],
  progress: [
    { stageId: "preparation", state: "done", note: null },
    { stageId: "publication", state: "done", note: null },
    { stageId: "marketing", state: "done", note: null },
    { stageId: "viewings", state: "current", note: "Trwa ustalanie kolejnych terminów." },
    { stageId: "tenant-selection", state: "pending", note: null },
    { stageId: "agreement", state: "pending", note: null },
    { stageId: "handover", state: "pending", note: null },
  ],
  updates: [
    { date: "2026-10-15", message: "Potwierdziliśmy termin kolejnej prezentacji." },
    { date: "2026-10-09", message: "Ogłoszenie zostało opublikowane." },
  ],
};

export async function loadOwnerReport(routeOfferId: string, token: string | undefined): Promise<OwnerReportResult> {
  const offerId = canonicalOfferIdFromRoute(routeOfferId);
  const scope = offerId && getOwnerSessionScope(routeOfferId, token);
  if (!offerId || !scope) return { kind: "unauthenticated" };

  const mode = process.env.OWNER_REPORTS_MODE ?? "demo";
  if (mode === "demo") return { kind: "demo", data: demoReport };

  if (mode !== "sheet" || scope !== "sheet" || !await isOwnerPinProtectionActive(routeOfferId)) {
    return { kind: "unavailable" };
  }

  try {
    const data = await readGoogleOwnerReport(offerId);
    return data ? { kind: "sheet", data } : { kind: "unavailable" };
  } catch {
    return { kind: "unavailable" };
  }
}
