const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const file=path.join(__dirname,"../app/pl/spacer-3d/virtual-tour-pricing.ts");
const mod=new Module(file,module);
mod._compile(ts.transpileModule(readFileSync(file,"utf8"),{
 compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},
}).outputText,file);
const {virtualTourQuote,parseArea,formatPrice,bracketLabel,virtualTourBrackets}=mod.exports;
const examples=[
 ["0",null],["0.01",500],["20",500],["30",500],["49.99",500],["50",500],["50.01",650],["53",650],["70",650],["99.99",650],["100",650],["100.01",850],["120",850],["150",850],["150.01",1050],["175",1050],["200",1050],["200.01",1250],["250",1250],["300",1250],["300.01","individual"],["350","individual"],["500","individual"],
];
test("all approved area examples and payment reconciliation",()=>{
 for(const [input,expected] of examples){
  const q=virtualTourQuote(input);
  if(expected===null) assert.equal(q.kind,"invalid",input);
  else if(expected==="individual"){
   assert.equal(q.kind,"individual",input); assert.equal("total" in q,false);assert.equal("remaining" in q,false); assert.equal("advance" in q,false);
  }else{
   assert.equal(q.kind,"standard",input);assert.equal(q.total,expected,input);
   assert.equal(q.advance,100);assert.equal(q.remaining,expected-100);
   assert.equal(q.total,q.advance+q.remaining);
  }
  if(input.includes(".")) assert.deepEqual(virtualTourQuote(input.replace(".",",")),q);
 }
});
test("independent oracle on every hundredth across all standard price brackets",()=>{
 const oracle=(c)=>c<=5000?500:c<=10000?650:c<=15000?850:c<=20000?1050:c<=30000?1250:null;
 for(let c=1;c<=30100;c++){
  const input=(c/100).toFixed(2), expected=oracle(c), q=virtualTourQuote(input);
  assert.deepEqual(virtualTourQuote(input.replace(".",",")),q);
  if(expected===null){assert.equal(q.kind,"individual");assert.equal(q.total,undefined);}
  else {assert.equal(q.kind,"standard",input);assert.equal(q.total,expected,input);assert.equal(q.remaining,expected-100);}
 }
});
test("invalid inputs do not produce commercial values; safe precise decimal input",()=>{
 for(const input of [""," ","\n","50\n","0","0.00","-1","+30","ab","30.01.01","30,00.1","1e2","Infinity","NaN","50.000","30.","1 000","90071992547409.92","9999999999999999999999"]){
  const q=virtualTourQuote(input);
  assert.equal(q.kind,"invalid",input);assert.equal("total" in q,false);
 }
 for(const [input,expected] of [[".01",1],[",01",1],["30.00",3000],["30,01",3001],["90071992547409.91",Number.MAX_SAFE_INTEGER]])assert.equal(parseArea(input),expected,input);
 assert.equal(virtualTourQuote("90071992547409.91").kind,"individual");
});
test("single typed bracket source and localized whole currency and precise range labels",()=>{
 assert.deepEqual(virtualTourBrackets.map(x=>[x.upper,x.price]),[[50,500],[100,650],[150,850],[200,1050],[300,1250]]);
 for(const l of ["pl","ru","en"]){
  assert.match(formatPrice(1050,l),/1\s050/);assert.doesNotMatch(formatPrice(1250,l),/[.,]/);
  assert.match(bracketLabel(1,l),/50.*100/);assert.match(bracketLabel(5,l),/300/);
 }
});
