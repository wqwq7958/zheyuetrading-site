import test from "node:test";
import assert from "node:assert/strict";
import {
  advantages,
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

test("makes furniture the lead category and keeps five approved categories", () => {
  assert.equal(productCategories.length, 5);
  assert.equal(productCategories[0].name, "Furniture");
  assert.deepEqual(productCategories.map((item) => item.name), [
    "Furniture",
    "Doors & Windows",
    "Pipes",
    "Outdoor Furniture",
    "Custom Products",
  ]);
});

test("contains the approved sourcing proof without factory ownership claims", () => {
  assert.equal(trustPoints[0].value, "2015");
  assert.equal(serviceSteps.length, 5);
  assert.equal(advantages.length, 6);
  assert.ok(projectEvidence.length >= 8);

  const copy = JSON.stringify({
    trustPoints,
    serviceSteps,
    advantages,
    projectEvidence,
  });
  assert.doesNotMatch(copy, /our factory|our factories|manufacturer/i);
});
