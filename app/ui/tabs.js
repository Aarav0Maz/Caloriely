// The tab bar and the screen above it.
let shown = '';
function render() {
  const app = $('#app');
  A?.bar?.('#ffffff');
  if (!S.profile) {
    $('#tabs').style.display = 'none';
    shown = '';
    return onboard();
  }
  const nav = [...TABS]
    .sort((a, b) => a.at - b.at)
    .map(
      t => `<button data-a="tab:${t.id}" class="${tab === t.id ? 'on' : ''}">${ic[t.icon]}${t.name}</button>`,
    );
  if (act.snap)
    nav.splice(
      Math.ceil(nav.length / 2),
      0,
      `<button class="cam" data-a="snap" aria-label="Add food">${act.shoot ? ic.cam : ic.plus}</button>`,
    );
  $('#tabs').style.display = '';
  $('#tabs').innerHTML = nav.join('');
  const k = tab + day,
    y = app.scrollTop;
  app.className = k === shown ? '' : 'enter';
  app.innerHTML = TABS.find(t => t.id === tab).view();
  if (k === shown) app.scrollTop = y;
  else {
    app.scrollTop = 0;
    countUp();
  }
  shown = k;
}
act.tab = t => {
  tab = t;
  day = dkey();
  render();
};
act.day = n => {
  day = addD(day, +n);
  render();
};
