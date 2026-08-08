import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { dirname, join, normalize } from "node:path";
import test from "node:test";

const requiredFiles = [
  "index.html",
  "404.html",
  "poppet/index.html",
  "poppet/join.html",
  "poppet/privacy.html",
  "assets/styles.css",
  "assets/mvp.css",
  "assets/join-form.js",
  "functions/api/join.js",
  "_redirects",
];

test("required routes and assets exist", async () => {
  await Promise.all(requiredFiles.map((path) => access(path)));
});

test("local HTML references resolve", async () => {
  const htmlFiles = requiredFiles.filter((path) => path.endsWith(".html"));
  const missing = [];

  for (const htmlFile of htmlFiles) {
    const html = await readFile(htmlFile, "utf8");
    const references = [...html.matchAll(/(?:href|src)=["']([^"'#?]+)["']/g)].map((match) => match[1]);

    for (const reference of references) {
      if (/^(?:https?:|mailto:|tel:|data:)/.test(reference)) continue;
      const rooted = reference.startsWith("/");
      const clean = reference.replace(/^\//, "").replace(/\/$/, "/index.html");
      const candidate = clean || "index.html";
      try {
        await access(normalize(rooted ? candidate : join(dirname(htmlFile), candidate)));
      } catch {
        missing.push(`${htmlFile}: ${reference}`);
      }
    }
  }

  assert.deepEqual(missing, []);
});

test("join form has required consent and submit wiring", async () => {
  const html = await readFile("poppet/join.html", "utf8");
  assert.match(html, /<form\b/i);
  assert.match(html, /(?:action=["']\/api\/join["']|join-form\.js)/i);
  assert.match(html, /type=["']checkbox["']/i);
  assert.match(html, /privacy/i);
  assert.match(html, /name=["']sitges_readiness["']/i);
  assert.match(html, /name=["']weekend_budget["']/i);
  assert.match(html, /name=["']confidence_needs["']/i);
});

test("private validation routes stay out of search indexes", async () => {
  for (const path of ["poppet/index.html", "poppet/join.html", "poppet/privacy.html", "poppet/trips/sitges-2026.html"]) {
    const html = await readFile(path, "utf8");
    assert.match(html, /<meta\s+name=["']robots["']\s+content=["']noindex, nofollow["']>/i);
  }
});

test("public launch routes remain redirected to the holding page", async () => {
  const redirects = await readFile("_redirects", "utf8");
  for (const route of ["/join", "/privacy.html", "/trips/*"]) {
    assert.match(redirects, new RegExp(`^${route.replace("*", "\\*")}\\s+/\\s+302$`, "m"));
  }
});
