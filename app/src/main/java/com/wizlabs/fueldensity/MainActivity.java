package com.wizlabs.fueldensity;

import android.animation.ValueAnimator;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.Uri;
import android.os.PowerManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.pm.PackageManager;
import androidx.activity.OnBackPressedCallback;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.JavascriptInterface;
import android.widget.FrameLayout;
import android.widget.LinearLayout;

import com.wizlabs.ads.AdsConfig;
import com.wizlabs.ads.WizAds;
import com.wizlabs.ads.core.AdFormat;
import com.wizlabs.ads.core.BannerHost;
import com.wizlabs.update.UpdatePalette;
import com.wizlabs.update.WizReview;
import com.wizlabs.update.WizUpdate;

import java.util.Collections;

public class MainActivity extends ComponentActivity {
    private static final String SCREEN = "main";
    // In-app review (PLAN §10, now-and-then tier): N = 2 successes (a result copied or shared) on 3 or more active days.
    private static final int REVIEW_MIN_EVENTS = 2;
    private static final int REVIEW_MIN_DAYS = 3;

    private WebView web;
    private FrameLayout adContainer;
    private BannerHost banner;
    private WizUpdate update;
    private boolean dark;
    private int imeBottom;
    private boolean bannerLoaded;
    private boolean pageReady;
    private boolean extrasStarted;
    private boolean viewOpen;
    private WizFeel feelEngine;
    private String pendingView;
    private final OnBackPressedCallback backCallback = new OnBackPressedCallback(false) {
        @Override public void handleOnBackPressed() {
            if (web == null) { setEnabled(false); return; }
            web.evaluateJavascript("window.__wizBack&&window.__wizBack()", v -> {
                if (!"true".equals(v)) { setEnabled(false); getOnBackPressedDispatcher().onBackPressed(); }
            });
        }
    };
    private static final String ASTM_URL = "https://store.astm.org/";
    private static final String FEEDBACK_TO = "blazewizofficial@gmail.com";
    // House links (More Wiz apps). Anything else the page asks for is ignored.
    private static final Set<String> FAMILY = new HashSet<>(Arrays.asList("com.wizlabs.wizdipcharts", "com.wizlabs.billbox",
            "com.wizlabs.gpscamera", "com.aashi.mockgps", "com.wizlabs.pdfmaster", "com.wizlabs.photofit"));

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Edge-to-edge for every Android version; bar icon colours follow the page theme (applyColors).
        EdgeToEdge.enable(this);
        super.onCreate(savedInstanceState);
        feelEngine = new WizFeel(this);
        getOnBackPressedDispatcher().addCallback(this, backCallback);
        readView(getIntent());
        // WebView on top, then the banner slot. The slot is GONE (zero height) unless an ad has
        // loaded, so with ads off the screen is the same as before.
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        web = new WebView(this);
        root.addView(web, new LinearLayout.LayoutParams(-1, 0, 1f));
        adContainer = new FrameLayout(this);
        int strip = Math.round(12 * getResources().getDisplayMetrics().density);
        adContainer.setPadding(0, strip, 0, strip);   // the ad never touches page content
        adContainer.setVisibility(View.GONE);
        root.addView(adContainer, new LinearLayout.LayoutParams(-1, -2));
        setContentView(root);

