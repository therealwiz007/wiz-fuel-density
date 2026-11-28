# SONNET → HAIKU handoff — Wiz Fuel Density 2.0.0 (11)

**User master rule (2026-11-28): No ASO change, no launcher icon/name change, no screenshots; only visual improvements in the app.** Haiku must NOT change listing text, icon, feature graphic or screenshots in Play Console. Only upload the AAB + release notes.

| Field | Content |
|---|---|
| Implementation summary | Page redesign "Forecourt Green" (§9–12), mascot Flo (§13–14, inline SVG + CSS, brain `js/flo-brain.js`), fuel colour code §10A, shift log N4, challan check N5, split page N3, Hindi labels N7, ads-SDK-free N6, edge-to-edge rule 11. Table 53B data and results unchanged. |
| Branch + SHA | `redesign/wiz-fuel-density-v2.0.0` @ code commit `d7eadd3` (docs commit follows on the same branch; use branch tip) |
| Modified files |  35 files changed, 2357 insertions(+), 776 deletions(-) (see `git diff --stat main...HEAD`) |
| New assets | `app/src/main/assets/{css/app.css,js/*,img/flo.svg}`, `store-assets/mascot/{flo.svg,flo-512.png,flo-1024.png}`, `store-assets/qa/{emotion-sheet.png,2026-11-28/*.png}`, `tools/inter-subset.woff2`. **Not replaced (master rule):** launcher icon, `icon-512.png`, feature graphics, `phone-*.png`. No monochrome layer added. |
| Architecture | Java + WebView (`file:///android_asset/index.html`, network blocked). `MainActivity extends ComponentActivity`, `EdgeToEdge.enable`, insets listener, bridge: setDark/haptic/event/share/openListing/privacyOptions. |
| Application ID | com.wizlabs.fueldensity |
| Version | 2.0.0 / 11 |
| SDKs | min 26 · target 36 · compile 36 |
| Signing | CI secrets KEYSTORE_FILE/KEYSTORE_PASSWORD/KEY_ALIAS/KEY_PASSWORD via `RELEASE_STORE_FILE` env in `app/build.gradle.kts` + `.github/workflows/android.yml`. Local release build is unsigned. Untouched. |
| Build results | `gradle --offline :app:testDebugUnitTest :app:assembleRelease` PASS; release APK (unsigned) 517,752 bytes |
| Test results | 32 JUnit tests, 0 failures (golden 40/40, product boundaries, Flo brain via node, ads SDK-free, update policies). Emulator (wiz35 API 35, debug): open/calculate/dark/invalid/keyboard PASS. See STATUS.md for NOT TESTED list (3-button nav, landscape, tablet, TalkBack, font scale, RTL, old API, offline mode, device Hindi, share sheet, backup restore). Cold start 4–6 s on emulator (target ≤900 ms NOT verified). Idle CPU ≈3 % emulator after reducing Flo bob. |
| Acceptance (§25) | F1–F9: F1 F2 F4 F5 F6 F7 F9 not regressed in code, F1/F2 golden PASS; F3 Copy/Next emulator-untested, Share now native sheet NOT TESTED; F8 backup keys unchanged (same localStorage key) · N3 PASS · N4 PASS (browser) · N5 PASS (browser) · N7 code present, device NOT TESTED · §10A PASS (tint, chip, log chip, share text, mismatch warning) · No ad SDK PASS (0 hits, dependencies clean) · logo unchanged PASS; monochrome NOT DONE (master rule); screenshots/feature graphics NOT DONE (master rule) · rule 11 grep = 0 PASS · §19 partially measured; APK ≤2.5 MB PASS |
| Permissions diff | Same as 1.7 merged manifest minus anything the ad SDK merged: INTERNET, ACCESS_NETWORK_STATE; AD_ID and ACCESS_ADSERVICES_* removed. |
| Data collected/shared | Readings stay on device (WebView localStorage, Auto Backup). Play update/review API only. No ad SDK, no advertising ID. Data safety: draft from code; removing the ad SDK may remove Device-ID/Diagnostics answers. |
| Privacy policy | https://therealwiz007.github.io/wiz-fuel-density/ ; data handling unchanged, both copies already say no ads are shown; not edited. |
| ASO content | **Unchanged** (`fastlane/metadata/android/*/{title,short_description,full_description}.txt`). Release notes: `changelogs/11.txt` en-US (273 chars), hi-IN (281 chars). |
| Known issues | Fonts/animation only verified on emulator; Hindi translations machine-made; Play deprecated-API scan may still list androidx.activity EdgeToEdge (LIBRARY-INTERNAL). |
| Release instructions | Production draft, release name `11 (2.0.0)`, notes from changelogs/11.txt. Re-check Data safety, Ads = No, Play vitals memory hints (bitmap hint should vanish with the ad SDK). Production rollout needs the user's yes. |
| Decisions taken | See STATUS.md "Decisions taken". |
