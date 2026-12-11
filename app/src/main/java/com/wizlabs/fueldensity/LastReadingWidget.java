package com.wizlabs.fueldensity;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.text.DateFormat;
import java.util.Date;

/** Home-screen widget "Last reading": fuel, density at 15 C, time. Tap opens the app. Data stays on the device. */
public class LastReadingWidget extends AppWidgetProvider {
    static final String PREFS = "wiz_last";

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) m.updateAppWidget(id, views(c));
    }

    /** Stores the reading sent by the page (fixed fields only) and refreshes every widget. */
    static void save(Context c, String json) {
        try {
            JSONObject o = new JSONObject(json);
            String fuel = o.optString("fuel", "");
            if (!fuel.equals("MS") && !fuel.equals("HSD")) fuel = "";
            c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                    .putString("fuel", fuel)
                    .putString("d15", clip(o.optString("d15", ""), 8))
                    .putString("obs", clip(o.optString("obs", ""), 6))
                    .putString("temp", clip(o.optString("temp", ""), 8))
                    .putLong("at", o.optLong("at", System.currentTimeMillis())).apply();
        } catch (Exception ignored) { return; }
        refresh(c);
    }

    private static String clip(String s, int n) { return s.length() > n ? s.substring(0, n) : s; }

    static void refresh(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, LastReadingWidget.class));
        if (ids == null || ids.length == 0) return;
        for (int id : ids) m.updateAppWidget(id, views(c));
    }

    private static RemoteViews views(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_last);
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String d15 = p.getString("d15", "");
        if (d15.isEmpty()) {
            v.setTextViewText(R.id.w_fuel, c.getString(R.string.app_name));
            v.setTextViewText(R.id.w_value, c.getString(R.string.widget_empty));
            v.setTextViewText(R.id.w_sub, c.getString(R.string.widget_empty_sub));
            v.setTextViewTextSize(R.id.w_value, android.util.TypedValue.COMPLEX_UNIT_SP, 16);
        } else {
            String fuel = p.getString("fuel", "");
            String f = fuel.equals("MS") ? c.getString(R.string.fuel_ms) : fuel.equals("HSD") ? c.getString(R.string.fuel_hsd) : c.getString(R.string.app_name);
            v.setTextViewText(R.id.w_fuel, f);
            v.setTextViewText(R.id.w_value, d15 + " kg/m³");
            String t = DateFormat.getTimeInstance(DateFormat.SHORT).format(new Date(p.getLong("at", 0)));
            v.setTextViewText(R.id.w_sub, "@15 °C · " + p.getString("obs", "") + " @ " + p.getString("temp", "") + " °C · " + t);
            v.setTextViewTextSize(R.id.w_value, android.util.TypedValue.COMPLEX_UNIT_SP, 26);
        }
        Intent open = new Intent(c, MainActivity.class).setAction(Intent.ACTION_MAIN)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        v.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        return v;
    }
}
