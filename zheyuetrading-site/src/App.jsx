import { useState } from "react";
import { Header } from "./components/Header.jsx";
import { InquiryForm } from "./components/InquiryForm.jsx";
import {
  About,
  Contact,
  DesignSupport,
  Hero,
  ProductGrid,
  Projects,
  Services,
  TrustStrip,
  WhyChooseUs,
} from "./components/SiteSections.jsx";
import { navigation } from "./site-content.js";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <a className="brand brand-footer" href="#home" aria-label="ZHEYUE TRADING home">
          <span className="brand-mark">Z</span>
          <span className="brand-copy">
            <strong>ZHEYUE</strong>
            <small>Trading &amp; Sourcing</small>
          </span>
        </a>
        <p>Global sourcing, supplier coordination and export support since 2015.</p>
        <nav aria-label="Footer navigation">
          {navigation.slice(1).map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
      </div>
      <div className="page-shell footer-bottom">
        <span>© 2026 ZHEYUE TRADING. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  function selectProduct(product) {
    setSelectedProduct(product);
    window.location.hash = "contact";
    window.setTimeout(() => document.getElementById("product")?.focus(), 250);
  }

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Header
        menuOpen={menuOpen}
        onToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <ProductGrid onSelectProduct={selectProduct} />
        <DesignSupport />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Contact>
          <InquiryForm selectedProduct={selectedProduct} />
        </Contact>
      </main>
      <Footer />
    </>
  );
}
