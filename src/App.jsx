import { useEffect, useState } from "react";
import { buildMailto, buildWhatsAppUrl, contact, validateInquiry } from "./inquiry.js";
import { buyerTypes, getProductCategoryByPath, productCategories, sourcingCapabilities } from "./product-categories.js";
import { socialLinkItems } from "./social-links.js";

const realAsset = (name) => `/assets/real/${name}`;
const brandLogo = "/assets/brand/zheyue-logo.png";

const advantages = [
  ["18+ Years of Sourcing Experience", "Our founder began working in international trade in 2006 and has built long-term sourcing experience with global buyers."],
  ["Direct Communication", "Customers can communicate directly with our team and decision makers, reducing delays and unclear handovers."],
  ["Reliable Manufacturing Partners", "We work with suitable manufacturing partners across different categories instead of presenting ourselves as a single factory."],
  ["Flexible OEM Solutions", "We support product development, customized packaging, samples, production follow-up and export coordination."],
];

const services = [
  ["Product Sourcing", "We understand your product target, market, quality level and budget, then identify suitable manufacturing partners."],
  ["Supplier Matching", "We compare manufacturer capability, communication quality, sample feasibility and cooperation fit."],
  ["OEM & Product Development", "We coordinate custom details, design requirements, packaging, prototypes and sample confirmation."],
  ["Quality Coordination", "We support practical quality checkpoints, factory visits, inspection communication and issue follow-up."],
  ["Export Support", "We help coordinate packaging details, shipment preparation, order follow-up and export communication."],
];

const process = [
  ["01", "Understand Customer Requirements", "We clarify product, quantity, target market, budget, design requirements, packaging and timeline."],
  ["02", "Find Suitable Manufacturing Partners", "We compare manufacturing options and select partners that fit the project instead of forcing one fixed supplier."],
  ["03", "Product Development", "We coordinate samples, specifications, material choices, customization and packaging details."],
  ["04", "Quality Follow-up", "We follow key production stages, arrange practical checks and communicate issues before shipment."],
  ["05", "Export Support", "We help with shipment preparation, packaging confirmation, document communication and delivery follow-up."],
];

const manufacturingNetwork = [
  {
    title: "Manufacturing Partner Facilities",
    image: "china-manufacturing-partner-facility.webp",
    alt: "Zheyue Trading manufacturing partner production facility in China",
  },
  {
    title: "Production Line Reviews",
    image: "manufacturing-partner-production-line.webp",
    alt: "Manufacturing partner production line reviewed by Zheyue Trading",
  },
  {
    title: "Quality Inspection Support",
    image: "factory-quality-inspection.webp",
    alt: "Zheyue Trading coordinating quality inspection with manufacturing partner",
  },
  {
    title: "Shipment Coordination",
    image: "warehouse-export-support.webp",
    alt: "Zheyue Trading export support and warehouse shipment coordination",
  },
];

const customerStories = [
  {
      market: "Israel Distributor",
      products: "Furniture, garden tools and hardware products",
      story: "Started from a small trial order and developed into a long-term partnership through trust and continuous cooperation.",
      image: "customer-success-israel-distributor.jpg",
      alt: "Zheyue Trading founder meeting an international customer",
  },
  {
      market: "New Zealand Brand",
      products: "Baby diapers and pull-up pants",
      story: "Supported product development, testing and communication, leading to a five-year cooperation agreement.",
      image: "customer-success-australia-brand.webp",
      alt: "Zheyue Trading customer visit for product sourcing and brand cooperation",
  },
  {
      market: "Saudi Startup",
      products: "Photo albums, frames and packaging products",
      story: "Helped a startup build a supply chain from the beginning with flexible sourcing and communication support.",
      image: "customer-success-new-zealand-brand.webp",
      alt: "Zheyue Trading business meeting with international startup partners",
  },
  {
      market: "Australia Brand",
      products: "OEM pet products",
      story: "Supported design development, 3D prototype confirmation and mold production communication.",
      image: "customer-success-saudi-startup.webp",
      alt: "Zheyue Trading customer visit for OEM product development",
  },
];

const faqs = [
  {
    question: "Can you source products that are not listed on your website?",
    answer: "Yes. We provide flexible sourcing solutions according to customer requirements.",
  },
  {
    question: "Do you work with small businesses?",
    answer: "Yes. We support small and medium-sized buyers with flexible solutions.",
  },
  {
    question: "Are you a factory or a trading company?",
    answer: "We are a China sourcing solution partner. We help buyers find and coordinate with suitable manufacturing partners.",
  },
  {
    question: "Can you support OEM or customized products?",
    answer: "Yes. We support product development, packaging requirements, sample follow-up, 3D prototype confirmation and supplier communication.",
  },
];

