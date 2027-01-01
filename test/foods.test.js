const test = require('node:test'),
  a = require('node:assert/strict'),
  { load } = require('./load');
const { FOODS } = load(['foods'], ['FOODS']);

test('every food has a name, a serving and real numbers', () => {
  for (const x of FOODS) {
    a.ok(x.name && x.serv, x.name);
    a.ok([x.g, x.kcal, x.p, x.c, x.f, x.fib, x.sug, x.sod].every(Number.isFinite), x.name);
  }
});
test('calories agree with protein, carbs and fat', () => {
  const off = [];
  for (const x of FOODS) {
    const e = 4 * x.p + 4 * x.c + 9 * x.f;
    if (Math.abs(e - x.kcal) > Math.max(35, x.kcal * 0.22) && !x.tags.includes('alcohol')) off.push(x.name);
  }
  a.deepEqual([...off], []);
});
test('no food is listed twice', () => a.equal(new Set(FOODS.map(x => x.name)).size, FOODS.length));
