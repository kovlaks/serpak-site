export { normalizePropertyIdentifier as normalizeOfferNumber } from '../property-identifier';

export function isYouTubeVideoId(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{11}$/.test(value);
}
