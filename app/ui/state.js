'use strict';
// Everything lives on the phone: the diary in localStorage, photos in IndexedDB.
const $ = q => document.querySelector(q),
  esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  R = Math.round,
  A = window.Android;
const KEY = 'caloriely.v1';
const blank = () => ({
  v: 1,
  profile: null,
  meals: [],
  weights: [],
  checks: {},
  water: {},
  rem: { on: false, t: ['08:30', '13:00', '19:30', '21:00'] },
});
let S = blank();
try {
  S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch {}
let tab = 'today',
  day = dkey(),
  ob = null,
  ph = {},
  cur = null,
  stream = null,
  ck = null;
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {
    toast('Your phone is out of storage, so that was not saved.');
  }
};
let db;
const dbp = new Promise(r => {
  const q = indexedDB.open('ph', 1);
  q.onupgradeneeded = () => q.result.createObjectStore('p');
  q.onsuccess = () => {
    db = q.result;
    const c = db.transaction('p').objectStore('p').openCursor();
    c.onsuccess = () => {
      const x = c.result;
      if (x) {
        ph[x.key] = x.value;
        x.continue();
      } else r();
    };
    c.onerror = () => r();
  };
  q.onerror = () => r();
});
const phPut = (id, v) => {
    ph[id] = v;
    db && db.transaction('p', 'readwrite').objectStore('p').put(v, id);
  },
  phDel = id => {
    delete ph[id];
    db && db.transaction('p', 'readwrite').objectStore('p').delete(id);
  };
