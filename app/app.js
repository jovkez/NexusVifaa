(() => {
'use strict';
const PHONE = '255763759925', EMAIL = 'onesmomwakibugha@gmail.com';

// Text is always a [Swahili, English] pair.
const CATS = [
  ['usalama', ['Vifaa vya usalama', 'Safety equipment'], 'vesti'],
  ['pampu', ['Vipuri vya pampu', 'Pump spare parts'], 'pampu'],
  ['ujenzi', ['Vifaa vya ujenzi', 'Building materials'], 'saruji'],
  ['huduma', ['Matengenezo', 'Maintenance'], 'matengenezo'],
];
const PCS = ['vipande', 'pieces'];
// id, category, image, name, description, unit (null for services), hint for the details box
const ITEMS = [
  ['viatu', 'usalama', 'viatu', ['Viatu vya usalama', 'Safety boots'], ['Safety boots imara kwa wafanyakazi.', 'Sturdy safety boots for workers.'], ['jozi', 'pairs'], ['Mfano: saizi 42 jozi 3, saizi 44 jozi 2', 'Example: 3 pairs size 42, 2 pairs size 44']],
  ['vesti', 'usalama', 'vesti', ['Vesti za reflector', 'Reflector vests'], ['Vesti zinazoonekana mchana na usiku.', 'Vests that are seen by day and night.'], PCS, ['Mfano: saizi L, rangi ya machungwa', 'Example: size L, orange']],
  ['tepu', 'usalama', 'tepu', ['Tepu za reflector', 'Reflective tape'], ['Tepu za kuakisi mwanga kwa nguo, magari na maeneo ya kazi.', 'Light-reflecting tape for clothing, vehicles and worksites.'], ['roli', 'rolls'], ['Mfano: upana na rangi', 'Example: width and colour']],
  ['alama', 'usalama', 'alama', ['Alama za usalama', 'Safety signs'], ['Alama za tahadhari na maelekezo kwa eneo la kazi.', 'Warning and instruction signs for the worksite.'], PCS, ['Mfano: maandishi ya alama na ukubwa', 'Example: sign wording and size']],
  ['seals', 'pampu', 'seals', ['Seals za pampu', 'Pump seals'], ['Seals za kuzuia kuvuja kwa pampu.', 'Seals that stop pumps from leaking.'], PCS, ['Mfano: aina ya pampu, namba au vipimo', 'Example: pump model, part number or size']],
  ['gaskets', 'pampu', 'gaskets', ['Gaskets', 'Gaskets'], ['Gaskets za pampu na viunganishi vya mabomba.', 'Gaskets for pumps and pipe joints.'], PCS, ['Mfano: vipimo au aina ya pampu', 'Example: size or pump model']],
  ['bearings', 'pampu', 'sampuli', ['Bearings', 'Bearings'], ['Bearings za pampu, kwa namba au kwa sampuli.', 'Pump bearings, by number or by sample.'], PCS, ['Mfano: namba iliyoandikwa kwenye bearing', 'Example: the number printed on the bearing']],
  ['vipuri', 'pampu', 'pampu', ['Kipuri kingine cha pampu', 'Another pump part'], ['Tuambie unachohitaji nasi tutakitafuta.', 'Tell us what you need and we will look for it.'], PCS, ['Mfano: jina la kipuri na aina ya pampu', 'Example: part name and pump model']],
  ['matofali', 'ujenzi', 'matofali', ['Matofali', 'Building blocks'], ['Matofali ya saruji ya ukubwa tofauti kwa kuta na misingi.', 'Cement blocks in different sizes for walls and foundations.'], PCS, ['Mfano: ukubwa wa inchi 6', 'Example: 6 inch size']],
  ['kokoto', 'ujenzi', 'kokoto', ['Kokoto', 'Aggregates'], ['Kokoto za ukubwa tofauti kwa zege, misingi na barabara.', 'Aggregates in different sizes for concrete, foundations and roads.'], ['tani', 'tonnes'], ['Mfano: ukubwa wa kokoto', 'Example: aggregate size']],
  ['mchanga', 'ujenzi', 'mchanga', ['Mchanga', 'Sand'], ['Mchanga safi wa kujengea na wa kupigia plasta.', 'Clean building and plastering sand.'], ['tani', 'tonnes'], ['Mfano: wa kujengea au wa plasta', 'Example: for building or for plaster']],
  ['saruji', 'ujenzi', 'saruji', ['Saruji', 'Cement'], ['Mifuko ya kilo 50 kwa zege, matofali na plasta.', '50 kg bags for concrete, blockwork and plaster.'], ['mifuko', 'bags'], ['Mfano: aina ya saruji unayopenda', 'Example: the type of cement you prefer']],
  ['nondo', 'ujenzi', 'nondo', ['Nondo', 'Rebars'], ['Nondo za chuma za vipimo tofauti kwa nguzo na slabu.', 'Steel rebars in different sizes for columns and slabs.'], PCS, ['Mfano: unene wa mm 12', 'Example: 12 mm thick']],
  ['rangi', 'ujenzi', 'rangi', ['Rangi za nyumba', 'House paints'], ['Rangi za ndani na nje ya nyumba.', 'Interior and exterior house paints.'], ['ndoo', 'buckets'], ['Mfano: nyeupe, ya ndani, lita 20', 'Example: white, interior, 20 litres']],
  ['mifereji', 'huduma', 'mifereji', ['Ukarabati wa mifereji', 'Drain repairs'], ['Kusafisha na kukarabati mifereji ya maji na mitaro.', 'Clearing and repairing water drains and ditches.'], null, ['Eleza kazi, mahali na lini unahitaji', 'Describe the job, the place and when you need it']],
  ['matengenezo', 'huduma', 'matengenezo', ['Matengenezo madogo', 'Minor maintenance'], ['Kazi za ukarabati zenye hatari ndogo viwandani na kwenye maeneo ya kazi.', 'Low-risk repair work in industries and worksites.'], null, ['Eleza kazi, mahali na lini unahitaji', 'Describe the job, the place and when you need it']],
].map(([id, cat, img, name, desc, unit, hint]) => ({ id, cat, img, name, desc, unit, hint }));
const byId = id => ITEMS.find(i => i.id === id);

const I = {
  home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.5h6v3H9zM9 11h6M9 15.5h4"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  go: '<path d="m9 6 6 6-6 6"/>',
  del: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  down: '<path d="M12 3v12M7 11l5 5 5-5M4 21h16"/>',
  web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c5 6 5 14 0 20M12 2c-5 6-5 14 0 20"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  chat: '<path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.1-4.7A9 9 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 14h4"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $ = s => document.querySelector(s);

// Everything the customer enters stays on their own phone.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('nv-app-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('nv-app-' + k, JSON.stringify(v)); } catch {} };
let lang = 'sw';
try { if (localStorage.getItem('nv-lang') === 'en') lang = 'en'; } catch {}
let cart = load('cart', []).filter(c => byId(c.id));
let me = load('me', { name: '', phone: '', place: '' });
let sent = load('sent', []);
let waiting = false, cat = '', query = '', installEvent = null;

const t = (sw, en) => lang === 'sw' ? sw : en;
const tr = pair => pair[lang === 'sw' ? 0 : 1];
const amount = c => byId(c.id).unit ? `${c.qty} ${tr(byId(c.id).unit)}` : '';
const line = c => [tr(byId(c.id).name), amount(c)].filter(Boolean).join(', ') + (c.note ? ` (${c.note})` : '');
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function message() {
  return [t('Habari NexusVifaa, naomba bei ya:', 'Hello NexusVifaa, please send me a price for:'),
    ...cart.map((c, i) => `${i + 1}. ${line(c)}`),
    me.name && `${t('Jina', 'Name')}: ${me.name}`,
    me.phone && `${t('Simu', 'Phone')}: ${me.phone}`,
    me.place && `${t('Mahali', 'Location')}: ${me.place}`,
  ].filter(Boolean).join('\n');
}

const row = i => {
  const c = cart.find(c => c.id === i.id);
  return `<li><a class="row" href="#/kifaa/${i.id}"><img src="img/${i.img}.jpg" alt="" loading="lazy"><span class="g"><h3>${tr(i.name)}</h3>${c ? `<span class="ok">${t('Kipo kwenye ombi lako', 'In your request')}</span>` : `<p>${tr(i.desc)}</p>`}</span>${ic('go')}</a></li>`;
};
const contactRow = (href, icon, title, sub, ext) => {
  const inner = `<span class="ci">${ic(icon)}</span><span class="g"><strong>${title}</strong><p>${sub}</p></span>`;
  return `<li>${href ? `<a class="row" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}${ic('go')}</a>` : `<div class="row">${inner}</div>`}</li>`;
};
const installPanel = () => installed() ? '' : `<section class="panel"><h2>${t('Weka app kwenye simu yako', 'Put the app on your phone')}</h2><p class="soft">${t('Ifungue kwa kugusa mara moja, hata mtandao ukiwa hafifu.', 'Open it with one tap, even when the network is weak.')}</p><button type="button" class="btn l" data-act="install">${ic('down')}${t('Sakinisha app', 'Install the app')}</button></section>`;

const views = {
  home: () => `
    <section class="hero"><h1>${t('Unahitaji kifaa gani leo?', 'What do you need today?')}</h1>
      <form class="search" data-form="search" role="search">${ic('search')}<input type="search" name="q" enterkeyhint="search" autocomplete="off" aria-label="${t('Tafuta kifaa', 'Search items')}" placeholder="${t('Tafuta, mfano saruji', 'Search, for example cement')}"></form></section>
    ${cart.length ? `<a class="btn y" href="#/ombi">${ic('list')}${t(`Endelea na ombi lako (${cart.length})`, `Continue your request (${cart.length})`)}</a>` : ''}
    <section class="stack"><div class="hd"><h2>${t('Chagua aina', 'Choose a category')}</h2><a class="link" href="#/vifaa" data-cat="">${t('Ona vyote', 'See all')}</a></div>
      <div class="cats">${CATS.map(([id, n, img]) => `<a class="cat" href="#/vifaa" data-cat="${id}"><img src="img/${img}.jpg" alt=""><span>${tr(n)}</span></a>`).join('')}</div></section>
    <section class="panel teal"><h2>${t('Hujui jina la kifaa?', "Don't know what it is called?")}</h2><p>${t('Tutumie picha ya sampuli, tunaleta kinachofanana.', 'Send us a photo of a sample and we bring a match.')}</p><a class="btn" href="#/sampuli">${t('Uliza kwa sampuli', 'Ask with a sample')}</a></section>
    ${installPanel()}`,

  items: () => `
    <h1>${t('Vifaa na huduma', 'Items and services')}</h1>
    <div class="stack"><label class="search">${ic('search')}<input type="search" id="q" value="${esc(query)}" autocomplete="off" aria-label="${t('Tafuta kifaa', 'Search items')}" placeholder="${t('Tafuta, mfano saruji', 'Search, for example cement')}"></label>
    <div class="chips" role="group" aria-label="${t('Aina', 'Category')}">${[['', ['Vyote', 'All']], ...CATS].map(([id, n]) => `<button type="button" data-chip="${id}" aria-pressed="${cat === id}">${tr(n)}</button>`).join('')}</div></div>
    <div id="results">${results()}</div>`,

  item: id => {
    const i = byId(id);
    if (!i) return views.items();
    const c = cart.find(c => c.id === id);
    return `<div class="big"><img src="img/${i.img}.jpg" alt=""></div>
    <div><h1>${tr(i.name)}</h1><p class="soft">${tr(i.desc)}</p></div>
    <form class="stack" data-form="add" data-id="${id}" style="gap:18px">
      ${i.unit ? `<div class="stack" style="gap:6px"><label for="qty" style="font-weight:800;font-size:15px">${t('Kiasi', 'Quantity')}</label><div class="qty"><button type="button" data-step="-1" aria-label="${t('Punguza', 'Less')}">−</button><input id="qty" name="qty" type="number" inputmode="numeric" min="1" step="1" value="${c ? c.qty : 1}"><button type="button" data-step="1" aria-label="${t('Ongeza', 'More')}">+</button><span class="soft">${tr(i.unit)}</span></div></div>` : ''}
      <label class="f">${t('Maelezo (si lazima)', 'Details (optional)')}<textarea name="note" maxlength="300" placeholder="${tr(i.hint)}">${esc(c ? c.note : '')}</textarea></label>
      <button class="btn y">${c ? t('Hifadhi mabadiliko', 'Save changes') : t('Weka kwenye ombi', 'Add to request')}</button>
      <p class="soft">${t('Bei tutakutumia baada ya kupokea ombi lako.', 'We send you the price after we get your request.')}</p>
    </form>`;
  },

  request: () => waiting && cart.length ? `
    <section class="panel empty">${ic('check')}<h1>${t('Umebonyeza Tuma?', 'Did you press Send?')}</h1><p class="soft">${t('Ombi linatufikia baada ya wewe kubonyeza Tuma ndani ya WhatsApp au barua pepe.', 'Your request reaches us after you press Send inside WhatsApp or your email.')}</p>
    <button type="button" class="btn y" data-act="done">${t('Ndiyo, nimetuma', 'Yes, I sent it')}</button><button type="button" class="btn l" data-act="notyet">${t('Bado, rudi kwenye ombi', 'Not yet, back to my request')}</button></section>` : `
    <h1>${t('Ombi langu', 'My request')}</h1>
    ${cart.length ? `
    <section class="stack"><ul class="rows">${cart.map(c => { const n = tr(byId(c.id).name); return `<li class="li"><div class="hd"><div><h3>${n}</h3><p>${amount(c)}</p></div><button type="button" class="del" data-del="${c.id}" aria-label="${t('Ondoa', 'Remove')} ${n}">${ic('del')}</button></div>${c.note ? `<p class="soft">${esc(c.note)}</p>` : ''}<a class="link" href="#/kifaa/${c.id}">${t('Badilisha', 'Edit')}</a></li>`; }).join('')}</ul>
    <a class="btn l" href="#/vifaa" data-cat="">${t('Ongeza kifaa kingine', 'Add another item')}</a></section>
    <form class="stack" data-form="me" novalidate><h2>${t('Taarifa zako', 'Your details')}</h2>
      <label class="f">${t('Jina', 'Name')}<input name="name" autocomplete="name" value="${esc(me.name)}" aria-describedby="err"></label>
      <p class="err" id="err" role="alert" hidden>${t('Andika jina lako kwanza.', 'Please enter your name first.')}</p>
      <label class="f">${t('Simu (si lazima)', 'Phone (optional)')}<input name="phone" type="tel" autocomplete="tel" value="${esc(me.phone)}"></label>
      <label class="f">${t('Mahali pa kupeleka (si lazima)', 'Delivery place (optional)')}<input name="place" value="${esc(me.place)}" placeholder="${t('Mfano: Moshi mjini', 'Example: Moshi town')}"></label>
      <a class="btn t" data-send="wa" target="_blank" rel="noopener" href="${esc(wa(message()))}">${ic('chat')}${t('Tuma kwa WhatsApp', 'Send on WhatsApp')}</a>
      <a class="btn l" data-send="mail" href="${esc(mail())}">${ic('mail')}${t('Tuma kwa barua pepe', 'Send by email')}</a></form>` : `
    <section class="panel empty">${ic('list')}<h2>${t('Bado hujachagua kifaa', 'Nothing here yet')}</h2><p class="soft">${t('Chagua vifaa unavyohitaji, kisha utume ombi moja kwa WhatsApp.', 'Pick the items you need, then send them as one WhatsApp request.')}</p><a class="btn y" href="#/vifaa" data-cat="">${t('Chagua vifaa', 'Choose items')}</a></section>`}
    ${sent.length ? `<section class="stack"><h2>${t('Maombi yaliyotumwa', 'Sent requests')}</h2><ul class="rows">${sent.map((s, n) => `<li class="li"><strong>${new Date(s.at).toLocaleDateString('en-GB')}</strong><p class="soft">${s.items.filter(c => byId(c.id)).map(c => esc(line(c))).join('; ')}</p><button type="button" class="link" data-again="${n}">${t('Omba tena', 'Request again')}</button></li>`).join('')}</ul></section>` : ''}`,

  sample: () => `
    <div class="big"><img src="img/sampuli.jpg" alt="${t('Bearing ya zamani na mpya inayofanana nayo', 'An old bearing next to a matching new one')}"></div>
    <div><h1>${t('Uliza kwa sampuli', 'Ask with a sample')}</h1><p class="soft">${t('Hakuna haja ya kujua jina la kifaa.', 'You do not need to know the item name.')}</p></div>
    <label class="f">${t('Kinatumika wapi? (si lazima)', 'What is it used for? (optional)')}<textarea id="use" maxlength="300" placeholder="${t('Mfano: kipo ndani ya pampu ya maji', 'Example: it sits inside a water pump')}"></textarea></label>
    <ol class="st"><li>${t('Bonyeza kitufe hapa chini, WhatsApp itafunguka.', 'Press the button below and WhatsApp opens.')}</li><li>${t('Tuma ujumbe ulioandikwa.', 'Send the message that is written for you.')}</li><li>${t('Gusa alama ya kamera ndani ya WhatsApp, piga picha ya sampuli na uitume.', 'Tap the camera inside WhatsApp, take a photo of the sample and send it.')}</li></ol>
    <a class="btn t" id="samplebtn" target="_blank" rel="noopener" href="${esc(sampleLink(''))}">${ic('chat')}${t('Fungua WhatsApp', 'Open WhatsApp')}</a>`,

  contact: () => `
    <h1>${t('Mawasiliano', 'Contact')}</h1>
    <ul class="rows">
      ${contactRow('tel:+' + PHONE, 'phone', '+255 763 759 925', t('Piga simu', 'Call us'))}
      ${contactRow(esc(wa(t('Habari NexusVifaa,', 'Hello NexusVifaa,'))), 'chat', 'WhatsApp', t('Tuma ujumbe', 'Send a message'), 1)}
      ${contactRow('mailto:' + EMAIL, 'mail', EMAIL, t('Barua pepe', 'Email'))}
      ${contactRow('https://maps.app.goo.gl/MUtCs55rJqGs3dgx8', 'pin', t('Fungua ramani', 'Open the map'), 'F88G+XR3, 0093. S.L.P 110, Moshi', 1)}</ul>
    <section class="panel"><h2>${t('Saa za kazi', 'Opening hours')}</h2><p data-hours="long"></p><p class="soft">${t('Jumatatu hadi Ijumaa', 'Monday to Friday')}: 8:00 - 17:00<br>${t('Jumamosi', 'Saturday')}: 8:00 - 14:00<br>${t('Jumapili na sikukuu', 'Sundays and holidays')}: ${t('Imefungwa', 'Closed')}</p></section>
    <ul class="rows">
      ${contactRow('../blog/', 'book', t('Blogu', 'Blog'), t('Ushauri wa vifaa na usalama', 'Equipment and safety advice'), 1)}
      ${contactRow('../', 'web', t('Tovuti', 'Website'), t('Fahamu zaidi kuhusu NexusVifaa', 'Learn more about NexusVifaa'), 1)}</ul>
    ${installPanel()}
    <p class="soft">${t('Orodha na taarifa zako zinabaki kwenye simu hii mpaka utakapotuma ombi.', 'Your list and details stay on this phone until you send a request.')}</p>`,

  install: () => `
    <h1>${t('Sakinisha app', 'Install the app')}</h1>
    <section class="panel"><h2>Android (Chrome)</h2><ol class="st"><li>${t('Fungua ukurasa huu kwenye Chrome.', 'Open this page in Chrome.')}</li><li>${t('Gusa nukta tatu ⋮ juu kulia.', 'Tap the three dots ⋮ at the top right.')}</li><li>${t('Chagua "Add to Home screen", kisha "Install".', 'Choose "Add to Home screen", then "Install".')}</li></ol></section>
    <section class="panel"><h2>iPhone (Safari)</h2><ol class="st"><li>${t('Fungua ukurasa huu kwenye Safari.', 'Open this page in Safari.')}</li><li>${t('Gusa kitufe cha Share.', 'Tap the Share button.')}</li><li>${t('Chagua "Add to Home Screen", kisha "Add".', 'Choose "Add to Home Screen", then "Add".')}</li></ol></section>`,
};

function results() {
  const q = query.trim().toLowerCase();
  // Search looks at both languages, so "cement" finds Saruji too.
  const has = texts => texts.join(' ').toLowerCase().includes(q);
  const inCat = ITEMS.filter(i => !cat || i.cat === cat);
  // Name matches come before items that only mention the word in their description.
  const found = [...inCat.filter(i => has(i.name)), ...inCat.filter(i => !has(i.name) && has(i.desc))];
  return found.length ? `<ul class="rows">${found.map(row).join('')}</ul>` : `<section class="panel empty">${ic('search')}<h2>${t('Hatujapata kifaa hicho', 'No item found')}</h2><p class="soft">${t('Bado tunaweza kukitafuta. Tuma sampuli au maelezo.', 'We can still look for it. Send a sample or a description.')}</p><a class="btn y" href="#/sampuli">${t('Uliza kwa sampuli', 'Ask with a sample')}</a></section>`;
}
function mail() {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(t('Ombi la bei kutoka app', 'Price request from the app'))}&body=${encodeURIComponent(message())}`;
}
function sampleLink(use) {
  return wa(t('Habari NexusVifaa, nina sampuli ya kifaa ninachohitaji. Ninatuma picha yake.', 'Hello NexusVifaa, I have a sample of an item I need. I am sending a photo of it.') + (use.trim() ? '\n' + use.trim() : ''));
}
function refreshLinks() {
  const w = $('[data-send=wa]'), m = $('[data-send=mail]');
  if (w) w.href = wa(message());
  if (m) m.href = mail();
}

function route() {
  const [, a = '', b = ''] = location.hash.split('/');
  return { '': ['home'], vifaa: ['items'], kifaa: ['item', b], ombi: ['request'], sampuli: ['sample'], mawasiliano: ['contact'], sakinisha: ['install'] }[a] || ['home'];
}
function render() {
  const [name, arg] = route();
  document.documentElement.lang = lang;
  $('#main').innerHTML = views[name](arg);
  NVHours.show(lang);
  const chip = $('[data-chip][aria-pressed=true]');
  if (chip) chip.parentElement.scrollLeft = chip.offsetLeft - 16;
  $('#back').hidden = !['item', 'sample', 'install'].includes(name);
  $('#back').setAttribute('aria-label', t('Rudi', 'Back'));
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  const tab = { item: 'items', sample: 'home', install: 'contact' }[name] || name;
  $('#tabs').innerHTML = [['home', '#/', 'home', t('Mwanzo', 'Home')], ['items', '#/vifaa', 'grid', t('Vifaa', 'Items')], ['request', '#/ombi', 'list', t('Ombi', 'Request')], ['contact', '#/mawasiliano', 'phone', t('Mawasiliano', 'Contact')]]
    .map(([id, href, icon, label]) => `<a href="${href}"${tab === id ? ' aria-current="page"' : ''}><span class="i">${ic(icon)}${id === 'request' && cart.length ? `<span class="n">${cart.length}</span>` : ''}</span>${label}</a>`).join('');
}
let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
}
const setCart = next => { cart = next; save('cart', cart); };

let moved = false;
addEventListener('hashchange', () => { moved = true; render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true }); });

document.addEventListener('click', e => {
  const el = e.target.closest('button,a');
  if (!el) return;
  const d = el.dataset;
  if (d.cat !== undefined) { cat = d.cat; query = ''; }
  if (d.lang) { lang = d.lang; try { localStorage.setItem('nv-lang', lang); } catch {} render(); }
  else if (el.id === 'back') { if (moved) history.back(); else location.hash = '#/'; }
  else if (d.chip !== undefined) {
    cat = d.chip;
    document.querySelectorAll('[data-chip]').forEach(b => b.setAttribute('aria-pressed', b === el));
    $('#results').innerHTML = results();
  }
  else if (d.step) { const q = $('#qty'); q.value = Math.max(1, (parseInt(q.value, 10) || 1) + Number(d.step)); }
  else if (d.del) { setCart(cart.filter(c => c.id !== d.del)); render(); toast(t('Kimeondolewa', 'Removed')); }
  else if (d.again) { setCart(sent[d.again].items.filter(c => byId(c.id)).map(c => ({ ...c })).concat(cart.filter(c => !sent[d.again].items.some(s => s.id === c.id)))); render(); scrollTo(0, 0); }
  else if (d.send) {
    if (!me.name.trim()) {
      e.preventDefault();
      const n = $('[name=name]');
      $('#err').hidden = false; n.setAttribute('aria-invalid', 'true'); n.focus();
      return;
    }
    // Let the link open first, then ask whether it was really sent.
    waiting = true; setTimeout(() => { render(); scrollTo(0, 0); }, 400);
  }
  else if (d.act === 'done') {
    sent = [{ at: Date.now(), items: cart }, ...sent].slice(0, 20); save('sent', sent);
    waiting = false; setCart([]); render(); scrollTo(0, 0); toast(t('Asante! Tutakujibu hivi karibuni.', 'Thank you! We will reply soon.'));
  }
  else if (d.act === 'notyet') { waiting = false; render(); }
  else if (d.act === 'install') {
    if (installEvent) { installEvent.prompt(); installEvent.userChoice.then(() => { installEvent = null; }); }
    else location.hash = '#/sakinisha';
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'q') { query = el.value; $('#results').innerHTML = results(); }
  else if (el.id === 'use') $('#samplebtn').href = sampleLink(el.value);
  else if (el.closest('[data-form=me]')) {
    me[el.name] = el.value; save('me', me); refreshLinks();
    if (el.name === 'name' && el.value.trim()) { $('#err').hidden = true; el.removeAttribute('aria-invalid'); }
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.dataset.form === 'search') { query = f.q.value; cat = ''; location.hash = '#/vifaa'; }
  if (f.dataset.form === 'add') {
    const id = f.dataset.id, next = { id, qty: f.qty ? Math.max(1, parseInt(f.qty.value, 10) || 1) : 1, note: f.note.value.trim() };
    setCart(cart.some(c => c.id === id) ? cart.map(c => c.id === id ? next : c) : [...cart, next]);
    waiting = false;
    location.hash = '#/ombi';
    toast(t('Kimewekwa kwenye ombi lako', 'Added to your request'));
  }
});

addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; });
addEventListener('appinstalled', () => { installEvent = null; toast(t('App imesakinishwa', 'App installed')); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
})();
