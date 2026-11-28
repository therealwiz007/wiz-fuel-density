// node app/src/test/js/golden.test.js  (also run by JsTests.java when node is installed)
const fs = require('fs'), path = require('path'), assert = require('assert');
const assets = path.join(__dirname, '../../main/assets/js');
global.WIZ_RAW = fs.readFileSync(path.join(assets, 'density-data.js'), 'utf8').match(/WIZ_RAW = "([^"]*)"/)[1];
const D = require(path.join(assets, 'density.js'));
const golden = JSON.parse(fs.readFileSync(path.join(__dirname, '../resources/golden.json'), 'utf8'));
let n = 0;
for (const g of golden) {
  const r = D.lookup(g.T, g.d);
  if (g.missing) { assert.strictEqual(!!r.missing, true, 'missing ' + g.d + '/' + g.T); }
  else { assert.strictEqual(Math.round(r.v * 10 + 1e-9) / 10, g.shown, g.d + '/' + g.T); assert.strictEqual(r.star, g.star, 'star ' + g.d + '/' + g.T); }
  n++;
}
// Fuel colour code boundaries (kg/m3): 699.9 none, 700 MS, 799.9 MS, 800 HSD, 899.9 HSD, 900 none.
const b = [[699.9, null], [700, 'MS'], [799.9, 'MS'], [800, 'HSD'], [899.9, 'HSD'], [900, null]];
for (const [v, p] of b) assert.strictEqual(D.product(v), p, 'product ' + v);
assert.deepStrictEqual(D.classify(799, 801.2), { product: 'HSD', observed: 'MS', at15: 'HSD', disagree: true });
assert.strictEqual(D.classify(750, 748).disagree, false);
console.log('golden ' + n + '/' + golden.length + ' identical, product boundaries ok');