function SocialIcon({ platform }) {
  if (platform === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88v2.29h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.71 3.71 0 0 1-1.38-.9 3.71 3.71 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.77.13 4.9.33 4.14.63a5.87 5.87 0 0 0-2.12 1.39A5.87 5.87 0 0 0 .63 4.14C.33 4.9.13 5.77.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.39 2.12a5.87 5.87 0 0 0 2.12 1.39c.76.3 1.63.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.87 5.87 0 0 0 2.12-1.39 5.87 5.87 0 0 0 1.39-2.12c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.39-2.12A5.87 5.87 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.13-2.14C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.37.5A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.13 2.14c1.87.5 9.37.5 9.37.5s7.5 0 9.37-.5a3.02 3.02 0 0 0 2.13-2.14c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

function ProductCategoryGrid() {
  return (
    <div className="category-grid">
      {productCategories.map((item, index) => (
        <article className="category-card reveal" style={{ "--delay": `${index * 90}ms` }} key={item.path}>
          <a className="category-card-link" href={item.path} aria-label={`View ${item.title}`}>
            <div className="category-card-image">
              <img src={item.image} alt={`${item.title} sourcing category by Zheyue Trading`} loading="lazy" />
            </div>
            <div className="category-card-body">
              <h3>{item.title}</h3>
              <p>{item.cardIntro}</p>
              <span className="category-card-footer">View Details</span>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

function ProductDetailPage({ category }) {
  return (
    <div className="product-detail-page">
      <section className="category-hero">
        <div className="category-hero-image reveal slide-left">
          <img src={category.heroImage} alt={`${category.title} sourcing solutions by Zheyue Trading`} />
        </div>
        <div className="category-hero-copy reveal slide-right">
          <a className="category-back-link" href="/#products">← Back to Product Solutions</a>
          <span className="eyebrow">Product Sourcing Category</span>
          <h1>{category.title}</h1>
          <p className="category-subtitle">{category.subtitle}</p>
          <p>{category.description}</p>
          <a className="button primary" href="/#contact">Request Sourcing Support</a>
        </div>
      </section>

      <section className="section">
        <div className="section-heading reveal">
          <span className="eyebrow">Representative Products</span>
          <h2>Product directions we can help source</h2>
          <p>These examples show sourcing directions, not a fixed online catalog. We match products according to your market, order size and customization needs.</p>
        </div>
        <div className="detail-product-grid">
          {category.products.map((product, index) => (
            <article className="detail-product-card reveal" style={{ "--delay": `${index * 70}ms` }} key={product.name}>
              <img src={product.image} alt={product.alt} loading="lazy" />
              <div className="detail-product-body">
                <h3>{product.name}</h3>
                <span className="oem-pill">OEM Available</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section blue category-support">
        <div className="support-columns">
          <div className="support-panel reveal">
            <span className="eyebrow">What We Provide</span>
            <h2>Sourcing capability for practical buyer needs</h2>
            <div className="capability-grid">
              {sourcingCapabilities.map((capability) => (
                <div className="capability-card" key={capability}>{capability}</div>
              ))}
            </div>
          </div>
          <div className="support-panel reveal">
            <span className="eyebrow">For</span>
            <h2>Suitable for growing international buyers</h2>
            <div className="buyer-grid">
              {buyerTypes.map((buyer) => (
                <div className="buyer-card" key={buyer}>{buyer}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="category-cta">
        <div className="category-cta-inner reveal">
          <span className="eyebrow">Can&apos;t Find Your Product?</span>
          <h2>We can help source products from China.</h2>
          <a className="button primary" href="/#contact">Start Your Project</a>
        </div>
      </section>
    </div>
  );
}

function InquiryForm() {
  const [values, setValues] = useState({ name: "", email: "", product: "", quantity: "", message: "" });
  const [errors, setErrors] = useState({});
  const field = (key) => ({ value: values[key], onChange: (event) => setValues({ ...values, [key]: event.target.value }) });

  function submit(event) {
    event.preventDefault();
    const next = validateInquiry(values);
    setErrors(next);
    if (!Object.keys(next).length) window.location.href = buildMailto(values);
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Name *
          <input {...field("name")} />
          {errors.name && <small>{errors.name}</small>}
        </label>
        <label>
          Email *
          <input type="email" {...field("email")} />
          {errors.email && <small>{errors.email}</small>}
        </label>
      </div>
      <label>
        Product / category
        <input placeholder="e.g. outdoor chairs, OEM packaging, daily products" {...field("product")} />
      </label>
      <label>
        Estimated quantity
        <input placeholder="e.g. 500 pieces / one container / trial order" {...field("quantity")} />
      </label>
      <label>
        Message *
        <textarea placeholder="Share product details, target market, design needs, packaging or shipment requirements." {...field("message")} />
        {errors.message && <small>{errors.message}</small>}
      </label>
      <button className="button primary" type="submit">Prepare Email Inquiry</button>
      <p className="note">This opens a prepared email in your email application. Nothing is sent automatically.</p>
    </form>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeCategory = getProductCategoryByPath(window.location.pathname);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -70px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeCategory?.path]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="brand" href="/" onClick={() => setMenuOpen(false)}>
          <img className="brand-logo" src={brandLogo} alt="Zheyue Trading logo" />
          <span className="brand-text">
            <span>ZHEYUE</span>
            <small>Trading Solution</small>
          </span>
        </a>
        <button className="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        <nav className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="/#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="/#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="/#why" onClick={() => setMenuOpen(false)}>Why Choose Us</a>
          <a href="/#founder" onClick={() => setMenuOpen(false)}>Founder Story</a>
          <a href="/#network" onClick={() => setMenuOpen(false)}>Network</a>
          <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main id="main">
        {activeCategory ? (
          <ProductDetailPage category={activeCategory} />
        ) : (
          <>
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
             <img
               src={realAsset("zheyu-hero-sourcing-review-2026.jpg")}
               alt="Zheyue Trading team reviewing artificial grass samples with an international customer"
             />
          </div>
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">China Made Simple. Business Made Personal.</span>
            <h1>Your Trusted China Sourcing Solution Partner</h1>
            <p className="hero-lead">Helping global businesses source reliable products from China through trusted manufacturing networks, personalized service, and flexible sourcing solutions.</p>
            <div className="actions">
              <a className="button primary" href="#contact">Start Your Project</a>
              <a className="button secondary" href="#contact">Contact Us</a>
            </div>
            <div className="hero-proof" aria-label="Company highlights">
              <span>18+ Years Experience</span>
              <span>Direct Decision-Maker Communication</span>
              <span>Reliable Manufacturing Partners</span>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div><b>2006</b><span>International Trade Journey</span></div>
          <div><b>18+</b><span>Years Sourcing Experience</span></div>
          <div><b>1:1</b><span>Personal Buyer Support</span></div>
          <div><b>OEM</b><span>Custom Development</span></div>
        </section>

        <section className="section split reveal" id="about">
          <div>
            <span className="eyebrow">About Zheyue Trading</span>
            <h2>We help growing businesses source from China with clearer communication and reliable follow-up.</h2>
          </div>
          <div className="copy-stack">
            <p>ZHEYUE TRADING SOLUTION PTE. LTD. is built for importers, distributors, brand owners, contractors and growing businesses that need more than a product list.</p>
            <p>We support overseas buyers by matching project requirements with suitable Chinese manufacturing partners, coordinating details, following production progress and keeping communication practical.</p>
            <p>Our value is personal service: customers can communicate directly with our team and decision makers, making sourcing from China easier, more transparent and more reliable.</p>
            <a className="text-link" href="#founder">Read the Founder Story</a>
          </div>
        </section>

        <section className="section blue" id="why">
          <div className="section-heading">
            <span className="eyebrow">Why Choose Us</span>
            <h2>A sourcing partner focused on trust, flexibility and real business relationships.</h2>
          </div>
          <div className="advantage-grid">
            {advantages.map(([title, copy], index) => (
              <article className="reveal stagger-card" style={{ "--delay": `${index * 110}ms` }} key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section founder" id="founder">
          <div className="founder-image-card reveal slide-left">
            <img src={realAsset("zheyue-founder-story.webp")} alt="Founder of Zheyue Trading with international business experience" loading="lazy" />
          </div>
          <div className="copy-stack reveal slide-right">
            <span className="eyebrow">Founder Story</span>
            <h2>18 Years Building Connections Between Global Buyers and Chinese Manufacturers</h2>
            <p>Every successful business relationship starts with trust. My journey in international trade began in 2006.</p>
            <p>Over the past 18 years, I have worked closely with overseas buyers and Chinese manufacturers, helping businesses discover reliable suppliers, develop products and build long-term partnerships.</p>
            <p>I learned that sourcing from China is not only about finding products. It is about finding the right manufacturing partner, communicating clearly, controlling quality and creating a supply chain that supports long-term growth.</p>
            <p>This experience led me to establish ZHEYUE TRADING SOLUTION PTE. LTD. Our mission is to make sourcing from China easier, more transparent and more reliable for global businesses.</p>
            <a className="button secondary" href="#contact">Talk to the Team</a>
          </div>
        </section>

        <section className="section reveal" id="network">
          <div className="section-heading">
            <span className="eyebrow">Our Manufacturing Network</span>
            <h2>Our Manufacturing Partners</h2>
            <p>With 18 years of experience working with Chinese manufacturers, we have built reliable relationships across different industries. We use these relationships to help buyers review capability, production conditions, quality communication and shipment readiness.</p>
          </div>
          <div className="network-grid">
            {manufacturingNetwork.map((item, index) => (
              <figure className="network-card reveal" style={{ "--delay": `${index * 90}ms` }} key={item.title}>
                <img src={realAsset(item.image)} alt={item.alt} loading="lazy" />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section blue" id="products">
          <div className="section-heading">
            <span className="eyebrow">Product Solutions</span>
            <h2>Focused sourcing categories, not a random product catalog.</h2>
            <p>Our website shows representative sourcing directions. If your product is not listed, we can help source it from China based on your target market, quality level and order plan.</p>
          </div>
          <ProductCategoryGrid />
          <div className="product-note reveal">
            <h3>Can&apos;t find your product?</h3>
            <p>We can help source it from China. Send us your product idea, reference image, target price, quantity and market requirements.</p>
          </div>
        </section>

        <section className="section reveal" id="services">
          <div className="section-heading">
            <span className="eyebrow">Our Services</span>
            <h2>Practical sourcing support from product idea to export preparation.</h2>
          </div>
          <div className="service-grid">
            {services.map(([title, copy], index) => (
              <article className="reveal stagger-card" style={{ "--delay": `${index * 90}ms` }} key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section process-section reveal" id="process">
          <div className="section-heading">
            <span className="eyebrow">How We Work</span>
            <h2>Our Sourcing Process</h2>
          </div>
          <div className="process-list">
            {process.map(([number, title, copy]) => (
              <article key={number}>
                <b>{number}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section blue reveal" id="projects">
          <div className="section-heading">
            <span className="eyebrow">Customer Success Stories</span>
            <h2>Real cooperation experience, presented without private customer details.</h2>
          </div>
          <div className="story-grid">
            {customerStories.map((story, index) => (
              <article className="story-card reveal" style={{ "--delay": `${index * 90}ms` }} key={story.market}>
                <img src={realAsset(story.image)} alt={story.alt} loading="lazy" />
                <div>
                  <span>{story.market}</span>
                  <h3>{story.products}</h3>
                  <p>{story.story}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section blue faq-section reveal" id="faq">
          <div className="section-heading">
            <span className="eyebrow">FAQ</span>
            <h2>Common questions from new buyers.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.question} open={item.question === faqs[0].question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section contact-section reveal" id="contact">
          <div className="contact-copy">
            <span className="eyebrow">Tell Us What You Need</span>
            <h2>Start your sourcing project with a clear product brief.</h2>
            <p>Share your product idea, quantity, market, design needs and customization requirements. We will reply with next steps and suitable sourcing direction.</p>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p><a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp: {contact.whatsapp}</a></p>
          </div>
          <InquiryForm />
        </section>
          </>
        )}
      </main>

      <footer>
        <div className="footer-brand">
          <img className="footer-logo" src={brandLogo} alt="Zheyue Trading logo" />
          <div>
            <b>ZHEYUE TRADING SOLUTION PTE. LTD.</b>
            <p>Your trusted China sourcing solution partner.</p>
            <small>© 2026 ZHEYUE TRADING. All rights reserved.</small>
          </div>
        </div>
        <div className="social-block">
          <span>Follow Zheyue Trading</span>
          <div className="social-links">
            {socialLinkItems.map((item) => (
              <a
                className="social-icon"
                href={item.url}
                key={item.key}
                aria-label={item.label}
                title={item.label}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon platform={item.platform} />
                <span className="sr-only">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
