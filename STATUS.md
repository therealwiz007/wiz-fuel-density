# Wiz Fuel Density — STATUS

## 2026-11-21 — v1.6 (versionCode 9): SDK update
- Done: ads-mobile-sdk 1.6.0 -> 1.7.0 (Play Console "SDK outdated" warning). Version bumped, changelog 9.txt (en-US, hi-IN).
- Verified: `gradle :app:assembleDebug` OK on 1.7.0 (ads-off variant). Ads-on variant not built (no ads.properties).
- Remaining: push -> CI builds signed AAB; upload to Production in Play Console (needs user approval before submit).
- Next: Wiz-Dip-Charts (Sonnet), then Wiz-DNS-Changer.
- 2026-11-21: CI AAB (run 44867796234) uploaded to Play Production draft release "9 (1.6)", notes en-US + hi-IN. Review page says "Ready to release", no supported-device loss. Remaining: Save + send for review (awaiting user approval). Fuel Density AAB was 1.5 MB, direct upload worked (no split needed).
- 2026-11-21: Submitted 9 (1.6) for review (Production, full rollout). Play quick checks (<=14 min) then auto-send. Remaining: confirm status in Publishing overview later; warning clears after rollout.
- 2026-11-27: v1.7 (versionCode 10): Play "next release" fixes. androidx.fragment pinned 1.8.9 (+core 1.15.0); edge-to-edge now via WindowCompat/ViewCompat/WindowInsetsControllerCompat (removed setSystemUiVisibility, getSystemWindowInset*, consumeSystemWindowInsets). `gradle :app:testDebugUnitTest :app:assembleDebug` OK. Not emulator-tested. Next: CI AAB -> Haiku uploads to Production.
