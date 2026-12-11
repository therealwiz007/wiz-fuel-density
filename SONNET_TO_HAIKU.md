# SONNET_TO_HAIKU: Wiz Fuel Density 2.1.0 (12)

- Branch: `feat/fuel-density-2.1.0` (from main 3da350e). SHA: see `git log -1` on the branch (docs commit on top of c3a7a1b). Not merged.
- applicationId com.wizlabs.fueldensity; versionName 2.1.0, versionCode 12 (previous Play 2.0.0 (11) = unsent draft); minSdk 26, target/compile 36.
- Signing: common key via CI secrets (names only: see .github/workflows, unchanged). Never printed or touched.
- SDKs: new dependency androidx.profileinstaller 1.4.0 only; wiz-update synced from master 1.2; ads stub OFF, no ad SDK.

## Changes
Speed (deferred scripts/fonts, ads+update after first frame, baseline profile, reportFullyDrawn), History view (chips, per-day averages, 500 log) + CSV export via share sheet, Settings sheet (Sounds OFF, Vibration ON, Show Flo ON, Theme, Language EN/HI, Rate, Send feedback, privacy policy in-app, More Wiz apps), WizFeel sounds + haptics (16 OGG, 76 KB), Flo "In range. Good to record." + mascot toggle, full Hindi parity (values-hi + i18n), share footer with referrer link, last-reading widget, shortcuts New reading/History, last temperature resumes, privacy policy updated, Pages site counts 50 -> 500, unused img/flo.svg deleted, wiz-update bottom card (old repo copy was a centred dialog with Hindi lines).

## git diff --stat 3da350e...HEAD (tail)
 66 files changed, 1386 insertions(+), 199 deletions(-)

New assets: res/raw/sfx_*.ogg (16), assets/img/family/*.webp (6), assets/css/font.css, js/history.js, js/prefs.js, privacy-policy.html (assets copy), tests + csv-golden. Deleted: assets/img/flo.svg. Replaced: update package (wiz-update 1.2).

## Build and tests
`gradle --offline --no-daemon :app:testDebugUnitTest :app:assembleRelease` (plus `-x lintVitalAnalyzeRelease -x lintVitalReportRelease -x lintVitalRelease` locally: lint-gradle not in offline cache; CI has network). PASS: 34 tests / 0 failed (AdsSdkFree 2, AdGateJava 3, DensityTable 2, JsTests 4, ReviewPolicy 11, UpdatePolicy 12). Golden 40/40 byte-identical. Release APK (unsigned) 633,089 B (0.6 MB).

## Emulator (wiz35, API 35, release build debug-signed locally, dumpsys: versionCode=12 versionName=2.1.0 lastUpdateTime=2026-12-11 22:11:45)
PASS: calculate + in-range line, History, CSV share sheet, Settings, Hindi switch, Show Flo off, persistence, temperature resume, History shortcut deep link, widget added and shows MS 754.9, update card (fake update), idle CPU 0.0 %, jank 3.25 %, cold start median ~750 ms (before ~720 ms: no gain on emulator, target <1 s met), History at font scale 2.0 (WebView ignores system font scale by design).
NOT TESTED: Send feedback draft, in-app policy screen, "New reading" shortcut, review flow, API 26, landscape/tablet, TalkBack, airplane, 10-min memory, sound audition. Evidence: store-assets/PRE_PUBLISH_CHECK.md, STATUS.md.

## Permissions diff: none added. Data collected/shared: none (CSV only on user share).
## Privacy URL: https://therealwiz007.github.io/wiz-fuel-density/privacy-policy.html (repo root + assets copies both updated; Pages updates on merge).
## Listing: untouched (user rule). Known issue: listing says "last 50 calculations", app keeps 500.

## Release instructions
Production, release name `12 (2.1.0)`, replace unsent draft 11 with 12, staged 20 %, 100 % after 3 clean days. Notes: fastlane/metadata/android/en-US/changelogs/12.txt and hi-IN/changelogs/12.txt. Data safety unchanged. Do not touch listing, graphics, icon or title. Start only after Opus clears store-assets/POLICY_CHECK.md.

## Decisions
AGP stays 8.9.2; profileinstaller 1.4.0 (1.4.1 uncached); haptics via View constants (no VIBRATE); Flo in-range = product found, not extrapolated, no observed/15C disagreement; review tier N=2 on copy/share; ASTM link now via openUrl (target=_blank was broken); CSV uses ASCII footer; audit claim that Pages privacy link points to Mock GPS was wrong (no change); notifications skipped per handoff.

## sound-kit changes (D:\Claude Code\wiz-labs-handoff\sound-kit)
presets/fueldensity.json committed. recipes.py gained functions _bloop, f_toggle_on, f_toggle_off, f_pop, f_delete, f_error, f_success, f_in_range, f_voice, f_happy, f_surprised, f_worried, f_sleepy, f_dizzy, f_signature; recipes.py also has unrelated user edits so it is NOT committed: Opus please review and commit.
