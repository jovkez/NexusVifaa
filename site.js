// Shared by the home page and the catalogue: language, opening notice, service buttons and requests.
(() => {
'use strict';
const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
let lang = 'sw';
try { if (localStorage.getItem('nv-lang') === 'en') lang = 'en'; } catch {}
const t = (sw, en) => lang === 'en' ? en : sw;
const wa = text => 'https://wa.me/255763759925?text=' + encodeURIComponent(text);

// Home page: the buttons at the top show one service at a time, so the page stays short.
const panels = all('.panel');
function show(id) {
  if (!panels.some(p => p.id === id)) return false;
  panels.forEach(p => { p.hidden = p.id !== id; });
  all('.menu a').forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  return true;
}
const fromHash = () => { const id = location.hash.slice(1); if (show(id)) $(id).scrollIntoView(); };
if (panels.length) {
  show('usalama');
  fromHash();
  addEventListener('hashchange', fromHash);
  // Unhide before the browser jumps, also when the same button is pressed twice.
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) show(a.getAttribute('href').slice(1)); });
}

// Home page: request form.
const form = $('wasiliana');
function message() {
  const v = id => $(id).value.trim();
  const rows = [[t('Jina', 'Name'), v('nm')], [t('Simu', 'Phone'), v('ph')], [t('Huduma', 'Service'), $('sv').selectedIndex > 0 ? $('sv').selectedOptions[0].textContent : ''], [t('Maelezo', 'Details'), v('ms')]];
  return [t('Habari NexusVifaa, ningependa kuomba huduma.', 'Hello NexusVifaa, I would like to make a request.'), ...rows.filter(r => r[1]).map(r => r.join(': '))].join('\n');
}
function links() {
  if (form) {
    $('wa').href = wa(message());
    $('em').href = `mailto:onesmomwakibugha@gmail.com?subject=${encodeURIComponent(t('Ombi kutoka tovuti', 'Request from website'))}&body=${encodeURIComponent(message())}`;
  }
  if ($('kwa')) {
    const picked = all('[data-item]:checked').map(c => c.dataset.item.split('|')[lang === 'en' ? 1 : 0]);
    $('cnt').textContent = picked.length ? t(`Umechagua ${picked.length}`, `${picked.length} chosen`) : t('Hujachagua kitu bado', 'Nothing chosen yet');
    $('kwa').href = wa(picked.length ? [t('Habari NexusVifaa, naomba bei ya:', 'Hello NexusVifaa, please send me a price for:'), ...picked.map((p, i) => `${i + 1}. ${p}`)].join('\n') : t('Habari NexusVifaa,', 'Hello NexusVifaa,'));
  }
}
if (form) {
  form.addEventListener('input', links);
  form.addEventListener('submit', e => e.preventDefault());
  all('[data-pick]').forEach(a => a.addEventListener('click', () => { $('sv').selectedIndex = +a.dataset.pick; links(); }));
  ['wa', 'em'].forEach(id => $(id).addEventListener('click', e => {
    const missing = ['nm', 'ms'].find(f => !$(f).value.trim());
    if (missing) { e.preventDefault(); $(missing).focus(); }
    $('st').textContent = missing ? t('Tafadhali jaza jina na maelezo kwanza.', 'Please add your name and details first.') : t('Bonyeza Tuma ndani ya WhatsApp au barua pepe ili ombi litufikie.', 'Press Send inside WhatsApp or your email so the request reaches us.');
  }));
}
document.addEventListener('change', links);

function render() {
  all('[data-sw]').forEach(e => { e.textContent = e.dataset[lang]; });
  document.documentElement.lang = lang;
  ['sw', 'en'].forEach(l => $('l-' + l).setAttribute('aria-pressed', l === lang));
  NVHours.show(lang);
  links();
}
['sw', 'en'].forEach(l => $('l-' + l).addEventListener('click', () => { lang = l; try { localStorage.setItem('nv-lang', l); } catch {} render(); }));
$('yr').textContent = new Date().getFullYear();
setInterval(() => NVHours.show(lang), 60000);
render();
})();
