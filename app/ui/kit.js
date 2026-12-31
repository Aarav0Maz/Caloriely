// Building blocks shared by every screen.
// A feature is one file: it adds its actions to `act`, its tab to `TABS`, and its sections with `put`.
const act = {},
  TABS = [],
  slots = {};
const put = (where, at, fn) => {
  (slots[where] = slots[where] || []).push({ at, fn });
  slots[where].sort((a, b) => a.at - b.at);
};
const fill = (where, x) => (slots[where] || []).map(s => s.fn(x)).join('');
function stopCam() {
  stream?.getTracks().forEach(t => t.stop());
  stream = null;
}
/* the dial: 72 ticks that fill as you eat */
const ticks = (fr, col) =>
  `<svg viewBox="0 0 300 300" aria-hidden="true" style="${col ? '--dc:' + col : ''}">${Array.from({ length: 72 }, (_, i) => `<line x1="150" y1="6" x2="150" y2="${i % 18 ? 20 : 26}" transform="rotate(${i * 5} 150 150)" class="${i < fr * 72 ? 'on' : ''}" style="--i:${i};animation-delay:${fr < 0 ? -(72 - i) * 21 + 'ms' : ''}"/>`).join('')}</svg>`;
const dial = (fr, inner, col) =>
  `<div class="dial">${ticks(Math.min(1, Math.max(0, fr)), col)}<div>${inner}</div></div>`;
function countUp() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.querySelectorAll('.enter [data-n]').forEach(e => {
    const n = +e.dataset.n,
      t0 = performance.now(),
      d = /\.\d/.test(e.textContent) ? 1 : 0,
      go = t => {
        const k = Math.min(1, (t - t0) / 900),
          v = n * (1 - (1 - k) ** 4);
        if (!e.isConnected) return;
        e.firstChild.data = d ? v.toFixed(1) : R(v).toLocaleString();
        if (k < 1) requestAnimationFrame(go);
      };
    if (n) requestAnimationFrame(go);
  });
}
let tt;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.className = 'on';
  clearTimeout(tt);
  tt = setTimeout(() => (t.className = ''), 2200);
  A?.buzz?.();
}
const btn = (a, l, c = '', x = '') => `<button class="btn ${c}" data-a="${a}" ${x}>${l}</button>`,
  ib = (a, i, l) => `<button class="ib" data-a="${a}" aria-label="${l}">${ic[i]}</button>`;
const warn = (l, h, x = '') => `<div class="warn ${l} ${x}"><div class="grow">${h}</div></div>`,
  bar = (v, m, c = '') =>
    `<div class="bar" style="${c ? '--b:' + c : ''}"><i style="width:${Math.min(100, (v / m) * 100 || 0)}%"></i></div>`;
const chip = (a, l, on) =>
  `<button class="chip ${on ? 'on' : ''}" data-a="${a}" aria-pressed="${!!on}">${l}</button>`;
const lb = () => S.profile?.units === 'lb',
  wt = k => (lb() ? (k * 2.20462).toFixed(1) + ' lb' : k.toFixed(1) + ' kg'),
  toKg = v => (lb() ? v / 2.20462 : v);
const SL = [
    ['b', 'Breakfast'],
    ['l', 'Lunch'],
    ['s', 'Snack'],
    ['d', 'Dinner'],
  ],
  slotNow = () => {
    const h = new Date().getHours();
    return h < 11 ? 'b' : h < 15 ? 'l' : h < 18 ? 's' : 'd';
  };
const nice = k =>
  k === dkey()
    ? 'Today'
    : k === addD(dkey(), -1)
      ? 'Yesterday'
      : kd(k).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
let closing = 0,
  last = '';
const isOpen = () => !!$('#over').innerHTML && !closing;
// key: a screen that redraws itself keeps its key, so it does not animate again
function show(html, full, key) {
  stopCam();
  clearTimeout(closing);
  closing = 0;
  const o = $('#over'),
    nw = key && key === last && o.innerHTML ? '' : 'new';
  last = key || '';
  o.className = '';
  o.innerHTML = full
    ? `<div class="full ${nw} ${full === 1 ? '' : full}">${html}</div>`
    : `<div class="dim ${nw}" data-a="close"><div class="sheet" role="dialog" data-a="">${html}</div></div>`;
  A?.bar?.(full === 'cv' ? '#0d0e0d' : '#ffffff');
}
function close() {
  stopCam();
  cur = null;
  ob = null;
  last = '';
  const o = $('#over');
  if (o.innerHTML) {
    o.className = 'out';
    clearTimeout(closing);
    closing = setTimeout(() => {
      o.innerHTML = '';
      o.className = '';
      closing = 0;
    }, 280);
  }
  render();
}
const go = (a, th, t, su, r = '') =>
  `<button class="go" data-a="${a}">${th}<span class="grow"><h3>${t}</h3><span class="mut sm">${su}</span></span>${r}</button>`;
const dayBars = (ks, val, max, col, lab) =>
    `<div class="wk">${ks
      .map(k => {
        const v = val(k);
        return `<div><span>${v == null ? '' : lab(v)}</span><i style="height:${v == null ? 0 : Math.max(3, (v / max) * 74)}%;${v == null ? '' : 'background:' + col(v)}"></i>${kd(k).toLocaleDateString(undefined, { weekday: 'narrow' })}</div>`;
      })
      .join('')}</div>`,
  wk7 = () => Array.from({ length: 7 }, (_, i) => addD(dkey(), i - 6));
const f = (id, l, v, t = 'text', x = '') =>
  `<label>${l}<input class="in" id="${id}" type="${t}" ${t === 'number' ? 'inputmode="decimal" step="any"' : ''} value="${esc(v ?? '')}" ${x}></label>`;
act.close = close;
const setRow = (a, t) =>
  `<button class="go" data-a="${a}"><h3 class="grow">${t}</h3><span class="mut" style="width:18px">${ic.r}</span></button>`;
// Called after the whole diary is replaced, so features can catch up.
const onChanged = [],
  changed = () => onChanged.forEach(f => f());
