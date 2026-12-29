const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const file=path.join(__dirname,"../app/pl/swiadectwo-energetyczne/epc-pricing.ts");
const mod=new Module(file,module);
mod._compile(ts.transpileModule(readFileSync(file,"utf8"),{
 compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},
}).outputText,file);
const {APARTMENT_PRICE,HOUSE_PRICE,ADVANCE,EPC_PRICES,formatPrice}=mod.exports;

test("approved standard gross prices and credited advances",()=>{
  assert.equal(APARTMENT_PRICE,149);
  assert.equal(HOUSE_PRICE,249);
  assert.equal(ADVANCE,50);
  assert.deepEqual(EPC_PRICES.map(({type,total,advance,balance})=>[type,total,advance,balance]),[
    ["flat",149,50,99], ["house",249,50,199],
  ]);
  for(const item of EPC_PRICES) assert.equal(item.advance+item.balance,item.total);
});
test("localised whole PLN without changing retail prices",()=>{
  for(const [locale,expected] of [["pl","149\u00a0zł"],["ru","149\u00a0zł"],["en","PLN\u00a0149"]]){
    assert.equal(formatPrice(APARTMENT_PRICE,locale),expected);
  }
  assert.equal(formatPrice(HOUSE_PRICE,"en"),"PLN\u00a0249");
});
