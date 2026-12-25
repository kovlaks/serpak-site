const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

// Compile only the two pure financial modules in memory. No Next server,
// customer files, environment, database, or generated repository artifacts.
const base = path.join(__dirname, "..", "app", "pl");
const modules = new Map();
function readTs(name) {
  if (modules.has(name)) return modules.get(name).exports;
  const filename = path.join(base, name + ".ts");
  const m = new Module(filename, module);
  modules.set(name, m);
  m.filename = filename;
  m.paths = module.paths;
  m.require = request => request === "./detail-commission-money"
    ? readTs("detail-commission-money")
    : Module.prototype.require.call(m, request);
  const compiled = ts.transpileModule(readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  m._compile(compiled.outputText, filename);
  return m.exports;
}
const precise = readTs("detail-commission-money");
const display = readTs("public-money");
const sum = values => values.reduce((total, value) => total + value, 0);
const rounded = value => Math.round(value / 100) * 100;

test("approved whole-PLN public examples reconcile exact model", () => {
  for (const [rent, first, deferred, discount, newTotal, assistance] of [
    [3600, 300, 3300, 900, 2700, 180],
    [4800, 400, 4400, 1200, 3600, 240],
    [5000, 417, 4583, 1250, 3750, 250],
    [8200, 683, 7517, 2050, 6150, 410],
    [4813, 401, 4412, 1203, 3610, 241],
  ]) {
    const C = rent * 100;
    const schedule = display.publicSchedule(C);
    const example = display.publicDiscount(C, 9);
    assert.equal(schedule[0], first * 100);
    assert.equal(sum(schedule.slice(1)), deferred * 100);
    assert.equal(example.discount, discount * 100);
    assert.equal(example.newTotal, newTotal * 100);
    assert.equal(display.publicAssistance(C), assistance * 100);
    assert.equal(sum(schedule), C);
    assert.equal(sum(example.oldRemaining), example.discount);
    assert.equal(sum(example.newSchedule), example.newTotal);
    assert.deepEqual(example.schedule, schedule);
  }
  assert.equal(display.publicCurrency(41667), "417\u00a0zł");
  assert.equal(display.publicCurrency(249997), "2\u00a0500\u00a0zł");
  assert.equal(display.formatPublicSchedule(12, 480000), "12 × 400\u00a0zł = 4\u00a0800\u00a0zł");
  assert.equal(display.formatPublicSchedule(3, 125000), "3 × 417\u00a0zł ≈ 1\u00a0250\u00a0zł");
});

test("stable whole display schedules over all periods and fractional/half-tie boundaries", () => {
  const values = [0, 1, 49, 50, 51, 999, 1000, 2000, 99900, 100000, 100150, 100200, 120000, 250000, 360000,
    480000, 481300, 480001, 480025, 500000, 600000, 820000, 1000000, 1500000, 1500100, 99999999999];
  // Every cent from 0 to PLN 50, plus the cent boundaries near a few
  // realistic rents, and the maximum accepted input.
  for (let C = 0; C <= 5000; C++) values.push(C);
  for (const base of [100000, 480000, 820000]) {
    for (let cents = 0; cents <= 300; cents++) values.push(base + cents);
  }
  let boundaryExceptions = 0;
  for (const C of values) {
    const S = precise.detailSchedule(C);
    const showing = display.publicSchedule(C);
    assert.equal(S.length, 12);
    assert.equal(sum(S), C);
    assert.equal(showing.length, 12);
    assert.equal(showing[0], rounded(S[0]));
    assert.equal(sum(showing), rounded(C));
    assert.ok(showing.every(v => Number.isSafeInteger(v) && v >= 0 && v % 100 === 0));
    for (let m = 1; m <= 12; m++) {
      const result = display.publicDiscount(C, m);
      assert.equal(result.discount, rounded(sum(S.slice(m))));
      assert.equal(result.newTotal + result.discount, rounded(C));
      assert.deepEqual(result.schedule, showing);
      assert.deepEqual(result.oldRemaining, showing.slice(m));
      assert.equal(sum(result.newSchedule), result.newTotal);
      assert.ok(result.newSchedule.every(v => Number.isSafeInteger(v) && v >= 0 && v % 100 === 0));
      if (!result.groupReconciles) {
        boundaryExceptions++;
        // Independent rounding of first and suffix can be incompatible with
        // rounded total at m1. The summary uses the displayed discount itself;
        // every later suffix and the fixed original schedule still reconcile.
        assert.equal(m, 1);
        assert.equal(Math.abs(sum(result.oldRemaining) - result.discount), 100);
      } else {
        assert.equal(sum(result.oldRemaining), result.discount);
      }
    }
    assert.deepEqual(precise.detailSchedule(C), S);
  }
  assert.ok(boundaryExceptions > 0);
  // Integer PLN half-tie: first exact PLN 83.50 rounds to 84;
  // exact remaining PLN 918.50 rounds to 919. 84+919 cannot equal 1002.
  const halfTie = display.publicDiscount(100200, 1);
  assert.equal(halfTie.schedule[0], 8400);
  assert.equal(sum(halfTie.schedule), 100200);
  assert.equal(sum(halfTie.oldRemaining), 91800);
  assert.equal(halfTie.discount, 91900);
  assert.equal(halfTie.newTotal, 8300);
  assert.equal(halfTie.groupReconciles, false);
  assert.equal(sum(halfTie.newSchedule), 8300);
});

test("round exact Assistance directly and preserve precise input rules", () => {
  assert.equal(display.publicAssistance(481300), 24100);
  assert.equal(display.publicAssistance(480001), 24000);
  assert.equal(display.publicAssistance(480025), 24000);
  assert.equal(display.publicAssistance(100999), 5000); // 50.4995 -> 50 PLN, not double-rounded
  assert.equal(display.publicAssistance(101000), 5100); // 50.5 -> 51 PLN
  assert.equal(precise.parseDetailGrosze("999999999.99"), 99999999999);
  assert.equal(precise.parseDetailGrosze("4\u202f800,25"), 480025);
  assert.equal(precise.parseDetailGrosze("0.01"), 1);
  for (const input of ["", "-1", "1.200,50", "1,000", "4.123", "1000000000.00"]) {
    assert.equal(precise.parseDetailGrosze(input), null);
  }
  const exact = precise.detailSchedule(500000);
  assert.equal(exact[0], 41667);
  assert.equal(exact[11], 41663);
  assert.equal(sum(exact), 500000);
  assert.equal(precise.detailAmount(41667, "pl"), "416,67");
});

test("upward-only public summaries keep the existing displayed total", () => {
  const rents = [0, 0.01, 0.49, 0.50, 1, 999, 1000, 2500, 3000, 3600, 4000, 4800, 4800.01, 4813, 5000, 5200, 6000, 8200, 10000, 15000, 15001, 999999999.99];
  const whole = (cents) => (BigInt(cents) + 50n) / 100n;
  const fmt = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0zł";
  function expected(count, cents, compact, locale) {
    const T = BigInt(cents) / 100n;
    if (!count || !T) return fmt(T);
    const N = BigInt(count);
    const q = (T + N - 1n) / N;
    const eq = N * q === T;
    const prefix = `${count} × `;
    return compact
      ? prefix + (eq ? "" : {pl:"ok. ",ru:"примерно ",en:"approx. "}[locale]) + fmt(q)
      : prefix + fmt(q) + (eq ? " = " : " ≈ ") + fmt(T);
  }
  for (const rent of rents) {
    const C = Math.round(rent * 100);
    const preciseSchedule = precise.detailSchedule(C);
    const total = Number(whole(C)) * 100;
    const original = display.publicSchedule(C);
    assert.equal(display.formatPublicSchedule(original.length, total), expected(12,total,false,"pl"));
    for (let month=1;month<=12;month++) {
      const calc=display.publicDiscount(C,month);
      assert.deepEqual(calc.schedule,original);
      assert.equal(sum(original),total);
      const discount=Number(whole(sum(preciseSchedule.slice(month))))*100;
      assert.equal(calc.discount,discount);
      assert.equal(calc.newTotal,total-discount);
      for (const [count,T] of [[12,total],[12-month,discount],[month,total-discount]]) {
        for (const locale of ["pl","ru","en"]) {
          for (const compact of [false,true]) assert.equal(display.formatPublicSchedule(count,T,{compact,locale}),expected(count,T,compact,locale));
        }
      }
    }
  }
  assert.equal(display.formatPublicSchedule(12,520000), "12 × 434\u00a0zł ≈ 5\u00a0200\u00a0zł");
  assert.equal(display.formatPublicSchedule(12,400000), "12 × 334\u00a0zł ≈ 4\u00a0000\u00a0zł");
  const example=display.publicDiscount(520000,9);
  assert.equal(example.schedule[0],43300);
  assert.equal(example.discount,130000);
  assert.equal(example.newTotal,390000);
  assert.equal(display.formatPublicSchedule(3,example.discount,{compact:true,locale:"ru"}),"3 × примерно 434\u00a0zł");
  assert.equal(display.formatPublicSchedule(9,example.newTotal,{compact:true,locale:"en"}),"9 × approx. 434\u00a0zł");
});
