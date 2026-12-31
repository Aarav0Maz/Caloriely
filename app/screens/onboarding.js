// Setup in under a minute, reused by Settings to edit your details.
const obSteps = () => (act.cond ? 3 : 2);
const pick = (k, v, l) => chip(`set:${k}:${v}`, l, String(ob[k]) === String(v));
function onboard() {
  ob = ob || {
    step: 0,
    sex: '',
    units: /-(US|CA|GB)$/.test(navigator.language) ? 'lb' : 'kg',
    act: '1.375',
    goal: 'keep',
    pace: 0.5,
    conds: [],
    avoid: [],
    meds: [],
    asian: false,
    preg: false,
  };
  const s = ob.step,
    lbs = ob.units === 'lb',
    E = ob.edit;
  const P = [
    () =>
      `<div><h1>Photograph your food. See what it does for you.</h1><p class="mut" style="margin-top:12px">Calories, weight and food triggers in one place. Setup takes under a minute.</p></div>`,
    () =>
      `<div><h1>${E ? 'My details' : 'About you'}</h1><p class="mut" style="margin-top:8px">This sets your daily calorie target.</p></div><div class="seg">${pick('sex', 'f', 'Female')}${pick('sex', 'm', 'Male')}${pick('sex', 'x', 'Other')}</div>${f('age', 'Age', ob.age, 'number')}<div class="two">${lbs ? `<div class="two" style="gap:14px">${f('ft', 'Height, ft', ob.ft, 'number')}${f('inch', 'in', ob.inch, 'number')}</div>` : f('cm', 'Height, cm', ob.cm, 'number')}${f('w', 'Weight, ' + ob.units, ob.w, 'number')}</div><div class="seg">${pick('units', 'kg', 'kg and cm')}${pick('units', 'lb', 'lb and feet')}</div><h3>I want to</h3><div class="seg" style="margin-top:-12px">${pick('goal', 'lose', 'Lose')}${pick('goal', 'keep', 'Maintain')}${pick('goal', 'gain', 'Gain')}</div>${
        E
          ? `${ob.goal === 'lose' ? `<div class="seg">${pick('pace', 0.25, 'Gentle pace')}${pick('pace', 0.5, 'Steady pace')}</div>` : ''}<h3>How active are you?</h3><div class="chips" style="margin-top:-12px">${Object.entries(
              ACT,
            )
              .map(([k, v]) => pick('act', k, v))
              .join('')}</div>`
          : ''
      }${E || (ob.sex && ob.sex !== 'm') ? `<div class="chips">${ob.sex !== 'm' ? chip('set:preg:' + !ob.preg, "I'm pregnant", ob.preg) : ''}${E ? chip('set:asian:' + !ob.asian, 'Use Asian BMI ranges', ob.asian) : ''}</div>` : ''}`,
    () =>
      `<div><h1>Anything to watch for?</h1><p class="mut" style="margin-top:8px">Every meal gets checked against these. They stay on your phone.</p></div>${act.cond ? condPick() : ''}`,
  ];
  const ap = $('#app'),
    same = shown === 'ob' + s;
  ap.className = same ? '' : 'enter';
  ap.innerHTML = `<header class="top row">${E ? ib('stop', 'x', 'Cancel') : s ? ib('ob:-1', 'l', 'Back') : ''}${E ? '' : `<div class="grow">${bar(s + 1, obSteps())}</div>`}</header>${s ? '' : dial(0.68, '<div class="big" style="font-size:58px;letter-spacing:-3px" data-n="1450">1,450</div><div class="mut">kcal left</div>')}<div class="wrap" style="gap:24px;${s ? 'padding-top:34px' : ''}">${P[s]()}${btn('ob:1', E ? 'Save' : s === 0 ? 'Get started' : s < obSteps() - 1 ? 'Continue' : !act.cond || ob.conds.length || ob.avoid.length ? 'Finish' : 'None of these')}</div>`;
  if (!same) countUp();
  shown = 'ob' + s;
}
function grab() {
  const g = id => $('#' + id)?.value.trim();
  ['age', 'ft', 'inch', 'cm', 'w'].forEach(k => {
    if ($('#' + k)) ob[k] = g(k);
  });
  if ($('#avoid'))
    ob.avoid = g('avoid')
      .split(',')
      .map(x => x.trim())
      .filter(Boolean);
}
function obCheck() {
  if (ob.step === 1) {
    if (!ob.sex) return 'Pick female, male or other.';
    const c = ob.units === 'lb' ? (num(ob.ft) * 12 + num(ob.inch)) * 2.54 : num(ob.cm),
      k = ob.units === 'lb' ? num(ob.w) / 2.20462 : num(ob.w);
    if (!(num(ob.age) >= 13 && num(ob.age) <= 110)) return 'Enter an age from 13 to 110.';
    if (!(c >= 100 && c <= 250)) return 'That height looks off. Check it?';
    if (!(k >= 25 && k <= 350)) return 'That weight looks off. Check it?';
    ob._cm = c;
    ob._kg = k;
  }
}
function obDone() {
  const o = ob;
  S.profile = {
    sex: o.sex,
    age: R(num(o.age)),
    cm: o._cm,
    kg: o._kg,
    units: o.units,
    act: +o.act,
    goal: o.goal,
    pace: +o.pace,
    conds: o.conds,
    avoid: o.avoid,
    asian: !!o.asian,
    preg: !!o.preg,
    meds: o.meds || [],
    waist: o.waist,
  };
  if (!S.weights.length || Math.abs(lastW(S) - o._kg) > 0.05) putW(o._kg);
  ob = null;
  save();
  $('#over').innerHTML = '';
  tab = 'today';
  render();
  if (o.edit) toast('Saved');
}
function putW(kg) {
  const d = dkey();
  S.weights = S.weights.filter(w => w.d !== d);
  S.weights.push({ d, kg });
  S.weights.sort((a, b) => (a.d < b.d ? -1 : 1));
}
Object.assign(act, {
  ob(d) {
    grab();
    if (d === '1') {
      const e = obCheck();
      if (e) return toast(e);
      if (ob.edit || ob.step === obSteps() - 1) return obDone();
    }
    ob.step += +d;
    onboard();
    $('#app').scrollTop = 0;
  },
  set(k, v) {
    grab();
    ob[k] = v === 'true' ? true : v === 'false' ? false : v;
    onboard();
  },
  stop() {
    ob = null;
    render();
  },
});
