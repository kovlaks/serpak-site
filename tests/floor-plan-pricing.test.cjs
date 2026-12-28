const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const file=path.join(__dirname,"../app/pl/rzut-mieszkania/floor-plan-pricing.ts");
const mod=new Module(file,module);
mod._compile(ts.transpileModule(readFileSync(file,"utf8"),{
 compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},
}).outputText,file);
const {floorPlanQuote,parseArea,formatPrice,bracketLabel,floorPlanBrackets}=mod.exports;
const examples=[
 ["0",null],["0.01",150],["1",150],["10",150],["20",150],["25",150],["29.99",150],["30",150],["30.01",200],["35",200],["40",200],["49.99",200],["50",200],["50.01",250],["53",250],["60",250],["69.99",250],["70",250],["70.01",300],["75",300],["80",300],["90",300],["99.99",300],["100",300],["100.01",400],["120",400],["149.99",400],["150",400],["150.01",500],["175",500],["199.99",500],["200",500],["200.01",600],["225",600],["249.99",600],["250",600],["250.01",700],["275",700],["299.99",700],["300",700],["300.01","individual"],["350","individual"],["500","individual"],["1000","individual"],
];
test("all approved area examples and payment reconciliation",()=>{
 for(const [input,expected] of examples){
  const q=floorPlanQuote(input);
  if(expected===null) assert.equal(q.kind,"invalid",input);
  else if(expected==="individual"){
   assert.equal(q.kind,"individual",input); assert.equal("total" in q,false);assert.equal("remaining" in q,false);
  }else{
   assert.equal(q.kind,"standard",input);assert.equal(q.total,expected,input);
   assert.equal(q.advance,50);assert.equal(q.remaining,expected-50);
   assert.equal(q.total,q.advance+q.remaining);
  }
  if(input.includes(".")) assert.deepEqual(floorPlanQuote(input.replace(".",",")),q);
 }
});
test("independent oracle on every hundredth across all standard price brackets",()=>{
 const oracle=(c)=>c<=3000?150:c<=5000?200:c<=7000?250:c<=10000?300:c<=15000?400:c<=20000?500:c<=25000?600:c<=30000?700:null;
 for(let c=1;c<=30100;c++){
  const input=(c/100).toFixed(2), expected=oracle(c), q=floorPlanQuote(input);
  if(expected===null){assert.equal(q.kind,"individual");assert.equal(q.total,undefined);}
  else {assert.equal(q.kind,"standard",input);assert.equal(q.total,expected,input);assert.equal(q.remaining,expected-50);}
 }
});
test("invalid inputs do not produce commercial values; safe precise decimal input",()=>{
 for(const input of [""," ","\n","50\n","0","0.00","-1","+30","ab","30.01.01","30,00.1","1e2","Infinity","NaN","50.000","30.","1 000","90071992547409.92","9999999999999999999999"]){
  const q=floorPlanQuote(input);
  assert.equal(q.kind,"invalid",input);assert.equal("total" in q,false);
 }
 for(const [input,expected] of [[".01",1],[",01",1],["30.00",3000],["30,01",3001],["90071992547409.91",Number.MAX_SAFE_INTEGER]])assert.equal(parseArea(input),expected,input);
 assert.equal(floorPlanQuote("90071992547409.91").kind,"individual");
});
test("single typed bracket source and localized whole currency and precise range labels",()=>{
 assert.deepEqual(floorPlanBrackets.map(x=>[x.upper,x.price]),[[30,150],[50,200],[70,250],[100,300],[150,400],[200,500],[250,600],[300,700]]);
 for(const l of ["pl","ru","en"]){
  assert.match(formatPrice(200,l),/200/);assert.doesNotMatch(formatPrice(200,l),/[.,]/);
  assert.match(bracketLabel(1,l),/30.*50/);assert.match(bracketLabel(8,l),/300/);
 }
});
