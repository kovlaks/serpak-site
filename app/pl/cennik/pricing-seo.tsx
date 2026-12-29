import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import { type Locale, servicePaths, floorPlanBrackets, virtualTourBrackets, EPC_PRICES, floorLabel, tourLabel } from "./pricing-data";
import { pricingCopy } from "./pricing-copy";
const site="https://www.serpakowski.pl";
const locales={pl:"pl_PL",ru:"ru_RU",en:"en_US"} as const;
const alternates={pl:site+"/pl/cennik",ru:site+"/ru/cennik",en:site+"/en/cennik","x-default":site+"/pl/cennik"};
const text={
 pl:{title:"Cennik usług nieruchomości w Warszawie | SERPAKOWSKI",description:"Sprawdź prowizję za wynajem mieszkania, Najem Solo i Split, ceny usług dodatkowych oraz przykładowe koszty. Wszystkie ceny agencji zawierają VAT.",alt:"SERPAKOWSKI Nieruchomości, panorama Warszawy."},
 ru:{title:"Стоимость услуг агентства недвижимости в Варшаве | SERPAKOWSKI",description:"Стоимость посредничества при сдаче квартиры, тарифы Solo и Split, дополнительные услуги и примеры расчётов. Все цены агентства включают НДС.",alt:"SERPAKOWSKI Nieruchomości, панорама Варшавы."},
 en:{title:"Estate Agency Fees and Pricing in Warsaw | SERPAKOWSKI",description:"Compare letting agency fees, Solo and Split payment options, additional services and practical cost examples. All agency prices include VAT.",alt:"SERPAKOWSKI Nieruchomości, Warsaw skyline."},
};
export function createPricingMetadata(locale:Locale):Metadata {
 const t=text[locale]; const language=locales[locale];
 return {...createSeoMetadata({title:t.title,description:t.description,canonicalPath:`/${locale}/cennik`,languages:alternates,locale:language,alternateLocale:Object.values(locales).filter(v=>v!==language),socialImage:{url:site+`/social/home-${locale}.jpg`,width:1200,height:630,alt:t.alt}}),title:{absolute:t.title},robots:{index:true,follow:true}};
}
// Reference the authoritative existing offers without creating competing price or service entities.
const existingOffers=["solo-payment","split-payment","rental-assistance-offer","rental-agreement-preparation-offer","floor-plan-2d-offer","virtual-tour-3d-offer","energy-performance-certificate-offer"] as const;
export function PricingStructuredData({locale}:{locale:Locale}) {
 const url=alternates[locale]; const c=pricingCopy[locale]; const t=text[locale];
 const refs=existingOffers.flatMap((id,i)=>i===4?floorPlanBrackets.map(b=>id+"-"+b.upper):i===5?virtualTourBrackets.map(b=>id+"-"+b.upper):i===6?EPC_PRICES.map(b=>id+"-"+b.type):[id]);
 const fixedOffers=[
 ...floorPlanBrackets.map((b,i)=>({id:"floor-plan-2d-offer-"+b.upper,service:"floor-plan-2d",route:servicePaths[4],name:c.services[4]+": "+floorLabel(i,locale),price:b.price,region:{"@type":"City",name:"Warszawa"}})),
 ...virtualTourBrackets.map((b,i)=>({id:"virtual-tour-3d-offer-"+b.upper,service:"virtual-tour-3d",route:servicePaths[5],name:c.services[5]+": "+tourLabel(i,locale),price:b.price,region:{"@type":"City",name:"Warszawa"}})),
 ...EPC_PRICES.map(b=>({id:"energy-performance-certificate-offer-"+b.type,service:"energy-performance-certificate",route:servicePaths[6],name:c.services[6]+": "+c.labels[b.type==="flat"?10:11],price:b.total,region:{"@type":"Country",name:"Poland"}})),
 ].map(o=>({"@type":"Offer","@id":site+"/#"+o.id,name:{"@value":o.name,"@language":locale},price:o.price,priceCurrency:"PLN",priceSpecification:{"@type":"PriceSpecification",price:o.price,priceCurrency:"PLN",valueAddedTaxIncluded:true},eligibleRegion:o.region,offeredBy:{"@id":site+"/#realestateagent"},itemOffered:{"@id":site+"/#"+o.service},url:site+`/${locale}/${o.route}`}));
 const graph={"@context":"https://schema.org","@graph":[
 {"@type":"CollectionPage","@id":url+"#webpage",url,inLanguage:locale,name:t.title,description:t.description,isPartOf:{"@id":site+"/#website"},about:{"@id":site+"/#realestateagent"},mainEntity:[{"@id":url+"#pricing-list"},{"@id":url+"#offer-catalog"}]},
 {"@type":"ItemList","@id":url+"#pricing-list",name:c.headings[0],numberOfItems:servicePaths.length,itemListElement:servicePaths.map((path,i)=>({"@type":"ListItem",position:i+1,name:c.services[i],url:site+`/${locale}/${path}`,item:{"@id":site+"/#"+(i===6?"energy-performance-certificate":existingOffers[i])}}))},
 {"@type":"OfferCatalog","@id":url+"#offer-catalog",name:c.headings[0],itemListElement:refs.map(id=>({"@id":site+"/#"+id}))},
 ...fixedOffers
 ]};
 // Fixed gross tariffs use the same IDs and source constants as the individual service pages.
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/>;
}
