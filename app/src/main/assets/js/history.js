// Pure history helpers: range filter, per-day averages, CSV builder. No DOM, no storage. Loaded by the page and by node tests.
(function (root) {
  'use strict';
  var LOG_MAX = 500;
  var DAY = 86400000;
  var HEADER = ['date', 'time', 'fuel', 'temp_c', 'observed_kg_m3', 'density_15c_kg_m3', 'challan_kg_m3', 'diff_kg_m3'];
  var FOOTER = 'Wiz Fuel Density - based on ASTM D1250 Table 53B - not affiliated with IOCL, BPCL, HPCL or ASTM - check against your approved table';

  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function timeKey(d) { return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  // range: 'today' | '7d' | '30d' | 'all'. "7 days" = today + the 6 days before it (calendar days, local time).
  function inRange(item, range, now) {
    if (range === 'all') return true;
    var d = new Date(item.savedAt); if (isNaN(d)) return false;
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = range === 'today' ? 0 : range === '7d' ? 6 : range === '30d' ? 29 : 0;
    var from = new Date(start.getFullYear(), start.getMonth(), start.getDate() - days);
    return d >= from;
  }
  // fuelOf(item) -> 'MS' | 'HSD' | null ; fuel: 'all' | 'MS' | 'HSD'
  function filter(items, range, fuel, now, fuelOf) {
    return items.filter(function (it) { return inRange(it, range, now) && (fuel === 'all' || fuelOf(it) === fuel); });
  }
  // Groups newest-first items by local day; per day: count and the average density @15 per fuel (never mixed across fuels).
  function byDay(items, fuelOf) {
    var groups = [];
    items.forEach(function (it) {
      var d = new Date(it.savedAt), key = isNaN(d) ? '?' : dateKey(d);
      var g = groups[groups.length - 1];
      if (!g || g.key !== key) { g = { key: key, date: d, items: [], sums: {}, counts: {} }; groups.push(g); }
      g.items.push(it);
      var f = fuelOf(it) || 'other', v = Number(it.correctedDensity);
      g.sums[f] = (g.sums[f] || 0) + v; g.counts[f] = (g.counts[f] || 0) + 1;
    });
    groups.forEach(function (g) {
      g.avg = {};
      Object.keys(g.sums).forEach(function (f) { g.avg[f] = Math.round(g.sums[f] / g.counts[f] * 10) / 10; });
    });
    return groups;
  }
  function esc(v) {
    var s = String(v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function num(v, dp) { return Number(v).toFixed(dp); }
  // Oldest first, one row per reading. Numbers use "." and never a thousands separator. CRLF line ends (RFC 4180).
  function csv(items, fuelOf) {
    var rows = [HEADER.join(',')];
    items.slice().reverse().forEach(function (it) {
      var d = new Date(it.savedAt), ok = !isNaN(d);
      var corr = Number(it.correctedDensity), ch = it.challan ? Number(it.challan) : null;
      rows.push([
        ok ? dateKey(d) : '', ok ? timeKey(d) : '', fuelOf(it) || '',
        num(it.temperature, 2).replace(/\.?0+$/, ''), num(it.observedDensity, 0), num(corr, 1),
        ch === null ? '' : num(ch, 1), ch === null ? '' : num(corr - ch, 1)
      ].map(esc).join(','));
    });
    rows.push('');
    rows.push(esc(FOOTER));
    return rows.join('\r\n') + '\r\n';
  }
  function fileName(now) { return 'wiz-fuel-density-' + dateKey(now) + '.csv'; }
  var api = { LOG_MAX: LOG_MAX, HEADER: HEADER, FOOTER: FOOTER, inRange: inRange, filter: filter, byDay: byDay, csv: csv, fileName: fileName, dateKey: dateKey };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WizHistory = api;
})(typeof window !== 'undefined' ? window : globalThis);
