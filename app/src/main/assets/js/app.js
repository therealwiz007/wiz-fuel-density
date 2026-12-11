/* Wiz Fuel Density 2.0 page logic. Lookup: density.js · Flo's brain: flo-brain.js · labels: i18n.js */
(function () {
'use strict';
const D = window.WizDensity, Brain = window.FloBrain, I18N = window.WizI18n, H = window.WizHistory, t = I18N.t;
let prefs; try { prefs = window.WizPrefs.create(localStorage); } catch (_) { prefs = window.WizPrefs.create({ getItem() { return null; }, setItem() {} }); }
I18N.setLang(prefs.get('lang'));
const { D_MIN, D_MAX, T_MIN, T_MAX } = D;
const $ = id => document.getElementById(id);
const ICON_X = '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const ICON_CHECK = '<svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ICON_SHARE = '<svg class="i" viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
I18N.apply(document);
(window.requestIdleCallback || (f => setTimeout(f, 400)))(() => D.rows());   // split the table after first paint

function parse(s) {
  const v = String(s).trim().replace(',', '.').replace('−', '-');
  if (v === '' || !/^-?\d*\.?\d*$/.test(v) || v === '-' || v === '.') return NaN;
  return Number(v);
}
const tempOk = T => Number.isFinite(T) && T >= T_MIN && T <= T_MAX;
const densOk = d => Number.isFinite(d) && d >= D_MIN && d <= D_MAX;
const challanOk = c => Number.isFinite(c) && c >= 600 && c <= 1000;
function fmtNum(T) { return (Math.round(T * 100) / 100).toString().replace('-', '−'); }
function prodName(p) { return p === 'MS' ? t('fuelMs') : p === 'HSD' ? t('fuelHsd') : ''; }

// ---- Bridge helpers ----
function wizEvent(name) { try { if (window.WizAndroid && window.WizAndroid.event) window.WizAndroid.event(name); } catch (_) {} }
// All feedback goes through the shell (WizFeel): it knows the Sounds / Vibration switches, the ringer and the cooldowns.
function feel(slot) { try { if (window.WizAndroid && window.WizAndroid.feel) window.WizAndroid.feel(slot); } catch (_) {} }
function haptic() { feel('tick'); }
function pushPrefs() { try { if (window.WizAndroid && window.WizAndroid.setPrefs) window.WizAndroid.setPrefs(prefs.get('sounds'), prefs.get('vibration')); } catch (_) {} }
pushPrefs();
function showToast(message, ok) {
  const toast = $('toast'); toast.textContent = message;
  if (ok) toast.insertAdjacentHTML('afterbegin', ICON_CHECK);
  toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
  clearTimeout(window.__wizToastTimer);
  window.__wizToastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
}
async function copyText(text) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (_) {}
  try {
    const el = document.createElement('textarea'); el.value = text; el.style.position = 'fixed'; el.style.opacity = '0';
    document.body.appendChild(el); el.select(); const ok = document.execCommand('copy'); el.remove(); return ok;
  } catch (_) { return false; }
}
// Native share sheet first (WizAndroid.share), then the web share API, then copy.
const APP_URL = 'https://play.google.com/store/apps/details?id=com.wizlabs.fueldensity&referrer=utm_source%3Dshare%26utm_medium%3Dfueldensity';
const shareFooter = () => '\n' + t('shareMade') + ' · ' + APP_URL;
async function shareText(text, title) {
  try { if (window.WizAndroid && window.WizAndroid.share) { window.WizAndroid.share(text); return; } } catch (_) {}
  try { if (navigator.share) { await navigator.share({ title: title || 'Wiz Fuel Density', text }); return; } }
  catch (err) { if (err && err.name === 'AbortError') return; }
  showToast(await copyText(text) ? t('resultCopied') : t('shareNo'));
}

// ---- Fuel colour code (MS orange, HSD blue) ----
function setProd(p) {
  const r = document.documentElement;
  if (p) r.dataset.prod = p.toLowerCase(); else delete r.dataset.prod;
}
function prodVars(p) { return p === 'MS' ? '--c:var(--ms);--pc-soft:var(--ms-soft)' : p === 'HSD' ? '--c:var(--hsd);--pc-soft:var(--hsd-soft)' : '--c:var(--accent)'; }
function typedProd() {   // live tint: from the third digit on
  const dv = $('dens').value.trim();
  return dv.length >= 3 && densOk(parse(dv)) ? D.product(parse(dv)) : null;
}

// ---- Result ----
let last = null;
const chip = (html, cls) => '<span class="chip' + (cls ? ' ' + cls : '') + '">' + html + '</span>';
function setResultActions(on) { ['copy-result', 'share-result', 'next'].forEach(id => $(id).disabled = !on); }
let emptyKey = 'enter';
function clearResult(key) {
  last = null; emptyKey = key;
  $('reading').classList.add('empty');
  $('out').textContent = '—';
  $('r-inputs').textContent = '';
  $('meta').innerHTML = chip(t(key));
  $('challan-out').hidden = true;
  setResultActions(false);
  setProd(typedProd());
  heroSync();
  floIdle();
}
let wasBad = false;
function validate() {
  const tv = $('temp').value.trim(), dv = $('dens').value.trim();
  const T = parse(tv), d = parse(dv);
  const tBad = tv !== '' && !tempOk(T) && !(tv === '-' || tv === '−');
  const dBad = dv !== '' && dv.length >= 3 && !densOk(d);
  $('f-temp').classList.toggle('invalid', tBad);
  $('f-dens').classList.toggle('invalid', dBad);
  $('temp').setAttribute('aria-invalid', String(tBad));
  $('dens').setAttribute('aria-invalid', String(dBad));
  $('calculate').disabled = !(tempOk(T) && densOk(d));
  const bad = tBad || dBad;
  if (bad && !wasBad) floReact('error');
  wasBad = bad;
  return { T, d };
}
function popValue() { const el = $('r-value'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

function challanInfo() {
  if (!last) return null;
  const cv = parse($('challan').value);
  if (!challanOk(cv)) return null;
  const diff = last.shown - cv, within = Math.abs(diff) <= 3.0 + 1e-9;
  const cp = D.product(cv), sp = last.cl.product;
  const mismatch = !!(cp && sp && cp !== sp);
  return { cv, diff, within, cp, sp, mismatch, state: mismatch ? 'mismatch' : within ? 'within' : 'outside' };
}
function renderChallan() {
  const box = $('challan-out'), c = challanInfo();
  if (!last) { box.hidden = true; return null; }
  last.challan = c ? c.cv : null;
  last.challanState = c ? c.state : null;
  last.mismatchText = c && c.mismatch ? t('mismatch').replace('{c}', c.cp).replace('{s}', c.sp) : '';
  if (!c) { box.hidden = true; return null; }
  const sign = c.diff > 0 ? '+' : c.diff < 0 ? '−' : '±';
  box.hidden = false;
  box.className = 'challan ' + (c.state === 'within' ? 'good' : 'bad');
  box.innerHTML = t('chDiff') + ' · <b>' + sign + Math.abs(c.diff).toFixed(1) + '</b> kg/m³ ' +
    chip(c.within ? t('chWithin') : t('chOutside'), c.within ? 'ok' : 'warn') +
    (c.mismatch ? '<span class="hint">' + last.mismatchText + '</span>' : '') +
    '<span class="hint">' + t('chTol') + '</span>';
  return c;
}

function calculate() {
  const { T, d } = validate();
  if (!tempOk(T) || !densOk(d)) { clearResult('rangeMsg'); floReact('error'); return; }
  const r = D.lookup(T, d);
  if (r.missing) { clearResult('noValue'); $('meta').firstChild.classList.add('err'); floReact('error'); return; }
  const shown = Math.round(r.v * 10 + 1e-9) / 10;
  const cl = D.classify(d, shown);
  last = { T, d, shown, star: r.star, cl };
  setProd(cl.product);
  $('reading').classList.remove('empty');
  $('out').textContent = shown.toFixed(1);
  $('r-inputs').textContent = d.toFixed(0) + ' · ' + fmtNum(T) + ' °C';
  renderMeta();
  renderChallan();
  setResultActions(true);
  popValue();
  feel(isInRange(last) ? 'in_range' : cl.product ? 'success' : 'tick');
  heroSync(true);
  addToLog(last);
  saveLast(last);
  wizEvent('calc');
  dismissIntro();
  lastLine = '';
  floReact('calculate');
}
function renderMeta() {
  if (!last) return;
  const cl = last.cl, diff = last.shown - last.d, sign = diff > 0 ? '+' : diff < 0 ? '−' : '±';
  let meta = '';
  if (cl.product) meta += chip('<i></i>' + t(cl.product === 'MS' ? 'msName' : 'hsdName'), 'prod');
  else meta += chip(t('noRange'), 'warn');
  meta += chip('Δ <b>' + sign + Math.abs(diff).toFixed(1) + '</b> ' + t('fromObs'));
  if (cl.disagree) meta += chip(t('disagree').replace('{o}', cl.observed).replace('{a}', cl.at15), 'warn');
  if (last.star) meta += chip(t('approx'), 'warn');
  $('meta').innerHTML = meta;
}
// "In range": the 15 °C value sits in the MS or HSD band, is a printed (not extrapolated) value and, if a challan was typed, agrees with it.
function isInRange(L) { return !!(L && L.cl.product && !L.star && !L.cl.disagree && L.challanState !== 'outside' && L.challanState !== 'mismatch'); }
// Resume + home-screen widget: the last temperature is prefilled next time; the widget shows the last reading.
const LAST_KEY = 'wizFuelDensityLastV1';
function saveLast(L) {
  try { localStorage.setItem(LAST_KEY, JSON.stringify({ T: L.T })); } catch (_) {}
  try { if (window.WizAndroid && window.WizAndroid.lastReading) window.WizAndroid.lastReading(JSON.stringify({ fuel: L.cl.product || '', d15: L.shown.toFixed(1), obs: L.d.toFixed(0), temp: fmtNum(L.T), at: Date.now() })); } catch (_) {}
}
function resultText(e) {
  const p = D.classify(e.d, e.shown).product;
  let s = (p ? prodName(p) + ' · ' : '') + t('obsWord') + ' ' + Number(e.d).toFixed(0) + ' @ ' + fmtNum(Number(e.T)) + ' °C → ' + Number(e.shown).toFixed(1) + ' kg/m³ @15 °C';
  if (e.challan) s += ' · ' + t('challanWord') + ' ' + Number(e.challan).toFixed(1) + ' (Δ ' + (e.shown - e.challan >= 0 ? '+' : '−') + Math.abs(e.shown - e.challan).toFixed(1) + ')';
  return s;
}

// ---- Log: kept on this device (same key and fields as 1.x; "challan" is optional and new) ----
const HISTORY_KEY = 'wizFuelDensityHistoryV1';
const LOG_MAX = H.LOG_MAX;   // 500 since 2.1.0 (was 50); the oldest readings are pruned with a notice
let logTop, logFilter = 'all', prunedShown = false;
function readHistory() { try { const a = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(a) ? a.slice(0, LOG_MAX) : []; } catch (_) { return []; } }
function writeHistory(items) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, LOG_MAX))); return true; } catch (_) { return false; } }
function addToLog(r) {
  const items = readHistory(), top = items[0];
  if (top && Number(top.temperature) === r.T && Number(top.observedDensity) === r.d && Number(top.challan || 0) === Number(r.challan || 0)) return;
  const e = { id: Date.now().toString(36), savedAt: new Date().toISOString(), temperature: r.T, observedDensity: r.d, correctedDensity: r.shown };
  if (r.challan) e.challan = r.challan;
  items.unshift(e);
  if (items.length > LOG_MAX && !prunedShown) { prunedShown = true; showToast(t('pruned')); }
  writeHistory(items); renderHistory();
}
function timeOf(iso) { const dt = new Date(iso); return isNaN(dt) ? '' : dt.toLocaleTimeString(I18N.locale() || [], { hour: '2-digit', minute: '2-digit' }); }
function dayLabel(dt) {
  const now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1);
  if (dt.toDateString() === now.toDateString()) return t('today');
  if (dt.toDateString() === y.toDateString()) return t('yesterday');
  return dt.toLocaleDateString(I18N.locale() || [], { day: 'numeric', month: 'short' });
}
function entryProd(item) { return D.classify(Number(item.observedDensity), Number(item.correctedDensity)).product; }
function renderHistory() {
  const all = readHistory();
  $('log-count').textContent = all.length ? String(all.length) : '';
  $('clear-log').hidden = all.length === 0;
  $('open-history').hidden = all.length === 0;
  $('history-empty').hidden = all.length > 0;
  $('filter').hidden = all.length === 0;
  const items = all.filter(it => logFilter === 'all' || entryProd(it) === logFilter);
  const top = all[0] ? all[0].id : null, fresh = logTop !== undefined && top !== logTop;
  logTop = top;
  const groups = [];
  items.forEach(it => {
    const dt = new Date(it.savedAt), key = isNaN(dt) ? '?' : dt.toDateString();
    let g = groups[groups.length - 1];
    if (!g || g.key !== key) { g = { key, dt, items: [] }; groups.push(g); }
    g.items.push(it);
  });
  const todayKey = new Date().toDateString();
  let html = groups.map(g => {
    const isToday = g.key === todayKey;
    const head = '<div class="day-head"><h3>' + (isNaN(g.dt) ? '' : dayLabel(g.dt)) + ' · ' + g.items.length + ' ' + t('readings') + '</h3>' +
      (isToday ? '<button type="button" class="link press" id="share-today">' + ICON_SHARE + t('shareToday') + '</button>' : '') + '</div>';
    const rows = g.items.map(item => {
      const T = Number(item.temperature), Dn = Number(item.observedDensity), R = Number(item.correctedDensity), p = entryProd(item);
      const ch = item.challan ? ' · ch ' + Number(item.challan).toFixed(1) : '';
      return '<li' + (item.id === top && fresh ? ' class="new"' : '') + ' style="' + prodVars(p) + '"><button type="button" class="reuse" data-id="' + item.id + '" aria-label="' +
        (p ? p + ' ' : '') + R.toFixed(1) + ' kg/m³, ' + t('obsWord') + ' ' + Dn + ', ' + T + ' °C">' +
        '<span class="dot"></span><span class="v">' + R.toFixed(1) + '</span>' + (p ? '<span class="pc">' + p + '</span>' : '') +
        '<span class="in">' + Dn.toFixed(0) + ' · ' + fmtNum(T) + ' °C' + ch + '</span><span class="t">' + timeOf(item.savedAt) + '</span></button>' +
        '<button type="button" class="del press" data-del="' + item.id + '" aria-label="' + t('delEntry') + '">' + ICON_X + '</button></li>';
    }).join('');
    return head + '<ul class="rows">' + rows + '</ul>';
  }).join('');
  if (all.length && !items.length) html = '<p class="foot" style="padding:8px 16px 14px">' + t('noMatch') + '</p>';
  $('history-list').innerHTML = html;
  syncFlo();
}

