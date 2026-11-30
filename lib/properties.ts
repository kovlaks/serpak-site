import "server-only";

import { findVideoOffer } from "./property-video/registry";
import { isYouTubeVideoId } from "./property-video/validation";

type PropertyImage = { url: string; alt: string };

type PropertyMedia = {
  youtubeVideoId: string;
  photos?: readonly PropertyImage[];
  floorPlan?: PropertyImage;
};

type PropertyPresentation = {
  rent?: string;
  features?: readonly { label: string; value: string }[];
  description?: string;
  media: Omit<PropertyMedia, "youtubeVideoId">;
};

type PublicProperty = Omit<PropertyPresentation, "media"> & {
  offerNumber: string;
  location: { streetAddress: string; city: string; country: string };
  media: PropertyMedia;
};

// Future server-side records. The public listing lookup never reads or returns them.
type OwnerReport = {
  statistics: {
    listingViews: number;
    inquiries: number;
    scheduledViewings: number;
    completedViewings: number;
  };
  viewings: readonly { date: string; status: string; feedback?: string }[];
  rentalProgress: readonly { stage: string; status: string }[];
};

type ConfidentialDocumentReference = { documentId: string; title: string };

export type PrivatePropertyData = {
  ownerReport: OwnerReport;
  documents: readonly ConfidentialDocumentReference[];
};

// Only explicitly listed offers get a page. Location and video stay in the shared registry.
const presentations: ReadonlyMap<string, PropertyPresentation> = new Map([
  ["01U/1126", { media: {} }],
]);

export function getPublicPropertyIds(): string[] {
  return Array.from(presentations.keys(), (offerNumber) => offerNumber.replace("/", "-"));
}

export function findPublicProperty(offerId: string): PublicProperty | undefined {
  const offerNumber = offerId.replace("-", "/");
  if (offerNumber.replace("/", "-") !== offerId) return undefined;

  const presentation = presentations.get(offerNumber);
  if (!presentation) return undefined;

  const offer = findVideoOffer(offerNumber);
  if (!offer || !isYouTubeVideoId(offer.youtubeVideoId)) {
    throw new Error(`Missing or invalid video registry entry for offer ${offerNumber}`);
  }

  return {
    ...presentation,
    offerNumber: offer.offerNumber,
    location: {
      streetAddress: offer.streetAddress,
      city: offer.city,
      country: offer.country,
    },
    media: { ...presentation.media, youtubeVideoId: offer.youtubeVideoId },
  };
}
