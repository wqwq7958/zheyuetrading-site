# ZHEYUE TRADING New Website Design

Date: 2026-07-26

## Objective

Build a new English-language marketing website for ZHEYUE TRADING. The primary audience is overseas procurement buyers. The site must help a visitor understand the sourcing service, browse product categories, trust the process, and start an inquiry.

The selected visual target is `outputs/zheyuetrading-new-site/selected-homepage-design.png` (the third approved visual direction).

## Scope

The first production-ready version will contain:

1. Home
2. Products
3. Sourcing Services
4. Quality Control
5. About Us
6. Contact

The website will be a responsive, frontend-focused marketing site. Product and company content will be stored in clearly separated local data files so the user can learn to update text, images, categories, and contact information without editing layout code.

## Visual Direction

- Warm, trustworthy international sourcing-service character.
- Ivory and very light blue surfaces.
- Cobalt-blue primary typography and actions.
- Restrained muted-green accents.
- Editorial serif headings paired with a clean sans-serif body font.
- Generous whitespace, thin dividers, minimal shadows, and limited corner rounding.
- Real product images rather than a city skyline or generic business imagery.
- No invented certifications, customers, testimonials, statistics, awards, factory claims, or staff identities.

The production implementation must reproduce the selected direction without copying text artifacts or incorrect details generated in the concept image.

## Global Navigation

The desktop header contains:

- ZHEYUE TRADING wordmark
- Home
- Products
- Sourcing Services
- Quality Control
- About Us
- Contact

On mobile, the links collapse into an accessible menu button. The active page is communicated using both color and a visible indicator. The header remains concise and does not obscure page content.

## Home Page

### Hero

Required copy:

- Heading: `Your Reliable Sourcing Partner in China`
- Supporting copy: `From product discovery to quality checks and delivery coordination, we help global buyers source with clarity and confidence.`
- Primary action: `Tell Us What You Need`
- Secondary action: `View Product Categories`

The hero combines the existing product categories into one clean editorial product composition. It does not use the Shanghai skyline.

### Product Categories

Show these five categories:

- Gardening & Outdoor
- Furniture
- Sanitary Products
- Daily Essentials
- OEM & Custom

Each category is a link to the relevant section on the Products page. Images must be accurate, consistently cropped, and described with useful alternative text.

### Sourcing Process

Show four clear stages:

1. Requirement
2. Supplier Sourcing
3. Sample & Quality Check
4. Order & Delivery Support

Copy must describe only services the company can actually provide. The process uses simple, consistent icons and short explanations.

### Inquiry Section

The home page ends with a compact inquiry form and direct contact methods.

Required contact details:

- Email: `leona821129@vip.163.com`
- WhatsApp: `+86 158 8879 2022`

The form contains:

- Name
- Email
- Product / category
- Estimated quantity
- Message

Required fields are Name, Email, and Message.

Because the first version has no server-side email service, successful validation opens the visitor's email application with a prefilled message addressed to `leona821129@vip.163.com`. A direct WhatsApp link is always available as an alternative. The website does not claim that a message was delivered when only an email application was opened.

## Products Page

The page groups products by the five approved categories. Each product entry contains:

- Accurate product name
- Product image
- Short factual description
- Optional material or size details when verified
- `Inquire About This Product` action

Unverified MOQ, price, certification, production capacity, delivery time, and material claims are omitted. Product inquiries prefill the selected product name in the inquiry workflow.

The existing mismatch between the collapsible rain barrel image and `Tree Bag` label must not be carried into the new site.

## Sourcing Services Page

Replace abstract cooperation language with practical buyer-oriented service information:

- Requirement clarification
- Product and supplier sourcing
- Quotation coordination
- Sample coordination
- Order follow-up
- Delivery support

Each section states what the service does and what information the buyer should provide.

## Quality Control Page

Explain the available quality workflow without inventing certifications:

- Sample confirmation
- Specification checklist
- Pre-shipment inspection coordination
- Packaging review
- Issue reporting and follow-up

The page uses process illustrations or product-detail photography. It does not claim ownership of factories or laboratories unless the user later provides evidence.

## About Us Page

Use the verified company description and address already present on the current website. Present:

- Company overview
- Product categories served
- Sourcing-service approach
- Shanghai contact address
- A direct inquiry action

Do not publish fabricated founding dates, employee counts, market coverage, partner counts, or team profiles.

## Contact Page

Provide:

- The same inquiry form behavior used on Home
- Clickable email link
- Clickable WhatsApp link
- WeChat QR code when the existing asset can be reused accurately
- Verified Shanghai address
- Embedded or linked map

All visible contact names must be consistent. Until the user confirms a preferred public contact name, the site will display only the company name, email, and communication channels.

## Content Architecture

Separate content from page layout:

- Site identity and navigation
- Contact details
- Product categories
- Individual products
- Service steps
- Quality-control steps

Pages consume these shared sources so a contact detail or category name is updated once and changes everywhere.

## Interaction and Data Flow

1. Navigation links route to real pages or anchored sections.
2. Category cards open the matching Products section.
3. Product inquiry actions pass the product name into the inquiry form.
4. Form validation runs before any email action.
5. A valid form builds a readable email subject and body, then opens the user's email client.
6. WhatsApp actions open a prefilled conversation with the verified number.
7. No inquiry data is stored locally or sent to an unapproved third-party service.

## Error Handling

- Missing required fields show an inline message beside the field.
- Invalid email format is explained in plain language.
- If the email client cannot open, the page keeps the entered content visible and presents the email address plus a copyable message.
- Images have a neutral fallback treatment and do not collapse the layout.
- External links use safe link attributes where applicable.
- The page never displays a false `Message sent` confirmation.

## SEO and Accessibility

- Set document language to English.
- Use a unique title and meta description for every page.
- Use one descriptive H1 per page and logical heading order.
- Add meaningful alt text to informative images and empty alt text only to decorative images.
- Ensure navigation, mobile menu, forms, and buttons work by keyboard.
- Provide visible focus styles, form labels, error associations, and adequate target sizes.
- Meet WCAG AA color-contrast targets.
- Add Organization and Product structured data only for verified facts.
- Include sitemap, robots rules, canonical URLs, and social sharing metadata.

## Responsive Behavior

Test at minimum:

- 1440px desktop
- 768px tablet
- 390px mobile

On smaller screens:

- Hero becomes a single-column layout.
- Product categories become a readable vertical or two-column list.
- Process steps stack in order.
- Inquiry fields use full width.
- Email and phone strings wrap without overflow.
- QR codes remain useful without dominating the screen.

## Performance

- Use correctly sized local images.
- Prefer WebP or AVIF where practical.
- Lazy-load below-the-fold images.
- Reserve image dimensions to prevent layout shift.
- Avoid heavy animation and unnecessary third-party scripts.
- Keep the initial page responsive on ordinary mobile networks.

## Verification

Before handoff:

- Compare the implemented home page against the selected design at the same viewport.
- Test all six routes.
- Test desktop and mobile navigation.
- Test category-to-product navigation.
- Test product-prefilled inquiries.
- Test required fields, invalid email, and the email-client fallback.
- Test WhatsApp URLs and contact consistency.
- Check that no fabricated claims or contact details were introduced.
- Run accessibility, responsive, link, and production-build checks.

## Out of Scope

- Ecommerce checkout and payments
- Customer accounts
- Inventory management
- CMS or WordPress administration
- Server-side inquiry storage
- Automated email delivery
- Multilingual content
- Publishing to the production domain

These can be added later as separate projects after the first site is reviewed.