$('history-list').addEventListener('click', e => {
  const share = e.target.closest('#share-today');
  if (share) {
    const today = new Date().toDateString();
    const list = readHistory().filter(it => new Date(it.savedAt).toDateString() === today).reverse();
    if (!list.length) return;
    const head = 'Wiz Fuel Density · ' + new Date().toLocaleDateString(I18N.locale() || [], { day: 'numeric', month: 'short', year: 'numeric' });
    const body = list.map(it => timeOf(it.savedAt) + '  ' + resultText({ d: it.observedDensity, T: it.temperature, shown: it.correctedDensity, challan: it.challan })).join('\n');
    haptic(); shareText(head + '\n' + body + shareFooter(), 'Wiz Fuel Density'); return;
  }
  const del = e.target.closest('[data-del]');
  if (del) {
    const li = del.closest('li');
    if (li && li.classList.contains('out')) return;
    const go = () => { writeHistory(readHistory().filter(it => it.id !== del.dataset.del)); renderHistory(); showToast(t('deleted')); feel('delete'); floReact('delete'); };
    if (li && !matchMedia('(prefers-reduced-motion: reduce)').matches) { li.classList.add('out'); setTimeout(go, 180); } else go();
    return;
  }
  const row = e.target.closest('.reuse'); if (!row) return;
  const it = readHistory().find(x => x.id === row.dataset.id); if (!it) return;
  $('temp').value = String(it.temperature); $('dens').value = String(it.observedDensity);
  $('challan').value = it.challan ? String(it.challan) : '';
  if (it.challan) toggleChallan(true);
  calculate();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('filter').addEventListener('click', e => {
  const b = e.target.closest('button[data-f]'); if (!b) return;
  logFilter = b.dataset.f;
  $('filter').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  haptic(); renderHistory();
});
let clearArmed = 0;
$('clear-log').addEventListener('click', () => {
  const b = $('clear-log');
  if (Date.now() - clearArmed > 3000) {
    clearArmed = Date.now(); b.textContent = t('clearTap'); b.classList.add('armed'); haptic();
    setTimeout(() => { b.textContent = t('clearAll'); b.classList.remove('armed'); }, 3000); return;
  }
  writeHistory([]); renderHistory(); b.textContent = t('clearAll'); b.classList.remove('armed'); clearArmed = 0; showToast(t('cleared'), true); feel('delete');
  floReact('clear');
});

// ---- Inputs ----
$('temp').addEventListener('input', () => { if (last) clearResult('ready'); validate(); });
$('dens').addEventListener('input', () => {
  const el = $('dens'), clean = el.value.replace(/[^0-9]/g, '').slice(0, 3);
  if (clean !== el.value) el.value = clean;
  if (last) clearResult('ready');
  setProd(typedProd());
  validate();
  // Densities are always 3 digits: move straight on to temperature.
  if (clean.length === 3 && densOk(Number(clean)) && $('temp').value.trim() === '') $('temp').focus();
});
$('challan').addEventListener('input', () => {
  const el = $('challan'), clean = el.value.replace(/[^0-9.,]/g, '').slice(0, 7);
  if (clean !== el.value) el.value = clean;
  const prev = last && last.challanState; renderChallan();
  if (last && last.challanState && last.challanState !== prev) { clearTimeout(chT); chT = setTimeout(() => floReact('challan'), 500); }
});
let chT = 0;
$('dens').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('temp').focus(); } });
$('temp').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!$('calculate').disabled) calculate(); } });
$('challan').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
$('form').addEventListener('submit', e => { e.preventDefault(); calculate(); });
$('calculate').addEventListener('click', e => { calculate(); if (e.detail > 0) e.currentTarget.blur(); });
function toggleChallan(open) {
  const show = open === undefined ? $('f-ch').hidden : open;
  $('f-ch').hidden = !show; $('ch-toggle').setAttribute('aria-expanded', String(show));
  if (show && open === undefined) $('challan').focus();
}
$('ch-toggle').addEventListener('click', () => { haptic(); toggleChallan(); });

