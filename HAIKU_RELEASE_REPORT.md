# Haiku release report: Wiz Fuel Density 2.1.1 (13)

Date: 2026-12-23. App-side only: Store listing, Main store listing, Graphics, Screenshots, Store settings were not opened.

## Result
- SENT to Google Play review once: Production, release `13 (2.1.1)`, staged rollout 20 %, notes en-US + hi-IN ("Display fixes and stability.").
- Publishing overview "Changes in review": one row, `Production / 13 (2.1.1) / Start staged rollout at 20%`.
- Google review pending (typically up to 7 days). 12 (2.1.0) stays live until 13 is approved.

## Live state read before the release (Play, Wiz Dev profile)
- Production latest release 12 (2.1.0): 178 countries, 477 installs. Publishing overview: last published 2026-12-15, no changes in review. 13 was not on Play.
- Production recommendations on 12 (2.1.0): "Edge-to-edge may not display for all users" and "Improve your app's memory and performance with R8 optimization". No "SDK outdated" item was shown.

## Checks
- Branch `fix/fuel-density-2.1.1` @ `b5d3ffa`. `PRE_PUBLISH_CHECK_FuelDensity.md`: all PASS; NOT TESTED rows 6b, 12, 13 are marked as such (no FAIL, no unmarked rows).
- `gradle --offline :app:testDebugUnitTest :app:assembleRelease`: 34 unit tests, 0 failures, 0 errors (read from test XML). Unsigned release APK 632,213 B. lintVital skipped offline.
- applicationId `com.wizlabs.fueldensity`, versionCode 13, versionName 2.1.1, targetSdk 36. No `enableEdgeToEdge` / `EdgeToEdge.enable` call in app code (only a comment).
- Locked paths: `git diff main..fix/fuel-density-2.1.1 -- fastlane store-assets` = `changelogs/13.txt` (en-US, hi-IN) only.

## Merge and CI
- Merged `--no-ff` into `main` as `ac08337`, pushed once (`6e6d402..ac08337`).
- CI run `51192090702` on `ac08337`: success.
- AAB: `dist/ci/Wiz Fuel Density (2.1.1).aab`, 742,717 B (git-ignored). Signer `CN=Wiz Labs, OU=Wiz Labs, O=Wiz Labs, L=Ambala, ST=Haryana, C=IN`.
- versionCode 13 was taken from `app/build.gradle.kts` on the merged commit. It was not read from the AAB manifest bytes.

## Play Console steps (all verified on the page)
- Production > Create new release > AAB uploaded (single upload) > release name `13 (2.1.1)` (auto-filled) > notes en-US + hi-IN ("provided for 2 of 2") > Next > Preview "Ready to release" > roll-out 20 % (95 installs targeted) > Save > Publishing overview > Submit 1 change for review > "Send 1 change for review?" > Send changes for review.
- No rejection, policy flag or warning was shown at send. Quick checks were running at the last read ("Up to 14 minutes remaining").

## Open items
- After approval: check Publishing overview; 100 % is due 3 days after approval if vitals are clean (row in `growth/ROLLOUT_QUEUE.md`).
- The edge-to-edge and R8 recommendations for 13 (2.1.1) appear only once it is live; the two items above are still listed on 12 (2.1.0). Re-read them after approval.
- NOT TESTED (per PRE_PUBLISH_CHECK): PolicyActivity visual check, API 26-29, TalkBack, tablet.

---

## Previous report

# Haiku release report: Wiz Fuel Density 2.1.0 (12)

Date: 2026-12-11

## Result
- SENT to Google Play review: Production, release `12 (2.1.0)`, staged rollout 20 %.
- Publishing overview "Changes in review": one row only, `Production / 12 (2.1.0) / Start staged rollout at 20%`. No listing, graphics, title, icon or data-safety changes. Nothing about 11 (2.0.0) in the submit list.
- Sent once (confirm dialog "Send 1 change for review" -> "Send changes for review").
- Quick checks were still running at the time of the read ("Up to 14 minutes remaining"); rows in review after send.

