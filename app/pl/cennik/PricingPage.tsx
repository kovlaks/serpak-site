import type { ReactNode } from "react";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import homeStyles from "../home.module.css";
import { EpcFaq } from "../swiadectwo-energetyczne/EpcFaq";
import { splitCopy } from "../najem-split/split-copy";
import { assistanceCopy } from "../asystent-najmu/assistance-copy";
import { agreementCopy } from "../umowa-najmu/agreement-copy";
import { floorPlanCopy } from "../rzut-mieszkania/floor-plan-copy";
import { virtualTourCopy } from "../spacer-3d/virtual-tour-copy";
import { epcCopy } from "../swiadectwo-energetyczne/epc-copy";
import { PricingHeader } from "./PricingHeader";
import { PricingStructuredData } from "./pricing-seo";
import { pricingCopy } from "./pricing-copy";
import { type Locale, servicePaths, sectionIds, money, rent, area, months, commission, first, deferred, assistance, annualAssistance, agreement, floorExample, tourExample, combinedVisual, discountExamples, scenarios, floorPlanBrackets, virtualTourBrackets, floorLabel, tourLabel, EPC_PRICES, APARTMENT_PRICE, HOUSE_PRICE } from "./pricing-data";

const panel="min-w-0 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 min-[375px]:p-5 sm:p-8";
const heading="break-words font-serif text-[1.65rem] leading-tight text-white min-[375px]:text-3xl sm:text-4xl";
const body="leading-relaxed text-neutral-200/90";
const focus="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";
const linkClass="inline-flex min-h-11 items-center gap-1 font-semibold text-amber-100 underline underline-offset-4 "+focus;
const primary="inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 "+focus;
const sectionClass="min-w-0 scroll-mt-24 space-y-4";
const cell="min-w-0 border-b border-white/10 px-2 py-3 align-top [overflow-wrap:anywhere] sm:px-4";
const listClass="list-disc space-y-2 pl-5 marker:text-amber-300 "+body;

