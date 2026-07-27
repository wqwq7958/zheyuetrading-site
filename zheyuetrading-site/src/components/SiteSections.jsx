import {
  advantages,
  designSteps,
  productCategories,
  projectEvidence,
  serviceSteps,
  targetMarkets,
  trustPoints,
} from "../site-content.js";
import { buildWhatsAppUrl, contact } from "../inquiry.js";

function SectionHeading({ eyebrow, title, intro, light = false }) {
  return (
    <div className={`section-heading ${light ? "is-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="/assets/trading/outdoor-hero.webp"
        alt="Contemporary outdoor dining and lounge furniture on a landscaped terrace"
      />
      <div className="hero-shade" />
      <div className="hero-content page-shell">
        <p className="hero-kicker">GLOBAL TRADING & SOURCING COMPANY</p>
        <h1 id="hero-title">Outdoor living,<br />sourced with purpose.</h1>
        <p className="hero-lead">
          From outdoor collections to everyday products, we connect global buyers with
          suitable suppliers and support custom development from brief to export.
        </p>
        <div className="hero-actions">
          <a className="button button-accent" href="#contact">Start a Sourcing Request</a>
          <a className="text-link text-link-light" href="#products">
            Explore Products <span aria-hidden="true">↘</span>
          </a>
        </div>
        <ul className="hero-markets" aria-label="Primary markets">
          {targetMarkets.map((market) => <li key={market}>{market}</li>)}
        </ul>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to company introduction">
        <span>Discover</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Company facts">
      <div className="trust-grid page-shell">
        {trustPoints.map((point) => (
          <div className="trust-point" key={point.label}>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductGrid({ onSelectProduct }) {
  return (
    <section className="section products-section" id="products" aria-labelledby="products-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="WHAT WE SOURCE"
            title="Outdoor furniture first. Sourcing without limits."
            intro="Outdoor furniture is a key strength, supported by broad sourcing for furniture, daily essentials, project products and custom OEM requirements."
          />
          <p className="section-index">01</p>
        </div>

        <div className="product-grid">
          {productCategories.map((category, index) => (
            <article
              className={`product-card ${category.feature ? "is-featured" : ""}`}
              key={category.name}
            >
              <img
                src={category.image}
                alt={`${category.name} sourcing category`}
                loading={index > 1 ? "lazy" : undefined}
              />
              <div className="product-overlay" />
              <div className="product-copy">
                <p>{String(index + 1).padStart(2, "0")}</p>
                <h3>{category.name}</h3>
                <span>{category.description}</span>
                <button type="button" onClick={() => onSelectProduct(category.name)}>
                  Inquire about {category.name}
                  <i aria-hidden="true">↗</i>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DesignSupport() {
  return (
    <section className="design-section" aria-labelledby="design-title">
      <div className="page-shell design-intro">
        <div>
          <p className="eyebrow">DESIGN & DEVELOPMENT</p>
          <h2 id="design-title">From idea to<br />production-ready brief.</h2>
        </div>
        <div className="design-copy">
          <p className="design-lead">
            Our design team helps translate reference images, market needs and product
            ideas into clearer specifications for suitable supplier partners.
          </p>
          <p>
            We can support materials, finishes, dimensions, samples and packaging while
            keeping one communication flow from concept review to export coordination.
          </p>
          <a className="text-link text-link-light" href="#contact">
            Start a custom project <span aria-hidden="true">↗</span>
          </a>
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

export function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="From brief to export, in one clear flow."
            intro="You keep one point of contact while we coordinate suppliers, details and progress behind the scenes."
            light
          />
          <p className="section-index light">02</p>
        </div>
        <ol className="service-steps">
          {serviceSteps.map((step) => (
            <li key={step.number}>
              <span className="step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="section advantages-section" id="why-us" aria-labelledby="advantages-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="WHY ZHEYUE"
            title="Built for buyers who need clarity, not complexity."
            intro="A practical sourcing partner for outdoor furniture, multi-category orders, design development and export coordination."
          />
          <p className="section-index">03</p>
        </div>
        <div className="advantage-grid">
          {advantages.map((advantage, index) => (
            <article key={advantage.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{advantage.title}</h3>
              <p>{advantage.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-image-wrap">
        <img
          src="/assets/partners/international-team-visit.webp"
          alt="International buyers and sourcing partners during a supplier visit in China"
          loading="lazy"
        />
        <div className="about-image-note">
          <span>01</span>
          <p>Supplier visits<br />coordinated in China</p>
        </div>
      </div>
      <div className="about-copy">
        <p className="eyebrow">ABOUT ZHEYUE</p>
        <h2 id="about-title">Established in 2015.<br />Focused on long-term trade.</h2>
        <p className="about-lead">
          ZHEYUE TRADING is a global trading and sourcing company serving buyers in
          the USA, Europe, the Middle East and Australia.
        </p>
        <p>
          We are not limited to one production category. Our work begins with your
          requirements: we identify suitable supplier partners, compare options,
          coordinate samples and specifications, follow the order and support export
          preparation.
        </p>
        <p>
          When in-person evaluation matters, we can arrange and accompany supplier
          visits so communication stays direct and decisions stay informed.
        </p>
        <a className="text-link" href="#contact">Discuss your next project <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="PROJECT EVIDENCE"
            title="Real visits. Real follow-up. Real export work."
            intro="A selection of supplier visits, production follow-up and loading coordination from our work."
          />
          <p className="section-index">04</p>
        </div>
        <div className="project-grid">
          {projectEvidence.map((item, index) => (
            <figure className={`project-card project-card-${index + 1}`} key={`${item.image}-${item.label}`}>
              <img src={item.image} alt={item.label} loading="lazy" />
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ children }) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-shell contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">START A CONVERSATION</p>
          <h2 id="contact-title">Tell us what you need.<br />We’ll map the next step.</h2>
          <p>
            Share a product, drawing, reference photo or short brief. We will review
            it and reply with the information needed to move forward.
          </p>
          <div className="contact-lines">
            <a href={`mailto:${contact.email}`}>
              <span>Email</span>
              <strong>{contact.email}</strong>
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
              <span>WhatsApp</span>
              <strong>{contact.whatsapp}</strong>
            </a>
          </div>
        </div>
        <div className="form-panel">{children}</div>
      </div>
    </section>
  );
}
