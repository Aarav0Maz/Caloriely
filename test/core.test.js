const test = require('node:test'),
  a = require('node:assert/strict'),
  { load, diary } = require('./load');
const L = load(['core'], ['target', 'sum', 'scale', 'streak', 'dkey', 'addD', 'diffD']);

test('calorie target follows Mifflin-St Jeor', () => {
  a.equal(L.target(diary()).tdee, 2267);
  a.equal(L.target(diary()).kcal, 1720);
});
test('no calorie cut for teens, pregnancy or low weight', () => {
  for (const p of [{ age: 16 }, { preg: true }, { kg: 52 }]) a.equal(L.target(diary(p)).goal, 'keep');
});
test('the target never drops below a safe minimum', () => {
  const t = L.target(diary({ sex: 'f', kg: 60, cm: 150, age: 60, act: 1.2 }));
  a.equal(t.kcal, 1200);
  a.equal(t.why, 'Held at a safe minimum.');
});
test('totals respect the amount eaten', () => {
  a.equal(L.sum([{ kcal: 100, p: 5, q: 2 }, { kcal: 50 }]).kcal, 250);
  a.equal(L.scale({ kcal: 100, g: 80 }, 0.5).g, 40);
});
test('streak counts days in a row, even before today is logged', () => {
  const t = L.dkey();
  a.equal(L.streak(diary({}, { meals: [1, 2, 3].map(i => ({ day: L.addD(t, -i) })) })), 3);
});
test('dates survive new year and clock changes', () => {
  a.equal(L.addD('2026-12-31', 1), '2027-01-01');
  a.equal(L.addD('2027-03-14', 1), '2027-03-15');
  a.equal(L.diffD('2027-03-13', '2027-03-15'), 2);
});
