import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const appSource = readFileSync(resolve(root, "src", "App.jsx"), "utf8");
const htmlSource = readFileSync(resolve(root, "index.html"), "utf8");

test("uses the company logo asset in header, footer and favicon", () => {
  const logoPath = "/assets/brand/zheyue-logo.png";

  assert.ok(existsSync(resolve(root, "public", "assets", "brand", "zheyue-logo.png")));
  assert.match(appSource, /className="brand-logo"/);
  assert.match(appSource, /className="footer-logo"/);
  assert.match(appSource, new RegExp(logoPath));
  assert.match(htmlSource, new RegExp(`<link rel="icon"[^>]+href="${logoPath}"`));
});

test("social links are centralized and rendered as external icon buttons", async () => {
  const { socialLinks, socialLinkItems } = await import("../src/social-links.js");
  const expectedKeys = ["linkedinCompany", "linkedinFounder", "facebook", "instagram", "youtube"];

  assert.deepEqual(Object.keys(socialLinks), expectedKeys);
  for (const key of expectedKeys) {
    assert.match(socialLinks[key], /^https:\/\//);
  }

  assert.equal(socialLinkItems.length, expectedKeys.length);
  assert.match(appSource, /from "\.\/social-links\.js"/);
  assert.match(appSource, /className="social-icon"/);
  assert.match(appSource, /target="_blank"/);
  assert.match(appSource, /rel="noreferrer"/);
});
