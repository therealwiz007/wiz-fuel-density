// node app/src/test/js/history.test.js : range filter, per-day averages, CSV (golden) of the History view.
const fs = require('fs'), path = require('path'), assert = require('assert');
const assets = path.join(__dirname, '../../main/assets/js');
global.WIZ_RAW = fs.readFileSync(path.join(assets, 'density-data.js'), 'utf8').match(/WIZ_RAW = "([^"]*)"/)[1];
const D = require(path.join(assets, 'density.js'));
const H = require(path.join(assets, 'history.js'));
assert.strictEqual(H.LOG_MAX, 500);
const at = (y, m, d, hh, mm) => new Date(y, m - 1, d, hh, mm).toISOString();
const items = [   // newest first, like the app's log
  { id: 'a', savedAt: at(2026, 12, 11, 14, 5), temperature: 28.5, observedDensity: 743, correctedDensity: 751.2 },
  { id: 'b', savedAt: at(2026, 12, 11, 9, 30), temperature: 30, observedDensity: 745, correctedDensity: 753.4, challan: 752.5 },
  { id: 'c', savedAt: at(2026, 12, 8, 18, 0), temperature: 22, observedDensity: 830, correctedDensity: 833.1 },
  { id: 'd', savedAt: at(2026, 11, 20, 7, 45), temperature: 25, observedDensity: 832, correctedDensity: 838.0, challan: 838 }
];
const fuelOf = it => D.classify(Number(it.observedDensity), Number(it.correctedDensity)).product;
const now = new Date(2026, 11, 11, 20, 0);
const ids = (r, f) => H.filter(items, r, f, now, fuelOf).map(i => i.id).join('');
assert.strictEqual(ids('today', 'all'), 'ab');
assert.strictEqual(ids('7d', 'all'), 'abc');     // Dec 5..11 includes Dec 8
assert.strictEqual(ids('30d', 'all'), 'abcd');   // Nov 12..Dec 11 includes Nov 20
assert.strictEqual(ids('all', 'all'), 'abcd');
assert.strictEqual(ids('all', 'MS'), 'ab');
assert.strictEqual(ids('all', 'HSD'), 'cd');
assert.strictEqual(ids('7d', 'HSD'), 'c');
// per-day averages are per fuel, never mixed
const g = H.byDay(H.filter(items, 'all', 'all', now, fuelOf), fuelOf);
assert.strictEqual(g.length, 3);
assert.deepStrictEqual(g.map(x => x.items.length), [2, 1, 1]);
assert.strictEqual(g[0].avg.MS, 752.3);   // (751.2 + 753.4) / 2
assert.strictEqual(g[1].avg.HSD, 833.1);
// CSV golden: oldest first, CRLF, challan diff, disclaimer footer
const csv = H.csv(items, fuelOf);
const goldenPath = path.join(__dirname, '../resources/csv-golden.csv');
if (process.env.WIZ_WRITE_GOLDEN) fs.writeFileSync(goldenPath, csv);
assert.strictEqual(csv, fs.readFileSync(goldenPath, 'utf8'));
assert(csv.startsWith('date,time,fuel,temp_c,observed_kg_m3,density_15c_kg_m3,challan_kg_m3,diff_kg_m3\r\n'));
assert(csv.includes('2026-12-11,09:30,MS,30,745,753.4,752.5,0.9\r\n'));
assert(csv.includes('2026-11-20,07:45,HSD,25,832,838.0,838.0,0.0\r\n'));
// quoting and a 500-entry export
assert.strictEqual(H.csv([{ savedAt: at(2026, 1, 2, 3, 4), temperature: -5.25, observedDensity: 720, correctedDensity: 730 }], () => 'a,"b"').split('\r\n')[1], '2026-01-02,03:04,"a,""b""",-5.25,720,730.0,,');
const big = Array.from({ length: 500 }, (_, i) => ({ id: String(i), savedAt: at(2026, 12, 1, 8, 0), temperature: 20, observedDensity: 750, correctedDensity: 752 }));
assert.strictEqual(H.csv(big, fuelOf).split('\r\n').length, 1 + 500 + 1 + 1 + 1);
assert.strictEqual(H.fileName(now), 'wiz-fuel-density-2026-12-11.csv');
console.log('history + csv ok');
