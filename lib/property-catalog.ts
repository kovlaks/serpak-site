import "server-only";

import { readGoogleSpreadsheetTabs } from "./owner-report-google";
import {
  canonicalOfferIdFromRoute,
  parsePropertyCatalog,
  propertyCatalogTabs,
  type CatalogProperty,
} from "./property-catalog-schema";

type Catalog = ReturnType<typeof parsePropertyCatalog>;

const catalogLifetimeMs = 30_000;
const failureLifetimeMs = 5_000;
let cached: { catalog: Catalog; expiresAt: number } | undefined;
let pending: Promise<Catalog> | undefined;

async function refreshCatalog(offerId: string): Promise<Catalog> {
  const tracePreview = offerId === "01U/1126" && process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "codex/property-sanity-01";
  const categories: string[] = [];
  const diagnose = tracePreview ? (category: string) => categories.push(category) : undefined;
  let catalog: Catalog = null;
  try {
    const tabs = await readGoogleSpreadsheetTabs(propertyCatalogTabs, diagnose);
    catalog = parsePropertyCatalog(tabs);
    if (tabs && !catalog) diagnose?.("invalid-catalog-tabs");
    else if (catalog && !catalog.has(offerId)) diagnose?.("no-active-pilot-row");
  } catch {
    if (categories.length === 0) diagnose?.("catalog-read-failed");
  }
  if (categories.length > 0) console.warn(`PROPERTY_SANITY_01_PREVIEW_404=${categories.join(",")}`);

  cached = { catalog, expiresAt: Date.now() + (catalog ? catalogLifetimeMs : failureLifetimeMs) };
  return catalog;
}

export async function getActiveProperty(routeOfferId: string): Promise<CatalogProperty | null> {
  const offerId = canonicalOfferIdFromRoute(routeOfferId);
  if (!offerId) return null;

  if (cached && cached.expiresAt > Date.now()) return cached.catalog?.get(offerId) ?? null;

  pending ??= refreshCatalog(offerId).finally(() => { pending = undefined; });
  const catalog = await pending;
  return catalog?.get(offerId) ?? null;
}
