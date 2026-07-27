# ZHEYUE TRADING English Website Demo Redesign

Date: 2026-07-27

## Objective

Create a high-quality, responsive English corporate website demo for ZHEYUE TRADING, positioned as a `Global Trading & Sourcing Company`.

The primary audience is B2B buyers in the USA, Europe, the Middle East, and Australia. The demo must quickly explain what the company can source, how it coordinates suppliers and export orders, and how a buyer can start an inquiry.

The visual reference is `https://www.meitongjc.com/en`. The redesign may borrow its broad composition—large photography, restrained navigation, white space, product presentation, company facts, and project imagery—but must not copy its brand, text, images, factory identity, or complex interaction patterns.

## Confirmed Company Positioning

- Company type: global trading and sourcing company
- Established: 2015
- Primary commercial strength: furniture sourcing and supplier coordination
- Additional categories: doors and windows, pipes, outdoor furniture, and custom products
- Service model: buyers submit requirements; ZHEYUE identifies and coordinates suitable factories
- Advantages:
  - Global sourcing
  - Supplier network
  - Custom solutions
  - Export service
  - One-to-one project support
  - Accompanied factory visits

The website must not describe partner factories as ZHEYUE-owned factories.

## First-Stage Scope

The first-stage demo contains four principal content areas:

1. Home
2. Products
3. About Us
4. Contact

The main navigation also exposes Services, Why Choose Us, and Projects as concise homepage sections. Every navigation item must lead to working content; there will be no dead links.

The demo is frontend-only. It does not include login, administration, AI features, a database, ecommerce, or server-side inquiry storage.

## Recommended Layout

### Header

- White or translucent-white sticky header
- ZHEYUE TRADING wordmark
- Home, About Us, Products, Services, Why Choose Us, Projects, and Contact
- A compact `Request a Quote` action
- Accessible mobile menu at smaller breakpoints

### Hero

Use a wide, premium furniture or interior image rather than a factory image.

Required message:

- Eyebrow: `GLOBAL TRADING & SOURCING COMPANY`
- Heading: `Sourcing Made Clear. Trade Made Simple.`
- Supporting text: `We connect global buyers with reliable suppliers in China, coordinating products, customization, quality follow-up and export delivery through one dedicated contact.`
- Primary action: `Start a Sourcing Project`
- Secondary action: `Explore Products`

The hero uses a restrained dark overlay where required for text readability. Animation is limited to a subtle initial reveal.

### Trust Strip

Show four factual trust points:

- Established in 2015
- Serving Global Markets
- One-to-One Support
- Accompanied Factory Visits

Do not invent country counts, supplier counts, order volumes, certifications, or customer logos.

### Product Categories

Use an editorial image grid with furniture receiving the largest visual area.

Categories:

1. Furniture
2. Doors & Windows
3. Pipes
4. Outdoor Furniture
5. Custom Products

Each category includes a short buyer-oriented description and an inquiry action. A selected product category prefills the inquiry form.

Use supplied real product photography where it accurately represents the category. Generate only brand-neutral missing imagery, such as a clean doors-and-windows category visual, and do not generate fake customer projects or factory evidence.

### Services

Present the trading workflow in five concise stages:

1. Share Your Requirements
2. Supplier Matching
3. Quotation & Sample
4. Quality and Order Follow-up
5. Export Coordination

The copy makes clear that ZHEYUE coordinates partner factories rather than manufacturing every product directly.

### Why Choose Us

Use six compact capability blocks:

- Global Sourcing
- Reliable Supplier Network
- Custom Solutions
- Export Coordination
- Accompanied Factory Visits
- Dedicated One-to-One Support

Icons must come from a consistent open-source icon library. Do not use emoji, improvised text symbols, or fabricated certifications.

### About Us

Use a split image-and-copy layout.

Required themes:

- Founded in 2015
- Serving buyers across the USA, Europe, the Middle East, and Australia
- Furniture is a major cooperation category
- Broad sourcing capability for buyer-specified products
- One dedicated contact coordinates requirements, supplier communication, factory visits, order follow-up, and export preparation

Use real collaboration or supplier-visit photography. Captions must identify these as partner or supplier locations where applicable.

### Projects and Sourcing Evidence

Create a visual strip using 8–12 selected real photographs:

- Furniture and product sourcing
- Supplier visits
- Factory production environments
- Quality or specification follow-up
- Packing and container loading

Factory names, partner branding, faces, vehicle plates, and other sensitive identifiers must be cropped or softened when needed. Photos must not imply factory ownership.

### Contact

Use a compact B2B inquiry area with:

- Name
- Company
- Email
- Product category
- Estimated quantity
- Destination market
- Message

Required fields are Name, Email, and Message.

The first-stage demo uses a prefilled email action and a direct WhatsApp link. It must not show a false `Message sent` confirmation.

Verified contact details:

- Email: `leona821129@vip.163.com`
- WhatsApp: `+86 158 8879 2022`

## Visual System

- Style: premium European and American B2B corporate
- Background: white and warm off-white
- Text: deep navy and charcoal
- Accent: restrained warm orange or bronze, inspired by the reference site's corporate contrast
- Typography: elegant serif or high-contrast display type for major headings, clean sans-serif for navigation and body copy
- Photography: large, real, consistently cropped
- Spacing: generous white space and clear vertical rhythm
- Decoration: thin rules, subtle overlays, minimal shadows, limited border radii
- Motion: light reveal transitions only; no heavy carousel or complex scroll effects

## Technical Structure

Build inside the existing Vite and React project.

Target component boundaries:

- `Header`
- `Hero`
- `TrustStrip`
- `ProductGrid`
- `ServiceProcess`
- `WhyChooseUs`
- `About`
- `ProjectGallery`
- `InquiryForm`
- `Footer`

Place product, service, trust, and gallery content in dedicated data modules so categories, wording, and images can be updated without changing layout code.

The existing Sites-compatible files and worker tests must remain intact.

## Responsive Behavior

Test at minimum:

- 1440px desktop
- 768px tablet
- 390px mobile

On mobile:

- Navigation collapses into an accessible menu
- Hero text remains readable over the image
- Product grid becomes a single-column or balanced two-column layout
- Furniture remains visually prominent
- Service stages stack in order
- Gallery crops preserve people and products
- Contact fields use full width
- No horizontal overflow is allowed

## Accessibility and SEO

- Document language is English
- One descriptive H1
- Logical heading levels
- Meaningful alternative text for informative images
- Keyboard-operable navigation and form
- Visible focus styles
- Plain-language form validation
- WCAG AA color contrast
- Updated title and meta description for global trading and sourcing
- Lazy loading for below-the-fold photography

## Error Handling

- Missing required fields show inline messages
- Invalid email format is explained clearly
- Form content remains visible if the email application cannot open
- Image failures keep the layout stable
- External links use safe attributes
- No inquiry data is stored

## Verification

Before handoff:

- Compare the implementation with the approved design direction and reference composition
- Verify desktop, tablet, and mobile layouts
- Test every navigation item
- Test product-to-inquiry prefilling
- Test form validation, email action, and WhatsApp link
- Check all imagery and captions for accurate trade-company wording
- Confirm no fabricated factory ownership, statistics, certifications, or customer claims
- Run the content tests, production build, and Sites worker tests
- Inspect the running demo in the in-app browser and check console errors

## Out of Scope

- Login or accounts
- CMS or admin interface
- AI features
- Database
- Ecommerce checkout
- Automated email delivery
- Product pricing
- Production deployment

