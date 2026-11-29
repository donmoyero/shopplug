// Run with:  npx tsx --test tests/legal.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { PUBLIC_PATHS, SITE_URL } from "../lib/legal";

test("every public path has a page, so the sitemap never lists a 404", () => {
  for (const p of PUBLIC_PATHS) assert.ok(existsSync(p === "/" ? "app/page.tsx" : `app${p}/page.tsx`), p);
});

test("the sitemap lists the legal pages and nothing private", () => {
  const urls = sitemap().map((e) => e.url);
  for (const p of ["/privacy", "/terms", "/cookies"]) assert.ok(urls.includes(`${SITE_URL}${p}`), p);
  assert.ok(urls.includes(SITE_URL));
  for (const u of urls) assert.ok(!/\/(admin|api|auth|login)/.test(u), u);
  assert.equal(new Set(urls).size, urls.length);
});

test("robots.txt points at the sitemap and keeps crawlers out of private routes", () => {
  const r = robots();
  assert.equal(r.sitemap, `${SITE_URL}/sitemap.xml`);
  const rule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
  for (const d of ["/admin", "/api/", "/auth/"]) assert.ok((rule.disallow as string[]).includes(d), d);
});

test("the footer links to all three legal pages", () => {
  const f = readFileSync("components/Footer.tsx", "utf8");
  for (const p of ["/privacy", "/terms", "/cookies"]) assert.ok(f.includes(`"${p}"`), p);
});
