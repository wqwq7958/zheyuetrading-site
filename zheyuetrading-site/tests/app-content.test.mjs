import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const app = fs.readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const sections = fs.readFileSync(new URL("../src/components/SiteSections.jsx", import.meta.url), "utf8");

test("uses the approved global trading positioning", () => {
  assert.match(sections, /GLOBAL TRADING & SOURCING COMPANY/);
  assert.match(sections, /Outdoor living/);
  assert.match(sections, /sourced with purpose/);
  assert.match(sections, /Established in 2015/);
});

test("promotes outdoor furniture and the design team", () => {
  assert.match(sections, /outdoor-hero\.webp/);
  assert.match(sections, /DESIGN & DEVELOPMENT/);
  assert.match(sections, /From idea to/);
  assert.match(sections, /production-ready brief/);
  assert.doesNotMatch(sections, /pipe production/i);
});

test("keeps page state in App and composes focused sections", () => {
  assert.match(app, /selectedProduct/);
  assert.match(app, /<ProductGrid/);
  assert.match(app, /<DesignSupport/);
  assert.match(app, /<InquiryForm/);
});
