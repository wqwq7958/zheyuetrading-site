import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMailto,
  buildWhatsAppUrl,
  createInitialInquiry,
  validateInquiry,
} from "../src/inquiry.js";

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

test("creates a complete inquiry model with an optional product", () => {
  assert.deepEqual(createInitialInquiry("Furniture"), {
    name: "",
    company: "",
    email: "",
    product: "Furniture",
    quantity: "",
    market: "",
    message: "",
  });
});

test("includes company and destination market in the prepared email", () => {
  const url = decodeURIComponent(buildMailto({
    name: "Alex",
    company: "Northstar Imports",
    email: "alex@example.com",
    product: "Furniture",
    quantity: "1 container",
    market: "USA",
    message: "Please share options.",
  }));

  assert.match(url, /Company: Northstar Imports/);
  assert.match(url, /Destination market: USA/);
});
