// node app/src/test/js/prefs.test.js : settings persistence + Hindi/English key parity.
const fs = require('fs'), path = require('path'), assert = require('assert');
const assets = path.join(__dirname, '../../main/assets');
const P = require(path.join(assets, 'js/prefs.js'));
const I = require(path.join(assets, 'js/i18n.js'));
const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, m }; };
const st = mem(), a = P.create(st);
assert.deepStrictEqual(a.all(), { sounds: false, vibration: true, mascot: true, lang: 'system' });   // pro app: Sounds start OFF
assert(a.set('sounds', true)); assert(a.set('mascot', false)); assert(a.set('lang', 'hi'));
assert(!a.set('lang', 'fr')); assert(!a.set('sounds', 'yes')); assert(!a.set('nope', true));
const b = P.create(st);   // "restart"
assert.deepStrictEqual(b.all(), { sounds: true, vibration: true, mascot: false, lang: 'hi' });
st.setItem(P.KEY, '{"sounds":"x","vibration":false,"lang":9}');   // damaged values fall back to defaults
assert.deepStrictEqual(P.create(st).all(), { sounds: false, vibration: false, mascot: true, lang: 'system' });
st.setItem(P.KEY, 'not json'); assert.strictEqual(P.create(st).get('vibration'), true);
// Hindi: every key in both languages, none empty
assert.deepStrictEqual(Object.keys(I.EN).sort(), Object.keys(I.HI).sort());
Object.entries(I.HI).forEach(([k, v]) => assert(v && v.trim(), 'empty HI ' + k));
// every data-i / data-i-aria key used by the page exists
const html = fs.readFileSync(path.join(assets, 'index.html'), 'utf8');
const used = [...html.matchAll(/data-i(?:-aria)?="([^"]+)"/g)].map(m => m[1]);
used.forEach(k => assert(k in I.EN, 'missing key ' + k));
// every t('key') in app.js exists
const app = fs.readFileSync(path.join(assets, 'js/app.js'), 'utf8');
[...app.matchAll(/\bt\('([A-Za-z0-9]+)'\)/g)].forEach(m => assert(m[1] in I.EN, 'missing key ' + m[1]));
// language switch
I.setLang('hi'); assert.strictEqual(I.t('calc'), I.HI.calc); I.setLang('en'); assert.strictEqual(I.t('calc'), 'Calculate'); I.setLang('system');
console.log('prefs + i18n ok');