function Section({id,title,children}:{id:string;title:string;children:ReactNode}) {
 return <section id={id} tabIndex={-1} aria-labelledby={id+"-title"} className={sectionClass}><h2 id={id+"-title"} className={heading}>{title}</h2>{children}</section>;
}
function Price({value}:{value:string}) {return <strong className="whitespace-nowrap tabular-nums text-amber-100">{value}</strong>}
function Table({caption,headers,rows,firstWide=false}:{caption:string;headers:string[];rows:ReactNode[][];firstWide?:boolean}) {
 return <div className="min-w-0 rounded-2xl bg-[#0A2530] ring-1 ring-white/10">
  <table className="w-full table-fixed text-left text-sm leading-relaxed text-neutral-100 sm:text-base">
   <caption className="px-3 py-3 text-left font-semibold text-amber-100">{caption}</caption>
   <colgroup>{headers.map((h,i)=><col key={h} style={firstWide&&i===0?{width:headers.length===3?"40%":"48%"}:undefined}/>)}</colgroup>
   <thead className="bg-white/5 text-amber-100"><tr>{headers.map(h=><th key={h} scope="col" className={cell+" font-semibold"}>{h}</th>)}</tr></thead>
   <tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j} className={cell+" font-medium text-white"}>{v}</th>:<td key={j} className={cell}>{v}</td>)}</tr>)}</tbody>
  </table>
 </div>;
}
function Cards({labels,rows}:{labels:string[];rows:ReactNode[][]}) {
 return <div className="grid gap-3 md:grid-cols-2">{rows.map((r,i)=><article key={i} className="min-w-0 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-white/10"><h3 className="font-serif text-xl text-white">{r[0]}</h3><dl className="mt-3 space-y-2">{r.slice(1).map((v,j)=><div key={j} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/10 pt-2"><dt className="text-sm text-neutral-200">{labels[j]}</dt><dd className="min-w-0 text-amber-100">{v}</dd></div>)}</dl></article>)}</div>;
}

export function PricingPage({locale}:{locale:Locale}) {
 const t=pricingCopy[locale];const h=t.headings;const l=t.labels;const s=splitCopy[locale];const f=floorPlanCopy[locale];const v=virtualTourCopy[locale];const e=epcCopy[locale];const a=agreementCopy[locale];
 const m=(n:number)=>money(n,locale);const cash=(n:number)=><Price value={m(n)}/>;
 const values:Record<string,string>={rent:m(rent),area:String(area),deferred:m(deferred),assistance:m(assistance),annual:m(annualAssistance),fixed:m(agreement.total-assistance),agreement:m(agreement.total),half:m(agreement.first),floor:m(floorExample.total),tour:m(tourExample.total),combo:m(combinedVisual),floorMin:m(floorPlanBrackets[0].price),tourMin:m(virtualTourBrackets[0].price),flat:m(APARTMENT_PRICE),house:m(HOUSE_PRICE)};
 const fmt=(text:string)=>text.replace(/\{(\w+)\}/g,(_,key:string)=>values[key]??"");
 const url=(i:number,calc=false)=>`/${locale}/${servicePaths[i]}${calc?"#"+(locale==="en"?"calculator":"kalkulator"):""}`;
 const links=(i:number,calc=true)=><div className="flex flex-wrap gap-x-5 gap-y-1"><a className={linkClass} href={url(i)}>{t.services[i]}: {l[13]}</a>{calc&&<a className={linkClass} href={url(i,true)}>{l[14]}</a>}</div>;
 const note=(text:string)=><p className={body}>{fmt(text)}</p>;
 const example=(total:number,advance:number,balance:number)=><Cards labels={[l[9],l[7],l[8]]} rows={[[`${l[4]}: ${area}\u00a0m²`,cash(total),cash(advance),cash(balance)]]}/>;
 const navIds=["overview","plans","included","discount","assistance","examples","faq","contact"];
 const comparison=[
  [cash(commission),cash(commission)],[cash(commission),cash(first)],[1,months],[t.comparisonValues[0],cash(first)],[cash(0),cash(0)],[cash(0),cash(0)],[t.comparisonValues[1],t.comparisonValues[1]],[t.comparisonValues[2],t.comparisonValues[2]],[t.comparisonValues[3],t.comparisonValues[3]]
 ];
 const samplePrices=[cash(commission),<Price value={`${months} × ${m(first)}`}/>,<span>{cash(assistance)} {l[22]}</span>,cash(agreement.total),cash(floorExample.total),cash(tourExample.total),cash(APARTMENT_PRICE)];
 const faq=[...([0,1,7,2,3,6,4,8,10,9,11,12,15].map(i=>t.checklist[i])),...t.faqExtra].map(([q,a])=>({q,a}));
 const checklistLinks:Record<number,string>={0:"#plans",4:"#plans",5:"#plans",8:"#discount",9:"#agreement",10:"#floor-plan",11:"#virtual-tour",12:"#certificate",13:"#included",14:"#included",15:"#overview"};
 return <div lang={locale} className={homeStyles.home}>
  <PricingStructuredData locale={locale}/><PricingHeader locale={locale}/>
  <main className="mx-auto max-w-6xl min-w-0 space-y-9 px-4 pb-20 pt-20 min-[375px]:pt-24 sm:space-y-12 sm:px-6 sm:pt-28 lg:px-8">
   <section aria-labelledby="pricing-title" className="min-w-0 space-y-3 rounded-3xl bg-gradient-to-r from-[#0F3A4D] via-[#0C2D3A] to-[#0C2D3A] p-4 ring-1 ring-white/10 min-[375px]:p-5 sm:p-8">
    <h1 id="pricing-title" className="font-serif text-3xl leading-tight text-white sm:text-5xl">{t.title}</h1>
    <p className={"max-w-3xl "+body}>{t.lead}</p>
    <p className="font-semibold leading-relaxed text-amber-100">{t.vat}</p>
   </section>
   <nav aria-label={t.title} className="!mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-8">{t.nav.map((label,i)=><a key={navIds[i]} href={"#"+navIds[i]} className={"flex min-h-11 items-center justify-center rounded-xl bg-[#123746] px-2 py-1 text-center text-sm leading-tight text-amber-100 [overflow-wrap:anywhere] ring-1 ring-white/10 hover:bg-white/10 "+focus}>{label}</a>)}</nav>
   <Section id="overview" title={h[0]}>
    <Table caption={l[3]} headers={[l[0],l[1]]} firstWide rows={t.services.map((name,i)=>[<a className={"inline-block min-h-11 max-w-full font-semibold text-amber-100 underline underline-offset-4 [overflow-wrap:anywhere] "+focus} href={"#"+sectionIds[i]}>{name}</a>,<div className="space-y-1"><p className="font-semibold text-amber-100">{fmt(t.prices[i])}</p><p>{t.models[i]}</p></div>])}/>
    {note(l[23])}
   </Section>
   <Section id="plans" title={h[1]}>
    {note(s.payment.summary[0])}{note(s.payment.summary[1])}{note(t.initial)}
    <Table caption={l[4]} headers={[l[2],t.services[0],t.services[1]]} firstWide rows={t.comparison.map((label,i)=>[label,...comparison[i]])}/>
    {note(s.payment.summary[2])}{note(s.payment.details[1])}{note(t.deferred)}{note(t.late)}{note(s.contact.pilot)}
    <div className="flex flex-wrap gap-x-5"><a href={`/${locale}/landlord`} className={linkClass}>{locale==="pl"?"Kompleksowe pośrednictwo":locale==="ru"?"Комплексное посредничество":"Comprehensive letting brokerage"}</a><a href={url(0)} className={linkClass}>{t.services[0]}</a><a href={url(1)} className={linkClass}>{t.services[1]}</a><a href={url(1,true)} className={linkClass}>{l[14]}</a></div>
   </Section>
   <Section id="included" title={h[2]}>
    <div className="grid gap-3 sm:grid-cols-2">{t.groups.map(([name,items])=><article key={name} className={panel}><h3 className="font-serif text-xl text-white sm:text-2xl">{name}</h3><ul className={"mt-3 "+listClass}>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
    <p className={panel+" "+body}>{t.extras}</p>
   </Section>
   <Section id="discount" title={h[3]}>
    {note(s.discount.intro)}<ul className={listClass}>{s.discount.conditions.slice(0,4).map(p=><li key={p}>{p}</li>)}</ul>
    {note(t.periodIntro)}
    <Table caption={l[4]} headers={t.periodLabels} rows={discountExamples.map(x=>[x.periods,cash(x.discount),cash(x.newTotal)])}/>
    {s.discount.details.map(p=><p key={p} className={body}>{p}</p>)}
    <a href={url(1)+"#rabat"} className={linkClass}>{h[3]}: {l[14]}</a>
   </Section>
   <Section id="assistance" title={h[4]}>
    {note(t.assistance)}<div className={panel}><strong className="font-serif text-3xl text-amber-100">{m(assistance)} <span className="text-base font-sans">{l[22]}</span></strong><p className={"mt-2 "+body}>{fmt(t.annual)}</p></div>{note(assistanceCopy[locale].cancellation)}{links(2)}
   </Section>
   <Section id="agreement" title={h[5]}>
    {note(t.agreement)}
    <Cards labels={[l[9],a.calculator.first,a.calculator.second]} rows={[[l[4],cash(agreement.total),cash(agreement.first),cash(agreement.second)]]}/>
    <ul className={listClass}>{a.hero.benefits.map(p=><li key={p}>{p}</li>)}</ul>{note(a.hero.deadline)}{links(3)}
   </Section>
   <Section id="floor-plan" title={h[6]}>
    {note(t.floor)}
    <Table caption={f.calculator.tableCaption} headers={[l[5],l[3]]} rows={[...floorPlanBrackets.map((bracket,i)=>[floorLabel(i,locale),cash(bracket.price)]),[floorLabel(floorPlanBrackets.length,locale),l[6]]]}/>
    {example(floorExample.total,floorExample.advance,floorExample.remaining)}
    {note(f.calculator.paymentTerms)}{note(f.calculator.outside)}{note(f.calculator.floors)}{note(f.calculator.areaRule)}{note(f.process.steps[2][1])}{note(f.process.steps[3][1])}{note(f.calculator.refund)}{note(f.comparison.brokerage)}{links(4)}
   </Section>
   <Section id="virtual-tour" title={h[7]}>
    {note(t.tour)}
    <Table caption={v.calculator.tableCaption} headers={[l[5],l[3]]} rows={[...virtualTourBrackets.map((bracket,i)=>[tourLabel(i,locale),cash(bracket.price)]),[tourLabel(virtualTourBrackets.length,locale),l[6]]]}/>
    {example(tourExample.total,tourExample.advance,tourExample.remaining)}
    {note(v.calculator.paymentTerms)}{note(v.calculator.included)}{note(v.calculator.outside)}{note(v.calculator.areaRule)}{note(v.calculator.floors)}{note(v.access.text)}{note(v.access.portals)}{note(v.calculator.refund)}
    <p className={panel+" "+body}>{fmt(t.combo)}</p>{links(5)}
   </Section>
   <Section id="certificate" title={h[8]}>
    {note(t.epc)}
    <Cards labels={[l[3],l[7],l[8]]} rows={EPC_PRICES.map(item=>[item.type==="flat"?l[10]:l[11],cash(item.total),cash(item.advance),cash(item.balance)])}/>
    <p className={body}><strong className="text-white">{l[12]}: {l[6]}.</strong></p>
    {note(e.pricing.payment)}{note(e.delivery.text)}{note(e.delivery.paper)}{links(6,false)}
   </Section>
   <Section id="external-costs" title={h[9]}>
    <Cards labels={[l[18],l[19]]} rows={t.externalRows}/>{note(t.externalNote)}
   </Section>
   <Section id="examples" title={h[10]}>
    {note(t.scenarioIntro)}
    <Table caption={l[4]} headers={[l[0],l[3]]} rows={t.services.map((service,i)=>[service,samplePrices[i]])}/>
    <Table caption={l[20]} headers={[l[20],l[21]]} firstWide rows={scenarios.map((scenario,i)=>[t.scenarioNames[i],<div className="space-y-1"><div className="text-xs sm:text-sm">{scenario.terms.map(m).join(" + ")}</div>{cash(scenario.total)}</div>])}/>
    {note(t.scenarioNote)}
   </Section>
   <Section id="checklist" title={h[11]}>
    <Table caption={h[11]} headers={[l[15],l[16]]} rows={t.checklist.map(([q,a],i)=>[q,<div>{a}{checklistLinks[i]&&<div><a href={checklistLinks[i]} className={linkClass}>{l[13]}</a></div>}</div>])}/>
   </Section>
   <div id="faq" className="scroll-mt-24"><EpcFaq heading={h[12]} items={faq}/></div>
   <Section id="contact" title={h[13]}>
    <div className={panel+" space-y-3"}>{note(t.contact)}{note(t.languages)}<a className={primary} href={`/${locale}#contact`}>{t.cta}</a></div>
   </Section>
  </main>
  {locale==="en"?<SiteFooterEn/>:locale==="ru"?<SiteFooterPl locale="ru"/>:<SiteFooterPl/>}
 </div>;
}
