"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Index" },
  { href: "/#work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="gar-nav">
      <div className="gar-nav-inner">
        <Link href="/" className="gar-logo" aria-label="Gar AI Labs home">
          <span>Gar</span>
          <span className="gar-logo-mark" aria-hidden="true" />
          <span>AI</span>
        </Link>
        <nav className="gar-nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <a className="gar-nav-cta" href="mailto:garailabs@gmail.com">
          Start a project <ArrowUpRight aria-hidden="true" width={15} height={15} />
        </a>
        <button
          type="button"
          className="gar-nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="gar-mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" width={18} height={18} /> : <Menu aria-hidden="true" width={18} height={18} />}
        </button>
        <div id="gar-mobile-menu" className={`gar-mobile-menu ${menuOpen ? "is-open" : ""}`}>
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <a href="mailto:garailabs@gmail.com" onClick={() => setMenuOpen(false)}>
            Start a project <ArrowUpRight aria-hidden="true" width={15} height={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
