// UI labels, English + Hindi. Every key exists in both (tested). Hindi is machine translation, not native-reviewed.
// Language: System (the phone's language: Hindi if it starts with "hi", else English), English or Hindi, set in Settings.
(function (root) {
  'use strict';
  var HI = {
    appSub: 'पेट्रोल और डीज़ल · 15 °C पर',
    theme: 'लाइट या डार्क बदलें', more: 'और विकल्प', back: 'वापस', close: 'बंद करें', dismiss: 'हटाएँ',
    shareApp: 'ऐप शेयर करें', astm: 'ASTM Table 53B संदर्भ', rate: 'ऐप को रेट करें', privacy: 'प्राइवेसी विकल्प',
    menuHistory: 'हिस्ट्री', menuSettings: 'सेटिंग्स',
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
    about: 'Wiz Fuel Density · ASTM D1250 Table 53B पर आधारित। IOCL, BPCL, HPCL या ASTM से कोई संबंध नहीं।',
    'Enter observed density, then temperature.': 'पहले देखी गई डेंसिटी, फिर तापमान भरें।',
    'Outside the table: check the value.': 'तालिका से बाहर: मान जाँचें।',
    'Within ±3 kg/m³ of challan.': 'चालान के ±3 kg/m³ के भीतर।',
    'Check with your supervisor.': 'अपने सुपरवाइज़र से पूछें।',
    'Your readings appear here.': 'आपकी रीडिंग यहाँ दिखेंगी।',
    'In range. Good to record.': 'सीमा में है। रिकॉर्ड करना ठीक है।',
    noMatch: 'इस ईंधन की कोई रीडिंग नहीं', disagree: 'देखी गई {o} · 15 °C पर {a}',
    mismatch: 'चालान {c} जैसा है, नमूना {s} जैसा।',
    histLink: 'हिस्ट्री', histTitle: 'हिस्ट्री', histEmpty: 'इस अवधि में कोई रीडिंग नहीं।', histCount: 'रीडिंग: {n}',
    rToday: 'आज', r7: '7 दिन', r30: '30 दिन', rAll: 'सभी', avg: 'औसत',
    exportCsv: 'CSV निर्यात', csvEmpty: 'निर्यात के लिए कोई रीडिंग नहीं', csvNote: 'CSV आपके फ़ोन पर रहती है, जब तक आप उसे शेयर न करें।',
    pruned: 'हिस्ट्री भर गई: सबसे पुरानी रीडिंग हटाई गईं (500 रखी जाती हैं)।',
    histRange: 'अवधि', histFuel: 'ईंधन',
    setTitle: 'सेटिंग्स',
    sSounds: 'आवाज़ें', sSoundsSub: 'नतीजों और टैप पर छोटी आवाज़ें',
    sVib: 'वाइब्रेशन', sVibSub: 'नतीजों पर हल्का फ़ीडबैक',
    sMascot: 'Flo दिखाएँ', sMascotSub: 'होम स्क्रीन पर ईंधन का गिलास',
    sTheme: 'थीम', thSystem: 'सिस्टम', thLight: 'लाइट', thDark: 'डार्क',
    sLang: 'भाषा', lgSystem: 'सिस्टम', lgEn: 'English', lgHi: 'हिन्दी',
    rateApp: 'Wiz Fuel Density को रेट करें', feedback: 'फ़ीडबैक भेजें', feedbackCopied: 'कोई मेल ऐप नहीं मिला। पता कॉपी हुआ।',
    privacyPolicy: 'प्राइवेसी पॉलिसी', moreApps: 'Wiz के और ऐप', moreAppsSub: 'Wiz Labs के ऐप, Google Play पर खुलते हैं।',
    appDip: 'डिप चार्ट: टैंक की ऊँचाई से लीटर', appBill: 'बिल, वारंटी और रसीदें एक जगह', appGps: 'फ़ोटो पर GPS, समय और जगह',
    appMock: 'GPS टेस्टिंग के लिए नकली लोकेशन', appPdf: 'PDF जोड़ें, बाँटें और छोटा करें', appFit: 'फ़ोटो का साइज़ और KB बदलें',
    sSource: 'स्रोत', sBased: 'ASTM D1250 Table 53B पर आधारित', sAstmLink: 'ASTM संदर्भ खोलें',
    sDisclaimer: 'IOCL, BPCL, HPCL या ASTM से कोई संबंध नहीं। आधिकारिक उपयोग से पहले अपनी मान्य तालिका से मिलान करें।',
    sVersion: 'संस्करण', sOn: 'चालू', sOff: 'बंद',
    shareMade: 'Wiz Fuel Density से बनाया', shareTitle: 'डेंसिटी रीडिंग', shareAppText: 'Wiz Fuel Density: 15 °C पर पेट्रोल और डीज़ल की डेंसिटी, ऑफ़लाइन।',
    rngDens: '710 से 840', rngTemp: '−10 से 80', rngDensSr: 'अनुमत सीमा 710 से 840 किलोग्राम प्रति घन मीटर', rngTempSr: 'अनुमत सीमा −10 से 80 डिग्री सेल्सियस',
    fuelMs: 'MS (पेट्रोल)', fuelHsd: 'HSD (डीज़ल)', obsWord: 'देखी गई', challanWord: 'चालान'
  };
  var EN = {
    appSub: 'Petrol & diesel · at 15 °C',
    theme: 'Switch light or dark appearance', more: 'More options', back: 'Back', close: 'Close', dismiss: 'Dismiss',
    shareApp: 'Share app', astm: 'ASTM Table 53B reference', rate: 'Rate app', privacy: 'Privacy options',
    menuHistory: 'History', menuSettings: 'Settings',
    obsDens: 'Observed density', temp: 'Temperature',
    challanToggle: 'Tanker challan check (optional)', challanLabel: 'Challan density @15 °C',
    calc: 'Calculate', dens15: 'Density at 15 °C',
    copy: 'Copy', share: 'Share', next: 'Next',
    enter: 'Enter density and temperature', ready: 'Ready to calculate', readyNext: 'Ready for the next sample',
    rangeMsg: 'Density 710 to 840 kg/m³ · Temperature −10 to 80 °C', noValue: 'No table value for this combination',
    fromObs: 'from observed', approx: 'Approximate · extrapolated in source table',
    msName: 'MS · Petrol', hsdName: 'HSD · Diesel', noRange: 'Not in the MS or HSD range',
    log: 'Log', clearAll: 'Clear all', clearTap: 'Tap again to clear', all: 'All',
    today: 'Today', yesterday: 'Yesterday', readings: 'readings', shareToday: 'Share today',
    emptyLog: 'Every calculation is saved here on your device. Tap one to load it again.',
    delEntry: 'Delete this entry', deleted: 'Entry deleted', cleared: 'Log cleared',
    copied: 'Copied', copyNo: 'Copy unavailable', resultCopied: 'Result copied', shareNo: 'Sharing unavailable', appCopied: 'App link copied',
    chDiff: 'Difference from challan', chTol: 'Tolerance ±3 kg/m³ (0.003 g/ml). Check your company\'s rule.',
    chWithin: 'Within tolerance', chOutside: 'Outside tolerance',
    foot: 'ASTM D1250 Table 53B · Check results against your approved table before official use.',
    about: 'Wiz Fuel Density · based on ASTM D1250 Table 53B. Not affiliated with IOCL, BPCL, HPCL or ASTM.',
    'Enter observed density, then temperature.': 'Enter observed density, then temperature.',
    'Outside the table: check the value.': 'Outside the table: check the value.',
    'Within ±3 kg/m³ of challan.': 'Within ±3 kg/m³ of challan.',
    'Check with your supervisor.': 'Check with your supervisor.',
    'Your readings appear here.': 'Your readings appear here.',
    'In range. Good to record.': 'In range. Good to record.',
    noMatch: 'No readings for this fuel', disagree: 'Observed {o} · at 15 °C {a}',
    mismatch: 'Challan looks like {c}, sample looks like {s}.',
    histLink: 'History', histTitle: 'History', histEmpty: 'No readings in this range.', histCount: 'Readings: {n}',
    rToday: 'Today', r7: '7 days', r30: '30 days', rAll: 'All', avg: 'Avg',
    exportCsv: 'Export CSV', csvEmpty: 'No readings to export', csvNote: 'The CSV stays on your phone until you share it.',
    pruned: 'History is full: the oldest readings were removed (500 are kept).',
    histRange: 'Date range', histFuel: 'Fuel',
    setTitle: 'Settings',
    sSounds: 'Sounds', sSoundsSub: 'Short sounds for results and taps',
    sVib: 'Vibration', sVibSub: 'Light feedback on results',
    sMascot: 'Show Flo', sMascotSub: 'The fuel glass on the home screen',
    sTheme: 'Theme', thSystem: 'System', thLight: 'Light', thDark: 'Dark',
    sLang: 'Language', lgSystem: 'System', lgEn: 'English', lgHi: 'हिन्दी',
    rateApp: 'Rate Wiz Fuel Density', feedback: 'Send feedback', feedbackCopied: 'No mail app found. Address copied.',
    privacyPolicy: 'Privacy policy', moreApps: 'More Wiz apps', moreAppsSub: 'Apps by Wiz Labs. They open on Google Play.',
    appDip: 'Dip chart: tank height to litres', appBill: 'Bills, warranties and receipts in one place', appGps: 'GPS, time and place on photos',
    appMock: 'Mock location for GPS testing', appPdf: 'Merge, split and shrink PDFs', appFit: 'Resize photos to a size or KB',
    sSource: 'Source', sBased: 'Based on ASTM D1250 Table 53B', sAstmLink: 'Open the ASTM reference',
    sDisclaimer: 'Not affiliated with IOCL, BPCL, HPCL or ASTM. Check results against your approved table before official use.',
    sVersion: 'Version', sOn: 'On', sOff: 'Off',
    shareMade: 'Made with Wiz Fuel Density', shareTitle: 'Density reading', shareAppText: 'Wiz Fuel Density: petrol & diesel density at 15 °C, offline.',
    rngDens: '710 to 840', rngTemp: '−10 to 80', rngDensSr: 'Allowed range 710 to 840 kilograms per cubic metre', rngTempSr: 'Allowed range −10 to 80 degrees Celsius',
    fuelMs: 'MS (Petrol)', fuelHsd: 'HSD (Diesel)', obsWord: 'observed', challanWord: 'challan'
  };
  var PREF = 'system';
  function sysHindi() { var l = ((root.navigator && (root.navigator.language || '')) || '').toLowerCase(); return l.indexOf('hi') === 0; }
  function isHi() { return PREF === 'hi' || (PREF === 'system' && sysHindi()); }
  function t(k) { return (isHi() && HI[k]) || EN[k] || k; }
  function setLang(p) { PREF = (p === 'en' || p === 'hi') ? p : 'system'; }
  function locale() { return isHi() ? 'hi-IN' : undefined; }
  function apply(doc) {
    var hi = isHi();
    doc.documentElement.lang = hi ? 'hi' : 'en';
    doc.querySelectorAll('[data-i]').forEach(function (el) { el.textContent = t(el.dataset.i); });
    doc.querySelectorAll('[data-i-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.iAria)); });
  }
  var api = { t: t, apply: apply, setLang: setLang, locale: locale, EN: EN, HI: HI };
  Object.defineProperty(api, 'isHindi', { get: isHi });
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WizI18n = api;
})(typeof window !== "undefined" ? window : globalThis);
