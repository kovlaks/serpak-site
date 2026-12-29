import { detailInstallmentCount } from "../detail-commission-money";
import { publicAssistance, publicDiscount, publicSchedule } from "../public-money";
import { agreementIllustration } from "../umowa-najmu/agreement-money";
import { floorPlanBrackets, floorPlanQuote, bracketLabel as floorLabel } from "../rzut-mieszkania/floor-plan-pricing";
import { virtualTourBrackets, virtualTourQuote, bracketLabel as tourLabel } from "../spacer-3d/virtual-tour-pricing";
import { EPC_PRICES, APARTMENT_PRICE, HOUSE_PRICE } from "../swiadectwo-energetyczne/epc-pricing";

export type Locale = "pl" | "ru" | "en";
export const servicePaths = ["najem-solo","najem-split","asystent-najmu","umowa-najmu","rzut-mieszkania","spacer-3d","swiadectwo-energetyczne"] as const;
export const sectionIds = ["plans","plans","assistance","agreement","floor-plan","virtual-tour","certificate"] as const;
export const rent = 4800;
export const area = 53;
export const months = detailInstallmentCount;
export const commission = rent;
export const first = publicSchedule(rent * 100)[0] / 100;
export const deferred = commission - first;
export const assistance = publicAssistance(rent * 100) / 100;
export const annualAssistance = assistance * months;
export const agreement = agreementIllustration(rent * 100);
const floor = floorPlanQuote(String(area));
const tour = virtualTourQuote(String(area));
if (floor.kind !== "standard" || tour.kind !== "standard") throw new Error("Pricing example must use standard tariffs");
export const floorExample = floor;
export const tourExample = tour;
export const combinedVisual = floor.total + tour.total;
export const discountExamples = [3,6,9,12].map(periods => {
  const {discount,newTotal} = publicDiscount(rent * 100, periods);
  return {periods,discount:discount/100,newTotal:newTotal/100};
});
export const scenarios = [
  [commission], [commission,tour.total], [commission,APARTMENT_PRICE],
  [commission,tour.total,APARTMENT_PRICE], [commission,annualAssistance],
  [commission,tour.total,annualAssistance], [commission,tour.total,APARTMENT_PRICE,annualAssistance],
].map(terms => ({terms,total:terms.reduce((a,b)=>a+b,0)}));
export { floorPlanBrackets, virtualTourBrackets, floorLabel, tourLabel, EPC_PRICES, APARTMENT_PRICE, HOUSE_PRICE };
export function money(value:number,locale:Locale) {
  const amount=String(value).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0");
  return locale==="en" ? `PLN\u00a0${amount}` : `${amount}\u00a0zł`;
}
