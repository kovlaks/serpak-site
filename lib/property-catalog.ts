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

async function refreshCatalog(): Promise<Catalog> {
  let catalog: Catalog = null;
  try {
    const tabs = await readGoogleSpreadsheetTabs(propertyCatalogTabs);
    catalog = parsePropertyCatalog(tabs);
  } catch {
    // Keep details of spreadsheet and credential failures on the server.
  }

  cached = { catalog, expiresAt: Date.now() + (catalog ? catalogLifetimeMs : failureLifetimeMs) };
  return catalog;
}

export async function getActiveProperty(routeOfferId: string): Promise<CatalogProperty | null> {
  const offerId = canonicalOfferIdFromRoute(routeOfferId);
  if (!offerId) return null;

  if (cached && cached.expiresAt > Date.now()) return cached.catalog?.get(offerId) ?? null;

  pending ??= refreshCatalog().finally(() => { pending = undefined; });
  const catalog = await pending;
  return catalog?.get(offerId) ?? null;
}
