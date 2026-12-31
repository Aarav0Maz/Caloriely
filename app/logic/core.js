// Dates, sums and the daily calorie target. Pure functions: no DOM, so they run in Node too.
const N = ['kcal', 'p', 'c', 'f', 'fib', 'sug', 'sod'];
const ACT = {
  1.2: 'Mostly sitting',
  1.375: 'Light: walks',
  1.55: 'Active: 3 to 5 workouts',
  1.725: 'Very active: daily',
};
const pad = n => String(n).padStart(2, '0'),
  dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const kd = k => {
    const [a, b, c] = k.split('-');
    return new Date(a, b - 1, c, 12);
  },
  addD = (k, n) => {
    const d = kd(k);
    d.setDate(d.getDate() + n);
    return dkey(d);
  },
  diffD = (a, b) => Math.round((kd(b) - kd(a)) / 864e5);
const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0),
  num = (v, hi = 1e5) => {
    v = parseFloat(v);
    return isFinite(v) ? Math.min(Math.max(v, 0), hi) : 0;
  };
const scale = (i, q) => {
  const o = { ...i };
  N.forEach(n => (o[n] = i[n] * q));
  o.g = i.g * q;
  return o;
};
const sum = items => {
  const t = {};
  N.forEach(n => (t[n] = 0));
  items.forEach(i => N.forEach(n => (t[n] += (i[n] || 0) * (i.q || 1))));
  return t;
};
const itemsOn = (S, k) => S.meals.filter(m => m.day === k).flatMap(m => m.items),
  dayTot = (S, k) => sum(itemsOn(S, k));
const lastW = S => (S.weights.length ? S.weights[S.weights.length - 1].kg : S.profile.kg);
const flare = S => {
  for (let i = 0, k = dkey(); i < 4; i++, k = addD(k, -1)) if (S.checks[k]) return !!S.checks[k].flare;
  return false;
};
function bmi(S) {
  const p = S.profile;
  return lastW(S) / (p.cm / 100) ** 2;
}
function target(S) {
  const p = S.profile,
    kg = lastW(S),
    base = 10 * kg + 6.25 * p.cm - 5 * p.age + (p.sex === 'm' ? 5 : p.sex === 'f' ? -161 : -78),
    tdee = base * p.act;
  let goal = p.goal,
    why = '';
  if (p.age < 18 || p.preg) {
    goal = 'keep';
    why =
      p.age < 18
        ? 'You are under 18, so this is a rough maintenance figure. A doctor or dietitian should guide any weight change.'
        : 'Calories are not cut during pregnancy. Ask your care team how much extra you need.';
  } else if (goal === 'lose' && bmi(S) < 18.5) {
    goal = 'keep';
    why = 'Your weight is already below the healthy range, so there is no calorie cut.';
  }
  let k = tdee + (goal === 'lose' ? -(p.pace || 0.5) * 1100 : goal === 'gain' ? 300 : 0);
  const floor = p.sex === 'm' ? 1500 : 1200;
  if (goal === 'lose' && k < floor) {
    k = Math.min(floor, tdee);
    why = 'Held at a safe minimum.';
  }
  k = Math.round(k / 10) * 10;
  const f = Math.round((k * 0.3) / 9),
    pr = Math.round(Math.min(kg * 1.2, (k * 0.3) / 4));
  return {
    kcal: k,
    p: pr,
    f,
    c: Math.round((k - pr * 4 - f * 9) / 4),
    fib: Math.round((k / 1000) * 14),
    sod: 2000,
    tdee: Math.round(tdee),
    why,
    goal,
  };
}
const active = (S, k) => S.meals.some(m => m.day === k) || !!S.checks[k];
function streak(S) {
  let k = dkey(),
    n = 0;
  if (!active(S, k)) k = addD(k, -1);
  while (active(S, k)) {
    n++;
    k = addD(k, -1);
  }
  return n;
}
