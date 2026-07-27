# ZHEYUE TRADING Outdoor & OEM Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refocus the existing English trading-company demo on outdoor furniture, daily essentials, and OEM/custom design support while removing pipe-related product positioning.

**Architecture:** Keep the existing React single-page structure and data-driven cards. Update approved content in `site-content.js`, add one focused OEM design-team section in `SiteSections.jsx`, compose it from `App.jsx`, and extend the existing responsive visual system in `styles.css`. Reuse verified partner/loading photos and add one purpose-made outdoor hero asset.

**Tech Stack:** React 19, Vite 7, plain CSS, Node test runner, Sites Worker validation

## Global Constraints

- Keep the site in English.
- Keep the premium European/American B2B presentation with large imagery, white background and generous spacing.
- Present ZHEYUE as a global trading and sourcing company, not as the owner of factories shown.
- Remove visible `Pipes` product and pipe-specific project copy.
- Outdoor Furniture must be the first and visually dominant product.
- Add `Daily Essentials` and `OEM & Custom Design`.
- Promote the design team without adding login, backend, AI or database functionality.
- Preserve existing navigation, enquiry form, mobile menu and responsive behavior.

---

### Task 1: Lock the Approved Content Contract

**Files:**
- Modify: `zheyuetrading-site/tests/site-content.test.mjs`
- Modify: `zheyuetrading-site/tests/app-content.test.mjs`

**Interfaces:**
- Consumes: exports from `src/site-content.js` and text rendered by `src/components/SiteSections.jsx`
- Produces: failing tests that define the new product order, design-team message, outdoor hero and pipe removal

- [ ] **Step 1: Replace the old category test with the approved order**

```js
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
```

- [ ] **Step 2: Add design-support and project-evidence assertions**

```js
assert.ok(advantages.some((item) => item.title === "Design Team Support"));
assert.doesNotMatch(JSON.stringify(projectEvidence), /\bpipe\b/i);
```

- [ ] **Step 3: Add homepage rendering assertions**

```js
test("promotes outdoor furniture and the design team", () => {
  assert.match(sections, /outdoor-hero\.webp/);
  assert.match(sections, /Outdoor living, sourced with purpose/);
  assert.match(sections, /DESIGN & DEVELOPMENT/);
  assert.match(sections, /From idea to production-ready brief/);
  assert.doesNotMatch(sections, /pipe production/i);
});
```

- [ ] **Step 4: Run the focused tests and verify they fail**

Run: `npm test -- tests/site-content.test.mjs tests/app-content.test.mjs`

Expected: FAIL because the current site still leads with Furniture, includes Pipes and has no OEM design-team section.

- [ ] **Step 5: Commit the test contract**

```powershell
git add -- zheyuetrading-site/tests/site-content.test.mjs zheyuetrading-site/tests/app-content.test.mjs
git commit -m "test: define outdoor and OEM refresh"
```

### Task 2: Update Product, Advantage and Evidence Data

**Files:**
- Modify: `zheyuetrading-site/src/site-content.js`
- Test: `zheyuetrading-site/tests/site-content.test.mjs`

**Interfaces:**
- Consumes: existing image paths in `public/assets/trading`, `public/assets/products` and `public/assets/partners`
- Produces: `productCategories`, `designSteps`, `advantages`, and `projectEvidence` arrays consumed by `SiteSections.jsx`

- [ ] **Step 1: Add the approved product category data**

```js
export const productCategories = [
  {
    name: "Outdoor Furniture",
    image: "/assets/trading/outdoor-furniture.webp",
    description: "Outdoor tables, chairs and coordinated collections for retail, hospitality and commercial projects.",
    feature: true,
  },
  {
    name: "Furniture",
    image: "/assets/trading/furniture.webp",
    description: "Indoor, contract and project furniture sourced around your brief.",
  },
  {
    name: "Daily Essentials",
    image: "/assets/products/hose-and-organizer.png",
    description: "Practical household, garden and everyday-use products for retail and distribution.",
  },
  {
    name: "Doors & Windows",
    image: "/assets/trading/doors-windows.webp",
    description: "Project-ready systems coordinated to drawings, finishes and market requirements.",
  },
  {
    name: "OEM & Custom Design",
    image: "/assets/trading/custom-products.webp",
    description: "Design support, samples, finishes and packaging coordinated from idea to production.",
  },
];
```

- [ ] **Step 2: Add the five-step design support data**

