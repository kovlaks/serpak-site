import "server-only";

import { normalizePropertyIdentifier, parsePropertyIdentifier } from "./property-identifier";
import { isYouTubeVideoId } from "./property-video/validation";

export const propertyCatalogTabs = {
  Properties: ["offerId", "status", "streetAddress", "city", "country", "rent", "description"],
  Media: ["offerId", "type", "urlOrVideoId", "altText", "displayOrder"],
  Features: ["offerId", "label", "value", "displayOrder"],
} as const;

type PropertyImage = { url: string; alt: string };
type PropertyFeature = { label: string; value: string };
export type PropertyAvailabilityStatus = "available" | "reserved" | "signed" | "rented";

export type CatalogProperty = {
  offerNumber: string;
  location: { streetAddress: string; city: string; country: string };
  rent?: string;
  description?: string;
  availabilityStatus?: PropertyAvailabilityStatus;
  features: PropertyFeature[];
  media: {
    photos: PropertyImage[];
    floorPlan?: PropertyImage;
    youtubeVideoId?: string;
  };
};

const photoLimit = 24;
const featureLimit = 50;
const googleImageHost = "lh3.googleusercontent.com";
const dnsHostname = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;

export function canonicalOfferIdFromRoute(routeOfferId: unknown): string | null {
  const offerId = parsePropertyIdentifier(routeOfferId);
  return offerId === routeOfferId ? offerId : null;
}

function readRows(tab: unknown, columns: readonly string[], optionalLastColumn?: string): unknown[][] | null {
  if (!Array.isArray(tab)) return null;

  const [header, ...rows] = tab;
  if (!Array.isArray(header) ||
    !columns.every((column, index) => header[index] === column) ||
    !(header.length === columns.length ||
      (optionalLastColumn && header.length === columns.length + 1 &&
        header[columns.length] === optionalLastColumn))) return null;

  return rows.filter(Array.isArray);
}

function readText(value: unknown, maxLength: number, multiline = false): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") return undefined;

  const controls = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/;
  const text = value.trim();
  return text.length > maxLength || controls.test(value) ? undefined : text || null;
}

function readDisplayOrder(value: unknown): number | null {
  const order = typeof value === "string" && /^(0|[1-9][0-9]{0,15})$/.test(value) && value === value.trim()
    ? Number(value)
    : value;
  return typeof order === "number" && Number.isSafeInteger(order) && order >= 0 ? order : null;
}

function getAllowedMediaHosts(): ReadonlySet<string> {
  const hosts = (process.env.PROPERTY_MEDIA_HOSTS ?? "").split(",").map((host) => host.trim().toLowerCase());
  return new Set(hosts.filter((host) =>
    host.length <= 253 && dnsHostname.test(host) && host !== "drive.google.com" && host !== "docs.google.com",
  ));
}

