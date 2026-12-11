package com.wizlabs.fueldensity;

import static org.junit.Assert.assertEquals;

import java.io.File;
import java.util.concurrent.TimeUnit;

import org.junit.Assume;
import org.junit.Test;

/** Runs the node tests for the page logic (product boundaries, Flo's brain, history + CSV, settings + Hindi) when node is installed. */
public class JsTests {
    private static String node() {
        for (String c : new String[]{"/usr/local/bin/node", "/opt/homebrew/bin/node", "/usr/bin/node", "node"}) {
            try {
                Process p = new ProcessBuilder(c, "--version").redirectErrorStream(true).start();
                if (p.waitFor(10, TimeUnit.SECONDS) && p.exitValue() == 0) return c;
            } catch (Exception ignored) { }
        }
        return null;
    }

    private static void run(String file) throws Exception {
        String node = node();
        Assume.assumeTrue("node not installed: JS tests skipped", node != null);
        Process p = new ProcessBuilder(node, new File("src/test/js", file).getPath()).redirectErrorStream(true).start();
        String out = new String(p.getInputStream().readAllBytes());
        assertEquals(out, 0, p.waitFor());
    }

    @Test public void goldenAndProductBoundaries() throws Exception { run("golden.test.js"); }
    @Test public void floBrain() throws Exception { run("flo-brain.test.js"); }
    @Test public void historyAndCsv() throws Exception { run("history.test.js"); }
    @Test public void prefsAndHindi() throws Exception { run("prefs.test.js"); }
}
