// UI labels in Hindi (N7). Machine translation, not native-reviewed. Numbers and units stay as they are.
// The page uses Hindi only when the phone language is Hindi; otherwise English.
(function (root) {
  'use strict';
  var HI = {
    appSub: 'पेट्रोल और डीज़ल · 15 °C पर',
    theme: 'लाइट या डार्क बदलें', more: 'और विकल्प',
    shareApp: 'ऐप शेयर करें', astm: 'ASTM Table 53B संदर्भ', rate: 'ऐप को रेट करें', privacy: 'प्राइवेसी विकल्प',
    obsDens: 'देखी गई डेंसिटी', temp: 'तापमान',
    challanToggle: 'टैंकर चालान जाँच (वैकल्पिक)', challanLabel: 'चालान डेंसिटी @15 °C',
    calc: 'गणना करें', dens15: '15 °C पर डेंसिटी',
    copy: 'कॉपी', share: 'शेयर', next: 'अगला',
    enter: 'डेंसिटी और तापमान भरें', ready: 'गणना के लिए तैयार', readyNext: 'अगले नमूने के लिए तैयार',
    rangeMsg: 'डेंसिटी 710 से 840 kg/m³ · तापमान −10 से 80 °C', noValue: 'इस जोड़ी के लिए तालिका में मान नहीं है',
    fromObs: 'देखी गई से', approx: 'अनुमानित · स्रोत तालिका में एक्सट्रापोलेट',
    msName: 'MS · पेट्रोल', hsdName: 'HSD · डीज़ल', noRange: 'MS या HSD सीमा में नहीं',
    log: 'लॉग', clearAll: 'सब हटाएँ', clearTap: 'हटाने के लिए फिर दबाएँ', all: 'सभी',
    today: 'आज', yesterday: 'कल', readings: 'रीडिंग', shareToday: 'आज की रीडिंग शेयर करें',
    emptyLog: 'हर गणना इस फ़ोन में सेव होती है। दोबारा लोड करने के लिए दबाएँ।',
    delEntry: 'यह एंट्री हटाएँ', deleted: 'एंट्री हटाई गई', cleared: 'लॉग साफ़ हुआ',
    copied: 'कॉपी हुआ', copyNo: 'कॉपी उपलब्ध नहीं', resultCopied: 'नतीजा कॉपी हुआ', shareNo: 'शेयर उपलब्ध नहीं', appCopied: 'ऐप लिंक कॉपी हुआ',
    chDiff: 'चालान से अंतर', chTol: 'सीमा ±3 kg/m³ (0.003 g/ml) — अपनी कंपनी का नियम देखें',
    chWithin: 'सीमा के भीतर', chOutside: 'सीमा से बाहर',
    foot: 'ASTM D1250 Table 53B · आधिकारिक उपयोग से पहले अपनी मान्य तालिका से मिलान करें।',
    about: 'Wiz Fuel Density · ASTM D1250 Table 53B पर आधारित। अधिक: Wiz Dip Charts (Google Play)।',
    'Enter observed density, then temperature.': 'पहले देखी गई डेंसिटी, फिर तापमान भरें।',
    'Outside the table: check the value.': 'तालिका से बाहर: मान जाँचें।',
    'Within ±3 kg/m³ of challan.': 'चालान के ±3 kg/m³ के भीतर।',
    'Check with your supervisor.': 'अपने सुपरवाइज़र से पूछें।',
    'Your readings appear here.': 'आपकी रीडिंग यहाँ दिखेंगी।',
    noMatch: 'इस ईंधन की कोई रीडिंग नहीं', disagree: 'देखी गई {o} · 15 °C पर {a}',
    mismatch: 'चालान {c} जैसा है, नमूना {s} जैसा।'
  };
  var EN = {
    appSub: 'Petrol & diesel · at 15 °C', enter: 'Enter density and temperature', ready: 'Ready to calculate', readyNext: 'Ready for the next sample',
    rangeMsg: 'Density 710 to 840 kg/m³ · Temperature −10 to 80 °C', noValue: 'No table value for this combination',
    fromObs: 'from observed', approx: 'Approximate · extrapolated in source table', msName: 'MS · Petrol', hsdName: 'HSD · Diesel',
    noRange: 'Not in the MS or HSD range', clearAll: 'Clear all', clearTap: 'Tap again to clear', all: 'All', today: 'Today', yesterday: 'Yesterday',
    readings: 'readings', shareToday: 'Share today', delEntry: 'Delete this entry', deleted: 'Entry deleted', cleared: 'Log cleared',
    copied: 'Copied', copyNo: 'Copy unavailable', resultCopied: 'Result copied', shareNo: 'Sharing unavailable', appCopied: 'App link copied',
    chDiff: 'Difference from challan', chTol: 'Tolerance ±3 kg/m³ (0.003 g/ml). Check your company\'s rule.', chWithin: 'Within tolerance', chOutside: 'Outside tolerance',
    noMatch: 'No readings for this fuel', disagree: 'Observed {o} · at 15 °C {a}',
    mismatch: 'Challan looks like {c}, sample looks like {s}.'
  };
  var lang = ((root.navigator && (root.navigator.language || '')) || '').toLowerCase();
  var hi = lang.indexOf('hi') === 0;
  function t(k) { return (hi && HI[k]) || EN[k] || k; }
  function apply(doc) {
    doc.documentElement.lang = hi ? 'hi' : 'en';
    doc.querySelectorAll('[data-i]').forEach(function (el) { if (hi && HI[el.dataset.i]) el.textContent = HI[el.dataset.i]; });
    doc.querySelectorAll('[data-i-aria]').forEach(function (el) { if (hi && HI[el.dataset.iAria]) el.setAttribute('aria-label', HI[el.dataset.iAria]); });
  }
  root.WizI18n = { t: t, apply: apply, isHindi: hi };
})(window);
