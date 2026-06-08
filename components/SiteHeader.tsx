"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import QuoteModal from "./QuoteModal";

const NAV_ITEMS = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries Served" },
  { href: "#quality", label: "Quality & Compliance" },
  { href: "#process", label: "Process" },
  { href: "#why-us", label: "Why Choose Us" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="MT Whitelabel LLC home">
        <span>MT</span>
        <small>Whitelabel LLC</small>
      </a>
      <nav aria-label="Main navigation">
        {NAV_ITEMS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={activeSection === href.slice(1) ? "active" : ""}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <QuoteModal label="Contact / Request a Quote" variant="nav" />
        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-nav-overlay">
          <nav aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ href, label }) => (
              <a key={href} href={href} onClick={handleNavClick}>
                {label}
              </a>
            ))}
          </nav>
          <QuoteModal label="Request a Quote" />
        </div>
      )}
    </header>
  );
}
