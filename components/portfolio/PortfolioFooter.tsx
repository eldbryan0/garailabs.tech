import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioFooter() {
  return (
    <footer className="gar-footer">
      <div className="gar-container">
        <div className="footer-close">
          <div>
            <p className="gar-overline">Have a hard system to understand?</p>
            <h2>
              Let’s make it
              <br />
              feel obvious.
            </h2>
          </div>
          <a className="footer-contact" href="mailto:garailabs@gmail.com">
            <span>Start a conversation</span>
            <ArrowUpRight aria-hidden="true" width={24} height={24} />
          </a>
        </div>

        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-brand" aria-label="Gar AI Labs home">
              <span>Gar</span>
              <span className="footer-brand-dot" aria-hidden="true" />
              <span>AI</span>
            </Link>
            <p>Research, design, and useful systems—with a pulse.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <nav aria-label="Footer project links">
              <Link href="/gaia">GAIA</Link>
              <Link href="/agrivil">AgriVil</Link>
              <Link href="/knust-bazaar">KNUST Bazaar</Link>
              <Link href="/studio">Studio</Link>
            </nav>
          </div>
          <div>
            <h3>Connect</h3>
            <nav aria-label="Footer social links">
              <a href="https://github.com/dbryan-tech" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/ewoke-lenny-bryan" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://x.com/el_dbryan" target="_blank" rel="noreferrer">X</a>
            </nav>
          </div>
          <div>
            <h3>Start here</h3>
            <nav aria-label="Footer contact links">
              <a href="mailto:garailabs@gmail.com">garailabs@gmail.com</a>
              <a href="tel:+233596593692">+233 59 659 3692</a>
              <span>Kumasi, Ghana</span>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Gar AI Labs</span>
          <span>Designed, engineered, and operated in Kumasi.</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/thank-you">Thank you</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
