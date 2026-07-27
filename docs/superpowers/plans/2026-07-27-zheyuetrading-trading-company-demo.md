# ZHEYUE TRADING Company Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the existing ZHEYUE TRADING Vite/React prototype into a high-end, responsive English B2B trading and sourcing company demo grounded in the approved Meitong-inspired composition.

**Architecture:** Keep the existing frontend-only Vite and React application and Sites-compatible worker files. Split business content into focused data modules, split the large page into reusable section components, and keep inquiry behavior in a pure utility module with Node tests. Use local optimized WebP assets, a single-page anchor navigation for the first-stage demo, and no database or server-side submission.

**Tech Stack:** React 19, Vite 6, CSS, Node built-in test runner, local WebP images, existing Sites worker.

## Global Constraints

- Position ZHEYUE as a `Global Trading & Sourcing Company`, not a manufacturer.
- State that the company was established in 2015.
- Make Furniture the primary category, followed by Doors & Windows, Pipes, Outdoor Furniture, and Custom Products.
- Target buyers in the USA, Europe, the Middle East, and Australia.
- Emphasize global sourcing, supplier network, custom solutions, export coordination, one-to-one support, and accompanied factory visits.
- Do not claim that partner factories are owned by ZHEYUE.
- Do not invent supplier counts, country counts, certifications, customer logos, production capacity, testimonials, or order volume.
- Use English content, large photography, white space, navy and charcoal typography, and a restrained warm-orange accent.
- Do not add login, administration, AI features, a database, ecommerce, or automated email delivery.
- Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact.

---

### Task 1: Define Verified Content and Inquiry Data

**Files:**
- Create: `zheyuetrading-site/src/site-content.js`
- Modify: `zheyuetrading-site/src/inquiry.js`
- Create: `zheyuetrading-site/tests/site-content.test.mjs`
- Modify: `zheyuetrading-site/tests/inquiry.test.mjs`

**Interfaces:**
- Produces: `navigation`, `trustPoints`, `productCategories`, `serviceSteps`, `advantages`, and `projectEvidence` arrays from `site-content.js`.
- Produces: `createInitialInquiry(product = "")`, `validateInquiry(values)`, `buildMailto(values)`, and `buildWhatsAppUrl(product = "")` from `inquiry.js`.
- Inquiry object shape: `{ name, company, email, product, quantity, market, message }`, all string values.

- [ ] **Step 1: Write failing content and inquiry tests**

```js
// tests/site-content.test.mjs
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
    "Home", "About Us", "Products", "Services", "Why Choose Us", "Projects", "Contact",
  ]);
});

test("makes furniture the lead category and keeps five approved categories", () => {
  assert.equal(productCategories.length, 5);
  assert.equal(productCategories[0].name, "Furniture");
  assert.deepEqual(productCategories.map((item) => item.name), [
    "Furniture", "Doors & Windows", "Pipes", "Outdoor Furniture", "Custom Products",
  ]);
});

test("contains the approved sourcing proof without factory ownership claims", () => {
  assert.equal(trustPoints[0].value, "2015");
  assert.equal(serviceSteps.length, 5);
  assert.equal(advantages.length, 6);
  assert.ok(projectEvidence.length >= 8);
  const copy = JSON.stringify({ trustPoints, serviceSteps, advantages, projectEvidence });
  assert.doesNotMatch(copy, /our factory|our factories|manufacturer/i);
});
```

```js
// additions to tests/inquiry.test.mjs
import { createInitialInquiry } from "../src/inquiry.js";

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
```

- [ ] **Step 2: Run tests and confirm they fail**

Run:

```powershell
npm test
```

Expected: FAIL because `site-content.js` and `createInitialInquiry` do not exist.

- [ ] **Step 3: Add the approved content model**

