package com.wizlabs.ads;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertEquals;

import org.junit.Test;

/** Ads-ready but ad-SDK-free (house rule 7): the 0.3 --no-sdk copy is in place and nothing can show. */
public class AdsSdkFreeTest {
    @Test public void sdkIsNotLinked() { assertFalse(WizAds.WIZ_ADS_SDK_LINKED); }
    @Test public void versionIs03() { assertEquals("0.3", WizAds.WIZ_ADS_VERSION); }
}
