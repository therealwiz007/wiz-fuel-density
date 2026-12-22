package com.wizlabs.fueldensity;

import android.app.Activity;
import android.os.Build;
import android.view.Window;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

/**
 * Wiz edge-to-edge helper (Java twin of WizEdgeToEdge.kt in Wiz-PDF-Master).
 * Replaces androidx.activity's EdgeToEdge.enable(), whose callers Play lists as deprecated for Android 15.
 * API 35+: targetSdk 36 already enforces edge-to-edge; only the icon colours are set.
 * API 26-34: content is laid out behind the bars; the system keeps its own bar background and the screens pad
 * themselves with WindowInsets.
 */
final class WizEdgeToEdge {
    private WizEdgeToEdge() { }

    static void apply(Activity activity, boolean darkTheme) {
        Window window = activity.getWindow();
        WindowCompat.setDecorFitsSystemWindows(window, false);
        WindowInsetsControllerCompat ctl = new WindowInsetsControllerCompat(window, window.getDecorView());
        if (Build.VERSION.SDK_INT >= 35) {
            ctl.setAppearanceLightStatusBars(!darkTheme);
            ctl.setAppearanceLightNavigationBars(!darkTheme);
        } else {
            // The system theme still paints the bar background (dark), so keep light icons.
            ctl.setAppearanceLightStatusBars(false);
            ctl.setAppearanceLightNavigationBars(false);
        }
        if (Build.VERSION.SDK_INT >= 29) window.setNavigationBarContrastEnforced(false);
    }
}
