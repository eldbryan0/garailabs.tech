"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Scrolled state past 20px
      setScrolled(currentScrollY > 20);

      // Smart auto-hide: hide when scrolling down past 100px, reveal when scrolling up
      if (currentScrollY > 100 && currentScrollY > lastScrollY && !mobileOpen) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY || currentScrollY <= 50) {
        setHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#work", label: "Work" },
    { href: "/#capabilities", label: "Capabilities" },
    { href: "/#telemetry", label: "Telemetry" },
    { href: "/#lab", label: "Lab" },
    { href: "/studio", label: "Studio", external: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 transform ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-[#efede3]/92 backdrop-blur-xl border-b border-[#0a0a0a]/8 py-3 text-[#0a0a0a]"
          : "bg-transparent border-b border-transparent py-5 text-[#efede3]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand logo & wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/gar-logo.png"
            alt="Gar AI Labs"
            className={`w-8 h-8 sm:w-9 sm:h-9 object-contain transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "" : "invert"
            }`}
          />
          <span
            className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? "text-[#0a0a0a]" : "text-[#efede3]"
            }`}
          >
            <span className="font-serif italic font-bold">gar</span>
            <span className="font-bold">ailabs</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className={`hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
            scrolled ? "text-[#0a0a0a]/70" : "text-[#efede3]/80"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-1 transition-colors duration-300 group ${
                scrolled ? "hover:text-[#0a0a0a]" : "hover:text-[#efede3]"
              }`}
            >
              <span className="flex items-center gap-1">
                {link.label}
                {link.external && (
                  <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-80 transition-opacity" />
                )}
              </span>
              <span
                className={`absolute left-0 bottom-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-[#0a0a0a]" : "bg-[#efede3]"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/#contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
              scrolled
                ? "bg-[#0a0a0a] text-[#efede3] hover:bg-[#1a1a1a]"
                : "bg-[#efede3] text-[#0a0a0a] hover:bg-white"
            }`}
          >
            Get In Touch
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 transition-opacity ${
            scrolled ? "text-[#0a0a0a]" : "text-[#efede3]"
          }`}
          aria-label="Toggle menu"
        >
          <div className="relative w-6 h-6">
            <span
              className={`absolute left-0 top-[7px] w-6 h-[1.5px] transition-all duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] ${
                scrolled ? "bg-[#0a0a0a]" : "bg-[#efede3]"
              } ${mobileOpen ? "rotate-45 top-[12px]" : ""}`}
            />
            <span
              className={`absolute left-0 top-[16px] w-6 h-[1.5px] transition-all duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] ${
                scrolled ? "bg-[#0a0a0a]" : "bg-[#efede3]"
              } ${mobileOpen ? "-rotate-45 top-[12px]" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col justify-center items-center transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-3xl font-serif text-[#efede3] hover:opacity-60 transition-all duration-300"
              style={{
                transitionDelay: mobileOpen ? `${100 + i * 50}ms` : "0ms",
                transform: mobileOpen ? "translateY(0)" : "translateY(16px)",
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          onClick={() => setMobileOpen(false)}
          className="mt-10 px-8 py-3.5 rounded-full bg-[#efede3] text-[#0a0a0a] font-bold text-sm tracking-wide transition-all duration-300"
          style={{
            transitionDelay: mobileOpen ? "400ms" : "0ms",
            transform: mobileOpen ? "scale(1)" : "scale(0.9)",
            opacity: mobileOpen ? 1 : 0,
          }}
        >
          Get In Touch
        </Link>
      </div>
    </header>
  );
}
