import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { getProductCategoryByPath, productCategories } from "../src/product-categories.js";

test("defines the five required product sourcing category pages", () => {
  assert.equal(productCategories.length, 5);

  assert.deepEqual(
    productCategories.map((category) => category.path),
    [
      "/products/garden-outdoor",
      "/products/furniture",
      "/products/sanitary",
      "/products/consumer-products",
      "/products/oem-solutions",
    ],
  );
});

test("each product category has card content, detail content, and real product cards", () => {
  for (const category of productCategories) {
    assert.ok(category.title);
    assert.ok(category.cardIntro);
    assert.ok(category.image);
    assert.ok(category.heroImage);
    assert.ok(category.subtitle);
    assert.ok(category.description);
    assert.ok(category.products.length >= 4);

    for (const product of category.products) {
      assert.ok(product.name);
      assert.ok(product.image);
      assert.ok(product.alt);
      assert.equal(product.oemAvailable, true);
    }
  }
});

test("resolves product detail page data from URL path", () => {
  assert.equal(
    getProductCategoryByPath("/products/furniture")?.title,
    "Furniture & Home Products",
  );
  assert.equal(
    getProductCategoryByPath("/products/furniture/")?.title,
    "Furniture & Home Products",
  );

  assert.equal(getProductCategoryByPath("/products/not-real"), null);
});

test("app connects category cards to dedicated product detail pages", () => {
  const appSource = fs.readFileSync(path.resolve("src/App.jsx"), "utf8");

  assert.match(appSource, /ProductCategoryGrid/);
  assert.match(appSource, /ProductDetailPage/);
  assert.match(appSource, /getProductCategoryByPath/);
  assert.match(appSource, /getProductCategoryByPath\(window\.location\.pathname\)/);
  assert.match(appSource, /productCategories\.map/);
  assert.match(appSource, /href=\{item\.path\}/);
  assert.match(appSource, /ProductDetailPage category=\{activeCategory\}/);
  assert.match(appSource, /<ProductCategoryGrid \/>/);
  assert.doesNotMatch(appSource, /productSolutions\.map/);
});
