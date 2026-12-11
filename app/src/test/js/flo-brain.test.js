const path = require('path'), assert = require('assert');
const B = require(path.join(__dirname, '../../main/assets/js/flo-brain.js'));
const base = { firstOpen: false, hasResult: false, extrapolated: false, challan: null, logCount: 3, typing: false };
const s = o => Object.assign({}, base, o);
// §14 state table
assert.strictEqual(B.idle(s({ firstOpen: true })).emotion, 'happy');
assert.strictEqual(B.idle(s({ firstOpen: true })).line, 'Enter observed density, then temperature.');
assert.deepStrictEqual([B.react('calculate', s({ hasResult: true })).emotion, B.react('calculate', s({ hasResult: true })).action, B.react('calculate', s({ hasResult: true })).hold], ['proud', 'bounce', 300]);
const ex = B.react('calculate', s({ hasResult: true, extrapolated: true }));
assert.deepStrictEqual([ex.emotion, ex.action, ex.line, ex.hold], ['worried', 'tilt', 'Outside the table: check the value.', 240]);
const w = B.react('challan', s({ hasResult: true, challan: 'within' }));
assert.deepStrictEqual([w.emotion, w.action], ['happy', 'bounce']);
const o = B.react('challan', s({ hasResult: true, challan: 'outside' }));
assert.deepStrictEqual([o.emotion, o.action, o.line], ['thinking', 'still', 'Check with your supervisor.']);
const e = B.idle(s({ logCount: 0 }));
assert.deepStrictEqual([e.emotion, e.action, e.line], ['sleepy', 'still', 'Your readings appear here.']);
// settles: extrapolated result stays worried; plain result stays proud; typing is curious
assert.strictEqual(B.idle(s({ hasResult: true, extrapolated: true })).emotion, 'worried');
assert.strictEqual(B.idle(s({ hasResult: true })).emotion, 'proud');
assert.strictEqual(B.idle(s({ typing: true })).emotion, 'curious');
// every emotion is known, every line <= 50 chars, >= 8 core emotions, >= 4 distinct tap reactions
['happy', 'excited', 'proud', 'curious', 'thinking', 'surprised', 'worried', 'sleepy'].forEach(x => assert(B.EMOTIONS.includes(x), x));
Object.values(B.LINES).forEach(l => assert(l.length <= 50, l));
assert(new Set(B.TAPS.map(t => t.action)).size >= 4);
for (let i = 0; i < 12; i++) assert.notStrictEqual(B.tap(i).action, B.tap(i + 1).action);
// 2.1.0 peak moment: an in-range result makes Flo proud with the in-range line (<= 60 chars)
const ir = B.react('calculate', s({ hasResult: true, inRange: true }));
assert.deepStrictEqual([ir.emotion, ir.action, ir.line], ['proud', 'bounce', 'In range. Good to record.']);
assert.strictEqual(B.idle(s({ hasResult: true, inRange: true })).line, 'In range. Good to record.');
assert.strictEqual(B.idle(s({ hasResult: true })).line, '');
assert(B.LINES.inRange.length <= 60);
console.log('flo brain ok');
