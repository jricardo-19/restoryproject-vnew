import { useEffect, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { INSTAGRAM_URL, NAV_LINKS } from "../../data/navigation";

/** Navigasi utama dengan status section aktif dan drawer mobile yang aksesibel. */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Restory Project — Home" onClick={closeMenu}>
        <span className="logo-symbol" aria-hidden="true">R<span>S</span></span>
        <span className="logo-type">RESTORY<br />PROJECT</span>
      </a>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navigasi utama">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            className={activeHref === item.href ? "active" : undefined}
            href={item.href}
            aria-current={activeHref === item.href ? "location" : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a className="follow-top" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Ikuti Restory Project di Instagram (tab baru)">
        <Instagram aria-hidden="true" /> <span>Follow Us</span>
      </a>
    </header>
  );
}

export default Header;
