#!/usr/bin/env node
/**
 * postbuild.mjs
 *
 * Copies the static assets from .output/public into dist/ and captures the
 * full pre-rendered HTML from the Nitro SSR server into dist/index.html so that
 * static hosting platforms (like InviteStory publisher) can serve the full site.
 */

import { cp, mkdir, rm, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPublic = path.join(__dirname, ".output", "public");
const serverEntry = path.join(__dirname, ".output", "server", "index.mjs");
const dist = path.join(__dirname, "dist");

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, maxAttempts = 15, interval = 300) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return await res.text();
      }
    } catch {
      // Server not ready yet
    }
    await sleep(interval);
  }
  return null;
}

async function main() {
  console.log("▶ Running postbuild...");

  // 1. Clean and recreate dist/ folder
  if (existsSync(dist)) {
    await rm(dist, { recursive: true, force: true });
  }
  await mkdir(dist, { recursive: true });

  // 2. Copy all static assets from .output/public → dist/
  if (existsSync(outputPublic)) {
    await cp(outputPublic, dist, { recursive: true });
    console.log("✓ Copied .output/public → dist/");
  } else {
    console.error("✗ .output/public not found — did you run `npm run build` first?");
    process.exit(1);
  }

  // 3. Capture SSR rendered HTML from Nitro server
  let html = null;
  const PORT = "39148";

  if (existsSync(serverEntry)) {
    console.log(`▶ Starting temporary SSR server on port ${PORT}...`);
    const serverProc = spawn("node", [serverEntry], {
      env: { ...process.env, PORT, NODE_ENV: "production" },
      stdio: "pipe",
    });

    try {
      html = await fetchWithRetry(`http://127.0.0.1:${PORT}/`);
      if (html) {
        console.log(`✓ Pre-rendered full SSR HTML captured (${html.length} bytes)`);
      }
    } catch (err) {
      console.warn("⚠ Failed to fetch from SSR server:", err.message);
    } finally {
      serverProc.kill("SIGTERM");
      // Safety kill
      setTimeout(() => {
        try {
          serverProc.kill("SIGKILL");
        } catch {
          // ignore
        }
      }, 500);
    }
  }

  // 4. Fallback if SSR capture failed
  if (!html) {
    console.warn("⚠ Fallback: generating static HTML shell...");
    const { readdir } = await import("node:fs/promises");
    const assets = await readdir(path.join(dist, "assets"));
    const jsFile = assets.find((f) => f.startsWith("index") && f.endsWith(".js")) ?? "";
    const routesFile = assets.find((f) => f.startsWith("routes") && f.endsWith(".js")) ?? "";
    const cssFile = assets.find((f) => f.endsWith(".css")) ?? "";

    html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Kishan &amp; Nidhi (Shona) &#8212; Royal Wedding Invitation</title>
  <meta name="description" content="Digital Wedding Invitation for Kishan &amp; Nidhi (Shona), 9-10-11 December 2026 in Ahmedabad." />
  <meta property="og:title" content="Kishan &amp; Nidhi &#8212; Wedding Invitation" />
  <meta property="og:description" content="You are cordially invited to celebrate the wedding of Kishan &amp; Nidhi, 9-10-11 December 2026 in Ahmedabad." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Great+Vibes&family=Marcellus&display=swap" />
  ${cssFile ? `<link rel="stylesheet" href="/assets/${cssFile}" />` : ""}
</head>
<body>
  <div id="root"></div>
  ${routesFile ? `<script type="module" src="/assets/${routesFile}"></script>` : ""}
  ${jsFile ? `<script type="module" src="/assets/${jsFile}"></script>` : ""}
</body>
</html>`;
  }

  // 5. Write dist/index.html
  await writeFile(path.join(dist, "index.html"), html, "utf8");
  console.log("✓ dist/index.html successfully written!");
  console.log("✓ dist/ is ready for static deployment / InviteStory publisher.");
  process.exit(0);
}

main().catch((err) => {
  console.error("postbuild failed:", err);
  process.exit(1);
});
