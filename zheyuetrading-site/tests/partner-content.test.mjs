import test from "node:test";
import assert from "node:assert/strict";
import { partnerVisits } from "../src/partner-content.js";

test("partner visit gallery has unique, accessible entries", () => {
  assert.ok(partnerVisits.length >= 6);
  assert.equal(new Set(partnerVisits.map((item) => item.id)).size, partnerVisits.length);
  for (const item of partnerVisits) {
    assert.match(item.image, /^\/assets\/partners\/.+\.webp$/);
    assert.ok(item.alt.length > 12);
    assert.ok(item.caption.length > 8);
  }
});
