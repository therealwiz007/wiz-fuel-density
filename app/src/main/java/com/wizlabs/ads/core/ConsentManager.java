package com.wizlabs.ads.core;

import android.app.Activity;

import com.wizlabs.ads.AdsConfig;

/** SDK-free stub (0.3, --no-sdk): no UMP, no consent form. Callbacks run at once. */
public final class ConsentManager {
    public boolean canRequestAds() { return false; }
    public boolean privacyOptionsRequired() { return false; }

    public void gather(final Activity activity, AdsConfig config, final Runnable onDone) {
        if (onDone != null) onDone.run();
    }

    public void showPrivacyOptions(final Activity activity, AdsConfig config, final Runnable onClosed) {
        if (onClosed != null) onClosed.run();
    }
}
