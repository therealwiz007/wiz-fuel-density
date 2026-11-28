package com.wizlabs.fueldensity;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.junit.Assume;
import org.junit.BeforeClass;
import org.junit.Test;

/**
 * Golden test: 40 (density, temperature) pairs captured from the 1.7 page must give identical results.
 * The Java lookup below is a test-only port of assets/js/density.js reading the same data file.
 */
public class DensityTableTest {
    private static double[][] rows;
    private static final File ASSETS = new File("src/main/assets/js");

    @BeforeClass public static void load() throws Exception {
        String js = new String(Files.readAllBytes(new File(ASSETS, "density-data.js").toPath()), StandardCharsets.UTF_8);
        Matcher m = Pattern.compile("WIZ_RAW = \"([^\"]*)\"").matcher(js);
        assertTrue(m.find());
        String[] rs = m.group(1).split(";");
        rows = new double[rs.length][];
        for (int i = 0; i < rs.length; i++) {
            String[] c = rs[i].split(",");
            rows[i] = new double[c.length];
            for (int j = 0; j < c.length; j++) rows[i][j] = Double.parseDouble(c[j]);
        }
    }

    private static double[] cell(int di, int ti) {
        double v = rows[di][ti];
        if (v < 0) return null;
        return v >= 100000 ? new double[]{(v - 100000) / 10, 1} : new double[]{v / 10, 0};
    }

    /** returns {value, star} or null when the table has no value. */
    static double[] lookup(double T, double d) {
        double x = (T + 10) * 4, y = d - 710;
        int i0 = Math.min((int) Math.floor(x + 1e-9), 360), j0 = Math.min((int) Math.floor(y + 1e-9), 130);
        double fx = x - i0 < 1e-9 ? 0 : x - i0, fy = y - j0 < 1e-9 ? 0 : y - j0;
        int i1 = fx != 0 ? i0 + 1 : i0, j1 = fy != 0 ? j0 + 1 : j0;
        double[][] c = {cell(j0, i0), cell(j0, i1), cell(j1, i0), cell(j1, i1)};
        for (double[] k : c) if (k == null) return null;
        double top = c[0][0] + (c[1][0] - c[0][0]) * fx;
        double bot = c[2][0] + (c[3][0] - c[2][0]) * fx;
        boolean star = c[0][1] + c[1][1] + c[2][1] + c[3][1] > 0;
        return new double[]{top + (bot - top) * fy, star ? 1 : 0};
    }

    @Test public void golden40Identical() throws Exception {
        String json = new String(Files.readAllBytes(new File("src/test/resources/golden.json").toPath()), StandardCharsets.UTF_8);
        Matcher m = Pattern.compile("\\{([^}]*)\\}").matcher(json);
        int n = 0;
        while (m.find()) {
            String o = m.group(1);
            double d = num(o, "d"), T = num(o, "T");
            double[] r = lookup(T, d);
            if (o.contains("\"missing\"")) { assertEquals("missing " + d + "/" + T, null, r); }
            else {
                double shown = Math.round(r[0] * 10 + 1e-9) / 10.0;
                assertEquals(d + "/" + T, num(o, "shown"), shown, 1e-9);
                assertEquals("star " + d + "/" + T, o.contains("\"star\": true"), r[1] == 1);
            }
            n++;
        }
        assertEquals(40, n);
    }

    @Test public void tableShape() {
        assertEquals(131, rows.length);
        assertEquals(361, rows[0].length);
    }

    private static double num(String o, String key) {
        Matcher m = Pattern.compile("\"" + key + "\": (-?[0-9.]+)").matcher(o);
        assertTrue(key, m.find());
        return Double.parseDouble(m.group(1));
    }
}
