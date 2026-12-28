const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const file = path.join(__dirname, "../app/pl/umowa-najmu/agreement-money.ts");
const mod = new Module(file, module);
mod._compile(ts.transpileModule(readFileSync(file, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, file);
const { parseAgreementRent, agreementIllustration } = mod.exports;

const examples = [
  ["1000",250,125,125],["1200",260,130,130],["2000",300,150,150],
  ["2500",325,162,163],["3000",350,175,175],["3600",380,190,190],
  ["4000",400,200,200],["4500",425,212,213],["4800",440,220,220],
  ["4809.99",440,220,220],["4810",441,220,221],["4810.01",441,220,221],
  ["4813",441,220,221],["5000",450,225,225],["5500",475,237,238],
  ["6000",500,250,250],["7500",575,287,288],["8000",600,300,300],
  ["8200",610,305,305],["10000",700,350,350],["15000",950,475,475],
];
test("all approved examples", () => {
  for (const [input,total,first,second] of examples) {
    assert.deepEqual(agreementIllustration(parseAgreementRent(input)), {total,first,second}, input);
  }
});
test("preserves established decimal input grammar and safe integer grosz limit", () => {
  for (const [value, expected] of [["0",0],["0.01",1],[".25",25],["4800,25",480025],["4800.01",480001],
    ["4999.99",499999],["5009.99",500999],["5010",501000],["999999999.99",99999999999],
    ["90071992547409.91",Number.MAX_SAFE_INTEGER]]) assert.equal(parseAgreementRent(value),expected,value);
  for (const value of [""," ","-1","+1","1,234","1.2.3","1 000","abc","1.","90071992547409.92","1.001"]) {
    assert.equal(parseAgreementRent(value),null,value);
  }
});
test("independent exact rational oracle and payment reconciliation", () => {
  const values = [0,1,25,99,100,999,1000,1001,99999999999,Number.MAX_SAFE_INTEGER];
  for (const base of [0,100000,480000,500000,820000,Number.MAX_SAFE_INTEGER-6000])
    for (let offset=0;offset<4001;offset++) values.push(base+offset);
  for (const R of values) {
    // Exact fee = (400000+R)/2000 PLN; BigInt is independent of implementation arithmetic.
    const expected = Number((400000n + BigInt(R) + 1000n) / 2000n);
    const {total,first,second}=agreementIllustration(R);
    assert.equal(total,expected,String(R));
    assert.equal(first+second,total);
    assert.equal(second-first,total%2);
    assert.ok(first>=0 && second>=0 && Number.isSafeInteger(total));
  }
});
