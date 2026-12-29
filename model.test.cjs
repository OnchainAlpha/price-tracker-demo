const test = require("node:test");
const assert = require("node:assert/strict");
const { priceHistory } = require("./model.js");
test("a larger final pack costs more overall and less per sachet", () => {
  const pack = priceHistory().weeks.at(-1),
    unit = priceHistory("unit").weeks.at(-1);
  assert.equal(pack.value, 1500);
  assert.equal(pack.percent, 25);
  assert.equal(unit.value, 125);
  assert.equal(unit.percent.toFixed(1), "-16.7");
});
test("threshold includes exact changes and skips the starting week", () => {
  assert.deepEqual(
    priceHistory("pack", 25).alerts.map((r) => r.week),
    [3, 6],
  );
  assert.deepEqual(
    priceHistory("unit", 10).alerts.map((r) => r.week),
    [4, 5, 6],
  );
  assert.equal(priceHistory("unit", 35).alerts.length, 0);
  assert.equal(priceHistory("unit", 1).weeks[0].alert, false);
});
test("identical unit prices have no alert and bad settings fail", () => {
  assert.equal(priceHistory("unit", 1).weeks[2].percent, 0);
  assert.throws(() => priceHistory("other"));
  assert.throws(() => priceHistory("pack", 0));
});
