import test from "node:test";
import assert from "node:assert/strict";
import { buildMailto, buildWhatsAppUrl, validateInquiry } from "../src/inquiry.js";

test("requires name, email and message", () => {
  assert.deepEqual(validateInquiry({ name: "", email: "", product: "", quantity: "", message: "" }), {
    name: "Please enter your name.",
    email: "Please enter your email.",
    message: "Please describe what you need.",
  });
});

test("builds verified inquiry links", () => {
  const values = { name: "Alex", email: "alex@example.com", product: "Artificial Grass", quantity: "500 sqm", message: "Please quote." };
  assert.match(decodeURIComponent(buildMailto(values)), /leona821129@vip\.163\.com/);
  assert.match(buildWhatsAppUrl("Artificial Grass"), /8615888792022/);
});
