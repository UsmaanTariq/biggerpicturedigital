"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHowWeWork = pathname === "/how-we-work";
  const isPricing = pathname === "/pricing";
  const isServices = pathname === "/" && hash === "#services";
  const isWork = pathname === "/" && hash === "#portfolio";
  const isHome = pathname === "/" && !isServices && !isWork;

  const navItems = [
    { label: "Home", href: "/", active: isHome },
    { label: "How We Work", href: "/how-we-work", active: isHowWeWork },
    { label: "Services", href: "/#services", active: isServices },
    { label: "Work", href: "/#portfolio", active: isWork },
    { label: "Pricing", href: "/pricing", active: isPricing },
  ];

  return (
    <header className="site-header">
      <div className="container top-nav">
        <Link href="/" className="brand-lockup">
          <span className="brand-mark">BP</span>
          <span className="brand-text">Bigger Picture Digital</span>
        </Link>

        <nav className="pill-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`pill-item${item.active ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <Link href="/#contact" className="btn btn-small">
            Book Call
          </Link>
          <button
            className="hamburger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`hline${menuOpen ? " open" : ""}`} />
            <span className={`hline${menuOpen ? " open" : ""}`} />
            <span className={`hline${menuOpen ? " open" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`mobile-nav-item${item.active ? " is-active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn"
            style={{ marginTop: 6 }}
            onClick={() => setMenuOpen(false)}
          >
            Book a Free Call
          </Link>
        </nav>
      )}
    </header>
  );
}
