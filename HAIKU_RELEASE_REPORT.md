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
