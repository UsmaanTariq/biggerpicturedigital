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
  const isServices = pathname === "/" && hash === "#services";
  const isWork = pathname === "/" && hash === "#portfolio";
  const isHome = pathname === "/" && !isServices && !isWork;

  const navItems = [
    { label: "Home", href: "/", active: isHome },
    { label: "How We Work", href: "/how-we-work", active: isHowWeWork },
    { label: "Services", href: "/#services", active: isServices },
    { label: "Work", href: "/#portfolio", active: isWork },
  ];

  return (
    <header className="sticky top-0 z-20 bg-[rgba(247,249,255,0.9)] backdrop-blur-md border-b border-[rgba(228,233,245,0.85)]">
      <div className="container flex items-center justify-between gap-4 min-h-[74px]">

        <Link href="/" className="inline-flex items-center gap-2.5 no-underline shrink-0">
          <span
            className="w-[34px] h-[34px] rounded-[10px] inline-flex items-center justify-center text-[0.78rem] font-extrabold text-white"
            style={{ background: "linear-gradient(135deg, #4338ca 0%, #312e81 100%)" }}
          >
            BP
          </span>
          <span className="hidden sm:block text-[0.95rem] font-bold tracking-[-0.01em] text-ink">
            Bigger Picture Digital
          </span>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-[3px] rounded-full border border-[#2f2a58] bg-[#2a2451] p-[5px]"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`no-underline text-[0.82rem] font-semibold rounded-full px-3.5 py-[7px] transition-[background,color] duration-200 whitespace-nowrap ${
                item.active
                  ? "bg-white text-[#231f4a]"
                  : "text-white/80 hover:bg-white/[0.18]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link href="/#contact" className="btn btn-small">
            Book Call
          </Link>
          <button
            className="lg:hidden flex flex-col justify-center items-center gap-[5px] w-[38px] h-[38px] border border-[#e4e9f5] rounded-[10px] bg-white cursor-pointer p-0 shrink-0"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`block w-[18px] h-[2px] bg-ink rounded-sm transition-[transform,opacity] duration-[220ms] ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block w-[18px] h-[2px] bg-ink rounded-sm transition-[transform,opacity] duration-[220ms] ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-[18px] h-[2px] bg-ink rounded-sm transition-[transform,opacity] duration-[220ms] ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-[#e4e9f5] px-4 pt-3 pb-5 flex flex-col gap-[3px] bg-[rgba(247,249,255,0.97)] backdrop-blur-[14px]"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`block no-underline text-[0.95rem] font-semibold px-[14px] py-[11px] rounded-[10px] transition-[background,color] duration-150 ${
                item.active
                  ? "bg-brand/[0.08] text-brand"
                  : "text-ink hover:bg-brand/[0.08] hover:text-brand"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn mt-1.5"
            onClick={() => setMenuOpen(false)}
          >
            Book a Free Call
          </Link>
        </nav>
      )}
    </header>
  );
}
