# Wiz Fuel Density — STATUS

## 2026-12-23 - v2.1.1 (versionCode 13) branch fix/fuel-density-2.1.1 (base main 6e6d402), app-side only

- Done: WizEdgeToEdge.java (Java twin of the PDF Master helper) replaces EdgeToEdge.enable in MainActivity and PolicyActivity; master wiz-update UpdateUi fixed (WindowInsetsCompat, no getSystemWindowInsetBottom) and copied here and to Dip Charts only; in-app contact email, privacy policy copies (app assets, root html/md) and landing pages now valvetecho77@gmail.com.
- Kept: setTextZoom(100) (Opus review), all maths (34 unit tests incl. 40-pair golden, green), R8 settings, no new permission. HARD LOCK respected: fastlane diff = changelogs/13.txt only; store-assets untouched (custom-listing file left untracked); store-assets/POLICY_CHECK.md still names the old email (locked, historic).
- Emulator wiz35 API 35 debug: dumpsys versionCode=13 versionName=2.1.1 (lastUpdateTime 2026-12-23 02:24:57); light/dark, gesture + 3-button, keyboard, fake update card clears the bar. Shots qa/2026-12-23/ (outside locked store-assets). NOT TESTED: API 26-29, TalkBack, tablet. Checklist: PRE_PUBLISH_CHECK_FuelDensity.md.
- Decision: lintVitalRelease skipped offline (lint-gradle not cached).

## 2026-12-11 - v2.1.0 (versionCode 12) branch `feat/fuel-density-2.1.0` (base main 3da350e)

### Drift from the handoff
- Update popup was the old centred dialog with Hindi lines (handoff said met); fixed by syncing wiz-update master 1.2.
- Audit claim "Pages privacy link points to Mock GPS" was wrong: line 185 links its own policy, line 180 is a legit "More from Wiz Labs" link. No change.
- ASTM link used target=_blank (dead in WebView); now routed through `openUrl`.

### Decisions
AGP 8.9.2 kept (one online warm-up build); profileinstaller 1.4.0 (1.4.1 uncached); lintVital excluded locally; haptics via View constants (no VIBRATE); in-range = product found, not extrapolated, no disagreement; review N=2 on copy/share; resume = last temperature; CSV ASCII footer; notifications skipped; WebView-provider warm-up not done (no measurable need); S8/S9 N/A by user rule; Hindi machine-translated; sounds generated from presets/fueldensity.json (seed fueldensity-2.1.0), not auditioned.

### Results (emulator wiz35 API 35; release build debug-signed locally)
- Install check: `versionCode=12 / versionName=2.1.0 / lastUpdateTime=2026-12-11 22:11:45` (debug install 22:09:17). 2.0.0 baseline lines were not captured (measured before the rule).
- Tests 34/34, golden 40/40, APK 633,089 B.
- Cold start (am start -W TotalTime): before 2.0.0 703/856/696/786 ms (median ~741); after 2.1.0 verify 877/614/714/725, speed-profile 560-658 (median ~617), final build 693-868 (median ~755). Under 1 s, but no clear emulator gain. Fully drawn 1.0-1.4 s.
- Idle CPU 0.0 % after 20 s; jank 3.25 % (5/154) after scroll (baseline 6.67 %).
- Contrast: ink-3 #5F716A on white 5.18, on #E8F0EC 4.46 (hint text only), #86A096 on #10211F 5.94, on #173029 5.02, #0F6B4F on white 6.49, #2ECC8F on #10211F 8.06.
- Evidence: store-assets/PRE_PUBLISH_CHECK.md, POLICY_CHECK.md, SONNET_TO_HAIKU.md.

### QA evidence (round 1)
`store-assets/qa/2026-12-11/` (16 shots, 0.5 scale): main MS/HSD, History, CSV share sheet, Settings top/bottom, Hindi main + History, Show Flo off, font 2.0, widget, shortcuts, update card, Send feedback fallback toast, in-app policy, New reading shortcut. Install checks: release lastUpdateTime 2026-12-11 22:17:18, debug 22:22:02, both versionCode=12 versionName=2.1.0. Known cosmetic: in-app policy page status-bar clock invisible under dark system theme.