## Pre-send re-check (PRE_PUBLISH_CHECK.md, accepted items per Opus)
- Branch `feat/fuel-density-2.1.0` @ `a14103e` (ink-3 contrast fix 5.43:1); merged to `main` with `--no-ff` as `35cff0b` (pushed, `3da350e..35cff0b`).
- Local offline build: `:app:testDebugUnitTest` 34 tests, 0 failures, 0 errors, 0 skipped (XML counts); `:app:assembleRelease` BUILD SUCCESSFUL, `app-release-unsigned.apk` 633,061 B. lintVital excluded (lint-gradle not in offline cache).
- Local toolchain used: ANDROID_HOME/SDK_ROOT `C:\Users\theaa\tools\sdk`, JAVA_HOME `C:\Users\theaa\tools\jdk\jdk-17.0.21.1+2`, Gradle 8.11.1 from `C:\Users\theaa\tools\gradle`. `local.properties` (Mac sdk.dir) was not edited.
- Open items accepted by Opus, logged in STATUS.md with "planned 2.2.0": premium bar, 10-min memory growth, low storage, rotate mid-task, mascot 10 s recording, font 2.0.

## CI and AAB
- CI: "Build Wiz Fuel Density" run 48830853586 on `main`, headSha `35cff0b`, conclusion success.
- AAB: `dist/ci/Wiz Fuel Density (2.1.0) AAB/Wiz Fuel Density (2.1.0).aab`, 744,945 B (gitignored `dist/`). Uploaded to Play as `12 (2.1.0)` (727 KB shown in Play).
- Signer: `CN=Wiz Labs, OU=Wiz Labs, O=Wiz Labs, L=Ambala, ST=Haryana, C=IN` (jarsigner verify).
- versionCode 12, versionName 2.1.0 (aapt2 on the CI APK `dist/ci/Wiz Fuel Density (2.1.0) APK/...apk`, same build). Play bundle row: 12 (2.1.0), API 26+, target SDK 36, 4 screen layouts, ABIs All.

## Play Console (dev account 5669646636695105274, app 4972986592084220679)
- Profile: Chrome Wiz Dev `0b464a84-c774-41d6-ad53-0b962fb0e7cd`. Signed-in Google account for that profile is theaashishaggarwal@gmail.com. Picked developer "Wiz Labs" (URL confirms dev account).
- Policy status (account): "No issues found with your developer account". Policy tasks: Wiz Photo Fit (1 issue, changes in review), Wiz DNS Changer (deleted, 1 issue). Fuel Density not in the list.
- Publishing overview before the release: no staged rows, managed publishing off, last published 2026-11-28.
- Production before the release: 11 (2.0.0) "Available on Google Play", released 2026-11-28 09:39 (LIVE, not a draft); 10 (1.7) replaced 2026-11-28 09:39; 9 (1.6) and 8 (1.5) replaced earlier. Track summary: Active, 178 countries/regions, 370 installs.
- Release created with "Create new release" on Production. Bundle 11 (2.0.0) listed under "Not included"; only bundle 12 included.
- Release notes: en-US and hi-IN, from `fastlane/metadata/android/{en-US,hi-IN}/changelogs/12.txt` ("2 of 2 languages").
- Staged roll-out percentage: 20 % (74 installs targeted; country availability: all targeted countries). Preview step: no supported-device changes except "Total devices supported by this release" (Phone 11,704; Tablet 6,623).
- Saved, then Publishing overview: "Changes not yet submitted for review": 1 change. Sent via "Send changes for review". After send: "Changes in review": Production / 12 (2.1.0) / Start staged rollout at 20%.

## Next
- Check review result around 2026-12-18 (Publishing overview / Submission activity).
- After approval: 100 % three days later if vitals are clean (crash/ANR, rating). Record the date in WIZAPPS_PUBLISHED.md.
- Next release (only if the user allows listing changes): listing "last 50 calculations" -> 500; WebView textZoom / font scale; dark-theme policy page.

---

# Haiku release report: Wiz Fuel Density 2.0.0 (11)

Date: 2026-11-28

