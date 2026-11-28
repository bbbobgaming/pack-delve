package com.bbbobgaming.packdelve;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Iterator;

/**
 * Pack Delve shell: shows the game in a WebView from a fixed origin (so saves never move),
 * serving files from the downloaded update folder first, then from the copy built into the app.
 * On launch it checks GitHub Pages for a newer version.json and downloads only changed files.
 */
public class MainActivity extends Activity {
    static final String HOST = "pack-delve.app";
    static final String START = "https://" + HOST + "/index.html";
    static final String REMOTE = "https://bbbobgaming.github.io/pack-delve/";

    WebView web;
    File gameDir, newDir, oldDir;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);
        gameDir = new File(getFilesDir(), "game");
        newDir = new File(getFilesDir(), "game_new");
        oldDir = new File(getFilesDir(), "game_old");

        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/")) path = "/index.html";
                return serve(path.substring(1));
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true; // external links (credits) open in the phone's browser
            }
        });
        setContentView(web);
        immersive();
        web.loadUrl(START);
        new Thread(this::checkForUpdate).start();
    }

    void immersive() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    @Override
    public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }

    @Override
    public void onBackPressed() {
        new AlertDialog.Builder(this).setMessage("Quit Pack Delve?\nYour run is saved.")
                .setPositiveButton("Quit", (d, w) -> finish()).setNegativeButton("Stay", null).show();
    }

    /* ---------- serving game files ---------- */
    WebResourceResponse serve(String rel) {
        try {
            InputStream in = open(rel);
            if (in == null) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, null);
            return new WebResourceResponse(mime(rel), rel.endsWith(".png") ? null : "utf-8", in);
        } catch (IOException e) { return null; }
    }

    /** Downloaded update first, then the copy inside the APK. */
    InputStream open(String rel) throws IOException {
        if (rel.contains("..")) return null;
        File f = new File(gameDir, rel);
        if (f.isFile()) return new FileInputStream(f);
        try { return getAssets().open("game/" + rel); } catch (IOException e) { return null; }
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".css")) return "text/css";
        return "text/plain";
    }

    /* ---------- updater ---------- */
    void checkForUpdate() {
        try {
            JSONObject remote = new JSONObject(new String(download("version.json?t=" + System.currentTimeMillis()), "UTF-8"));
            JSONObject current = readManifest(new File(gameDir, "version.json"));
            if (current == null) current = readBundled();
            if (current != null && remote.optString("version").equals(current.optString("version"))) return;

            JSONObject bundled = readBundled();
            JSONObject rf = remote.getJSONObject("files");
            JSONObject cf = current != null ? current.optJSONObject("files") : null;
            JSONObject bf = bundled != null ? bundled.optJSONObject("files") : null;
            deleteTree(newDir);
            newDir.mkdirs();
            int downloaded = 0;
            for (Iterator<String> it = rf.keys(); it.hasNext(); ) {
                String rel = it.next();
                String sha = rf.getJSONObject(rel).getString("sha");
                if (bf != null && bf.has(rel) && sha.equals(bf.getJSONObject(rel).optString("sha"))) continue; // same as built-in copy
                File have = new File(gameDir, rel), out = new File(newDir, rel);
                out.getParentFile().mkdirs();
                if (have.isFile() && cf != null && cf.has(rel) && sha.equals(cf.getJSONObject(rel).optString("sha"))) {
                    copy(new FileInputStream(have), out); // already downloaded earlier
                    continue;
                }
                byte[] data = download(rel);
                if (!sha.equals(sha16(data))) throw new IOException("bad download: " + rel);
                write(data, out);
                downloaded++;
            }
            write(remote.toString().getBytes("UTF-8"), new File(newDir, "version.json"));
            // swap folders: game_new becomes game
            deleteTree(oldDir);
            if (gameDir.exists() && !gameDir.renameTo(oldDir)) throw new IOException("swap failed");
            if (!newDir.renameTo(gameDir)) { oldDir.renameTo(gameDir); throw new IOException("swap failed"); }
            deleteTree(oldDir);
            if (downloaded > 0) runOnUiThread(this::askRestart);
        } catch (Exception e) {
            deleteTree(newDir); // offline or failed: keep playing the version we have
        }
    }

    void askRestart() {
        if (isFinishing()) return;
        new AlertDialog.Builder(this).setTitle("Update ready")
                .setMessage("A new version of Pack Delve was downloaded.\nRestart now? (Your run is saved.)")
                .setPositiveButton("Restart", (d, w) -> web.loadUrl(START))
                .setNegativeButton("Later", null).show();
    }

    JSONObject readBundled() {
        try (InputStream in = getAssets().open("game/version.json")) { return new JSONObject(new String(readAll(in), "UTF-8")); }
        catch (Exception e) { return null; }
    }

    static JSONObject readManifest(File f) {
        if (!f.isFile()) return null;
        try (InputStream in = new FileInputStream(f)) { return new JSONObject(new String(readAll(in), "UTF-8")); }
        catch (Exception e) { return null; }
    }

    static byte[] download(String rel) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(REMOTE + rel.replace(" ", "%20")).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(20000);
        c.setUseCaches(false);
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode() + " " + rel);
            try (InputStream in = c.getInputStream()) { return readAll(in); }
        } finally { c.disconnect(); }
    }

    static String sha16(byte[] d) throws Exception {
        byte[] h = MessageDigest.getInstance("SHA-256").digest(d);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 8; i++) sb.append(String.format("%02x", h[i]));
        return sb.toString();
    }

    static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
        return o.toByteArray();
    }

    static void write(byte[] d, File f) throws IOException {
        try (OutputStream o = new FileOutputStream(f)) { o.write(d); }
    }

    static void copy(InputStream in, File f) throws IOException {
        try (InputStream i = in) { write(readAll(i), f); }
    }

    static void deleteTree(File f) {
        if (f == null || !f.exists()) return;
        File[] k = f.listFiles();
        if (k != null) for (File c : k) deleteTree(c);
        f.delete();
    }
}