$('copy-result').addEventListener('click', async () => {
  if (!last) return;
  const ok = await copyText(last.shown.toFixed(1));
  showToast(ok ? t('copied') + ' ' + last.shown.toFixed(1) : t('copyNo'), ok);
  if (ok) { const b = $('copy-result'); b.classList.add('done'); haptic(); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('done'), 1400); wizEvent('copy'); floReact('copy'); }
});
$('share-result').addEventListener('click', () => { if (last) { haptic(); shareText(resultText(last) + shareFooter(), t('shareTitle')); } });
// Next reading: keep the temperature, clear density, ready for the next sample.
$('next').addEventListener('click', () => {
  $('dens').value = ''; $('challan').value = ''; clearResult('readyNext'); validate(); $('dens').focus(); haptic(); wizEvent('next'); floReact('next');
});

// ---- Menu ----
function closeMenu() { $('menu').classList.remove('open'); $('menu-toggle').setAttribute('aria-expanded', 'false'); }
$('menu-toggle').addEventListener('click', () => { const open = $('menu').classList.toggle('open'); $('menu-toggle').setAttribute('aria-expanded', String(open)); });
document.addEventListener('click', e => { if (!e.target.closest('.menu-wrap')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });


// ---- Views (History, Settings): full-screen layers; Back closes the top one ----
const viewStack = [];
function openView(id) {
  const v = $(id); if (!v || !v.hidden) return;
  closeMenu(); v.classList.remove('out'); v.hidden = false; viewStack.push(id);
  document.body.classList.add('view-open'); backState();
  const b = v.querySelector('.ghost'); if (b) b.focus({ preventScroll: true });
}
function closeView(id) {
  const v = $(id); if (!v || v.hidden) return;
  const i = viewStack.indexOf(id); if (i >= 0) viewStack.splice(i, 1);
  const done = () => { v.hidden = true; v.classList.remove('out'); };
  if (reduceMq.matches) done(); else { v.classList.add('out'); setTimeout(done, 200); }
  if (!viewStack.length) document.body.classList.remove('view-open');
  backState();
}
function backState() { try { if (window.WizAndroid && window.WizAndroid.backState) window.WizAndroid.backState(viewStack.length > 0); } catch (_) {} }
// Called by the shell on the system Back gesture while a view is open.
window.__wizBack = function () { if (viewStack.length) { closeView(viewStack[viewStack.length - 1]); return true; } return false; };
// Called by the shell for launcher shortcuts and the widget: 'history' | 'new'.
window.__wizOpen = function (what) {
  while (viewStack.length) { const id = viewStack.pop(); $(id).hidden = true; }
  document.body.classList.remove('view-open'); backState();
  if (what === 'history') openView('history-view');
  else if (what === 'new') { $('dens').value = ''; if (last) clearResult('ready'); validate(); $('dens').focus(); }
};

// ---- History view: date range + fuel chips, per-day averages per fuel, CSV export ----
let hvRange = 'today', hvFuel = 'all';
function hvItems() { return H.filter(readHistory(), hvRange, hvFuel, new Date(), entryProd); }
function renderHv() {
  $('hv-range').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.r === hvRange)));
  $('hv-fuel').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === hvFuel)));
  const items = hvItems();
  $('hv-sum').textContent = items.length ? t('histCount').replace('{n}', items.length) : t('histEmpty');
  $('hv-export').disabled = !items.length;
  const todayKey = H.dateKey(new Date());
  $('hv-list').innerHTML = H.byDay(items, entryProd).map(g => {
    const label = isNaN(g.date) ? '' : (g.key === todayKey ? t('today') : dayLabel(g.date));
    const avgs = ['MS', 'HSD', 'other'].filter(f => g.avg[f] !== undefined).map(f =>
      '<span style="' + prodVars(f === 'other' ? '' : f) + '">' + (f === 'other' ? '' : f + ' ') + t('avg') + ' ' + g.avg[f].toFixed(1) + '</span>').join('');
    const rows = g.items.map(it => {
      const p = entryProd(it), ch = it.challan ? ' · ch ' + Number(it.challan).toFixed(1) : '';
      return '<li class="hv-row" style="' + prodVars(p) + '"><span class="dot"></span><span class="v">' + Number(it.correctedDensity).toFixed(1) + '</span>' +
        (p ? '<span class="pc">' + p + '</span>' : '') + '<span class="in">' + Number(it.observedDensity).toFixed(0) + ' · ' + fmtNum(Number(it.temperature)) + ' °C' + ch + '</span><span class="t">' + timeOf(it.savedAt) + '</span></li>';
    }).join('');
    return '<section class="card hv-day"><div class="day-head"><h3>' + label + ' · ' + g.items.length + ' ' + t('readings') + '</h3></div><div class="hv-avg">' + avgs + '</div><ul class="rows">' + rows + '</ul></section>';
  }).join('');
}
function openHistory() { hvRange = 'today'; hvFuel = logFilter; renderHv(); openView('history-view'); }
$('open-history').addEventListener('click', () => { haptic(); openHistory(); });
$('menu-history').addEventListener('click', () => { haptic(); openHistory(); });
$('hv-back').addEventListener('click', () => { haptic(); closeView('history-view'); });
$('hv-range').addEventListener('click', e => { const b = e.target.closest('button[data-r]'); if (!b) return; hvRange = b.dataset.r; haptic(); renderHv(); });
$('hv-fuel').addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (!b) return; hvFuel = b.dataset.f; haptic(); renderHv(); });
$('hv-export').addEventListener('click', () => {
  const items = hvItems();
  if (!items.length) { showToast(t('csvEmpty')); return; }
  const name = H.fileName(new Date()), data = H.csv(items, entryProd);
  haptic();
  try { if (window.WizAndroid && window.WizAndroid.shareFile) { window.WizAndroid.shareFile(name, data); return; } } catch (_) {}
  // Plain browser (no shell): download the file instead.
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (_) { showToast(t('shareNo')); }
});

