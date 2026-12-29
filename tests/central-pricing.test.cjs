const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const modules = new Map();
function readTs(filename) {
  if (modules.has(filename)) return modules.get(filename).exports;
  const m = new Module(filename, module);
  modules.set(filename,m);
  m.filename=filename;
  m.paths=module.paths;
  m.require=request=>request.startsWith(".")?readTs(path.resolve(path.dirname(filename),request+".ts")):Module.prototype.require.call(m,request);
  m._compile(ts.transpileModule(readFileSync(filename,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,filename);
  return m.exports;
}
const base=path.join(__dirname,"..","app","pl");
const p=readTs(path.join(base,"cennik","pricing-data.ts"));
const f=readTs(path.join(base,"rzut-mieszkania","floor-plan-pricing.ts"));
const v=readTs(path.join(base,"spacer-3d","virtual-tour-pricing.ts"));
const copy=readTs(path.join(base,"cennik","pricing-copy.ts")).pricingCopy;

test("Central pricing static examples reconcile independently with approved amounts",()=>{
 assert.equal(p.commission,4800);
 assert.equal(p.first,400);
 assert.equal(p.first*p.months,p.commission);
 assert.equal(p.deferred,4400);
 assert.equal(p.assistance,240);
 assert.equal(p.annualAssistance,2880);
 assert.deepEqual(p.agreement,{total:440,first:220,second:220});
 assert.deepEqual([p.floorExample.total,p.floorExample.advance,p.floorExample.remaining],[250,50,200]);
 assert.deepEqual([p.tourExample.total,p.tourExample.advance,p.tourExample.remaining],[650,100,550]);
 assert.equal(p.combinedVisual,900);
 assert.deepEqual(p.EPC_PRICES.map(x=>[x.total,x.advance,x.balance]),[[149,50,99],[249,50,199]]);
 assert.deepEqual(p.discountExamples.map(x=>[x.periods,x.discount,x.newTotal]),[[3,3600,1200],[6,2400,2400],[9,1200,3600],[12,0,4800]]);
 assert.deepEqual(p.scenarios.map(x=>x.total),[4800,5450,4949,5599,7680,8330,8479]);
 assert.deepEqual(p.scenarios.map(x=>x.terms),[[4800],[4800,650],[4800,149],[4800,650,149],[4800,2880],[4800,650,2880],[4800,650,149,2880]]);
});
test("Tariff boundaries and immediately higher hundredths match existing helpers",()=>{
 for(const [brackets,quote,expected] of [
  [p.floorPlanBrackets,f.floorPlanQuote,[[30,150],[50,200],[70,250],[100,300],[150,400],[200,500],[250,600],[300,700]]],
  [p.virtualTourBrackets,v.virtualTourQuote,[[50,500],[100,650],[150,850],[200,1050],[300,1250]]],
 ]) {
  assert.deepEqual(brackets.map(x=>[x.upper,x.price]),expected);
  for(let i=0;i<expected.length;i++){
   const [upper,price]=expected[i];
   assert.equal(quote(String(upper)).total,price);
   const higher=quote(upper+".01");
   if(i===expected.length-1) assert.equal(higher.kind,"individual");
   else assert.equal(higher.total,expected[i+1][1]);
  }
 }
});
test("Each locale has the same sections, service categories, examples and checklist",()=>{
 for(const locale of ["pl","ru","en"]){
  const c=copy[locale];
  assert.equal(c.headings.length,14);
  assert.equal(c.services.length,7);
  assert.equal(c.prices.length,7);
  assert.equal(c.models.length,7);
  assert.equal(c.scenarioNames.length,p.scenarios.length);
  assert.equal(c.checklist.length,16);
  assert.equal(c.faqExtra.length,7);
  assert.equal(c.externalRows.length,6);
  assert.equal(c.comparison.length,9);
  assert.equal(c.periodLabels.length,3);
  assert.match(c.assistance,/5%/);
 }
});
