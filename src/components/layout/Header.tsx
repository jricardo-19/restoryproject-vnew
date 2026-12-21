import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";
import logoRs from "../../asset/logo-rs/logo-rs-hitam.png";

interface HeaderProps {
  currentProductId?: string | null;
  onNavigateHome?: (hash?: string) => void;
}

/** Sticky navigation dengan logo di kiri dan menu navigasi di kanan. */
export function Header({ currentProductId, onNavigateHome }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (currentProductId) {
      setActiveHref("#product");
      return;
    }

    const sections = NAV_LINKS.map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [currentProductId]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") closeMenu(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (currentProductId && onNavigateHome) {
      event.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <header className="header">
      <a
        href="#home"
        className="logo"
        aria-label="Restory Project — Beranda"
        onClick={(e) => handleLinkClick(e, "#home")}
      >
        <img src={logoRs} alt="Restory Project" className="logo-img" />
      </a>

      <nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navigasi utama">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            className={activeHref === item.href ? "active" : undefined}
            href={item.href}
            aria-current={activeHref === item.href ? "location" : undefined}
            onClick={(e) => handleLinkClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>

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
    </header>
  );
}