// ---- Settings view ----
function setSwitch(id, on) { const b = $(id); b.setAttribute('aria-checked', String(!!on)); }
function renderSettings() {
  setSwitch('sw-sounds', prefs.get('sounds')); setSwitch('sw-vib', prefs.get('vibration')); setSwitch('sw-mascot', prefs.get('mascot'));
  const th = document.documentElement.dataset.theme || 'system', lg = prefs.get('lang');
  $('seg-theme').querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === th)));
  $('seg-lang').querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === lg)));
  try { $('s-ver').textContent = (window.WizAndroid && window.WizAndroid.version) ? window.WizAndroid.version() : ''; } catch (_) {}
}
$('menu-settings').addEventListener('click', () => { haptic(); renderSettings(); openView('settings-view'); });
$('sv-back').addEventListener('click', () => { haptic(); closeView('settings-view'); });
[['sw-sounds', 'sounds'], ['sw-vib', 'vibration'], ['sw-mascot', 'mascot']].forEach(([id, key]) => $(id).addEventListener('click', () => {
  const on = !prefs.get(key);
  prefs.set(key, on); setSwitch(id, on); pushPrefs();
  if (key === 'mascot') applyMascot();
  // The click that turns a switch ON is itself a sound/haptic moment (OFF: sounds stay silent, vibration says goodbye).
  feel(on ? 'toggle_on' : 'toggle_off');
}));
$('seg-theme').addEventListener('click', e => {
  const b = e.target.closest('button[data-v]'); if (!b) return;
  const v = b.dataset.v;
  if (v === 'system') { delete document.documentElement.dataset.theme; try { localStorage.removeItem(THEME_KEY); } catch (_) {} }
  else { document.documentElement.dataset.theme = v; try { localStorage.setItem(THEME_KEY, v); } catch (_) {} }
  window.__wizSyncBars(); renderSettings(); feel('toggle_on');
});
function applyLang() {
  I18N.setLang(prefs.get('lang')); I18N.apply(document);
  renderHistory(); renderHv(); renderMeta(); renderChallan(); renderSettings();
  if (!last) $('meta').innerHTML = chip(t(emptyKey));
  lastLine = ''; floIdle();
}
$('seg-lang').addEventListener('click', e => {
  const b = e.target.closest('button[data-v]'); if (!b) return;
  prefs.set('lang', b.dataset.v); applyLang(); feel('toggle_on');
});
$('s-rate').addEventListener('click', () => { try { window.WizAndroid && window.WizAndroid.openListing(); } catch (_) {} });
$('s-feedback').addEventListener('click', () => {
  let ok = false;
  try { ok = !!(window.WizAndroid && window.WizAndroid.feedback && window.WizAndroid.feedback()); } catch (_) {}
  if (!ok) showToast(t('feedbackCopied'));
});
$('s-policy').addEventListener('click', () => { try { window.WizAndroid && window.WizAndroid.openPolicy(); } catch (_) {} });
$('settings-view').addEventListener('click', e => {
  const f = e.target.closest('.fam'); if (!f) return;
  try { window.WizAndroid && window.WizAndroid.openApp(f.dataset.pkg); } catch (_) {}
});
// Links to the web open in the browser (the page itself is network-blocked); the shell only accepts its own allow-list.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="http"]'); if (!a) return;
  e.preventDefault(); closeMenu();
  try { if (window.WizAndroid && window.WizAndroid.openUrl) window.WizAndroid.openUrl(a.href); } catch (_) {}
});

