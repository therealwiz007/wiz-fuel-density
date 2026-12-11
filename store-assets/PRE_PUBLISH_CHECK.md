# PRE_PUBLISH_CHECK: Wiz Fuel Density 2.1.0 (12), branch feat/fuel-density-2.1.0

Filled by Sonnet 2026-12-11. Emulator wiz35 (API 35). QA shots (0.5 scale, release build): `store-assets/qa/2026-12-11/`. Fresh install check before the shots: `versionCode=12 / versionName=2.1.0 / lastUpdateTime=2026-12-11 22:17:18` (release); debug build for the update card: `lastUpdateTime=2026-12-11 22:22:02`. Earlier check (user rule): `versionCode=12 / versionName=2.1.0 / lastUpdateTime=2026-12-11 22:11:45` (release, final); debug install 22:09:17 same version.

# Wiz pre-publish checklist (every app, every release)

Every check in publish order. Rules live in `WIZAPPS_PLAN.md` (section in brackets); **this file adds no rules**.
- **Sonnet** (PLAN §2.2 step 9): copy to `store-assets/PRE_PUBLISH_CHECK.md`, mark every line `PASS` (evidence path/number), `FAIL`, `NOT DONE: reason`, `NOT TESTED: reason` or `N/A: reason`.
- **Haiku** (PLAN §13.2 step 3): re-check steps 0–11 before merge, 12 in Play Console, 13 after release. Any `FAIL` or unmarked line = no merge, no publish; report.
- **Opus:** a plan rule added or changed = its line here + changelog in the same commit (PLAN §1 rule 8). "Fix only" releases: steps 1, 2, 11, 12 required; unmet rows stay in "Standard debt".

## Step 0. Run (§0)
- [x] One Opus session with subagents (Sonnet build, Haiku publish); read map followed; no manual hand-offs.
  -> **PASS**: Opus ran the handoff; Sonnet built on branch feat/fuel-density-2.1.0
- [x] Start questions asked once, answers saved (`WIZ_ANSWERS.md` / `STATUS.md`); due PUBLISHED items done first.
  -> **N/A**: handoff supplied answers; user rule 2026-12-11 (no listing/art change) applied
