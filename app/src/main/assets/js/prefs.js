// Settings store: one JSON object in localStorage. Pure (storage is passed in) so node can test it.
(function (root) {
  'use strict';
  var KEY = 'wizFuelDensityPrefsV1';
  // Sounds default OFF (pro app); vibration + mascot ON; language follows the system until the user picks one.
  var DEFAULTS = { sounds: false, vibration: true, mascot: true, lang: 'system' };
  var LANGS = ['system', 'en', 'hi'];
  function valid(k, v) { return k === 'lang' ? LANGS.indexOf(v) >= 0 : typeof v === 'boolean'; }
  function create(storage) {
    var cur = {};
    try { var o = JSON.parse(storage.getItem(KEY) || '{}'); if (o && typeof o === 'object') Object.keys(DEFAULTS).forEach(function (k) { if (valid(k, o[k])) cur[k] = o[k]; }); } catch (_) {}
    function get(k) { return Object.prototype.hasOwnProperty.call(cur, k) ? cur[k] : DEFAULTS[k]; }
    function set(k, v) {
      if (!Object.prototype.hasOwnProperty.call(DEFAULTS, k) || !valid(k, v)) return false;
      cur[k] = v;
      try { storage.setItem(KEY, JSON.stringify(cur)); } catch (_) { return false; }
      return true;
    }
    return { get: get, set: set, all: function () { var r = {}; Object.keys(DEFAULTS).forEach(function (k) { r[k] = get(k); }); return r; } };
  }
  var api = { KEY: KEY, DEFAULTS: DEFAULTS, create: create };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WizPrefs = api;
})(typeof window !== 'undefined' ? window : globalThis);