```js
// src/site-content.js
export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const trustPoints = [
  { value: "2015", label: "Established" },
  { value: "Global", label: "Market Coverage" },
  { value: "1-to-1", label: "Project Support" },
  { value: "On Site", label: "Factory Visit Support" },
];

export const productCategories = [
  { name: "Furniture", image: "/assets/trading/furniture.webp", description: "Indoor, contract and project furniture sourced around your brief.", feature: true },
  { name: "Doors & Windows", image: "/assets/trading/doors-windows.webp", description: "Project-ready systems coordinated to drawings, finish and market requirements." },
  { name: "Pipes", image: "/assets/trading/pipes.webp", description: "Industrial pipe and hose solutions supported by supplier and specification follow-up." },
  { name: "Outdoor Furniture", image: "/assets/trading/outdoor-furniture.webp", description: "Outdoor collections for retail, hospitality and commercial projects." },
  { name: "Custom Products", image: "/assets/trading/custom-products.webp", description: "Share a sample, drawing or idea and we will identify suitable production partners." },
];

export const serviceSteps = [
  ["01", "Share Your Requirements", "Send the product, specification, quantity and destination market."],
  ["02", "Supplier Matching", "We identify and communicate with suitable suppliers in our network."],
  ["03", "Quotation & Sample", "Options, quotations and samples are coordinated for your review."],
  ["04", "Quality & Order Follow-up", "We track approved details, milestones, inspection and packaging points."],
  ["05", "Export Coordination", "We support packing, loading and shipment preparation with your logistics plan."],
];

export const advantages = [
  ["Global Sourcing", "Broad product sourcing for buyers across international markets."],
  ["Supplier Network", "Suitable factories are matched to the product and project brief."],
  ["Custom Solutions", "Drawings, samples, finishes and packaging can be coordinated."],
  ["Export Service", "Order, packing and shipment preparation stay in one communication flow."],
  ["Factory Visits", "We can coordinate and accompany supplier visits in China."],
  ["One-to-One Support", "One dedicated contact follows the project from brief to delivery."],
];

export const projectEvidence = [
  { image: "/assets/trading/factory-floor.webp", label: "Supplier production visit" },
  { image: "/assets/trading/valve-production.webp", label: "Industrial component coordination" },
  { image: "/assets/trading/pipe-production.webp", label: "Pipe production follow-up" },
  { image: "/assets/trading/hose-production.webp", label: "Hose supplier production line" },
  { image: "/assets/trading/loading.webp", label: "Container loading support" },
  { image: "/assets/partners/metalwork-factory-visit.webp", label: "Buyer and supplier visit" },
  { image: "/assets/partners/printing-supplier-visit.webp", label: "Supplier discussion" },
  { image: "/assets/partners/international-team-visit.webp", label: "International project coordination" },
];
```

- [ ] **Step 4: Extend the inquiry utility**

```js
export function createInitialInquiry(product = "") {
  return { name: "", company: "", email: "", product, quantity: "", market: "", message: "" };
}

export function buildMailto(values) {
  const subject = `ZHEYUE TRADING inquiry: ${values.product || "General request"}`;
  const body = [
    `Name: ${values.name}`,
    `Company: ${values.company || "Not specified"}`,
    `Email: ${values.email}`,
    `Product: ${values.product || "Not specified"}`,
    `Quantity: ${values.quantity || "Not specified"}`,
    `Destination market: ${values.market || "Not specified"}`,
    "",
    "Message:",
    values.message,
  ].join("\n");
  return `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
