# Wiz Fuel Density — Android project

Android utility for converting observed fuel density to reference density at 15 °C using the bundled reference table. Package ID: `com.wizlabs.fueldensity`.

Version: 2.1.1 (13)

## Changelog
- **2.1.1 (13)** - display fixes: edge-to-edge via the Wiz helper (no deprecated bar APIs), update card inset without the deprecated getter, in-app contact email now valvetecho77@gmail.com. No calculation, listing, icon or name change.
- **2.1.0 (12)** - speed (ads/update start after the first frame, font split into `css/font.css`, deferred scripts, baseline profile, `reportFullyDrawn`); History view (Today / 7 days / 30 days / All, fuel filter, per-day averages per fuel) with CSV export through the share sheet; log up to 500 readings; Settings (Sounds default off, Vibration, Show Flo, Theme, Language System/English/Hindi, Rate, Send feedback, Privacy policy in-app, More Wiz apps); WizFeel sounds + haptics (generated pack, `res/raw/sfx_*`); full Hindi; in-range peak moment for Flo; last-reading widget and launcher shortcuts; share text ends with a referrer-tagged Play link. Table 53B results unchanged (40-pair golden test). No listing, icon or name change.
- **2.0.0 (11)** — visual redesign "Forecourt Green" (page split into `index.html`, `css/app.css`, `js/*`; Inter bundled as a data URI); mascot Flo (inline SVG + CSS, brain in `js/flo-brain.js`); fuel colour code (700–799 kg/m³ MS orange, 800–899 HSD blue); log grouped by day with Share today and MS/HSD filter; optional tanker challan check (±3 kg/m³); Hindi labels on Hindi phones; native share sheet; ad SDK and UMP removed (wiz-ads 0.3 `--no-sdk`); `EdgeToEdge.enable` with no deprecated bar APIs. Table 53B results unchanged (40-pair golden test). No listing, icon or name change.
- 1.7 (10) — Play warning fixes (fragment 1.8.9, edge-to-edge compat APIs).

## Features
- Animated hydrometer hero (v1.3): a float bobs in a fuel column tinted by density, its scale slides to the reading, and a mercury line shows the correction to 15 °C. Motion is compositor-only CSS, settles after 9 s idle, and stops under Battery Saver or with animations off
- Minimal black-and-yellow design that follows the phone's light/dark setting, with a manual switch (status bar matches)
- Observed density first, then temperature. A 3-digit density jumps straight to temperature, and Enter calculates
- Explicit Calculate action; no result until Calculate is tapped
- Result shows the change from observed density and flags values marked as extrapolated in the source table
- Copy, Share (full reading as text) and **Next**, which clears density and keeps the temperature for the next sample
- Log of the last 500 calculations on the device: tap to load one again, delete single entries, or clear all; History view with CSV export
- Works offline. The calculator page is blocked from the network. Internet permission is used for Google Play updates; ads-ready but no ad SDK is linked and no ads are shown (ads may come later via Google AdMob)
- Google Play in-app updates (FLEXIBLE, always dismissible) and the in-app review card, from the shared `wiz-update` package; Rate app in the menu
- Readings and theme (WebView localStorage) are in Android Auto Backup through include-only rules (`res/xml/backup_rules.xml`, `data_extraction_rules.xml`)
- Store listing text (en-US, hi-IN) in `fastlane/metadata/android/`
- GitHub Actions builds a signed APK and AAB as separate artifacts named `Wiz Fuel Density (<version>)`

## Build
Shared code is synced, never edited here: `wiz-update/sync.sh <repo>` and `wiz-ads/sync.sh <repo> --java --no-sdk` (Java ports, SDK-free stubs).

Open this folder in Android Studio with JDK 17, or run `gradle bundleRelease` with Android SDK 36 installed. GitHub Actions can build on pushes to `main` or manually from Actions.

## Signing
This source package does not contain private signing keys. Configure signing securely in GitHub Secrets if you need a Play Store upload key. Do not commit a keystore or passwords.

## Important
The bundled correction table is the supplied data and is not independently certified here. Confirm operational results against the approved table and your organisation's procedures.
