package com.wizlabs.ads.core;

import android.app.Activity;
import android.widget.FrameLayout;

/** SDK-free stub (0.3, --no-sdk): the view stays empty (zero height); load never succeeds. */
public final class BannerHost {
    public interface Listener { void onLoaded(int heightPx); void onFailed(); }

    public final FrameLayout view;

    public BannerHost(Activity activity) { this.view = new FrameLayout(activity); }

    public void load(String unitId, int widthDp, final Listener l) { if (l != null) l.onFailed(); }

    public void destroy() { view.removeAllViews(); }
}