// ---- Appearance: follows the system until the user picks one; the choice is remembered ----
const THEME_KEY = 'wizFuelDensityTheme';
function isDark() { const th = document.documentElement.dataset.theme; return th ? th === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
window.__wizSyncBars = function () { document.documentElement.classList.toggle('is-dark', isDark()); try { if (window.WizAndroid) window.WizAndroid.setDark(isDark()); } catch (_) {} };
try { const th = localStorage.getItem(THEME_KEY); if (th === 'light' || th === 'dark') document.documentElement.dataset.theme = th; } catch (_) {}
$('theme').addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  window.__wizSyncBars(); haptic();
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
});
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => window.__wizSyncBars()); } catch (_) {}

const shareAppText = () => t('shareAppText');
$('share-app').addEventListener('click', async () => {
  closeMenu();
  const SHARE_TEXT = shareAppText();
  try { if (window.WizAndroid && window.WizAndroid.share) { window.WizAndroid.share(SHARE_TEXT + ' ' + APP_URL); return; } } catch (_) {}
  try { if (navigator.share) { await navigator.share({ title: 'Wiz Fuel Density', text: SHARE_TEXT, url: APP_URL }); return; } }
  catch (err) { if (err && err.name === 'AbortError') return; }
  showToast(await copyText(SHARE_TEXT + ' ' + APP_URL) ? t('appCopied') : APP_URL);
});
$('rate-app').addEventListener('click', () => { closeMenu(); try { if (window.WizAndroid && window.WizAndroid.openListing) window.WizAndroid.openListing(); } catch (_) {} });
$('privacy-options').addEventListener('click', () => { closeMenu(); try { if (window.WizAndroid && window.WizAndroid.privacyOptions) window.WizAndroid.privacyOptions(); } catch (_) {} });
window.__wizAds = function (st) { $('privacy-options').hidden = !(st && st.enabled && st.privacyRequired); };

