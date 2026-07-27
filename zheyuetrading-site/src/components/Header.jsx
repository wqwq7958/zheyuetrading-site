import { navigation } from "../site-content.js";

export function Header({ menuOpen, onToggle, onNavigate }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={onNavigate} aria-label="ZHEYUE TRADING home">
          <span className="brand-mark">Z</span>
          <span className="brand-copy">
            <strong>ZHEYUE</strong>
            <small>Trading &amp; Sourcing</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={onToggle}
        >
          <span />
          <span />
        </button>

        <nav
          id="site-navigation"
          className={`site-navigation ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={onNavigate}>{item.label}</a>
              </li>
            ))}
          </ul>
          <a className="header-quote" href="#contact" onClick={onNavigate}>
            Request a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
