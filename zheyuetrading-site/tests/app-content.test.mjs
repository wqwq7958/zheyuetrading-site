import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const app = fs.readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const sections = fs.readFileSync(new URL("../src/components/SiteSections.jsx", import.meta.url), "utf8");

test("uses the approved global trading positioning", () => {
  assert.match(sections, /GLOBAL TRADING & SOURCING COMPANY/);
  assert.match(sections, /Sourcing Made Clear/);
  assert.match(sections, /Established in 2015/);
});

test("keeps page state in App and composes focused sections", () => {
  assert.match(app, /selectedProduct/);
  assert.match(app, /<ProductGrid/);
  assert.match(app, /<InquiryForm/);
});
