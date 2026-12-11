// Flo's brain: pure mapping from app events/state to { emotion, action, line, hold }.
// No DOM, no timers. `hold` = ms the reaction shows before settling into idle(state). Lines <= 50 chars.
(function (root) {
  'use strict';
  var EMOTIONS = ['neutral', 'happy', 'excited', 'proud', 'curious', 'thinking', 'surprised', 'worried', 'sad', 'sleepy'];
  var LINES = {
    first: 'Enter observed density, then temperature.',
    extrap: 'Outside the table: check the value.',
    within: 'Within ±3 kg/m³ of challan.',
    outside: 'Check with your supervisor.',
    emptyLog: 'Your readings appear here.',
    mismatch: 'Challan looks like HSD, sample looks like MS.',
    inRange: 'In range. Good to record.'
  };
  // Emotion Flo settles into when nothing is happening. state: {firstOpen, hasResult, extrapolated,
  // challan:'within'|'outside'|'mismatch'|null, logCount, typing}
  function idle(st) {
    if (st.firstOpen) return { emotion: 'happy', action: 'bob', line: LINES.first };
    if (st.hasResult) {
      if (st.challan === 'outside' || st.challan === 'mismatch') return { emotion: 'thinking', action: 'still', line: st.challan === 'mismatch' ? mismatchLine(st) : LINES.outside };
      if (st.extrapolated) return { emotion: 'worried', action: 'tilt', line: LINES.extrap };
      if (st.challan === 'within') return { emotion: 'happy', action: 'bob', line: LINES.within };
      return { emotion: 'proud', action: 'bob', line: st.inRange ? LINES.inRange : '' };
    }
    if (st.typing) return { emotion: 'curious', action: 'bob', line: '' };
    if (!st.logCount) return { emotion: 'sleepy', action: 'still', line: LINES.emptyLog };
    return { emotion: 'neutral', action: 'bob', line: '' };
  }
  function mismatchLine(st) {
    return st.mismatchText || LINES.mismatch;
  }
  // One-shot reaction to an event, then Flo settles into idle(st).
  function react(ev, st) {
    switch (ev) {
      case 'calculate':
        if (st.extrapolated) return { emotion: 'worried', action: 'tilt', line: LINES.extrap, hold: 240 };
        return { emotion: 'proud', action: 'bounce', line: st.inRange ? LINES.inRange : '', hold: 300 };
      case 'challan':
        if (st.challan === 'within') return { emotion: 'happy', action: 'bounce', line: LINES.within, hold: 300 };
        if (st.challan === 'mismatch') return { emotion: 'thinking', action: 'still', line: mismatchLine(st), hold: 600 };
        if (st.challan === 'outside') return { emotion: 'thinking', action: 'still', line: LINES.outside, hold: 600 };
        return idle(st);
      case 'error': return { emotion: 'worried', action: 'tilt', line: '', hold: 600 };
      case 'focus': return { emotion: 'curious', action: 'bob', line: '', hold: 0 };
      case 'next': return { emotion: 'happy', action: 'bounce', line: '', hold: 300 };
      case 'copy': return { emotion: 'happy', action: 'bounce', line: '', hold: 300 };
      case 'clear': return { emotion: 'surprised', action: 'pop', line: '', hold: 120 };
      case 'delete': return { emotion: 'neutral', action: 'bob', line: '', hold: 300 };
      case 'milestone': return { emotion: 'excited', action: 'bounce', line: '', hold: 600 };
      default: return idle(st);
    }
  }
  // Tap pool (>= 4 distinct reactions); index cycles so each tap differs from the last.
  var TAPS = [
    { emotion: 'happy', action: 'giggle', hold: 500 },
    { emotion: 'happy', action: 'wink', hold: 500 },
    { emotion: 'excited', action: 'wave', hold: 600 },
    { emotion: 'surprised', action: 'pop', hold: 400 },
    { emotion: 'proud', action: 'bounce', hold: 400 }
  ];
  function tap(n) { var t = TAPS[((n % TAPS.length) + TAPS.length) % TAPS.length]; return { emotion: t.emotion, action: t.action, line: '', hold: t.hold }; }
  var api = { EMOTIONS: EMOTIONS, LINES: LINES, idle: idle, react: react, tap: tap, TAPS: TAPS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FloBrain = api;
})(typeof window !== 'undefined' ? window : globalThis);
