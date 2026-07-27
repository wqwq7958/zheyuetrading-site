# ZHEYUE TRADING Demo — Design QA

## Result

**Final result: passed**

The first-stage English B2B demo is complete and running locally. It positions
ZHEYUE as a global trading and sourcing company rather than a manufacturer.

## Reference-Derived Direction

The implementation uses the useful composition principles observed in the
approved reference:

- White sticky navigation with a clear quotation action
- Large, image-led opening statement
- Editorial section spacing and strong heading hierarchy
- Product-led visual grid
- Dark service band for contrast and process clarity
- Large proof gallery and a prominent contact section

The layout, wording, colors, grid and interaction patterns were created for
ZHEYUE and simplified for a trading company.

## Verified Business Content

- Established in 2015
- Global trading and sourcing positioning
- Furniture as the primary product category
- Doors & Windows, Pipes, Outdoor Furniture and Custom Products
- USA, Europe, Middle East and Australia target markets
- Supplier matching, custom solutions, export coordination, one-to-one service
  and accompanied factory visits
- No unsupported claims about owning factories, certifications, order volume
  or supplier counts

## Desktop Evidence

Evidence: `implementation-trading-desktop.png`

- Hero copy, navigation and primary actions render clearly
- All seven navigation destinations are present
- Product grid, About, Services, Why Choose Us, Projects and Contact sections
  render in the intended visual hierarchy
- Page width is 1280 px with no horizontal overflow
- Real supplier, production and loading photographs are used in the proof
  gallery

## Mobile Evidence

Evidence: `implementation-trading-mobile.png`

- Verified at 390 × 844 px
- Mobile navigation opens, exposes links and closes after navigation
- No horizontal overflow
- Hero copy remains readable over the image
- Product cards stack to a single column and keep clear image crops
- Form controls remain full-width and usable

## Inquiry Verification

- Selecting Furniture prefills `Furniture` in the inquiry form
- Empty submission displays Name, Email and Message errors
- Invalid email displays `Please enter a valid email.`
- Prepared email output includes company, product, quantity and destination
  market
- Email destination: `leona821129@vip.163.com`
- WhatsApp destination: `8615888792022`

## Technical Verification

- Browser console: no errors
- Node test suite: passed
- Vite production build: passed
- Static hosting worker tests: passed
- English page language, title and meta description are present

## Remaining P3 Launch Polish

These are intentionally outside the first-stage demo:

- Replace generated category atmosphere images with final approved catalogue
  photography when available
- Confirm the company address and add privacy/terms pages before public launch
- Connect the inquiry form to a real form or email service if automatic
  submission is required