```

- [ ] **Step 5: Run tests**

Run: `npm test`

Expected: all content and inquiry tests PASS.

- [ ] **Step 6: Commit**

```powershell
git add zheyuetrading-site/src/site-content.js zheyuetrading-site/src/inquiry.js zheyuetrading-site/tests/site-content.test.mjs zheyuetrading-site/tests/inquiry.test.mjs
git commit -m "feat: add verified trading site content"
```

---

### Task 2: Prepare the Approved Image Library

**Files:**
- Create: `zheyuetrading-site/public/assets/trading/furniture.webp`
- Create: `zheyuetrading-site/public/assets/trading/doors-windows.webp`
- Create: `zheyuetrading-site/public/assets/trading/pipes.webp`
- Create: `zheyuetrading-site/public/assets/trading/outdoor-furniture.webp`
- Create: `zheyuetrading-site/public/assets/trading/custom-products.webp`
- Create: `zheyuetrading-site/public/assets/trading/factory-floor.webp`
- Create: `zheyuetrading-site/public/assets/trading/valve-production.webp`
- Create: `zheyuetrading-site/public/assets/trading/pipe-production.webp`
- Create: `zheyuetrading-site/public/assets/trading/hose-production.webp`
- Create: `zheyuetrading-site/public/assets/trading/loading.webp`

**Interfaces:**
- Consumes: image paths declared in `productCategories` and `projectEvidence`.
- Produces: local WebP assets, each at a useful display size and no larger than 500 KB where practical.

- [ ] **Step 1: Generate brand-neutral missing category imagery**

Generate two clean, photorealistic images:

1. A premium contemporary furniture showroom or interior with clear negative space for a website hero/category crop.
2. Modern doors and windows displayed in a clean architectural setting, without logos, text, people, or factory ownership cues.

Save them as `furniture-source.png` and `doors-windows-source.png` before optimization.

- [ ] **Step 2: Select supplied evidence photographs**

Use these source photographs:

```text
C:\Users\wq_61\Desktop\照片\工厂照片\大型机械与设备\卡麦隆工厂照片\DSC09291.jpg
C:\Users\wq_61\Desktop\照片\工厂照片\大型机械与设备\kuko得威工厂照片\微信图片_20251122140531_241_622.jpg
C:\Users\wq_61\Desktop\照片\工厂照片\大型机械与设备\衬氟管道生产照片\微信图片_20251210143555_208_323.jpg
C:\Users\wq_61\Desktop\照片\工厂照片\大型机械与设备\存简软管生产环境\b15b6c91f012cb4cc89480ff5fb9d1a7.jpg
C:\Users\wq_61\Desktop\照片\工厂照片\运输装箱\4.jpg
```

Map them to `factory-floor.webp`, `valve-production.webp`, `pipe-production.webp`, `hose-production.webp`, and `loading.webp`.

- [ ] **Step 3: Create remaining product assets**

- Use the supplied lined-pipe image for `pipes.webp`.
- Reuse the existing outdoor furniture product image for `outdoor-furniture.webp`.
- Use a neutral curated composition of product and sourcing evidence for `custom-products.webp`.
- Crop without changing product geometry or inventing production evidence.

- [ ] **Step 4: Optimize and verify images**

Convert the selected images to WebP at 82% quality, resize the long edge to at most 1800 pixels, and preserve aspect ratio.

Run:

```powershell
Get-ChildItem public/assets/trading/*.webp | Select-Object Name,Length
```

Expected: all ten files exist; each is suitable for responsive web use.

- [ ] **Step 5: Commit**

```powershell
git add zheyuetrading-site/public/assets/trading
git commit -m "feat: add trading demo image library"
```

---

### Task 3: Build the Trading Company Page Components

**Files:**
- Create: `zheyuetrading-site/src/components/Header.jsx`
- Create: `zheyuetrading-site/src/components/InquiryForm.jsx`
- Create: `zheyuetrading-site/src/components/SiteSections.jsx`
- Modify: `zheyuetrading-site/src/App.jsx`
- Create: `zheyuetrading-site/tests/app-content.test.mjs`

**Interfaces:**
- `Header({ menuOpen, onToggle, onNavigate })`
- `InquiryForm({ selectedProduct })`
- `Hero`, `TrustStrip`, `ProductGrid({ onSelectProduct })`, `Services`, `WhyChooseUs`, `About`, `Projects`, and `Contact({ selectedProduct })`
- `App` owns `menuOpen` and `selectedProduct`.

- [ ] **Step 1: Write a failing rendered-source contract test**

```js
// tests/app-content.test.mjs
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
```

- [ ] **Step 2: Run tests and confirm failure**

Run: `npm test`

Expected: FAIL because the new component files do not exist.

- [ ] **Step 3: Create the accessible header**

Implement a sticky header using `navigation`, a branded text wordmark, an accessible menu button with `aria-expanded`, and a `Request a Quote` link. Each navigation click closes the mobile menu.

- [ ] **Step 4: Create the inquiry form component**

Use `createInitialInquiry(selectedProduct)`, update the product field whenever `selectedProduct` changes, show inline validation messages, and open `buildMailto(values)` only after validation passes.

- [ ] **Step 5: Create the approved page sections**

Implement:

```jsx
<Hero />
<TrustStrip />
<ProductGrid onSelectProduct={setSelectedProduct} />
<Services />
<WhyChooseUs />
<About />
<Projects />
<Contact selectedProduct={selectedProduct} />
```

Use semantic `section`, `article`, `figure`, `nav`, and heading elements. Every informative image must have meaningful alternative text and below-the-fold gallery images must use `loading="lazy"`.

- [ ] **Step 6: Compose the page in App**

```jsx
export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  function selectProduct(product) {
    setSelectedProduct(product);
    window.location.hash = "contact";
  }

  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Header menuOpen={menuOpen} onToggle={() => setMenuOpen((open) => !open)} onNavigate={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <TrustStrip />
        <ProductGrid onSelectProduct={selectProduct} />
        <Services />
        <WhyChooseUs />
        <About />
        <Projects />
        <Contact selectedProduct={selectedProduct} />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 7: Run tests**

Run: `npm test`

Expected: all tests PASS.

- [ ] **Step 8: Commit**

```powershell
git add zheyuetrading-site/src/App.jsx zheyuetrading-site/src/components zheyuetrading-site/tests/app-content.test.mjs
git commit -m "feat: build trading company demo sections"
```

---

### Task 4: Implement the Approved Visual System and Responsive Layout

**Files:**
- Modify: `zheyuetrading-site/src/styles.css`
- Modify: `zheyuetrading-site/index.html`

**Interfaces:**
- Consumes: class names emitted by the Task 3 components.
- Produces: desktop, tablet, and mobile layout with no horizontal overflow.

- [ ] **Step 1: Define tokens and global typography**

Use:

```css
:root {
  font-family: "DM Sans", Arial, sans-serif;
  color: #303840;
  background: #f7f6f2;
  --ink: #101c2b;
  --navy: #0b2745;
  --orange: #c97a35;
  --cream: #f7f3ec;
  --line: #d9ddd9;
  --white: #ffffff;
}
```

Keep display typography refined, body text readable, focus states visible, and buttons at least 44 pixels high.

- [ ] **Step 2: Style the desktop composition**

- Sticky white header
- Full-width image-led hero with readable overlay
- Four-column trust strip
- Editorial product grid with Furniture spanning the dominant area
- Five-stage service row
- Six-card advantage grid
- Split About section
- 8-image evidence gallery
- Two-column Contact section

- [ ] **Step 3: Add restrained interaction states**

Use visible hover and keyboard-focus states. Limit motion to image scale and opacity transitions; disable non-essential transitions under `prefers-reduced-motion: reduce`.

- [ ] **Step 4: Add tablet and mobile behavior**

At `900px`, collapse navigation and reduce multi-column sections.

At `620px`:

- Use a single-column hero
- Stack trust points two by two
- Make all product cards single-column
- Stack service stages
- Use a single-column contact form
- Preserve image subjects with explicit `object-position`

- [ ] **Step 5: Update metadata**

Set:

```html
<html lang="en">
<title>ZHEYUE TRADING | Global Trading & Sourcing Company</title>
<meta name="description" content="ZHEYUE TRADING connects global buyers with reliable suppliers in China for furniture, doors and windows, pipes, outdoor furniture and custom products." />
```

- [ ] **Step 6: Run tests and build**

Run:

```powershell
npm test
npm run build
npm run test:sites
```

Expected: all tests PASS and the build creates `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

- [ ] **Step 7: Commit**

```powershell
git add zheyuetrading-site/src/styles.css zheyuetrading-site/index.html
git commit -m "feat: add responsive B2B visual system"
```

---

### Task 5: Run and Verify the Demo

**Files:**
- Modify: `zheyuetrading-site/design-qa.md`
- Create: `zheyuetrading-site/implementation-trading-desktop.png`
- Create: `zheyuetrading-site/implementation-trading-mobile.png`

**Interfaces:**
- Consumes: production implementation from Tasks 1–4.
- Produces: verified local preview and QA evidence.

- [ ] **Step 1: Start the local preview**

Run:

```powershell
npm run dev -- --host 127.0.0.1 --port 4173
```

Expected: Vite serves the demo at `http://127.0.0.1:4173/`.

- [ ] **Step 2: Verify desktop**

Open the preview at a desktop viewport and check:

- All seven navigation links reach visible sections
- Hero, furniture-led grid, About, Services, Why Choose Us, Projects, and Contact render correctly
- Product selection prefills the inquiry form
- No console errors

Save the screenshot as `implementation-trading-desktop.png`.

- [ ] **Step 3: Verify mobile**

Set the viewport to `390 x 844` and check:

- Menu opens and closes
- No horizontal overflow
- Hero text remains readable
- Product and gallery crops preserve their subject
- Form fields are usable

Save the screenshot as `implementation-trading-mobile.png`.

- [ ] **Step 4: Verify inquiry behavior**

Check:

- Empty submission shows Name, Email, and Message errors
- Invalid email shows `Please enter a valid email.`
- Selecting Furniture prefills `Furniture`
- Valid submission opens a prepared email addressed to `leona821129@vip.163.com`
- WhatsApp uses `8615888792022`

- [ ] **Step 5: Update design QA**

Document the reference-derived composition, desktop and mobile evidence, remaining P3 polish items, console status, and `final result: passed`.

- [ ] **Step 6: Run final verification**

Run:

```powershell
npm test
npm run build
npm run test:sites
```

Expected: all tests and builds PASS.

- [ ] **Step 7: Commit**

```powershell
git add zheyuetrading-site/design-qa.md zheyuetrading-site/implementation-trading-desktop.png zheyuetrading-site/implementation-trading-mobile.png
git commit -m "test: verify trading company demo"
```