// ---- Hydrometer hero (visual only; never changes a result) ----
// The float's printed scale reads 700 (top) to 850 kg/m3 (bottom), 0.4 px per kg/m3. Loops are CSS transforms.
const hero = $('hero'), hRing = $('h-ring');
const HERO_IDLE_D = 760, HERO_IDLE_T = 25;
let heroD = null, heroT = null;
function heroSet(v, T) {
  v = Math.max(700, Math.min(855, v)); T = Math.max(-10, Math.min(80, T));
  if (v !== heroD) { heroD = v; hero.style.setProperty('--fy', (24 - (v - 700) * 0.4).toFixed(2) + 'px'); }
  if (T !== heroT) { heroT = T; hero.style.setProperty('--m', ((T + 10) / 90).toFixed(4)); }
}
function heroSync(splash) {
  if (last) { heroSet(last.shown, 15); hero.classList.add('done'); }
  else {
    const d = parse($('dens').value), T = parse($('temp').value);
    heroSet(densOk(d) ? d : HERO_IDLE_D, tempOk(T) ? T : HERO_IDLE_T); hero.classList.remove('done');
  }
  if (splash) { hRing.classList.remove('go'); void hRing.offsetWidth; hRing.classList.add('go'); }
}
let calcWasOff = true;
function syncReady() {
  const b = $('calculate'), off = b.disabled;
  if (calcWasOff && !off) { b.classList.remove('ready'); void b.offsetWidth; b.classList.add('ready'); }
  calcWasOff = off;
}
['dens', 'temp'].forEach(id => $(id).addEventListener('input', () => { heroSync(); syncReady(); }));
$('next').addEventListener('click', syncReady);
let heroSeen = true;
function heroPause() { hero.classList.toggle('paused', !heroSeen || document.hidden); }
if ('IntersectionObserver' in window) new IntersectionObserver(es => { heroSeen = es[es.length - 1].isIntersecting; heroPause(); }).observe(hero);
let calmTimer = 0;
let idleTimer = 0;
// 9 s untouched: the hero rests. 20 s untouched: every decorative loop rests (Flo included) until the next touch.
function heroWake() {
  hero.classList.remove('calm'); document.documentElement.classList.remove('calm');
  clearTimeout(calmTimer); calmTimer = setTimeout(() => hero.classList.add('calm'), 9000);
  clearTimeout(idleTimer); idleTimer = setTimeout(() => document.documentElement.classList.add('calm'), 20000);
}
['pointerdown', 'input', 'focusin'].forEach(ev => document.addEventListener(ev, heroWake, { passive: true }));
document.addEventListener('pointerdown', () => { touchedAt = Date.now(); }, { passive: true });
window.addEventListener('scroll', heroWake, { passive: true });
heroWake();

