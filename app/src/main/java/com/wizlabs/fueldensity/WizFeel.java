package com.wizlabs.fueldensity;

import android.content.Context;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.SoundPool;
import android.os.Build;
import android.os.SystemClock;
import android.view.HapticFeedbackConstants;
import android.view.View;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

/**
 * Wiz sounds + haptics for the WebView app (WIZAPPS_PLAN §8). The page calls {@code WizAndroid.feel(slot)};
 * this class decides: Sounds switch (default OFF, pro app), Vibration switch (default ON), ringer mode,
 * cooldowns (same sound 120 ms, mascot 600 ms), pitch 0.94-1.06, volume 0.35 UI / 0.5 mascot + success.
 * Haptics use View haptic constants on the impact frame: they follow the system touch-feedback setting and
 * need no VIBRATE permission (Composition primitives would). SoundPool maxStreams 3, loaded on first use,
 * released in onStop.
 */
final class WizFeel {
    private static final String PREFS = "wiz_feel";
    private static final String[] VOICES = {"mascot_voice_1", "mascot_voice_2", "mascot_voice_3"};
    // slots the page may ask for -> res/raw name (null = haptic only)
    private static final Map<String, String> SOUND = new HashMap<>();
    static {
        SOUND.put("tick", null);
        SOUND.put("toggle_on", "toggle_on"); SOUND.put("toggle_off", "toggle_off");
        SOUND.put("success", "success"); SOUND.put("in_range", "in_range");
        SOUND.put("error", "error"); SOUND.put("delete", "delete"); SOUND.put("pop", "pop");
        SOUND.put("mascot_tap", "voice");
        SOUND.put("mascot_happy", "mascot_happy"); SOUND.put("mascot_surprised", "mascot_surprised");
        SOUND.put("mascot_worried", "mascot_worried"); SOUND.put("mascot_sleepy", "mascot_sleepy");
        SOUND.put("mascot_signature", "mascot_signature");
    }

    private final Context app;
    private final SharedPreferences prefs;
    private final Random rnd = new Random();
    private final Map<String, Integer> ids = new HashMap<>();
    private SoundPool pool;
    private boolean sounds, vibration = true;
    private int voiceN;
    private long lastAny, lastMascot;
    private String lastSlot = "";
    private final long[] taps = new long[5];
    private int tapPos;

    WizFeel(Context ctx) {
        app = ctx.getApplicationContext();
        prefs = app.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sounds = prefs.getBoolean("sounds", false);
        vibration = prefs.getBoolean("vibration", true);
    }

    void setPrefs(boolean s, boolean v) {
        sounds = s; vibration = v;
        prefs.edit().putBoolean("sounds", s).putBoolean("vibration", v).apply();
        if (!s) release();
    }

    /** Plays the sound (if Sounds is on and the phone is not silent) and the haptic for a slot. */
    void feel(View host, String slot) {
        if (slot == null || !SOUND.containsKey(slot)) return;
        long now = SystemClock.uptimeMillis();
        boolean mascot = slot.startsWith("mascot_");
        if (slot.equals(lastSlot) && now - lastAny < 120) return;
        if (mascot && now - lastMascot < 600) return;
        lastAny = now; lastSlot = slot;
        if (mascot) lastMascot = now;
        haptic(host, slot);
        String name = SOUND.get(slot);
        if (!sounds || name == null || !ringerNormal()) return;
        if (slot.equals("mascot_tap")) {
            // Five taps inside two seconds: the dizzy sound.
            taps[tapPos++ % taps.length] = now;
            boolean dizzy = tapPos >= taps.length && now - taps[tapPos % taps.length] < 2000;
            name = dizzy ? "mascot_dizzy" : VOICES[voiceN++ % VOICES.length];
            if (dizzy) java.util.Arrays.fill(taps, 0);
        } else if (name.equals("voice")) name = VOICES[voiceN++ % VOICES.length];
        play(name, mascot || slot.equals("success") || slot.equals("in_range") ? 0.5f : 0.35f);
    }

    private boolean ringerNormal() {
        AudioManager am = (AudioManager) app.getSystemService(Context.AUDIO_SERVICE);
        return am != null && am.getRingerMode() == AudioManager.RINGER_MODE_NORMAL;
    }

    private void haptic(View v, String slot) {
        if (!vibration || v == null) return;
        int c;
        switch (slot) {
            case "success": case "in_range": c = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.CONTEXT_CLICK; break;
            case "error": case "mascot_worried": c = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.REJECT : HapticFeedbackConstants.LONG_PRESS; break;
            case "toggle_on": c = Build.VERSION.SDK_INT >= 34 ? HapticFeedbackConstants.TOGGLE_ON : HapticFeedbackConstants.CONTEXT_CLICK; break;
            case "toggle_off": c = Build.VERSION.SDK_INT >= 34 ? HapticFeedbackConstants.TOGGLE_OFF : HapticFeedbackConstants.CLOCK_TICK; break;
            case "delete": case "pop": c = HapticFeedbackConstants.CLOCK_TICK; break;
            case "mascot_signature": case "mascot_sleepy": return;   // sound only
            default: c = HapticFeedbackConstants.KEYBOARD_TAP;
        }
        v.performHapticFeedback(c);
    }

    private void play(String name, float vol) {
        ensurePool();
        Integer id = ids.get(name);
        if (id == null) return;
        float rate = 0.94f + rnd.nextFloat() * 0.12f;
        pool.play(id, vol, vol, 1, 0, rate);   // a sample still loading just stays silent this once
    }

    private void ensurePool() {
        if (pool != null) return;
        pool = new SoundPool.Builder().setMaxStreams(3)
                .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()).build();
        for (String n : new String[]{"toggle_on", "toggle_off", "success", "in_range", "error", "delete", "pop",
                "mascot_voice_1", "mascot_voice_2", "mascot_voice_3", "mascot_happy", "mascot_surprised",
                "mascot_worried", "mascot_sleepy", "mascot_dizzy", "mascot_signature"}) {
            int res = app.getResources().getIdentifier("sfx_" + n, "raw", app.getPackageName());
            if (res != 0) ids.put(n, pool.load(app, res, 1));
        }
    }

    /** Called from onStop: nothing stays loaded in the background. */
    void release() {
        if (pool != null) { pool.release(); pool = null; ids.clear(); }
    }

    /** Loads the pack as the screen comes back, so the first sound is not dropped. */
    void warm() { if (sounds) ensurePool(); }
}
