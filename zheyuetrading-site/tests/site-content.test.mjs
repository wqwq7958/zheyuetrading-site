import test from "node:test";
import assert from "node:assert/strict";
import {
  advantages,
  designSteps,
  navigation,
  productCategories,
  projectEvidence,
  serviceSteps,
  trustPoints,
} from "../src/site-content.js";

test("publishes the approved first-stage navigation", () => {
  assert.deepEqual(navigation.map((item) => item.label), [
    "Home",
    "About Us",
    "Products",
    "Services",
    "Why Choose Us",
    "Projects",
    "Contact",
  ]);
});

test("leads with outdoor furniture and publishes the approved categories", () => {
  assert.equal(productCategories.length, 5);
  assert.equal(productCategories[0].name, "Outdoor Furniture");
  assert.equal(productCategories[0].feature, true);
  assert.deepEqual(productCategories.map((item) => item.name), [
    "Outdoor Furniture",
    "Furniture",
    "Daily Essentials",
    "Doors & Windows",
    "OEM & Custom Design",
  ]);
  assert.doesNotMatch(JSON.stringify(productCategories), /\bPipes?\b/i);
});

test("contains the approved sourcing proof without factory ownership claims", () => {
  assert.equal(trustPoints[0].value, "2015");
  assert.equal(serviceSteps.length, 5);
  assert.equal(designSteps.length, 5);
  assert.equal(advantages.length, 6);
  assert.ok(advantages.some((item) => item.title === "Design Team Support"));
  assert.ok(projectEvidence.length >= 8);
  assert.doesNotMatch(JSON.stringify(projectEvidence), /\bpipe\b/i);

  const copy = JSON.stringify({
    trustPoints,
    designSteps,
    serviceSteps,
    advantages,
    projectEvidence,
  });
  assert.doesNotMatch(copy, /our factory|our factories|manufacturer/i);
});