// ---- Flo: expression, one-shot actions, blink + idle beats. Brain decides; this only draws. ----
const flo = $('flo'), floAct = $('flo-act'), look = $('flo-look'), bubble = $('bubble'), floLine = $('flo-line');
const INTRO_KEY = 'wizFuelDensityIntroV2';
let introOpen = false, mascotOn = prefs.get('mascot'), touchedAt = 0, typing = false, lastLine = '', settleT = 0, actT = 0, bubbleT = 0, tapN = 0, stillMode = false;
try { introOpen = !localStorage.getItem(INTRO_KEY); } catch (_) {}
const reduceMq = matchMedia('(prefers-reduced-motion: reduce)');
function floState() {
  return { firstOpen: introOpen, hasResult: !!last, extrapolated: !!(last && last.star), challan: last ? last.challanState || null : null,
    logCount: readHistory().length, typing, mismatchText: last && last.mismatchText, inRange: isInRange(last) };
}
function say(line) {
  clearTimeout(bubbleT);
  if (!mascotOn) return;
  if (!line) { if (!introOpen) hideBubble(); return; }
  const text = t(line);
  if (line === lastLine && bubble.hidden) return;   // already shown and timed out: don't nag
  lastLine = line;
  floLine.textContent = text; bubble.hidden = false; bubble.classList.remove('gone');
  $('bubble-x').hidden = !introOpen;
  if (!introOpen) bubbleT = setTimeout(hideBubble, 6000);
}
function hideBubble() { bubble.classList.add('gone'); setTimeout(() => { if (bubble.classList.contains('gone')) bubble.hidden = true; }, 220); }
function setE(e) {
  if (flo.dataset.e === e) return;
  flo.dataset.e = e;
  // Falling asleep right after the user touched something gets its little yawn (sounds only mark moments).
  if (e === 'sleepy' && mascotOn && Date.now() - touchedAt < 30000) feel('mascot_sleepy');
}
function doAct(a) {
  if (!a || a === 'bob' || a === 'still') return;
  floAct.dataset.a = ''; void floAct.offsetWidth; floAct.dataset.a = a;
  if (a === 'wink') { flo.classList.add('blink-r'); setTimeout(() => flo.classList.remove('blink-r'), 420); }
  clearTimeout(actT); actT = setTimeout(() => { floAct.dataset.a = ''; }, 700);
}
function floIdle() { const r = Brain.idle(floState()); setE(r.emotion); say(r.line); }
function syncFlo() { if (!settleT) floIdle(); }
function floReact(ev) {
  if (ev === 'error') feel('error'); else if (ev === 'clear') feel('mascot_surprised');
  if (!mascotOn) return;
  const r = Brain.react(ev, floState());
  setE(r.emotion); doAct(r.action); if (r.line) say(r.line);
  clearTimeout(settleT);
  settleT = setTimeout(() => { settleT = 0; floIdle(); }, (r.hold || 0) + 260);
}
function dismissIntro() { if (!introOpen) return; introOpen = false; try { localStorage.setItem(INTRO_KEY, '1'); } catch (_) {} hideBubble(); }
$('bubble-x').addEventListener('click', () => { dismissIntro(); haptic(); floIdle(); });
flo.addEventListener('click', () => {
  if (!mascotOn) return;
  const r = Brain.tap(tapN++); feel('mascot_tap');
  setE(r.emotion); doAct(r.action);
  clearTimeout(settleT); settleT = setTimeout(() => { settleT = 0; floIdle(); }, r.hold + 260);
});
$('dens').addEventListener('focus', () => { typing = true; floIdle(); });
$('temp').addEventListener('focus', () => { typing = true; floIdle(); });
['dens', 'temp'].forEach(id => $(id).addEventListener('blur', () => setTimeout(() => { if (!document.activeElement || !/INPUT/.test(document.activeElement.tagName)) { typing = false; syncFlo(); } }, 150)));

