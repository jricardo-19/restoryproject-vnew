import { useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { INSTAGRAM_URL, NAV_LINKS } from "../../data/navigation";

/** Navigasi utama di bagian atas halaman beserta menu drawer untuk mobile. */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Restory Project">
        <span className="logo-symbol">
          R<span>S</span>
        </span>
        <span className="logo-type">
          RESTORY
          <br />
          PROJECT
        </span>
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            className={item.active ? "active" : undefined}
            href={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="follow-top"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noreferrer"
      >
        <Instagram /> <span>Follow Us</span>
      </a>
    </header>
  );
}

export default Header;