### Round 2 (2026-12-11): contrast + accepted debt
- ink-3 light changed #5F716A -> #52645C (ink-2 #4D5F58 -> #455650 to keep the hierarchy). ink-3 on light: #F3F7F5 5.83, #FFFFFF 6.29, #E8F0EC 5.43, #FFF1C9 5.60, #FFE8D1 5.31, #DBE7FF 5.06 (all >=4.5). Dark ink-3 #86A096: #0B1A17 6.37, #10211F 5.94, #173029 5.02 (all >=4.5; #22403A line colour is border only, not a text surface). Shot `store-assets/qa/2026-12-11/17-contrast-fix.png`; install check lastUpdateTime 2026-12-11 22:25:30, versionCode=12 versionName=2.1.0. Tests 34/34.
- Accepted by Opus 2026-12-11, planned 2.2.0 (NOT DONE / NOT TESTED, logged with a fix planned): premium bar (listing/art locked by user; in-app score + rival compare), font 2.0 (WebView textZoom 100, pre-existing), 10-min memory growth, low storage, rotate mid-task, mascot 10 s recording.

### NOT DONE / NOT TESTED
Real mail draft (no mail app on emulator), review flow, API 26, landscape/tablet, TalkBack, airplane, 10-min memory, sound audition, premium-bar comparison, store assets (user rule), CI AAB and Play (Haiku).


## 2026-11-28 — v2.0.0 (versionCode 11) redesign (branch `redesign/wiz-fuel-density-v2.0.0`)

### Drift from the handoff (found in the repo)
- Densities are **kg/m³, range 710–840** (not g/ml 0.700–0.900). Fuel colour code, challan tolerance (±3 kg/m³) and share text use kg/m³.
- Launcher icon is a 512 px PNG (`mipmap-nodpi/wiz_fuel_density_icon.png`) used directly by the manifest; `ic_launcher.xml`/`ic_fg.xml` (a drop) exist but are unused.
- `MainActivity` extended `android.app.Activity` and used `WindowCompat.setDecorFitsSystemWindows`; ads SDK 1.7.0 + UMP 4.0.0 were linked.
- Uncommitted at start: `.DS_Store`, `STATUS.md` (kept, `.DS_Store` never committed).

### Master rule from the user (2026-11-28): "No ASO change, no launcher icon/name change, no screenshot → only visual improvements in app"
- NOT DONE (by that rule): store screenshots, feature graphics, 512 icon, monochrome icon layer (adding it would require switching the manifest to an adaptive icon, i.e. changing the launcher icon), listing text. Old `store-assets/phone-*.png` and feature graphics are **left untouched**.
- Release notes only: `fastlane/.../changelogs/11.txt` (en-US, hi-IN).

### Decisions taken
- Page split: `index.html` + `css/app.css` + `js/{density-data,density,flo-brain,i18n,app}.js`. Data is a JS file (`window.WIZ_RAW`), not JSON: `fetch()` of `file://` assets is blocked in WebView. Table data unchanged.
- Inter variable subset (39 KB) is embedded as a base64 data URI inside `app.css`: a `file://` font URL is blocked by CORS in WebView. Source subset kept in `tools/inter-subset.woff2`.
- Hero float is not replaced by Flo (handoff §13 forbids Flo in the hero column). Flo (60 px) sits in the header, with a speech line below it (also the first-open card, dismissible). One Flo per view.
- Flo emotions: neutral, happy, excited, proud, curious, thinking, surprised, worried, sad, sleepy; tap pool of 5 reactions; blink 3–5 s, idle beat 8–15 s via one timer chain; paused when hidden / Battery Saver / reduce-motion.
- **Idle bob deviates from the "12–15 fps" contract**: on the emulator a continuous 60 fps CSS bob cost 20–50 % CPU, 15 fps ≈ 25 %, 3.75 fps ≈ 10 %. Now `steps(2)` (≈1.25 fps) → ≈3 % idle on the emulator (spikes with blinks). Real-device cost not measured.
- Brain tests are node-based (`app/src/test/js/*.test.js`, run from JUnit `JsTests`, skipped with a note if node is missing). `DensityTableTest` is a pure-JVM golden test (40 pairs captured from 1.7 before changes: `app/src/test/resources/golden.json`).
- Edge-to-edge: `MainActivity extends androidx.activity.ComponentActivity`, `EdgeToEdge.enable(this, SystemBarStyle…)` re-applied on theme change; root padding via `ViewCompat` insets listener (status/nav/cutout/IME) kept instead of CSS inset variables. Theme `windowLayoutInDisplayCutoutMode` removed. Rule 11 grep = 0.
- Ads: `wiz-ads/java-stub/**` + `sync.sh --java --no-sdk` built (version rewritten to 0.3). Removed ads-mobile-sdk, UMP, `src/debug` + `src/release` manifests (AdMob test app ID, AD_ID removal moved to main manifest), `WIZ_ADS_ENABLED`/ad unit BuildConfig fields.
- New dependency pins (offline cache has no jars for the versions that ads SDK used to lift): `kotlin-stdlib:1.9.24`, `kotlinx-coroutines-android:1.7.3`. Both already in the Gradle cache.
- New bridge method `WizAndroid.share(text)` (system share sheet) for Share, Share today and Share app; falls back to web share / copy.
- Hindi strings are machine translated, not native-reviewed.
- Log entries keep key `wizFuelDensityHistoryV1` and fields; optional `challan` added. Delete now uses entry id (was index).