        // Keep content clear of the status bar, navigation bar, cutout and keyboard.
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, insets) -> {
            Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            imeBottom = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom;
            int bottom = Math.max(bars.bottom, imeBottom);
            v.setPadding(bars.left, bars.top, bars.right, bottom);
            syncAdVisibility();
            return WindowInsetsCompat.CONSUMED;
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);          // assets load via file:///android_asset only
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);         // the page stays offline even though the app has INTERNET
        s.setTextZoom(100);
        s.setOffscreenPreRaster(false);       // no hidden-tile raster work (default; kept explicit)
        applyTheme(getResources().getConfiguration());
        // Lets the page match the system bars to its own light/dark choice.
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void setDark(boolean dark) { runOnUiThread(() -> applyColors(dark)); }
            // Sound + haptic for one named moment (WizFeel checks the switches, ringer and cooldowns). Unknown names do nothing.
            @JavascriptInterface public void feel(String slot) { runOnUiThread(() -> { if (web != null) feelEngine.feel(web, slot); }); }
            // The page mirrors its Sounds / Vibration switches here so the shell can act without asking the page.
            @JavascriptInterface public void setPrefs(boolean sounds, boolean vibration) { feelEngine.setPrefs(sounds, vibration); runOnUiThread(() -> { if (sounds) feelEngine.warm(); }); }
            // CSV from the History view: written to the cache and handed to the share sheet (FileProvider, read grant only).
            @JavascriptInterface public void shareFile(String name, String csv) { runOnUiThread(() -> shareCsv(name, csv)); }
            // Home-screen widget "Last reading".
            @JavascriptInterface public void lastReading(String json) {
                if (json != null && json.length() < 400) LastReadingWidget.save(getApplicationContext(), json);
            }
            @JavascriptInterface public void openApp(String pkg) { if (pkg != null && FAMILY.contains(pkg)) runOnUiThread(() -> openPlay(pkg)); }
            @JavascriptInterface public void openUrl(String url) { if (url != null && url.startsWith(ASTM_URL)) runOnUiThread(() -> view(url)); }
            @JavascriptInterface public void openPolicy() { runOnUiThread(() -> startActivity(new Intent(MainActivity.this, PolicyActivity.class))); }
            @JavascriptInterface public boolean feedback() { return sendFeedback(); }
            @JavascriptInterface public String version() { return BuildConfig.VERSION_NAME + " (" + BuildConfig.VERSION_CODE + ")"; }
            // Back closes the page's History / Settings views while one is open.
            @JavascriptInterface public void backState(boolean open) { runOnUiThread(() -> { viewOpen = open; backCallback.setEnabled(open); if (open && update != null) update.hideCard(); }); }
            // Launcher shortcut / widget target: "history" or "new", read once at start.
            @JavascriptInterface public String initialView() { String v = pendingView; pendingView = null; return v == null ? "" : v; }
            // System share sheet for plain text (a reading, today's shift log, the app link).
            @JavascriptInterface public void share(String text) {
                if (text == null || text.isEmpty() || text.length() > 8000) return;
                final String t = text;
                runOnUiThread(() -> {
                    Intent send = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t);
                    try { startActivity(Intent.createChooser(send, null)); } catch (ActivityNotFoundException ignored) { }
                });
            }
            // Use events for the review prompt. Only these three fixed names are accepted.
            @JavascriptInterface public void event(String name) {
                if ("ready".equals(name)) runOnUiThread(MainActivity.this::reportFullyDrawn);
                else if ("copy".equals(name) || "share".equals(name)) {
                    WizReview.event(getApplicationContext(), name);
                    runOnUiThread(() -> { if (web != null) web.postDelayed(MainActivity.this::maybeAskReview, 600); });   // ~600 ms after the success
                }
            }
            // Opens this app's own Play listing. Takes nothing from the page.
            @JavascriptInterface public void openListing() { runOnUiThread(MainActivity.this::openListingNow); }
            // Privacy options (UMP); the SDK-free build has none, so this does nothing.
            @JavascriptInterface public void privacyOptions() { runOnUiThread(() -> WizAds.showPrivacyOptions(MainActivity.this)); }
        }, "WizAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
            @Override public void onPageFinished(WebView v, String url) {
                pageReady = true;
                syncMotion();
                pushAdsState();
                web.post(() -> web.postDelayed(MainActivity.this::startExtras, 250));   // after the first frame
            }
        });
        web.loadUrl("file:///android_asset/index.html");
    }

    // Everything that is not the WebView starts after the first frame (cold-start budget).
    private void startExtras() {
        if (extrasStarted || isFinishing() || isDestroyed()) return;
        extrasStarted = true;
        // Ads-ready but ad-SDK-free (wiz-ads 0.3 --no-sdk): switched off, no units, no app ID.
        WizAds.install(getApplicationContext(), new AdsConfig(false,
                new AdsConfig.AdUnits("", null), new AdsConfig.AdCaps(),
                Collections.<String>emptySet(), Collections.singleton(SCREEN),
                "", BuildConfig.DEBUG, 0, null));

        WizAds.setListener(() -> runOnUiThread(() -> { pushAdsState(); maybeLoadBanner(); }));
        update = new WizUpdate(this, new WizUpdate.Host() {
            @Override public UpdatePalette palette() {
                return dark
                        ? new UpdatePalette(0xFF10211F, 0xFF22403A, 0xFFECF5F1, 0xFF9DB3AA, 0xFFFFB300, 0xFF1A1200, 22)
                        : new UpdatePalette(0xFFFFFFFF, 0xFFD6E3DD, 0xFF0F1A17, 0xFF4D5F58, 0xFFE0A000, 0xFF1A1200, 22);
            }
            @Override public boolean mayPromptNow() { return imeBottom == 0 && !viewOpen; }   // home only: not while typing or in History / Settings
            @Override public String appName() { return getString(R.string.app_name); }
            @Override public String restartNote() { return null; }
            @Override public int barBottomOffsetPx() {
                return adContainer != null && adContainer.getVisibility() == View.VISIBLE ? adContainer.getHeight() : 0;
            }
        }, BuildConfig.DEBUG);
        update.onResume();   // the activity is already resumed by now
        maybeLoadBanner();
    }

    private void maybeAskReview() {
        if (viewOpen) return;   // never over Settings / History
        WizReview.maybeAsk(this, REVIEW_MIN_EVENTS, REVIEW_MIN_DAYS, WizUpdate.wasShownThisProcess(), BuildConfig.DEBUG);
    }

    private void readView(Intent i) {
        String v = i == null ? null : i.getStringExtra("wiz_view");
        pendingView = "history".equals(v) || "new".equals(v) ? v : null;
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        readView(intent);
        if (pendingView != null && web != null && pageReady) {
            String v = pendingView; pendingView = null;
            web.evaluateJavascript("window.__wizOpen&&window.__wizOpen('" + v + "')", null);
        }
    }

    private void view(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (ActivityNotFoundException ignored) { }
    }

    private void openPlay(String pkg) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg))); }
        catch (ActivityNotFoundException e) { view("https://play.google.com/store/apps/details?id=" + pkg); }
    }

    private void shareCsv(String name, String csv) {
        if (name == null || csv == null || csv.length() > 2_000_000 || !name.matches("[A-Za-z0-9._-]{1,64}\\.csv")) return;
        try {
            File dir = new File(getCacheDir(), "exports");
            if (!dir.isDirectory() && !dir.mkdirs()) return;
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) //noinspection ResultOfMethodCallIgnored
                f.delete();
            File f = new File(dir, name);
            try (FileOutputStream o = new FileOutputStream(f)) { o.write(csv.getBytes(StandardCharsets.UTF_8)); }
            Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
            Intent send = new Intent(Intent.ACTION_SEND).setType("text/csv").putExtra(Intent.EXTRA_STREAM, uri)
                    .putExtra(Intent.EXTRA_SUBJECT, name).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            send.setClipData(ClipData.newRawUri(name, uri));
            startActivity(Intent.createChooser(send, getString(R.string.share_csv_title)));
        } catch (Exception ignored) { }
    }

    // Mail draft with the app version, Android version and device model only (no IDs, no logs). No mail app: copy the address.
    private boolean sendFeedback() {
        String body = getString(R.string.feedback_body, BuildConfig.VERSION_NAME + " (" + BuildConfig.VERSION_CODE + ")",
                android.os.Build.VERSION.RELEASE + " (API " + android.os.Build.VERSION.SDK_INT + ")",
                android.os.Build.MANUFACTURER + " " + android.os.Build.MODEL);
        Intent mail = new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:" + FEEDBACK_TO))
                .putExtra(Intent.EXTRA_SUBJECT, getString(R.string.feedback_subject, BuildConfig.VERSION_NAME))
                .putExtra(Intent.EXTRA_TEXT, body);
        if (getPackageManager().queryIntentActivities(mail, PackageManager.MATCH_DEFAULT_ONLY).isEmpty()) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("email", FEEDBACK_TO));
            });
            return false;
        }
        runOnUiThread(() -> {
            try { startActivity(Intent.createChooser(mail, getString(R.string.feedback_chooser))); } catch (ActivityNotFoundException ignored) { }
        });
        return true;
    }

    private void openListingNow() {
        String pkg = getPackageName();
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg)));
        } catch (ActivityNotFoundException e) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg)));
            } catch (ActivityNotFoundException ignored) { }
        }
    }

    // ---- Ads (switched off in this build: every step below returns at once) ----

    private void pushAdsState() {
        if (web == null || !pageReady) return;
        web.evaluateJavascript("window.__wizAds && window.__wizAds({enabled:" + WizAds.isEnabled()
                + ",privacyRequired:" + WizAds.privacyOptionsRequired() + "})", null);
    }

    private void maybeLoadBanner() {
        if (!WizAds.isEnabled() || !pageReady || banner != null || isFinishing() || isDestroyed()) return;
        if (!WizAds.mayShow(AdFormat.BANNER, SCREEN)) return;
        WizAds.ensureInitialized(this, () -> {
            if (banner != null || isFinishing() || isDestroyed()) return;
            banner = new BannerHost(this);
            adContainer.addView(banner.view, new FrameLayout.LayoutParams(-1, -2));
            float density = getResources().getDisplayMetrics().density;
            int widthDp = Math.round(getResources().getDisplayMetrics().widthPixels / density);
            banner.load("", widthDp, new BannerHost.Listener() {
                @Override public void onLoaded(int heightPx) { bannerLoaded = true; syncAdVisibility(); }
                @Override public void onFailed() { bannerLoaded = false; syncAdVisibility(); }
            });
        });
    }

    private void syncAdVisibility() {
        if (adContainer == null) return;
        boolean show = bannerLoaded && imeBottom == 0 && WizAds.adsVisible();
        int v = show ? View.VISIBLE : View.GONE;
        if (adContainer.getVisibility() != v) adContainer.setVisibility(v);
    }

    // Battery Saver or system animations off: the page shows a still frame instead of looping motion.
    private final BroadcastReceiver powerReceiver = new BroadcastReceiver() {
        @Override public void onReceive(Context c, Intent i) { syncMotion(); }
    };

    private void syncMotion() {
        if (web == null) return;
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        boolean still = (pm != null && pm.isPowerSaveMode()) || !ValueAnimator.areAnimatorsEnabled();
        web.evaluateJavascript("window.__wizMotion && window.__wizMotion(" + still + ")", null);
    }

    @Override protected void onStart() {
        super.onStart();
        WizAds.onActivityStart(this);
    }

    @Override protected void onResume() {
        super.onResume();
        if (web != null) { web.onResume(); web.resumeTimers(); }
        if (feelEngine != null) feelEngine.warm();
        if (update != null) update.onResume();
        IntentFilter f = new IntentFilter(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED);
        if (android.os.Build.VERSION.SDK_INT >= 33) registerReceiver(powerReceiver, f, Context.RECEIVER_NOT_EXPORTED);
        else registerReceiver(powerReceiver, f);
        syncMotion();
    }

    // Nothing runs while the app is in the background. pauseTimers() also pauses the ad's WebView.
    @Override protected void onPause() {
        try { unregisterReceiver(powerReceiver); } catch (IllegalArgumentException ignored) {}
        if (update != null) update.onPause();
        if (web != null) { web.onPause(); web.pauseTimers(); }
        super.onPause();
    }

    @Override protected void onStop() {
        if (feelEngine != null) feelEngine.release();   // nothing stays loaded in the background
        WizAds.onActivityStop();
        super.onStop();
    }

    private void applyTheme(Configuration c) {
        applyColors((c.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES);
    }

    private void applyColors(boolean dark) {
        if (web == null) return;
        this.dark = dark;
        int bg = dark ? Color.parseColor("#0B1A17") : Color.parseColor("#F3F7F5");
        web.setBackgroundColor(bg);
        if (adContainer != null) adContainer.setBackgroundColor(bg);
        getWindow().getDecorView().setBackgroundColor(bg);
        // Transparent bars; icon colour (light icons on dark, dark icons on light) follows the page theme.
        SystemBarStyle style = dark ? SystemBarStyle.dark(Color.TRANSPARENT)
                : SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT);
        EdgeToEdge.enable(this, style, style);
    }

    @Override public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        applyTheme(c);
        if (web != null) web.evaluateJavascript("window.__wizSyncBars && window.__wizSyncBars()", null);
    }

    @Override protected void onDestroy() {
        WizAds.setListener(null);
        if (update != null) update.onDestroy();
        if (banner != null) { banner.destroy(); banner = null; }
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
