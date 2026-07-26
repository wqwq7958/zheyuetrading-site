# ZHEYUE TRADING New Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive six-page English marketing website that matches the approved third visual direction and helps overseas buyers browse products and start an inquiry.

**Architecture:** Create a Vite React TypeScript single-page application with route-level pages, shared content data, reusable layout components, and one inquiry workflow. Keep verified business content in focused TypeScript data modules, keep styling in a small token-based CSS system, and use local optimized product assets.

**Tech Stack:** React 19, TypeScript 5, Vite 7, React Router, Lucide React, Vitest, Testing Library, CSS, pnpm

## Global Constraints

- The visual target is `outputs/zheyuetrading-new-site/selected-homepage-design.png`.
- The public website language is English and the document language is `en`.
- Required contact email: `leona821129@vip.163.com`.
- Required WhatsApp number: `+86 158 8879 2022`.
- Do not invent certifications, customers, testimonials, statistics, awards, factory claims, founding dates, employee counts, market coverage, partner counts, staff identities, MOQ, prices, production capacity, or delivery promises.
- Use real product imagery from the current ZHEYUE TRADING site only when it is captured and verified.
- The first version has no server-side storage or automated email delivery.
- A valid inquiry opens a prefilled email draft and must not display a false `Message sent` state.
- All six routes, navigation, product inquiry flow, form validation, WhatsApp action, responsive layouts, and production build must be verified.
- Target responsive widths: 1440px desktop, 768px tablet, and 390px mobile.
- Meet WCAG AA color contrast, keyboard access, focus visibility, form-label, error-association, and touch-target expectations.

---

## Planned File Structure

```text
zheyuetrading-site/
├── index.html                         # Document shell, language, base metadata
├── package.json                       # Scripts and dependencies
├── vite.config.ts                     # Vite and Vitest configuration
├── tsconfig.json                      # TypeScript project configuration
├── public/
│   ├── favicon.svg                    # Simple typographic site mark
│   ├── robots.txt                     # Crawl policy and sitemap location
│   ├── sitemap.xml                    # Six public routes
│   └── assets/products/               # Verified local product images
├── src/
│   ├── main.tsx                       # React entry point
│   ├── App.tsx                        # Router and route definitions
│   ├── content/
│   │   ├── site.ts                    # Identity, navigation, contact, process data
│   │   └── products.ts                # Categories and verified products
│   ├── lib/
│   │   ├── inquiry.ts                 # Validation and mailto/WhatsApp builders
│   │   └── seo.ts                     # Route metadata map
│   ├── components/
│   │   ├── Layout.tsx                 # Header, main landmark, footer
│   │   ├── Header.tsx                 # Desktop/mobile navigation
│   │   ├── Footer.tsx                 # Shared contact and route links
│   │   ├── InquiryForm.tsx            # Accessible inquiry workflow
│   │   ├── ProductCard.tsx            # Product summary and inquiry action
│   │   ├── CategoryCard.tsx           # Category link and image
│   │   └── ProcessSteps.tsx           # Reusable numbered process
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── QualityPage.tsx
│   │   ├── AboutPage.tsx
│   │   └── ContactPage.tsx
│   ├── styles/
│   │   ├── tokens.css                 # Color, type, spacing, radius variables
│   │   ├── global.css                 # Reset, typography, utilities
│   │   └── site.css                   # Shared sections and responsive layouts
│   └── tests/
│       ├── setup.ts
│       ├── inquiry.test.ts
│       ├── navigation.test.tsx
│       ├── products.test.tsx
│       └── inquiry-form.test.tsx
└── README.md                          # Editing, running, testing, and deployment guide
```

### Task 1: Create the tested application foundation

**Files:**
- Create: `zheyuetrading-site/package.json`
- Create: `zheyuetrading-site/index.html`
- Create: `zheyuetrading-site/vite.config.ts`
- Create: `zheyuetrading-site/tsconfig.json`
- Create: `zheyuetrading-site/src/main.tsx`
- Create: `zheyuetrading-site/src/App.tsx`
- Create: `zheyuetrading-site/src/tests/setup.ts`
- Test: `zheyuetrading-site/src/tests/navigation.test.tsx`

**Interfaces:**
- Produces: `App(): JSX.Element` with six route definitions.
- Consumes: No earlier task interfaces.

- [ ] **Step 1: Write the failing route test**

```tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../App";

test("renders the home route", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Your Reliable Sourcing Partner in China",
  );
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: FAIL because the package and `AppRoutes` do not exist.

- [ ] **Step 3: Create the minimal Vite React TypeScript setup**

`package.json` must include:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "preview": "vite preview"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "lucide-react": "^0.468.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "vite": "^7.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "jsdom": "^25.0.0",
    "typescript": "^5.7.0",
    "vitest": "^3.0.0"
  }
}
```

Export `AppRoutes` from `src/App.tsx`, map `/` to a temporary accessible Home page, and reserve the other five route paths.

- [ ] **Step 4: Install dependencies and run the test**

Run: `pnpm --dir zheyuetrading-site install`

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site
git commit -m "chore: initialize ZHEYUE TRADING site"
```

### Task 2: Add verified business content and product assets

**Files:**
- Create: `zheyuetrading-site/src/content/site.ts`
- Create: `zheyuetrading-site/src/content/products.ts`
- Create: `zheyuetrading-site/public/assets/products/*`
- Test: `zheyuetrading-site/src/tests/products.test.tsx`

**Interfaces:**
- Produces:
  - `siteContact: { email: string; whatsappDisplay: string; whatsappDigits: string; address: string }`
  - `navItems: Array<{ label: string; to: string }>`
  - `sourcingSteps: Array<{ number: string; title: string; description: string }>`
  - `productCategories: ProductCategory[]`
  - `ProductCategory = { id: string; name: string; image: string; alt: string; products: Product[] }`
  - `Product = { id: string; name: string; categoryId: string; image: string; alt: string; description: string }`
- Consumes: The current public website and audit screenshots as verification sources.

- [ ] **Step 1: Write a failing content-integrity test**

```tsx
import { productCategories } from "../content/products";
import { siteContact } from "../content/site";

test("uses verified contact details and unique product ids", () => {
  expect(siteContact.email).toBe("leona821129@vip.163.com");
  expect(siteContact.whatsappDigits).toBe("8615888792022");
  const ids = productCategories.flatMap((category) =>
    category.products.map((product) => product.id),
  );
  expect(new Set(ids).size).toBe(ids.length);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- products.test.tsx`

Expected: FAIL because the content modules do not exist.

- [ ] **Step 3: Capture and inspect the real product assets**

Use the in-app browser to inspect the current Products page, bundle the selected page assets, save them under `public/assets/products/`, and inspect each saved image before use. Reject mismatched or low-quality images. Correct the rain-barrel label rather than preserving `Tree Bag`.

- [ ] **Step 4: Implement typed content modules**

Use exactly five categories:

```ts
export const categoryNames = [
  "Gardening & Outdoor",
  "Furniture",
  "Sanitary Products",
  "Daily Essentials",
  "OEM & Custom",
] as const;
```

Descriptions must remain factual and avoid all unverified claims listed in Global Constraints.

- [ ] **Step 5: Run the test**

Run: `pnpm --dir zheyuetrading-site test -- products.test.tsx`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add zheyuetrading-site/src/content zheyuetrading-site/public/assets zheyuetrading-site/src/tests/products.test.tsx
git commit -m "feat: add verified site content and product assets"
```

### Task 3: Build the shared visual system and navigation

**Files:**
- Create: `zheyuetrading-site/src/styles/tokens.css`
- Create: `zheyuetrading-site/src/styles/global.css`
- Create: `zheyuetrading-site/src/styles/site.css`
- Create: `zheyuetrading-site/src/components/Layout.tsx`
- Create: `zheyuetrading-site/src/components/Header.tsx`
- Create: `zheyuetrading-site/src/components/Footer.tsx`
- Modify: `zheyuetrading-site/src/main.tsx`
- Modify: `zheyuetrading-site/src/App.tsx`
- Test: `zheyuetrading-site/src/tests/navigation.test.tsx`

**Interfaces:**
- Produces:
  - `Layout(): JSX.Element`
  - `Header(): JSX.Element`
  - `Footer(): JSX.Element`
- Consumes: `navItems` and `siteContact` from `src/content/site.ts`.

- [ ] **Step 1: Add failing navigation behavior tests**

```tsx
test("mobile menu exposes navigation and can close", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  );
  const toggle = screen.getByRole("button", { name: "Open navigation" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  await user.click(screen.getByRole("link", { name: "Products" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: FAIL because `Header` does not exist.

- [ ] **Step 3: Implement the shared shell**

Use CSS variables with these starting values:

```css
:root {
  --color-ink: #123766;
  --color-blue: #0b63ce;
  --color-blue-dark: #0a2f5b;
  --color-green: #6f9d6b;
  --color-ivory: #fbfaf5;
  --color-ice: #eef7ff;
  --color-border: #cfdae5;
  --color-error: #a82323;
  --space-section: clamp(4rem, 8vw, 7.5rem);
  --radius-control: 0.375rem;
}
```

Implement a skip link, semantic landmarks, desktop navigation, accessible mobile menu, active route state, visible focus rings, and a footer using only verified contact data.

- [ ] **Step 4: Run navigation tests**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site/src
git commit -m "feat: add responsive site shell and navigation"
```

### Task 4: Implement and test the inquiry workflow

**Files:**
- Create: `zheyuetrading-site/src/lib/inquiry.ts`
- Create: `zheyuetrading-site/src/components/InquiryForm.tsx`
- Test: `zheyuetrading-site/src/tests/inquiry.test.ts`
- Test: `zheyuetrading-site/src/tests/inquiry-form.test.tsx`

**Interfaces:**
- Produces:
  - `InquiryValues = { name: string; email: string; product: string; quantity: string; message: string }`
  - `validateInquiry(values: InquiryValues): Record<string, string>`
  - `buildMailto(values: InquiryValues): string`
  - `buildWhatsAppUrl(product?: string): string`
  - `InquiryForm({ initialProduct?: string }): JSX.Element`
- Consumes: `siteContact` from `src/content/site.ts`.

- [ ] **Step 1: Write failing validation and URL tests**

```ts
test("requires name, email and message", () => {
  expect(
    validateInquiry({
      name: "",
      email: "",
      product: "",
      quantity: "",
      message: "",
    }),
  ).toEqual({
    name: "Please enter your name.",
    email: "Please enter your email.",
    message: "Please describe what you need.",
  });
});

test("builds a verified mailto target", () => {
  const url = buildMailto({
    name: "Alex Buyer",
    email: "alex@example.com",
    product: "Artificial Grass",
    quantity: "500 sqm",
    message: "Please quote this product.",
  });
  expect(url).toContain("mailto:leona821129%40vip.163.com");
  expect(decodeURIComponent(url)).toContain("Artificial Grass");
});
```

- [ ] **Step 2: Run the unit tests to verify they fail**

Run: `pnpm --dir zheyuetrading-site test -- inquiry.test.ts`

Expected: FAIL because `inquiry.ts` does not exist.

- [ ] **Step 3: Implement pure validation and URL builders**

Validation rules:

```ts
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

`buildMailto` must encode a subject of `ZHEYUE TRADING inquiry: <product or General request>` and a structured body containing all five fields.

`buildWhatsAppUrl` must use `https://wa.me/8615888792022` with an encoded optional product message.

- [ ] **Step 4: Write the failing accessible form test**

```tsx
test("shows inline errors and keeps entered content", async () => {
  const user = userEvent.setup();
  render(<InquiryForm />);
  await user.type(screen.getByLabelText("Message"), "Need a quotation");
  await user.click(screen.getByRole("button", { name: "Prepare Email Inquiry" }));
  expect(screen.getByText("Please enter your name.")).toBeVisible();
  expect(screen.getByLabelText("Message")).toHaveValue("Need a quotation");
});
```

- [ ] **Step 5: Implement `InquiryForm`**

Use explicit labels, `aria-describedby`, inline errors, a form-level explanation that submission opens the visitor's email application, and a visible fallback block containing the verified email plus a copyable message.

- [ ] **Step 6: Run the inquiry tests**

Run: `pnpm --dir zheyuetrading-site test -- inquiry.test.ts inquiry-form.test.tsx`

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add zheyuetrading-site/src/lib zheyuetrading-site/src/components/InquiryForm.tsx zheyuetrading-site/src/tests
git commit -m "feat: add accessible inquiry workflow"
```

### Task 5: Build the approved Home page

**Files:**
- Create: `zheyuetrading-site/src/components/CategoryCard.tsx`
- Create: `zheyuetrading-site/src/components/ProcessSteps.tsx`
- Create: `zheyuetrading-site/src/pages/HomePage.tsx`
- Modify: `zheyuetrading-site/src/App.tsx`
- Modify: `zheyuetrading-site/src/styles/site.css`
- Test: `zheyuetrading-site/src/tests/navigation.test.tsx`

**Interfaces:**
- Produces:
  - `CategoryCard({ category }: { category: ProductCategory }): JSX.Element`
  - `ProcessSteps({ steps }: { steps: SourcingStep[] }): JSX.Element`
  - `HomePage(): JSX.Element`
- Consumes: `productCategories`, `sourcingSteps`, `InquiryForm`, and shared layout.

- [ ] **Step 1: Add a failing Home-page content test**

```tsx
test("home page exposes the main buyer path", () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Your Reliable Sourcing Partner in China",
    }),
  ).toBeVisible();
  expect(screen.getByRole("link", { name: "View Product Categories" })).toHaveAttribute(
    "href",
    "/products",
  );
  expect(screen.getByRole("heading", { name: "What We Source" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Tell Us What You Need" })).toBeVisible();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: FAIL because the final Home page is not implemented.

- [ ] **Step 3: Implement the approved page structure**

Build in this order:

1. Hero with approved copy and product composition
2. Five-category `What We Source` section
3. Four-step `A Clear Process, From Brief to Delivery` section
4. `Tell Us What You Need` inquiry section

Match the approved concept's hierarchy, typography, ivory/ice-blue surfaces, cobalt actions, muted-green details, thin dividers, and restrained radius.

- [ ] **Step 4: Run the Home-page test**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site/src
git commit -m "feat: build approved ZHEYUE TRADING home page"
```

### Task 6: Build the Products page and prefilled inquiry path

**Files:**
- Create: `zheyuetrading-site/src/components/ProductCard.tsx`
- Create: `zheyuetrading-site/src/pages/ProductsPage.tsx`
- Modify: `zheyuetrading-site/src/App.tsx`
- Modify: `zheyuetrading-site/src/styles/site.css`
- Test: `zheyuetrading-site/src/tests/products.test.tsx`

**Interfaces:**
- Produces:
  - `ProductCard({ product, onInquire }: { product: Product; onInquire: (name: string) => void }): JSX.Element`
  - `ProductsPage(): JSX.Element`
- Consumes: `productCategories`, `Product`, and `InquiryForm`.

- [ ] **Step 1: Write a failing prefilled-inquiry test**

```tsx
test("selecting a product prefills the inquiry", async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <ProductsPage />
    </MemoryRouter>,
  );
  await user.click(screen.getByRole("button", { name: "Inquire about Artificial Grass" }));
  expect(screen.getByLabelText("Product or category")).toHaveValue("Artificial Grass");
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- products.test.tsx`

Expected: FAIL because `ProductsPage` and `ProductCard` do not exist.

- [ ] **Step 3: Implement the category and product layout**

Render a page introduction, anchored category navigation, factual product cards, accurate names, consistent image crops, and one inquiry section. Use buttons for inquiry actions and real links for category navigation.

- [ ] **Step 4: Run the product tests**

Run: `pnpm --dir zheyuetrading-site test -- products.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site/src
git commit -m "feat: add product catalog and inquiry path"
```

### Task 7: Build Services, Quality, About, and Contact pages

**Files:**
- Create: `zheyuetrading-site/src/pages/ServicesPage.tsx`
- Create: `zheyuetrading-site/src/pages/QualityPage.tsx`
- Create: `zheyuetrading-site/src/pages/AboutPage.tsx`
- Create: `zheyuetrading-site/src/pages/ContactPage.tsx`
- Modify: `zheyuetrading-site/src/App.tsx`
- Modify: `zheyuetrading-site/src/styles/site.css`
- Test: `zheyuetrading-site/src/tests/navigation.test.tsx`

**Interfaces:**
- Produces four route components with one H1 each.
- Consumes shared content, `ProcessSteps`, `InquiryForm`, `siteContact`, and verified address data.

- [ ] **Step 1: Write a failing route-heading test**

```tsx
test.each([
  ["/services", "Sourcing Services"],
  ["/quality-control", "Quality Control"],
  ["/about", "About ZHEYUE TRADING"],
  ["/contact", "Tell Us What You Need"],
])("renders %s with one expected h1", (route, heading) => {
  render(
    <MemoryRouter initialEntries={[route]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1, name: heading })).toBeVisible();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: FAIL because the four pages are not implemented.

- [ ] **Step 3: Implement each focused page**

- Services: buyer inputs and six practical sourcing-service stages.
- Quality: sample, specification, inspection coordination, packaging review, and issue follow-up.
- About: verified company description, product coverage, sourcing approach, and Shanghai address.
- Contact: inquiry form, clickable email, clickable WhatsApp, verified address, and inspected WeChat QR asset if available.

- [ ] **Step 4: Run route tests**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site/src
git commit -m "feat: add sourcing and company pages"
```

### Task 8: Add route SEO and public crawl files

**Files:**
- Create: `zheyuetrading-site/src/lib/seo.ts`
- Create: `zheyuetrading-site/src/components/RouteMeta.tsx`
- Create: `zheyuetrading-site/public/robots.txt`
- Create: `zheyuetrading-site/public/sitemap.xml`
- Create: `zheyuetrading-site/public/favicon.svg`
- Modify: `zheyuetrading-site/index.html`
- Modify: `zheyuetrading-site/src/App.tsx`
- Test: `zheyuetrading-site/src/tests/navigation.test.tsx`

**Interfaces:**
- Produces:
  - `routeMeta: Record<string, { title: string; description: string }>`
  - `RouteMeta(): null`
- Consumes current route pathname.

- [ ] **Step 1: Write a failing metadata test**

```tsx
test("sets product page title and description", () => {
  render(
    <MemoryRouter initialEntries={["/products"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(document.title).toBe("Products | ZHEYUE TRADING");
  expect(
    document.querySelector('meta[name="description"]')?.getAttribute("content"),
  ).toContain("product categories");
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: FAIL because route metadata is not implemented.

- [ ] **Step 3: Implement metadata and crawl files**

Use a unique title and description for each of the six routes. Set `<html lang="en">`. Use canonical URLs based on `https://zheyuetrading.com/`. Include only verified Organization contact data and omit Product structured data fields that are not verified.

- [ ] **Step 4: Run tests**

Run: `pnpm --dir zheyuetrading-site test -- navigation.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add zheyuetrading-site
git commit -m "feat: add route SEO and crawl metadata"
```

### Task 9: Document editing and learning workflow

**Files:**
- Create: `zheyuetrading-site/README.md`

**Interfaces:**
- Produces a non-technical maintenance guide.
- Consumes final file paths and verified commands from Tasks 1-8.

- [ ] **Step 1: Write the guide**

Document:

- How to start the local preview
- How to change company contact details in `src/content/site.ts`
- How to add or rename a category in `src/content/products.ts`
- How to add a product image under `public/assets/products/`
- How to edit page copy without changing layout
- How the inquiry form works
- How to run tests and the production build
- Which details must remain factual

- [ ] **Step 2: Verify every documented command**

Run:

```bash
pnpm --dir zheyuetrading-site test
pnpm --dir zheyuetrading-site build
```

Expected: Both commands exit successfully.

- [ ] **Step 3: Commit**

```bash
git add zheyuetrading-site/README.md
git commit -m "docs: add website editing guide"
```

### Task 10: Visual, responsive, and final acceptance verification

**Files:**
- Modify: `zheyuetrading-site/src/styles/site.css` only for verified visual fixes
- Modify: other existing implementation files only when a failing check identifies a scoped defect

**Interfaces:**
- Consumes the built site and selected visual target.
- Produces verified desktop and mobile screenshots plus a passing build.

- [ ] **Step 1: Run the complete automated suite**

Run:

```bash
pnpm --dir zheyuetrading-site test
pnpm --dir zheyuetrading-site build
```

Expected: All tests pass and Vite creates `zheyuetrading-site/dist`.

- [ ] **Step 2: Open the local site in the in-app browser**

Start:

```bash
pnpm --dir zheyuetrading-site dev
```

Open the returned local URL using the in-app browser. Verify the visible Home page before interacting.

- [ ] **Step 3: Compare the Home page with the selected design**

Capture the implementation at 1440px and compare it directly with `outputs/zheyuetrading-new-site/selected-homepage-design.png`. Check:

- Section order and hierarchy
- Headline type and line length
- Ivory and ice-blue surfaces
- Product composition
- Category image crops
- Spacing, dividers, buttons, borders, and radius
- Inquiry section balance

Apply only evidence-based fixes and repeat the comparison.

- [ ] **Step 4: Verify responsive behavior**

Capture and inspect Home, Products, and Contact at 390px. Confirm:

- No horizontal overflow
- Mobile navigation opens, closes, and exposes all routes
- Hero, categories, process, and form stack correctly
- Email and WhatsApp values remain readable
- QR imagery does not dominate the screen

- [ ] **Step 5: Verify the complete buyer journey**

Check:

1. Home CTA reaches inquiry section.
2. Category link reaches the correct Products section.
3. Product inquiry prefills the product name.
4. Empty and invalid forms show correct inline errors.
5. A valid form opens a prefilled email draft and does not claim delivery.
6. WhatsApp action targets `8615888792022`.
7. All six routes and footer links work.

- [ ] **Step 6: Run the final suite after visual fixes**

Run:

```bash
pnpm --dir zheyuetrading-site test
pnpm --dir zheyuetrading-site build
```

Expected: All tests pass and the production build succeeds.

- [ ] **Step 7: Commit**

```bash
git add zheyuetrading-site
git commit -m "test: verify responsive website experience"
```
