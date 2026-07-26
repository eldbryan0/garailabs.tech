import Hero from "@/components/Hero";

const BRAND = {
  primary: "#00331d",
  gold: "#e09a14",
  cream: "#f4f1ea",
  ink: "#141413",
};

const projects = [
  {
    title: "GAIA",
    description:
      "Evidence-gated machine learning organism for market microstructure.",
    slug: "gaia",
  },
  {
    title: "AgriVil",
    description: "Fresh from Ghana's farms to your door — a student marketplace.",
    slug: "agrivil",
  },
  {
    title: "KNUST Bazaar",
    description: "Campus marketplace connecting students for local trading.",
    slug: "knust-bazaar",
  },
];

const capabilities = [
  { title: "Research", body: "Original models and methods, published openly." },
  { title: "Products", body: "Tools that ship — built, tested, and maintained." },
  { title: "Applied AI", body: "Solving real problems in our own community." },
];

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64z" />
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main style={{ position: "relative", overflowX: "hidden" }}>
      {/* ---- background blobs (sit behind everything) ---- */}
      <div
        style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
        aria-hidden
      >
        <div className="blob blob-indigo" />
        <div className="blob blob-gold" />
        <div className="blob blob-green" />
      </div>

      {/* ---- top bar ---- */}
      <header className="topbar">
        <a href="#contact" className="ulink" style={smallLink}>
          Close
        </a>
        <a
          href="/"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "var(--font-serif), serif",
            fontSize: "1.5rem",
            fontStyle: "italic",
            letterSpacing: "0.01em",
            color: BRAND.ink,
          }}
        >
          garailabs
        </a>
        <a href="#contact" className="ulink" style={{ ...smallLink, display: "inline-flex", gap: "0.35rem", alignItems: "center" }}>
          Let&apos;s chat →
        </a>
      </header>

      {/* ---- HERO (video bg) ---- */}
      <Hero />

      {/* ---- MANIFESTO ---- */}
      <section className="band">
        <div style={container}>
          <p className="manifesto">
            We build intelligence the way it should be built — careful, open, and
            useful. Not demos. Systems that think, learn, and earn their place in the
            world.
          </p>
        </div>
      </section>

      {/* ---- WORK ---- */}
      <section id="work" className="band">
        <div style={container}>
          <h2 className="section-title">Selected work</h2>
          <div className="grid-3">
            {projects.map((p, i) => (
              <div key={p.slug} className="proj-card" style={{ animationDelay: `${i * 0.1 + 0.1}s` }}>
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.description}</p>
                <a href={`/${p.slug}`} className="proj-arrow" style={{ color: BRAND.primary, fontWeight: 600, display: "inline-flex", gap: "0.4rem", alignItems: "center" }}>
                  Explore →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CAPABILITIES ---- */}
      <section className="band band-soft">
        <div style={container}>
          <h2 className="section-title">What we do</h2>
          <div className="grid-3">
            {capabilities.map((c, i) => (
              <div key={c.title} className="cap-card" style={{ animationDelay: `${i * 0.1 + 0.1}s` }}>
                <h3 className="cap-title">{c.title}</h3>
                <p className="cap-desc">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- ABOUT / LAB ---- */}
      <section id="about" className="band">
        <div style={{ ...container, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "center" }}>
          <div
            style={{
              width: "18rem",
              height: "18rem",
              maxWidth: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              background: "radial-gradient(circle at 30% 30%, #00331d, #0a0a0a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
            }}
          >
            <img src="/gar-logo.png" alt="Gar AI Labs" style={{ width: "6rem", filter: "brightness(0) invert(1)" }} />
          </div>
          <div>
            <h2 className="section-title" style={{ textAlign: "left" }}>Founder story</h2>
            <p className="cap-desc" style={{ fontSize: "1.05rem" }}>
              As a student builder passionate about meaningful technology, I develop
              projects that solve real problems in my community — from market analysis
              tools to campus trading platforms. Each is built with curiosity, rigor,
              and a commitment to open research.
            </p>
            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
              <a href="#" className="ulink" style={{ fontWeight: 600, color: BRAND.primary }}>LinkedIn</a>
              <a href="#" className="ulink" style={{ fontWeight: 600, color: BRAND.primary }}>GitHub</a>
              <a href="#" className="ulink" style={{ fontWeight: 600, color: BRAND.primary }}>X / Twitter</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---- CONTACT ---- */}
      <section id="contact" className="band band-soft" style={{ textAlign: "center" }}>
        <div style={container}>
          <p className="contact-label">Contact us</p>
          <a href="mailto:hello@garailabs.tech" className="ulink contact-email">
            hello@garailabs.tech
          </a>
        </div>
      </section>

      {/* ---- DARK FOOTER (separates main site from secondary info) ---- */}
      <footer className="dark-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-wordmark">garailabs</span>
            <p className="footer-tag">Building Intelligence</p>
          </div>

          <nav className="footer-nav">
            <a href="#" className="footer-link">Home</a>
            <a href="#work" className="footer-link">Work</a>
            <a href="#about" className="footer-link">Lab</a>
            <a href="#contact" className="footer-link">Contact</a>
          </nav>

          <div className="footer-social">
            <a href="#" aria-label="LinkedIn" className="social-btn"><LinkedInIcon /></a>
            <a href="#" aria-label="X" className="social-btn"><XIcon /></a>
            <a href="#" aria-label="GitHub" className="social-btn"><GitHubIcon /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Gar AI Labs. All rights reserved.</span>
          <span className="footer-url">https://www.garailabs.tech</span>
        </div>
      </footer>
    </main>
  );
}

const smallLink: React.CSSProperties = {
  fontSize: "0.85rem",
  fontWeight: 500,
  letterSpacing: "0.02em",
  color: BRAND.ink,
};

const container: React.CSSProperties = {
  maxWidth: "72rem",
  margin: "0 auto",
  padding: "0 1.5rem",
};