```js
export const designSteps = [
  { number: "01", title: "Brief Review", text: "We study your idea, reference image, market and target requirements." },
  { number: "02", title: "Design Development", text: "Our design team helps refine the concept, specifications, finishes and details." },
  { number: "03", title: "Sample Coordination", text: "We match suitable suppliers and coordinate prototypes or samples for review." },
  { number: "04", title: "Production Follow-up", text: "Approved details are tracked with the selected production partner." },
  { number: "05", title: "Packaging & Export", text: "We coordinate packaging requirements and shipment preparation." },
];
```

- [ ] **Step 3: Replace Custom Solutions with Design Team Support**

```js
{
  title: "Design Team Support",
  text: "Concepts, drawings, finishes and packaging are refined into a clear supplier brief.",
}
```

- [ ] **Step 4: Replace pipe-specific evidence with relevant sourcing evidence**

```js
export const projectEvidence = [
  { image: "/assets/trading/outdoor-furniture.webp", label: "Outdoor furniture sourcing" },
  { image: "/assets/trading/furniture.webp", label: "Furniture category development" },
  { image: "/assets/trading/doors-windows.webp", label: "Project product coordination" },
  { image: "/assets/trading/loading.webp", label: "Container loading support" },
  { image: "/assets/partners/metalwork-factory-visit.webp", label: "Buyer and supplier visit" },
  { image: "/assets/partners/printing-supplier-visit.webp", label: "Supplier discussion" },
  { image: "/assets/partners/international-team-visit.webp", label: "International project coordination" },
  { image: "/assets/partners/ceramics-partner-visit.webp", label: "Partner visit in China" },
];
```

- [ ] **Step 5: Run the content tests**

Run: `npm test -- tests/site-content.test.mjs`

Expected: PASS.

- [ ] **Step 6: Commit the data update**

```powershell
git add -- zheyuetrading-site/src/site-content.js
git commit -m "feat: refocus sourcing categories"
```

### Task 3: Add the Outdoor Hero and Design-Team Story

**Files:**
- Create: `zheyuetrading-site/public/assets/trading/outdoor-hero.webp`
- Modify: `zheyuetrading-site/src/components/SiteSections.jsx`
- Modify: `zheyuetrading-site/src/App.jsx`
- Test: `zheyuetrading-site/tests/app-content.test.mjs`

**Interfaces:**
- Consumes: `designSteps` from `src/site-content.js`
- Produces: exported `DesignSupport` component rendered between Products and Services

- [ ] **Step 1: Generate the hero asset**

Generate a 16:9 editorial photograph using this prompt:

```text
Premium contemporary outdoor furniture collection for an international B2B trading company website: refined teak or warm neutral dining table, coordinated modern chairs and one lounge chair on a bright landscaped terrace, subtle greenery, natural morning light, architectural white stone background, polished but realistic commercial product photography, generous clean negative space on the left for large white website headline, furniture concentrated on the right and center, sophisticated European catalog style, no people, no text, no logo, no watermark, 16:9 landscape.
```

Save the optimized result as `public/assets/trading/outdoor-hero.webp`.

- [ ] **Step 2: Update the Hero markup**

```jsx
<img
  className="hero-image"
  src="/assets/trading/outdoor-hero.webp"
  alt="Contemporary outdoor dining and lounge furniture on a landscaped terrace"
/>
...
<h1 id="hero-title">Outdoor living,<br />sourced with purpose.</h1>
<p className="hero-lead">
  From outdoor collections to everyday products, we connect global buyers with
  suitable suppliers and support custom development from brief to export.
</p>
```

- [ ] **Step 3: Add the DesignSupport component**

```jsx
export function DesignSupport() {
  return (
    <section className="design-section" aria-labelledby="design-title">
      <div className="page-shell design-intro">
        <div>
          <p className="eyebrow">DESIGN & DEVELOPMENT</p>
          <h2 id="design-title">From idea to<br />production-ready brief.</h2>
        </div>
        <div>
          <p className="design-lead">
            Our design team helps translate reference images, market needs and product
            ideas into clearer specifications for suitable supplier partners.
          </p>
          <p>
            We can support materials, finishes, dimensions, samples and packaging while
            keeping one communication flow from concept review to export coordination.
          </p>
        </div>
      </div>
      <ol className="page-shell design-steps">
        {designSteps.map((step) => (
          <li key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
```

- [ ] **Step 4: Compose the section in App**