## Version and build
- applicationId: com.wizlabs.fueldensity
- versionCode 11 (previous Production 10 / 1.7), versionName 2.0.0
- minSdk 26, targetSdk 36, compileSdk 36
- Source: `main` @ 49247be (merge of `redesign/wiz-fuel-density-v2.0.0`, normal merge, pushed)
- Local: `gradle --offline :app:testDebugUnitTest :app:assembleRelease` exit 0. Unit tests 32 run, 0 failures, 0 skipped (AdsSdkFreeTest 2, AdGateJavaTest 3, DensityTableTest 2, ReviewPolicyTest 11, UpdatePolicyTest 12, JsTests 2). Local release APK unsigned, 517,752 bytes.
- CI: "Build Wiz Fuel Density" run 46103901146 on main, success (all steps).

## AAB location and signing
- File: `dist/ci/Wiz Fuel Density (2.0.0).aab` (630,767 bytes; gitignored `dist/`)
- Also downloaded: `dist/ci/Wiz Fuel Density (2.0.0).apk` (525,944 bytes)
- Signer: `CN=Wiz Labs, OU=Wiz Labs, O=Wiz Labs, L=Ambala, ST=Haryana, C=IN` (jarsigner -verify: jar verified; keytool printcert: owner = issuer)
- APK from same CI build: aapt2 `versionCode='11' versionName='2.0.0'`, package `com.wizlabs.fueldensity`; apksigner signer CN=Wiz Labs.
- Play Console after upload: App bundle 11 (2.0.0), API 26+, target SDK 36.
- Signing setup: `.github/workflows/build.yml` (not android.yml) decodes KEYSTORE_BASE64 to a temp file; passes KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD; `app/build.gradle.kts` reads RELEASE_STORE_FILE. Secret names present in repo (KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD). Values not read.

## Ads-ready / ad-SDK-free
- No ads-mobile-sdk or user-messaging-platform in app/build.gradle.kts.
- Release APK dex scan: 0 hits for com/google/android/ump, com/google/android/gms/ads, AppMeasurement, adservices, AD_ID, admob.
- Manifest: AD_ID and ACCESS_ADSERVICES_* removed (tools:node="remove").
- WizAds.java: WIZ_ADS_VERSION "0.3", WIZ_ADS_SDK_LINKED false.
- Ads = No (privacy policy says no ads shown).

## Listing
- Listing text, icon, feature graphic, screenshots: UNCHANGED (master rule). Nothing uploaded to store listing.
- Release name: "11 (2.0.0)". Release notes en-US and hi-IN pasted from fastlane changelogs/11.txt.

## Play Console status (seen)
- Production release "11 (2.0.0)" created, AAB uploaded and processed ("1 app bundle uploaded"), 10 (1.7) bundle not included.
- Preview: "Ready to release"; devices lost 0; no warnings shown on preview.
- Clicked Save. Publishing overview shows "Changes not yet submitted for review": "11 (2.0.0) Start full rollout", "Submit 1 change for review" button, quick checks running (up to 14 min).
- NOT submitted for review. NOT rolled out. Production rollout needs user yes.
- Last published: 1.7 (10), November 27, 2026. Managed publishing off.

## Compliance checks
- Edge-to-edge warnings: not visible in preview. Post-submit check still pending.
- Vitals hint "Improve memory and performance (R8)" shows on release 10 (1.7); re-check for 11 after rollout.
- Data safety: NOT verified in this run. Could not open the Data safety form (direct URL redirected to Home). Needs review: ad SDK removed, so Device or other IDs / Diagnostics answers may change. Do not submit until checked.
- Privacy policy: https://therealwiz007.github.io/wiz-fuel-density/ (repo privacy-policy.html and privacy-policy.md agree; text says no ads, no readings sent to developer, Internet for Play updates/rating card). Not edited.
- App content forms: NOT completed in this run.

## Outstanding issues
1. Data safety form not verified or edited. Must match code before sending.
2. App content forms not checked.
3. Quick checks result not yet seen; Submit for review not done.
4. Sonnet test gaps (STATUS.md): cold start 4-6 s on emulator (target 900 ms not met), 3-button nav, landscape, tablet, TalkBack, font scale, RTL, API 26/29, Hindi on device, native share sheet, backup restore not tested.
5. Hindi strings machine translated.
6. Docs drift: paste said `android.yml` and 35 files; actual `build.yml` and 39 files changed.

## Next steps
- Confirm Data safety and App content answers (draft from code), then Submit 11 (2.0.0) for review.
- After review, user decides Production rollout.
