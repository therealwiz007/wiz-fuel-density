# Wiz Fuel Density — STATUS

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