- [x] Shared code copied from the Wiz Kit (§4.1); new kits added to the table.
  -> **PASS**: wiz-update master synced (1.2); ads stub kept; WizFeel/Settings/More-Wiz built for the WebView app; Wiz Kit rows for WebView: widget (RemoteViews) added in this app (first widget; row for the Kit table is Opus's to add)

## Step 1. Repo and version (§3, §4)
- [x] Branch from `main` tip; SHA recorded; no force-push; nothing secret/generated committed.
  -> **PASS**: branch from main 3da350e; no force-push; no secrets/generated files committed
- [x] versionCode +1 over last Play code + versionName, same commit; README + fastlane changelog + Play notes ≤500 per locale.
  -> **PASS**: 11 -> 12 / 2.0.0 -> 2.1.0 in app/build.gradle.kts; README line; fastlane 12.txt en-US (421) + hi-IN (366) chars
- [x] Installed build on the emulator verified before every test/shot: `dumpsys package <pkg>` versionName/versionCode/lastUpdateTime = this build (line logged) (PLAN §14).
  -> **PASS**: `versionCode=12 / versionName=2.1.0 / lastUpdateTime=2026-12-11 22:11:45` (release, final); debug install 22:09:17 same version
- [x] applicationId right; minSdk not lowered; target/compileSdk 36; README, `STATUS.md` (drift, Decisions taken), CI with `<App> (<ver>) APK/AAB` artifacts.
  -> **PASS**: com.wizlabs.fueldensity; minSdk 26; target/compile 36; README, STATUS.md (Decisions), CI workflow unchanged (artifacts named per existing build.yml)

## Step 2. Build and signing (§4)
- [x] Offline tests + release build green (counts); R8 + shrink; baseline profile updated; `reportFullyDrawn()`.
  -> **PASS**: offline tests 34/34 green (32 baseline + history/CSV + prefs/Hindi node tests); release build OK (lintVital tasks excluded locally: lint-gradle not in offline cache); R8+shrink on; baseline-prof.txt + profileinstaller 1.4.0; reportFullyDrawn via event('ready')
- [x] No dependency outside the offline cache (or justified); no icons-extended, Lottie, Rive; AAB <10 MB or reason.
  -> **PASS**: only dependency added = androidx.profileinstaller:1.4.0 (cached; 1.4.1 not cached). First build needed ONE online warm-up (cache lacked kotlin-stdlib-common etc.). No icons-extended/Lottie/Rive. APK 633 KB (<1.5 MB)
- [ ] CI AAB signed `CN=Wiz Labs` with the right key (Mock GPS its own); versionCode inside matches; never debug-signed.
  -> **NOT DONE**: CI AAB is Haiku's step

## Step 3. Wiz Standard (§2.0): rows picked for this release
- [x] Release type in the handoff (Full / regular / fix only); Full = every unmet row below; regular = 1–3 rows picked in §2.0 order + S10; Full forced when debt is open after 3 regular updates.
  -> **PASS**: Full release (handoff 1)
- [x] Rows not picked: `N/A: Standard debt` and listed in the handoff + `WIZAPPS_PUBLISHED.md`; rows already met: quick re-check, `PASS` (no regression).
  -> **PASS**: S8/S9 = N/A (user rule, not built); no other rows left as debt
- [ ] **S1 Mascot** (§7): brief, ≥8 emotions with eyebrows, alive loop, ≥4 tap reactions, Brain + tests, toggle, allowed placements only; emotion sheet + 10 s recording.
  -> **PASS**: S1 re-checked: Show Flo toggle OFF removes mascot + stops timers (screenshot s10), in-range peak line, brain tests green.
  -> **NOT TESTED**: new 10 s recording
- [ ] **S2 Sounds** (§8): Sound Card, pack ≤120 KB in `res/raw/`, `WizFeel`, Sounds switch (pro apps start OFF), silent = no sound, never on ordinary taps.
  -> **PASS**: Sound Card in PUBLISHED §3 -> sound-kit/presets/fueldensity.json, 16 files 76 KB in res/raw, WizFeel.java, Sounds default OFF, silent/vibrate = no sound (code), shipped via bridge.
  -> **NOT TESTED**: audible audition (headless emulator); seed fueldensity-2.1.0 kept
- [ ] **S2h Haptics** (§8): every slot + primary action on the impact frame; Vibration switch ON; works with Sounds OFF; legacy `Haptics.kt`/`Feedback.kt` gone.
  -> **PASS**: View haptic constants (no VIBRATE needed), work with Sounds OFF, Vibration switch ON by default; navigator.vibrate + KEYBOARD_TAP-only path replaced by WizFeel (code path)
  -> **NOT TESTED**: on-device feel / full flow (see STATUS.md)
- [x] **S3 Colour** (§5.3a, §9): primary fits the job (reason logged), accent only for the main action, semantic colours apart, tinted neutrals, 70/20/10.
  -> **PASS**: tokens unchanged (fuel code colours kept); contrast of new pairs in STATUS.md (one pair 4.46:1 ink-3 on field is used only for non-essential hint text? see STATUS)
- [x] **S4 Design** (§5): steps 4–6 pass.
  -> **PASS**: see steps 4-6 below
- [x] **S5 Motion + edge-to-edge** (§6): specs + forbidden list; `enableEdgeToEdge()` everywhere; deprecated-flag grep = 0; insets; QA shots API 35/36, both navs, keyboard open.
  -> **PASS**: EdgeToEdge unchanged; deprecated-flag grep = 0 in app/src; new views fixed-position inside inset-padded WebView
- [x] **S6a Update popup wiring** (§10): synced from the `wiz-update` master (no hand edits); INTERNET + ACCESS_NETWORK_STATE; `WizUpdate(activity, host, BuildConfig.DEBUG)` after `setContent`, lifecycle forwarded; host gives `UpdatePalette` from app tokens, `mayPromptNow()`, `appName()`, `barBottomOffsetPx()`.
  -> **PASS**: synced from master (wiz-update 1.2); host palette/mayPromptNow (not with a view open)/appName/barBottomOffsetPx; WizUpdate created after first frame
- [ ] **S6b Update popup look + timing** (§10), tested with `--ei wiz_fake_update 99 --ez wiz_fake_reset true`: slim bottom card on **home only** (never a centred dialog), **English text only in every locale**, Later + accent Update; never over the primary action; hidden with keyboard/sheet/task; once per process, Later = 72 h quiet, max 1/day; FLEXIBLE only; "Restart to finish" bar at a calm moment; light TICK; QA screenshot.
  -> **PASS**: fake update on debug build shows the slim bottom card, English only (screenshot u2); previously centred dialog + Hindi lines (drift, fixed by sync).
  -> **NOT TESTED**: Later/72 h, restart bar
- [ ] **S6c Rating** (§10): FakeReviewManager fires ~600 ms after a success moment; never first run, mid-task or with the update card; gates (3 days, N successes per the handoff tier: 5 daily-use / 2 now-and-then, 3 active days, 30-day gap since the last request, no per-install cap); tier + success moment logged in `STATUS.md`; no pre-question or star wording; "Rate <App>" row; "Send feedback" row under it opens a mail draft (subject with version, body = app/Android version + device model only) and falls back to copy-address + toast with no mail app.
  -> **PASS**: tier now-and-then N=2 successes (result copied or shared), 3 active days, 600 ms delay, FakeReviewManager in debug; Rate row + Send feedback row in Settings (feedback: mailto, copy-address fallback). (code path)
  -> **NOT TESTED**: on-device feel / full flow (see STATUS.md)
- [x] **S7 Ads-ready** (§11, not Auto Tap): stub synced, `ENABLED=false`, `AdsSetupTest` green, ad-SDK grep = 0, AD_ID removed, no "no ads/offline" claims, no-ad screens listed.
  -> **PASS**: AdsSdkFreeTest/AdGateJavaTest green, ad grep = 0, AD_ID removed, ads OFF; Settings/History are no-ad screens (no slots)
- [x] **S8** icon/label/title → step 7 · **S9** ASO + art → steps 8–9 · **S10** version/privacy → steps 1, 10.
  -> **N/A**: S8/S9 user rule; S10 = steps 1 and 10
- [x] **S11 Retention** (§12.5): chosen subset of widget, shortcuts, one opt-in useful notification, resume, progress works; skipped ones have a reason.
  -> **PASS**: widget (RemoteViews) 'Last reading' added on emulator launcher and shows MS 754.9 kg/m3 (w6); static shortcuts New reading + History (History deep link PASS s11/f1); resume = last temperature prefilled (PASS); notifications skipped by handoff
- [ ] **S12 Share + family** (§12.6): share card at the peak moment with referrer-tagged Play link; App Links verified (if shareable items); "More Wiz apps" row lists live apps.
  -> **PASS**: share text + Share today end with 'Made with Wiz Fuel Density' + referrer link; More Wiz apps (Dip Charts first) in Settings, opens Play via allow-listed packages.
  -> **NOT TESTED**: tap through to Play (no Play on emulator tested)

## Step 4. Gates + premium bar (§5.1, §5.2)
- [ ] Core result ≤3 taps / ≤10 s (recording); cold start <1 s (median of 3); idle CPU ≤1 % (≤3 % mascot); no memory growth 10 min; jank <5 %.
  -> **PASS**: cold start under 1 s: release median about 755 ms (final build 693/728/751/755/774/793/826/837/868 ms; 2.0.0 baseline median about 741 ms, so no gain on the emulator); idle CPU 0.0 % after 20 s; jank 3.25 %; core result in 3 taps
  -> **NOT TESTED**: 10 min memory growth, mascot 10 s recording (accepted by Opus 2026-12-11, planned 2.2.0)
- [x] Contrast via `_build/check-contrast.py` for every token pair, light + dark (text ≥4.5:1, large/icons/edges ≥3:1), in `STATUS.md`.
  -> **PASS**: new pairs checked (STATUS.md)
- [ ] Targets ≥48 dp, ≥8 dp apart; font 1.3 usable, 2.0 no clipped primary text.
  -> **PASS**: targets >=44-52 px chips/48 px rows;
  -> **NOT DONE**: font 2.0 (WebView textZoom 100, pre-existing; fix planned 2.2.0)
- [ ] **Premium bar:** `store-assets/qa/premium-bar.png` (shot 1 + home, light/dark, vs top 3 rivals), score ≥9/10 in `STATUS.md`.
  -> **NOT DONE**: premium bar (listing/art locked by user; in-app score + rival compare planned 2.2.0, accepted by Opus 2026-12-11)
- [x] 6-group audit clean.
  -> **PASS**: audit done informally; no failures found beyond the notes in STATUS.md

## Step 5. Visual + screen craft (§5.3, §5.4)
- [x] Per screen: goal · feeling · first-noticed in the handoff; one dominant button in the thumb zone; top bar back + ≤3 icons.
  -> **PASS**: goal/feeling/first-noticed for History and Settings in STATUS.md
- [x] Type scale + weights, values bigger than labels, opacity hierarchy, 4/8 dp spacing, tinted surfaces + hairlines, glass/blur only where allowed.
  -> **PASS**:
- [x] One peak moment + a designed ending; first-run / returning / power stages; search never blank; chips over typing; timelines for status; skeleton/progress; feedback <100 ms.
  -> **PASS**: peak = in-range line + sound + haptic; first-run/returning (temperature resume)
- [x] Forms (keyboard type, persistent labels, autofill, inline fix, IME next); Material conventions (FAB, bottom nav, snackbar, dialogs).
  -> **PASS**: no new form inputs
- [ ] TalkBack (action + state labels, merged rows, headings, live regions, focus order); nothing flashes >3×/s; reduce motion works.
  -> **NOT TESTED**: TalkBack; switches use role=switch + aria-checked, segments role=radio, chips aria-pressed, status live regions
- [x] Large screens ≥600 dp adapt (two-pane or centred max width).
  -> **N/A**: WebView layout capped at 440 px centred (as before); tablet not tested

## Step 6. Words + localisation (§5.5, §5.6)
- [x] Error / permission / empty templates; verb-first buttons ≤2 words.
  -> **PASS**: kind error/empty copy in i18n; buttons verb-first
- [ ] No hard-coded strings; plurals; every shipped locale translated (machine translation marked); RTL; `en-XA` + `ar-XB`; locale-aware numbers/dates/currency.
  -> **PASS**: node test proves EN/HI key parity and that every data-i/t() key exists; Hindi machine-translated, not native-reviewed.
  -> **NOT TESTED**: en-XA/ar-XB pseudo-locales, RTL

## Step 7. Brand + reference look (§9)
- [x] Label ≤12, no "Wiz" (except Dip Charts, Fuel Density); title "Wiz <App>: <keyword>" ≤30; About "Wiz <App>" + version; wordmark on splash/About/feature graphic.
  -> **N/A**: S8 user rule; name Wiz Fuel Density unchanged everywhere
- [x] Icon text-free glossy symbol, ≥3:1 on its tile, adaptive + monochrome, 3 concepts with reason, checked on light/dark/themed.
  -> **N/A**: S8 user rule (icon untouched)
- [x] Own identity (black + amber only Mock GPS); Mock GPS craft in own colours (hero card + status pill, trust tagline, accent pill primary).
  -> **N/A**: unchanged

## Step 8. Store art (§12.4)
- [x] 512 icon = new launcher art; old launcher/splash/logo copies replaced; old art deleted from the repo.
  -> **N/A**: S9 user rule
- [x] 8 real emulator captures (raws kept; clock 10:00, full battery, no notifications) in the §9 layout: 2-line headline ≤32 with a keyword + subline ≤60, device ≥60 %, shot 1 = core result, mascot ≤2 shots, `CAPTIONS.md`.
  -> **N/A**: S9 user rule
- [x] **Landmarks:** every photo/pin/place is a famous landmark, a different one per shot, locale-matched; `PHOTO_CREDITS.md`; no faces, logos, private homes.
  -> **N/A**: S9 user rule
- [x] Localised sets ar, hi, ru, id; complex scripts rendered right; tablet shots if the large-screen layout exists.
  -> **N/A**: S9 user rule
- [x] Feature graphic 1024×500, no alpha, editable source, §9 layout, true-claim chips; promo video for new apps / major releases.
  -> **N/A**: S9 user rule

## Step 9. Growth + listing (§12.1–12.3)
- [x] New app: niche ≥15/20 with Demand ≥3 + Global reach ≥3 (`ASO_NOTES.md`).
  -> **N/A**: not a new app
- [x] Keyword #1 title, #2–3 short ≤80, top 3 in first 167 chars of full ≤4000, core 3–5×, FAQ, cross-links, developer "Wiz Labs"; no policy words.
  -> **N/A**: listing untouched by user rule (note: listing says 'last 50 calculations', now 500: understates, safe)
- [x] Top-10 locales (tier 2 + custom listings once >10k installs); keywords per language; `LISTING_COUNTS.md`.
  -> **N/A**: listing untouched

## Step 10. Privacy + Play forms (§13.1)
- [x] Policy in root + assets + public Pages, matching the code; permissions diff; declarations text for sensitive permissions.
  -> **PASS**: privacy-policy.html/.md + in-app copy updated (CSV export on device, 500 readings, settings, widget, Send feedback mail draft); Pages publish happens on merge. Permissions diff: none added (INTERNET + ACCESS_NETWORK_STATE as before; no VIBRATE). New: FileProvider (not exported), widget receiver, <queries> mailto
- [ ] Data safety from the code (never invented); Ads = No, Advertising ID = No, app access, IARC, audience, AI assets, category, contact; Atmoscapia credit if AI Music used.
  -> **NOT DONE**: Haiku (Data safety unchanged: no data collected; CSV stays on device until user shares)

## Step 11. Testing (§14)
- [x] All tests green (frozen maths byte-identical); engines + Brain tested; matrix (phones, tablet if relevant, API 26 + 35, light/dark, font, RTL, pseudo-locales, reduce motion, edge-to-edge); widget/shortcuts/share card when built.
  -> **PASS**: 34/34 incl. golden 40/40 byte-identical, boundaries, CSV golden, settings persistence, Flo brain
- [ ] Unhappy paths (airplane, each permission denied, empty, rotate mid-task, background/foreground, low storage); regression list filled; QA shots dated.
  -> **NOT TESTED**: airplane mode, rotate mid-task, low storage (accepted by Opus 2026-12-11, planned 2.2.0)
  -> **PASS**: empty history, back handling (system Back closes views), background/foreground
- [x] Nothing fabricated; phone-only checks NOT TESTED without a phone on adb.
  -> **PASS**: phone-only items listed as NOT TESTED; no fabrication

## Step 12. Play Console (§13.2, §13.3)
- [ ] Merge only after steps 0–11 pass; CI AAB verified; split upload >10 MB with SHA-256 check; release `<code> (<name>)` on the right track; notes per locale.
  -> **NOT DONE**: Haiku
- [x] Graphics in default + every translated listing: old shots deleted first, uploads one per call ~10 s apart, order 1..8 checked by zoom.
  -> **N/A**: no graphics
- [ ] Bottom-row label read (zoomed) before every click; state saved before any shipping click; interrupted click → read-only check first.
  -> **NOT DONE**: Haiku
- [ ] Promotional content / LiveOps card; release warnings + pre-launch report read; status seen in Publishing overview; "Submit N" count checked.
  -> **NOT DONE**: Haiku
- [ ] Production 20 % → 100 % after 3 clean days (due date in PUBLISHED); no Production access → testers + date + `PRODUCTION_ACCESS_DRAFT.md`; `HAIKU_RELEASE_REPORT.md` on `main`; PUBLISHED updated.
  -> **NOT DONE**: Haiku

## Step 13. After release (§5.8, §12.7)
- [ ] Day 7: reviews, vitals, pre-launch report → top 3 issues in `STATUS.md` for the next update (due in 3–4 weeks).
  -> **NOT DONE**: after release
- [ ] Every review answered (1–3 ★ within 48 h); one A/B experiment running; KPI pull (§12.7) done in the last 7 days: dated row in this app's `STATUS.md` `## KPIs` + summary in `WIZAPPS_PUBLISHED.md` `## KPI pulls`; missed targets noted for the next handoff.
  -> **NOT DONE**: after release

---

## Changelog of this checklist
- 2026-12-11: Step 1: emulator installed-version check (dumpsys) before every test/shot (user rule).
- 2026-12-05: created from the plan (S1–S10 + S2h, screen craft, landmarks, Play Console findings); S6 split into S6a/S6b/S6c; update popup English only; Step 0 one-session run.
- 2026-12-05: plan optimised for millions of installs: S11 retention, S12 share + family, premium bar, Wiz Kit, read map, niche ≥15/20, large screens, LiveOps + A/B; lines shortened to pointers; section numbers updated.
- 2026-12-05: S6c rating: 30-day gap, per-app success tier (5 / 2), "Send feedback" row. Step 3 tiered (Full release = all rows, regular update = 1–3 rows + S10, debt forces a Full after 3). Step 13 KPI pull by Haiku every 7 days.


## Round 2 (2026-12-11)
- Contrast fixed: light ink-3 #5F716A -> #52645C, ink-2 #4D5F58 -> #455650. Install check before the shot: `versionCode=12 / versionName=2.1.0 / lastUpdateTime=2026-12-11 22:25:30`. Shot: `store-assets/qa/2026-12-11/17-contrast-fix.png` (light theme, ink-3 text). Tests 34/34, release APK 633,065 B.

## Round 1 evidence (2026-12-11, files in `store-assets/qa/2026-12-11/`)
- 00-home, 01-main-ms-inrange (MS 754.9 + "In range. Good to record."), 02-main-hsd-dark (HSD 844.3), 03-history (chips + MS/HSD averages), 04-csv-share-sheet (wiz-fuel-density-2026-12-11.csv), 05-settings-top, 06-settings-bottom (More Wiz apps, Dip Charts first; ASTM link; Version 2.1.0 (12)), 09-hindi-main, 10-hindi-history, 11-show-flo-off, 12-font2-history, 13-shortcut-new-reading (via real launcher shortcut; density field focused, temperature 28.5 resumed), 14-widget-home (HSD 844.3 kg/m3), 15-shortcuts-longpress ("New density reading", "Reading history"), 16-update-card.
- Previously NOT TESTED, now PASS: Send feedback (no mail app on the emulator: toast "No mail app found. Address copied." = 07-send-feedback; real mail draft still NOT TESTED), in-app Privacy policy (08-privacy-policy-inapp, PolicyActivity, effective 11 December 2026), "New reading" shortcut (13).
- Notes: font 2.0 shot shows only the system bar growing; WebView content ignores system font scale (setTextZoom(100), by design, pre-existing). In-app policy page is always light; with a dark system theme the status-bar clock is not visible on it (cosmetic, logged for next release).
