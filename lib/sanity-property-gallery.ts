import "server-only";

import { unstable_cache } from "next/cache";
import { parsePropertyIdentifier } from "./property-identifier";

const projectId = "e2iepzk2";
const dataset = "production";
export const pilotGalleryProperty = "01U-1126";
const imagePrefix = `https://cdn.sanity.io/images/${projectId}/${dataset}/`;

type GalleryField = "publicPhotos" | "ownerPhotos";
export type GalleryPhoto = { url: string; alt: string; srcSet?: string; thumbnailUrl?: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function imageUrl(source: string, width: number) {
  return `${source}?w=${width}&fit=max&auto=format`;
}

function parsePhoto(value: unknown, index: number): GalleryPhoto | undefined {
  if (!isRecord(value)) return;
  const { assetUrl } = value;
  if (typeof assetUrl !== "string" || !assetUrl.startsWith(imagePrefix)) return;
  const dimensions = /^[a-z0-9]+-([1-9]\d*)x[1-9]\d*\.[a-z0-9]+$/i.exec(assetUrl.slice(imagePrefix.length));
  if (!dimensions) return;

  const variants = [480, 768, 1200, 1600];
  const maxWidth = Math.min(Number(dimensions[1]), variants[variants.length - 1]);
  const widths = [...variants.filter((width) => width < maxWidth), maxWidth];
  const alt = typeof value.alt === "string" && value.alt.trim()
    ? value.alt.trim()
    : `Zdjęcie nieruchomości ${index + 1}`;
  return {
    url: imageUrl(assetUrl, maxWidth),
    alt,
    srcSet: widths.map((width) => `${imageUrl(assetUrl, width)} ${width}w`).join(", "),
    thumbnailUrl: imageUrl(assetUrl, Math.min(maxWidth, 192)),
  };
}

const readPublishedGallery = unstable_cache(async (field: GalleryField): Promise<GalleryPhoto[] | null> => {
  const url = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("perspective", "published");
  url.searchParams.set("$propertyIdentifiers", JSON.stringify([
    pilotGalleryProperty,
    pilotGalleryProperty.replace("-", "/"),
  ]));
  url.searchParams.set("query", `*[_type == "propertyGallery" && propertyIdentifier in $propertyIdentifiers][0...2]{
    "photos": ${field}[]{"assetUrl": asset->url, alt}
  }`);

  const response = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(2_500),
  });
  if (!response.ok) throw new Error("Sanity gallery request failed");

  const body: unknown = await response.json();
  if (!isRecord(body)) throw new Error("Invalid Sanity gallery response");
  if (!Array.isArray(body.result)) throw new Error("Invalid Sanity gallery result");
  if (body.result.length !== 1) return null;
  const [document] = body.result;
  if (!isRecord(document)) throw new Error("Invalid Sanity gallery document");
  const { photos } = document;
  if (photos === null) return [];
  if (!Array.isArray(photos)) throw new Error("Invalid Sanity gallery field");
  const valid: GalleryPhoto[] = [];
  for (const entry of photos) {
    const photo = parsePhoto(entry, valid.length);
    if (photo) valid.push(photo);
  }
  if (photos.length > 0 && valid.length === 0) throw new Error("Sanity gallery has no valid image references");
  return valid;
}, ["sanity-property-gallery", projectId, dataset, pilotGalleryProperty], { revalidate: 120 });

export async function getPropertyGallery(
  propertyIdentifier: string,
  field: GalleryField,
  fallback: GalleryPhoto[] = [],
): Promise<GalleryPhoto[]> {
  if (parsePropertyIdentifier(propertyIdentifier) !== pilotGalleryProperty) return fallback;
  try {
    return (await readPublishedGallery(field)) ?? fallback;
  } catch {
    return fallback;
  }
}