function applyMascot() {
  mascotOn = prefs.get('mascot');
  document.documentElement.classList.toggle('no-flo', !mascotOn);
  if (!mascotOn) { clearTimeout(settleT); settleT = 0; clearTimeout(bubbleT); bubble.hidden = true; }
  else { lastLine = ''; floIdle(); }
  floMotion();
}
// One timer chain: blink every 3-5 s, small idle beat (look around) every 8-15 s. Off when hidden, still or reduce-motion.
let aliveT = 0, nextBeat = 0;
const alive = () => mascotOn && !document.hidden && !stillMode && !reduceMq.matches;
function glance(x, y) { look.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
function aliveTick() {
  aliveT = 0;
  if (!alive()) return;
  const now = Date.now();
  if (now >= nextBeat) {
    nextBeat = now + 8000 + Math.random() * 7000;
    if (now - touchedAt < 30000) feel('mascot_signature');   // only if the app was touched in the last 30 s
    const dx = Math.random() < .5 ? -2 : 2;
    glance(dx, -1); setTimeout(() => glance(-dx, 0.5), 500); setTimeout(() => glance(0, 0), 1000);
  } else if (flo.dataset.e !== 'sleepy') {
    flo.classList.add('blink'); setTimeout(() => flo.classList.remove('blink'), 110);
  }
  aliveT = setTimeout(aliveTick, 3000 + Math.random() * 2000);
}
function floMotion() {
  flo.classList.toggle('paused', !alive());
  clearTimeout(aliveT); aliveT = 0;
  if (alive()) { nextBeat = Date.now() + 8000 + Math.random() * 7000; aliveT = setTimeout(aliveTick, 3000 + Math.random() * 2000); }
}
document.addEventListener('visibilitychange', () => { heroPause(); floMotion(); });
try { reduceMq.addEventListener('change', floMotion); } catch (_) {}
// Battery Saver or system animations off: the Android shell asks for a still frame.
window.__wizMotion = function (still) { stillMode = !!still; document.documentElement.classList.toggle('still', stillMode); floMotion(); };

window.__wizSyncBars();
heroSync();
renderHistory();
validate();
try { const l = JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); if (l && tempOk(Number(l.T)) && !$('temp').value) { $('temp').value = String(l.T); validate(); } } catch (_) {}
applyMascot();
try { const v = window.WizAndroid && window.WizAndroid.initialView && window.WizAndroid.initialView(); if (v) window.__wizOpen(v); } catch (_) {}
// Tell the shell the first frame is up (reportFullyDrawn).
requestAnimationFrame(() => requestAnimationFrame(() => wizEvent('ready')));
})();