Import `DesignSupport` from `SiteSections.jsx` and render `<DesignSupport />` immediately after `<ProductGrid />`.

- [ ] **Step 5: Update product heading copy**

Use:

```jsx
title="Outdoor furniture first. Sourcing without limits."
intro="Outdoor furniture is a key strength, supported by broad sourcing for furniture, daily essentials, project products and custom OEM requirements."
```

- [ ] **Step 6: Run the component tests**

Run: `npm test -- tests/app-content.test.mjs`

Expected: PASS.

- [ ] **Step 7: Commit the hero and OEM story**

```powershell
git add -- zheyuetrading-site/public/assets/trading/outdoor-hero.webp zheyuetrading-site/src/components/SiteSections.jsx zheyuetrading-site/src/App.jsx
git commit -m "feat: feature outdoor furniture and design support"
```

### Task 4: Style the OEM Section and Responsive Outdoor Hero

**Files:**
- Modify: `zheyuetrading-site/src/styles.css`
- Test: browser screenshots at desktop and mobile widths

**Interfaces:**
- Consumes: `.design-section`, `.design-intro`, `.design-steps` markup from Task 3
- Produces: responsive layout consistent with existing navy, cream, orange and green visual system

- [ ] **Step 1: Add the desktop design-section styles**

```css
.design-section {
  padding-block: 118px;
  color: var(--white);
  background: var(--navy);
}

.design-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 0.8fr);
  gap: 9vw;
}

.design-intro h2 {
  color: var(--white);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(48px, 5vw, 78px);
  font-weight: 400;
  line-height: 1.03;
  letter-spacing: -0.045em;
}

.design-lead {
  color: var(--white);
  font-size: 20px;
}

.design-steps {
  display: grid;
  margin-top: 76px;
  grid-template-columns: repeat(5, 1fr);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.design-steps li {
  min-height: 250px;
  padding: 28px 24px;
  border-right: 1px solid rgba(255, 255, 255, 0.16);
}
```

- [ ] **Step 2: Add tablet and mobile rules**

At `max-width: 900px`, make `.design-intro` one column and `.design-steps` two columns. At `max-width: 620px`, make `.design-steps` one column, reduce section padding, and set `.hero-image { object-position: 62% center; }`.

- [ ] **Step 3: Inspect the desktop preview**

Open `http://127.0.0.1:4173/` at approximately 1440×1000.

Expected: outdoor furniture is immediately visible, hero text remains readable, the first product card is dominant, and the design section reads as a premium story rather than a dense feature list.

- [ ] **Step 4: Inspect the mobile preview**

Open the same URL at approximately 390×844.

Expected: no horizontal scrolling, outdoor furniture remains identifiable, all five category cards and design steps stack cleanly, and buttons remain easy to tap.

- [ ] **Step 5: Commit the responsive styling**

```powershell
git add -- zheyuetrading-site/src/styles.css
git commit -m "style: add responsive design-team section"
```

### Task 5: Complete Functional and Visual Verification

**Files:**
- Modify if needed: `zheyuetrading-site/design-qa.md`
- Verify: all changed source, tests and assets

**Interfaces:**
- Consumes: completed site from Tasks 1–4
- Produces: passing automated checks and documented browser QA

- [ ] **Step 1: Run all unit tests**

Run: `npm test`

Expected: all tests PASS.

- [ ] **Step 2: Run the production build**

Run: `npm run build`

Expected: Vite build exits with code 0 and creates `dist`.

- [ ] **Step 3: Run Sites Worker validation**

Run: `npm run test:sites`

Expected: all Sites Worker tests PASS.

- [ ] **Step 4: Verify enquiry interaction in the browser**

Click `Inquire about Outdoor Furniture`.

Expected: the page moves to the enquiry form and its Product field is populated with `Outdoor Furniture`.

- [ ] **Step 5: Verify browser quality**

Check desktop and mobile screenshots, browser console, keyboard focus, image loading and responsive navigation.

Expected: no console errors, no missing images, no overlap, no clipped copy and no horizontal page scroll.

- [ ] **Step 6: Update the QA note**

Record the date, viewport sizes, automated commands, interaction result and any intentional limitations in `zheyuetrading-site/design-qa.md`.

- [ ] **Step 7: Commit the verification record**

```powershell
git add -- zheyuetrading-site/design-qa.md
git commit -m "test: verify outdoor and OEM refresh"
```