function readImageUrl(value: unknown, allowedHosts: ReadonlySet<string>): string | null {
  if (typeof value !== "string" || value.length > 2048 ||
    /[^\x21-\x7e]|["<>\\^\x60{|}#]|%(?![0-9a-f]{2})/i.test(value)) return null;

  const host = /^https:\/\/([a-z0-9.-]+)\//i.exec(value)?.[1]?.toLowerCase();
  if (!host) return null;
  if (host === googleImageHost) {
    return /^https:\/\/lh3\.googleusercontent\.com\/d\/[A-Za-z0-9_-]{1,200}$/.test(value) ? value : null;
  }
  if (!allowedHosts.has(host)) return null;

  // These URLs are used directly by browser image elements. The server never fetches them.
  const url = URL.canParse(value) && new URL(value);
  return url && url.hostname === host ? url.href : null;
}

function readProperty(
  offerNumber: string,
  [, status, rawAddress, rawCity, rawCountry, rawRent, rawDescription, rawAvailability]: unknown[],
): CatalogProperty | null {
  if (status !== "active") return null;

  const streetAddress = readText(rawAddress, 180);
  const city = readText(rawCity, 100);
  const country = readText(rawCountry, 100);
  const rent = readText(rawRent, 100);
  const description = readText(rawDescription, 4000, true);
  if (!streetAddress || !city || !country || rent === undefined || description === undefined) return null;

  // Unknown or empty availability never hides the property or implies it is free.
  const availabilityStatus: PropertyAvailabilityStatus | undefined =
    rawAvailability === "available" || rawAvailability === "reserved" ||
    rawAvailability === "signed" || rawAvailability === "rented" ? rawAvailability : undefined;

  return {
    offerNumber,
    location: { streetAddress, city, country },
    rent: rent ?? undefined,
    description: description ?? undefined,
    availabilityStatus,
    features: [],
    media: { photos: [] },
  };
}

type CatalogMedia =
  | { type: "youtube"; videoId: string }
  | { type: "photo" | "floorplan"; image: PropertyImage };

function readMedia(type: unknown, source: unknown, rawAlt: unknown, hosts: ReadonlySet<string>): CatalogMedia | null {
  const alt = readText(rawAlt, 200);
  if (type === "youtube") {
    return alt !== undefined && isYouTubeVideoId(source) && source.length === 11
      ? { type, videoId: source }
      : null;
  }
  if ((type !== "photo" && type !== "floorplan") || !alt) return null;

  const url = readImageUrl(source, hosts);
  return url ? { type, image: { url, alt } } : null;
}

function orderedPropertyRows(
  rows: unknown[][],
  columns: number,
  catalog: ReadonlyMap<string, CatalogProperty>,
) {
  const ordered: { property: CatalogProperty; row: unknown[]; order: number }[] = [];
  for (const row of rows) {
    if (row.length !== columns) continue;

    const offerId = parsePropertyIdentifier(row[0]);
    const property = offerId && catalog.get(offerId);
    const order = readDisplayOrder(row[columns - 1]);
    if (property && order !== null) ordered.push({ property, row, order });
  }

  return ordered.sort((a, b) => a.order - b.order);
}

export function parsePropertyCatalog(tabs: unknown): ReadonlyMap<string, CatalogProperty> | null {
  if (!tabs || typeof tabs !== "object" || Array.isArray(tabs)) return null;
  const workbook = tabs as Record<string, unknown>;
  // Accept both the deployed seven-column schema and the new optional eighth
  // availability column, so the Production sheet can be migrated without downtime.
  const hasAvailabilityColumn = Array.isArray(workbook.Properties) &&
    Array.isArray(workbook.Properties[0]) &&
    workbook.Properties[0].length === propertyCatalogTabs.Properties.length + 1;
  const properties = readRows(workbook.Properties, propertyCatalogTabs.Properties, "availabilityStatus");
  const media = readRows(workbook.Media, propertyCatalogTabs.Media);
  const features = readRows(workbook.Features, propertyCatalogTabs.Features);
  if (!properties || !media || !features) return null;

  const catalog = new Map<string, CatalogProperty>();
  const seen = new Set<string>();
  for (const row of properties) {
    const offerNumber = normalizePropertyIdentifier(row[0]);
    if (!offerNumber) continue;

    if (seen.has(offerNumber)) {
      catalog.delete(offerNumber);
      continue;
    }

    // A conflicting row blocks publication even if it is itself malformed or inactive.
    seen.add(offerNumber);
    if (!parsePropertyIdentifier(row[0]) ||
      row.length > propertyCatalogTabs.Properties.length + (hasAvailabilityColumn ? 1 : 0)) continue;

    const property = readProperty(offerNumber, row);
    if (property) catalog.set(offerNumber, property);
  }

  const hosts = getAllowedMediaHosts();
  for (const { property, row: [, type, source, alt] } of orderedPropertyRows(
    media, propertyCatalogTabs.Media.length, catalog,
  )) {
    const entry = readMedia(type, source, alt, hosts);
    if (!entry) continue;

    if (entry.type === "youtube") {
      property.media.youtubeVideoId ??= entry.videoId;
    } else if (entry.type === "floorplan") {
      property.media.floorPlan ??= entry.image;
    } else if (property.media.photos.length < photoLimit &&
      !property.media.photos.some(({ url }) => url === entry.image.url)) {
      property.media.photos.push(entry.image);
    }
  }

  for (const { property, row: [, rawLabel, rawValue] } of orderedPropertyRows(
    features, propertyCatalogTabs.Features.length, catalog,
  )) {
    const label = readText(rawLabel, 80);
    const value = readText(rawValue, 250);
    if (label && value && property.features.length < featureLimit &&
      !property.features.some((feature) => feature.label === label)) {
      property.features.push({ label, value });
    }
  }

  return catalog;
}
