import 'server-only';

import { normalizeOfferNumber } from './validation';

type VideoOffer = {
  offerNumber: string;
  country: string;
  city: string;
  streetAddress: string;
  youtubeVideoId: string;
};

// Add real offers here. Include only the street name and building number in streetAddress.
const videoOffers: readonly VideoOffer[] = [
  {
    offerNumber: '01U-1126',
    country: 'Polska',
    city: 'Warszawa',
    streetAddress: 'ul. Pieskowa Skała 15',
    youtubeVideoId: 'Xm7hcoBWiHQ',
  },
];

export function findVideoOffer(offerNumber: string): VideoOffer | undefined {
  const identifier = normalizeOfferNumber(offerNumber);
  return videoOffers.find((offer) => offer.offerNumber === identifier);
}
