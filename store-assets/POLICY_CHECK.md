# POLICY_CHECK: Wiz Fuel Density 2.1.0 (12)

Sonnet, 2026-12-11. For Opus to clear before Haiku starts (PLAN section 7). Listing text is NOT changed (user rule).

| Claim / surface | Where | Source / evidence | Status |
|---|---|---|---|
| "Based on ASTM D1250 Table 53B" with astm.org link | menu + Settings about; link routed through `WizAndroid.openUrl` (only `https://store.astm.org/`) | emulator: menu shows ASTM row | PASS |
| "Not affiliated with IOCL, BPCL, HPCL or ASTM" | menu about line, Settings, History footer (EN + HI), CSV footer | `history.js` footer text; screenshot f1 (Hindi History footer) | PASS |
| "Confirm against your approved table" | History footer ("Check your approved table before official use"), Settings About, listing (unchanged) | `index.html`, `i18n.js` | PASS |
| Oil-company names | only as "not affiliated" and listing wording unchanged; no logos | grep of assets | PASS |
| Data stays on device | log (500), settings, last reading in local storage / SharedPreferences; CSV written to app cache only when the user taps Export, then handed to the share sheet; INTERNET used only by Play update/review; WebView blocks network loads | `MainActivity.shareFile`, `setBlockNetworkLoads(true)` | PASS |
| Permissions | no new permission (no VIBRATE); INTERNET + ACCESS_NETWORK_STATE as before; added FileProvider (not exported), widget receiver, `<queries>` mailto | manifest diff | PASS |
| Send feedback | mailto blazewizofficial@gmail.com with app version, Android version, device model in the draft; user sends it (not automatic) | `MainActivity.feedback()`; policy text updated | PASS (draft on emulator NOT TESTED) |
| Ads | none; ads stub OFF, no ad SDK strings (grep 0), AD_ID absent | AdsSdkFreeTest green | PASS |
| Privacy policy | root + assets copies updated (500 readings, settings, CSV export, widget, feedback mail, 11 Dec 2026); in-app screen offline; Pages URL https://therealwiz007.github.io/wiz-fuel-density/privacy-policy.html updates on merge | diff | PASS (in-app screen NOT TESTED on device) |
| Store listing "last 50 calculations" | not edited by user rule; now understates (500) | n/a | NOTE: safe, fix at the next listing window |
| Play "More Wiz apps" | opens Play only for 6 allow-listed own packages; no prices/claims | `openApp` whitelist | PASS |
| Review prompt | after a copy/share success, N=2, 3 active days, 30-day gap; no incentive wording; Rate row is a plain Settings row | `maybeAskReview` | PASS |
| Update prompt | slim bottom card, Later available, not shown over a view or keyboard | wiz-update 1.2 | PASS |
| Sound/haptics | Sounds default OFF, Vibration switch, silent mode respected | `WizFeel` | PASS (not auditioned) |
| Hindi | machine translated, not native-reviewed | n/a | NOTE |
