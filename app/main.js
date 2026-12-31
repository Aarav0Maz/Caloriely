// Taps, the Android back button, and the first render.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || !b.dataset.a) return;
  const [n, ...a] = b.dataset.a.split(':');
  act[n]?.(a[0], a[1], b);
});
window.onBack = () => {
  if (isOpen()) {
    close();
    return true;
  }
  if (ob?.edit) {
    act.stop();
    return true;
  }
  if (ob && !S.profile && ob.step && !ob.edit) {
    act.ob('-1');
    return true;
  }
  if (S.profile && tab !== 'today') {
    act.tab('today');
    return true;
  }
  return false;
};
let seen = dkey();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (stream) close();
  } else if (dkey() !== seen) {
    if (day === seen) day = dkey();
    seen = dkey();
    if (!isOpen()) render();
  }
});
render();
dbp.then(() => {
  if (S.profile && !isOpen()) render();
});
