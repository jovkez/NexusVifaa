// Opening hours and closed days, shared by the website, the catalogue, the blog and the app.
// Everything is worked out in Moshi time (UTC+3, no summer time), wherever the visitor is.
(root => {
'use strict';
const DAY = 864e5, EAT = 3 * 36e5;
// Closing hour for each weekday, Sunday first. 0 = closed. The office always opens at 8:00.
const OPEN = 8, CLOSE = [0, 17, 17, 17, 17, 17, 14];
const DAYS = [['Jumapili', 'Sunday'], ['Jumatatu', 'Monday'], ['Jumanne', 'Tuesday'], ['Jumatano', 'Wednesday'], ['Alhamisi', 'Thursday'], ['Ijumaa', 'Friday'], ['Jumamosi', 'Saturday']];
const MONTHS = [['Januari', 'January'], ['Februari', 'February'], ['Machi', 'March'], ['Aprili', 'April'], ['Mei', 'May'], ['Juni', 'June'], ['Julai', 'July'], ['Agosti', 'August'], ['Septemba', 'September'], ['Oktoba', 'October'], ['Novemba', 'November'], ['Desemba', 'December']];
// Same date every year, as month-day. Add a line here to close on another day.
const FIXED = {
  '1-1': ['Mwaka Mpya', "New Year's Day"],
  '1-12': ['Mapinduzi ya Zanzibar', 'Zanzibar Revolution Day'],
  '4-7': ['Siku ya Karume', 'Karume Day'],
  '4-26': ['Siku ya Muungano', 'Union Day'],
  '5-1': ['Siku ya Wafanyakazi', 'Labour Day'],
  '7-7': ['Saba Saba', 'Saba Saba Day'],
  '8-8': ['Nane Nane', 'Nane Nane Day'],
  '10-14': ['Siku ya Nyerere', 'Nyerere Day'],
  '12-9': ['Siku ya Uhuru', 'Independence Day'],
  '12-25': ['Krismasi', 'Christmas Day'],
  '12-26': ['Siku ya Boxing', 'Boxing Day'],
};
// Days counted from Easter Sunday.
const EASTER = { '-2': ['Ijumaa Kuu', 'Good Friday'], 0: ['Pasaka', 'Easter Sunday'], 1: ['Jumatatu ya Pasaka', 'Easter Monday'] };
// Islamic calendar, as month-day. The real day follows the moon and can move by a day.
const ISLAMIC = { '3-12': ['Maulid', 'Maulid Day'], '10-1': ['Eid el-Fitr', 'Eid al-Fitr'], '10-2': ['Eid el-Fitr', 'Eid al-Fitr'], '12-10': ['Eid el-Adha', 'Eid al-Adha'] };
// Corrections for one year, as year-month-day, when the announced date differs from the computed one. null = a normal working day.
const EXACT = { '2027-8-14': null, '2027-8-15': ['Maulid', 'Maulid Day'] };

// A "day" below is midnight UTC of the Moshi calendar date.
const today = now => Math.floor((now + EAT) / DAY) * DAY;
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1);
}
let islamic = null;
try {
  const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', day: 'numeric', timeZone: 'UTC' });
  if (f.resolvedOptions().calendar === 'islamic-umalqura') islamic = f;
} catch {}
function holiday(day) {
  const d = new Date(day);
  const key = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`;
  if (key in EXACT) return EXACT[key];
  const hit = FIXED[`${d.getUTCMonth() + 1}-${d.getUTCDate()}`] || EASTER[Math.round((day - easter(d.getUTCFullYear())) / DAY)];
  if (hit || !islamic) return hit || null;
  const p = {};
  islamic.formatToParts(d).forEach(x => { p[x.type] = x.value; });
  return ISLAMIC[`${p.month}-${p.day}`] || null;
}
const closing = day => holiday(day) ? 0 : CLOSE[new Date(day).getUTCDay()];

function status(now = Date.now()) {
  const day = today(now), hour = (now + EAT - day) / 36e5, close = closing(day);
  let next = day;
  if (!close || hour >= OPEN) do next += DAY; while (!closing(next));
  return { open: !!close && hour >= OPEN && hour < close, close, day, holiday: holiday(day), sunday: new Date(day).getUTCDay() === 0, next, tomorrow: holiday(day + DAY) };
}

// Swahili clock counts from 6 o'clock: 8:00 is "saa 2 asubuhi".
const CLOCK = { 8: ['saa 2:00 asubuhi', '8:00 AM'], 14: ['saa 8:00 mchana', '2:00 PM'], 17: ['saa 11:00 jioni', '5:00 PM'] };
const date = (day, l) => { const d = new Date(day); return `${DAYS[d.getUTCDay()][l]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()][l]}`; };

// lang is 'sw' or 'en'. big = true when visitors must be told the office is closed for the day, or tomorrow.
function text(lang, now) {
  const l = lang === 'en' ? 1 : 0, s = status(now);
  const when = s.next === s.day ? ['leo', 'today'][l] : s.next === s.day + DAY ? ['kesho', 'tomorrow'][l] : date(s.next, l);
  const reopen = [`Tutafungua ${when}, ${CLOCK[OPEN][0]}.`, `We open ${when} at ${CLOCK[OPEN][1]}.`][l];
  if (!s.close) {
    const why = s.holiday ? s.holiday[l] : DAYS[0][l];
    return { ...s, big: true, short: ['Imefungwa leo', 'Closed today'][l], long: [`Ofisi imefungwa leo (${why}). ${reopen}`, `The office is closed today (${why}). ${reopen}`][l] };
  }
  const eve = s.tomorrow ? [`Kesho ofisi itafungwa (${s.tomorrow[0]}).`, `The office is closed tomorrow (${s.tomorrow[1]}).`][l] : '';
  const state = s.open
    ? [`Tumefungua sasa, hadi ${CLOCK[s.close][0]}.`, `Open now, until ${CLOCK[s.close][1]}.`][l]
    : [`Tumefunga kwa sasa. ${reopen}`, `Closed now. ${reopen}`][l];
  return { ...s, big: !!eve, short: s.open ? ['Tumefungua sasa', 'Open now'][l] : ['Imefungwa sasa', 'Closed now'][l], long: [eve, state].filter(Boolean).join(' ') };
}

// Fills every [data-hours="notice"], [data-hours="short"] and [data-hours="long"] on the page.
function show(lang) {
  const t = text(lang);
  document.querySelectorAll('[data-hours]').forEach(el => {
    const notice = el.dataset.hours === 'notice';
    if (notice) el.hidden = !t.big;
    el.dataset.open = t.open;
    const s = notice || el.dataset.hours === 'long' ? t.long : t.short;
    if (el.textContent !== s) el.textContent = s;
  });
}
const api = { status, text, holiday, show };
if (typeof module === 'object') module.exports = api; else root.NVHours = api;
})(globalThis);
