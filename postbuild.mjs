#!/usr/bin/env node
/**
 * postbuild.mjs
 *
 * Copies the static assets from .output/public into dist/ and generates a
 * minimal index.html shell so the InviteStory publisher can find the output.
 *
 * Run after `vite build`:
 *   node postbuild.mjs
 */

import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPublic = path.join(__dirname, ".output", "public");
const dist = path.join(__dirname, "dist");

async function main() {
  // 1. Create dist/ folder
  await mkdir(dist, { recursive: true });

  // 2. Copy all static assets from .output/public → dist/
  if (existsSync(outputPublic)) {
    await cp(outputPublic, dist, { recursive: true });
    console.log("✓ Copied .output/public → dist/");
  } else {
    console.error("✗ .output/public not found — did you run `npm run build` first?");
    process.exit(1);
  }

  // 3. Try to get the SSR-rendered HTML by calling the built server
  //    We spawn the nitro server, hit it, grab the HTML, then kill it.
  let html = null;
  try {
    const serverEntry = path.join(__dirname, ".output", "server", "index.mjs");
    if (existsSync(serverEntry)) {
      // Dynamically import the nitro handler (it exports a fetch-compatible handler)
      // On Windows we must use a file:// URL for dynamic import
      const serverUrl = new URL(`file:///${serverEntry.replace(/\\/g, "/")}`).href;
      const { handler } = await import(serverUrl);
      if (handler) {
        const req = new Request("http://localhost/", { method: "GET", headers: { host: "localhost" } });
        const res = await handler(req);
        if (res && res.ok) {
          html = await res.text();
          console.log("✓ SSR-rendered index.html obtained from nitro handler");
        }
      }
    }
  } catch (err) {
    console.warn("⚠ Could not get SSR HTML from nitro handler:", err.message);
  }

  // 4. Fallback: generate a minimal but complete HTML shell
  if (!html) {
    // Find the hashed JS/CSS filenames from dist/assets/
    const { readdir } = await import("node:fs/promises");
    const assets = await readdir(path.join(dist, "assets"));
    const jsFile = assets.find((f) => f.startsWith("index") && f.endsWith(".js")) ??
                   assets.find((f) => f.endsWith(".js")) ?? "";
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
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Marcellus&family=Noto+Serif+Gujarati:wght@400;600;700&display=swap" />
  ${cssFile ? `<link rel="stylesheet" href="/assets/${cssFile}" />` : ""}
</head>
<body>
  <div id="root"></div>
  ${routesFile ? `<script type="module" src="/assets/${routesFile}"></script>` : ""}
  ${jsFile ? `<script type="module" src="/assets/${jsFile}"></script>` : ""}
</body>
</html>`;
    console.log("✓ Generated static index.html shell (SSR fallback)");
  }

  // 5. Write index.html
  await writeFile(path.join(dist, "index.html"), html, "utf8");
  console.log("✓ dist/index.html written");
  console.log("✓ dist/ is ready for the InviteStory publisher.");
}

main().catch((err) => {
  console.error("postbuild failed:", err);
  process.exit(1);
});
