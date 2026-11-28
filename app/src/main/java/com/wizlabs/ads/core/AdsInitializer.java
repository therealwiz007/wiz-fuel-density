package com.wizlabs.ads.core;

import android.content.Context;

import com.wizlabs.ads.AdsConfig;

/** SDK-free stub (0.3, --no-sdk): same public API as the real AdsInitializer, does nothing. */
public final class AdsInitializer {
    private AdsInitializer() {}

    public static boolean isReady() { return false; }

    public static void ensure(Context context, AdsConfig config, boolean canRequestAds, final Runnable onReady) { }
}
