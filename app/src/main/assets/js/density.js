// Pure Table 53B lookup + fuel colour code. No DOM. Loaded by the page and by node/JVM tests.
// Data comes from density-data.js (window.WIZ_RAW / global WIZ_RAW). Lookup logic is unchanged since 1.7.
(function (root) {
  'use strict';
  var D_MIN = 710, D_MAX = 840, T_MIN = -10, T_MAX = 80;
  var ROWS_ = null;
  function rows() {
    if (!ROWS_) ROWS_ = root.WIZ_RAW.split(';').map(function (r) { return r.split(',').map(Number); });
    return ROWS_;
  }
  function cell(di, ti) {
    var v = rows()[di][ti];
    if (v < 0) return null;
    return v >= 100000 ? { v: (v - 100000) / 10, star: true } : { v: v / 10, star: false };
  }
  // Bilinear interpolation between the four surrounding printed values.
  function lookup(T, d) {
    var x = (T - T_MIN) * 4, y = d - D_MIN;
    var i0 = Math.min(Math.floor(x + 1e-9), 360), j0 = Math.min(Math.floor(y + 1e-9), 130);
    var fx = x - i0 < 1e-9 ? 0 : x - i0, fy = y - j0 < 1e-9 ? 0 : y - j0;
    var i1 = fx ? i0 + 1 : i0, j1 = fy ? j0 + 1 : j0;
    var c = [cell(j0, i0), cell(j0, i1), cell(j1, i0), cell(j1, i1)];
    if (c.some(function (k) { return k === null; })) return { missing: true };
    var top = c[0].v + (c[1].v - c[0].v) * fx;
    var bot = c[2].v + (c[3].v - c[2].v) * fx;
    return { v: top + (bot - top) * fy, star: c.some(function (k) { return k.star; }), i0: i0, i1: i1, j0: j0, j1: j1, c: c };
  }
  // 700.0 to 799.9 kg/m3 = MS (petrol); 800.0 to 899.9 = HSD (diesel); otherwise none.
  function product(d) {
    if (!(d >= 700 && d < 800)) return d >= 800 && d < 900 ? 'HSD' : null;
    return 'MS';
  }
  // Classify by the observed density as typed; re-check with the 15 C result. If they disagree the
  // 15 C value wins and both are reported.
  function classify(observed, at15) {
    var a = product(observed), b = product(at15);
    return { product: b || a, observed: a, at15: b, disagree: !!(a && b && a !== b) };
  }
  var api = { lookup: lookup, rows: rows, product: product, classify: classify, D_MIN: D_MIN, D_MAX: D_MAX, T_MIN: T_MIN, T_MAX: T_MAX };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WizDensity = api;
})(typeof window !== 'undefined' ? window : globalThis);
