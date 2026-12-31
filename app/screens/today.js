// Today: calories left, macros, and whatever other features add below.
function vToday() {
  const T = target(S),
    t = dayTot(S, day),
    l = R(T.kcal - t.kcal),
    st = streak(S),
    rows = fill('rows');
  return `<header class="top row sp">${ib('day:-1', 'l', 'Day before')}<h3>${nice(day)}</h3>${day < dkey() ? ib('day:1', 'r', 'Day after') : act.settings ? ib('settings', 'gear', 'Settings') : '<span class="ib"></span>'}</header>
 ${dial(t.kcal / T.kcal, `<div class="big" data-n="${Math.abs(l)}">${Math.abs(l).toLocaleString()}</div><div style="margin-top:6px">kcal ${l < 0 ? 'over' : 'left'}</div><div class="mut sm">${R(t.kcal).toLocaleString()} of ${T.kcal.toLocaleString()}</div>`, l < -T.kcal * 0.1 ? 'var(--amb)' : '')}
 <div class="wrap"><section class="mac">${[
   ['Protein', t.p, S.profile.conds.includes('kidney') ? 0 : T.p],
   ['Carbs', t.c, T.c],
   ['Fat', t.f, T.f],
   ['Fibre', t.fib, flare(S) ? 0 : T.fib],
 ]
   .map(
     b =>
       `<div><h3>${b[0]}</h3>${bar(b[1], b[2] || 1e9)}<span class="mut sm">${R(b[1])}${b[2] ? ' / ' + b[2] : ''} g</span></div>`,
   )
   .join('')}</section>
 ${fill('today')}${rows ? `<section>${rows}</section>` : ''}
 <p class="mut sm">Sugar ${R(t.sug)} g. Sodium ${R(t.sod)} of ${T.sod} mg.${st > 1 ? ` ${st} days logged in a row.` : ''}</p></div>`;
}
TABS.push({ id: 'today', icon: 'home', name: 'Today', at: 1, view: vToday });
