# SONNET_TO_HAIKU Wiz Fuel Density 2.1.1 (13)
- Changes: edge-to-edge through the Wiz helper (no deprecated bar APIs); update card inset via WindowInsetsCompat (master wiz-update UpdateUi fixed + copied); | 15 | Contact email valvetecho77 in MainActivity, assets/privacy-policy.html, root privacy-policy.html/md, index.html, hi/index.html | PASS | grep blazewizofficial: 0 outside locked store-assets/POLICY_CHECK.md (historic text, locked, left as is) |
| 16 | setTextZoom(100) unchanged | PASS | Opus review |. No calculation/data/permission/listing/icon/name change.
- Repo https://github.com/therealwiz007/wiz-fuel-density · local D:/Claude Code/wiz-fuel-density · branch fix/fuel-density-2.1.1 (base main @ 6e6d402) · tip = `git log -1` of the branch · no merge done.
- applicationId com.wizlabs.fueldensity · versionName 2.1.1 · versionCode 13 · compile/target SDK 36 · previous Play 2.1.0 (12) on Production
- Signing: CI secrets KEYSTORE_BASE64/KEYSTORE_PASSWORD/KEY_ALIAS/KEY_PASSWORD (Common.jks); local release APK unsigned. Play gets the CI AAB: verify CN=Wiz Labs and versionCode 13.
- Build: assembleDebug + assembleRelease PASS offline (lintVital excluded, lint-gradle not cached). Unsigned release APK 632,213 B. Tests 34 unit tests green (golden 40/40 byte-identical inside DensityTableTest).
- Emulator: see PRE_PUBLISH_CHECK_FuelDensity.md (shots `qa/2026-12-23/`). Not tested: API 26-29, TalkBack, tablet.
- Diff stat main..HEAD:
```
 README.md                                          |  3 +-
 STATUS.md                                          |  7 +++++
 app/build.gradle.kts                               |  4 +--
 app/src/main/assets/privacy-policy.html            |  2 +-
 .../java/com/wizlabs/fueldensity/MainActivity.java | 12 +++-----
 .../com/wizlabs/fueldensity/PolicyActivity.java    |  3 +-
 .../com/wizlabs/fueldensity/WizEdgeToEdge.java     | 34 ++++++++++++++++++++++
 app/src/main/java/com/wizlabs/update/UpdateUi.java |  6 +++-
 fastlane/metadata/android/en-US/changelogs/13.txt  |  1 +
 fastlane/metadata/android/hi-IN/changelogs/13.txt  |  1 +
 hi/index.html                                      |  2 +-
 index.html                                         |  2 +-
 privacy-policy.html                                |  2 +-
 privacy-policy.md                                  |  2 +-
 14 files changed, 62 insertions(+), 19 deletions(-)
```
- Locked paths proof: `git diff --stat main..HEAD -- fastlane store-assets` = only changelogs/13.txt (en-US, hi-IN).
- Release notes: fastlane/metadata/android/en-US/changelogs/13.txt and hi-IN (Display fixes and stability.)
- Release instructions: Production, staged 20 %, name `13 (2.1.1)`, release notes only. Do NOT open Store listing, Graphics, Main store listing or Store settings.
- Decisions: used helper in place of enableEdgeToEdge; FD setTextZoom(100) untouched (Opus review); QA shots + checklist placed outside store-assets (locked).