### Results (emulator `wiz35` API 35 debug, host GPU)
- `gradle --offline :app:testDebugUnitTest :app:assembleRelease`: PASS, 32 tests (golden 2, node-run JS 2 incl. Flo brain + product boundaries, ads 2+3, update policy 23), 0 failures. Release APK (unsigned) 517 KB.
- Golden 40/40 identical. Product boundaries 699.9/700/799.9/800/899.9/900 pass.
- Emulator PASS: open, calculate MS (754.9, orange tint, chip, left bar), dark theme, invalid-input state, keyboard resize, no content under bars (gesture nav, portrait). Browser-run PASS: challan within/outside/mismatch, HSD tint, day group + Share today header, log save.
- NOT TESTED: 3-button nav, landscape, tablet, TalkBack, font scale 200 %, RTL, API 26/29, airplane mode, Hindi locale on device, native share sheet, Auto Backup restore, real-device performance. Cold start measured 4–6 s on this emulator (debug, cold) — the ≤900 ms target is NOT met/verified. Jank 48 % on emulator (software-rendered); not representative.
- LIBRARY-INTERNAL: `androidx.activity` EdgeToEdge classes may still be flagged by Play's deprecated-API scan; app code has 0.
- Evidence: `store-assets/qa/emotion-sheet.png`, `store-assets/qa/2026-11-28/*.png`. No screen recording saved (NOT DONE).


## 2026-11-21 — v1.6 (versionCode 9): SDK update
- Done: ads-mobile-sdk 1.6.0 -> 1.7.0 (Play Console "SDK outdated" warning). Version bumped, changelog 9.txt (en-US, hi-IN).
- Verified: `gradle :app:assembleDebug` OK on 1.7.0 (ads-off variant). Ads-on variant not built (no ads.properties).
- Remaining: push -> CI builds signed AAB; upload to Production in Play Console (needs user approval before submit).
- Next: Wiz-Dip-Charts (Sonnet), then Wiz-DNS-Changer.
- 2026-11-21: CI AAB (run 44867796234) uploaded to Play Production draft release "9 (1.6)", notes en-US + hi-IN. Review page says "Ready to release", no supported-device loss. Remaining: Save + send for review (awaiting user approval). Fuel Density AAB was 1.5 MB, direct upload worked (no split needed).
- 2026-11-21: Submitted 9 (1.6) for review (Production, full rollout). Play quick checks (<=14 min) then auto-send. Remaining: confirm status in Publishing overview later; warning clears after rollout.
- 2026-11-27: v1.7 (versionCode 10): Play "next release" fixes. androidx.fragment pinned 1.8.9 (+core 1.15.0); edge-to-edge now via WindowCompat/ViewCompat/WindowInsetsControllerCompat (removed setSystemUiVisibility, getSystemWindowInset*, consumeSystemWindowInsets). `gradle :app:testDebugUnitTest :app:assembleDebug` OK. Not emulator-tested. Next: CI AAB -> Haiku uploads to Production.
- 2026-11-27: Uploaded 10 (1.7) (versionCode 10, AAB 1.5 MB, direct upload) to Production as release "10 (1.7)", full rollout, notes en-US + hi-IN. Saved, then Submit 1 change for review + Send changes for review. Review page: Ready to release, 0 devices lost, no warnings shown. Status: quick checks running (up to 14 min), then sent to Google review.

## KPIs

| Date | Installs (dashboard) | Install base | Crash rate | ANR rate | Avg rating | Source / gaps |
|---|---|---|---|---|---|---|
| 2026-12-06 | 277 | 89.6% | n/a | n/a | 5.00 | Play dashboard cards, last 28 d; crash/ANR shown as no data. Not read: 7-day stats, store performance, rating count, 1-3 star, D1/D7/D30, utm share |

## KPIs 2026-12-22 (Haiku pull)

| Date | Production (live) | Alpha / closed | Review / publishing | Installs 28 d (card) | Device acq. 28 d | Conversion 90 d | Avg rating | Crash | ANR | Vitals recs | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-22 | 12 (2.1.0) 100 % since Dec 13, install base 83.51 % | Closed testing 7 (1.4) 0.00 % | no unpublished changes | 380 | 484 (+284 %) | 47.15 % | 4.75 | 0.00 % | 0.00 % (vitals) | 2: edge-to-edge display / R8 | MAU 448 |

