"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND = {
  onyxInk: "#0a0a0a",
  onyx: "#0a0a0a",
  vanilla: "#efede3",
  paper: "#efede3",
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // entrance animation
  useEffect(() => {
    const content = heroRef.current?.querySelector(".hero-content") ?? undefined;
    const ctx = gsap.context(() => {
      if (content) {
        gsap.fromTo(
          content,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", delay: 0.2 }
        );
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const wordStyle: React.CSSProperties = {
    fontSize: "min(clamp(2.4rem, 10vw, 7rem), 15vh)",
    fontWeight: 800,
    lineHeight: 0.9,
    color: BRAND.onyxInk,
    letterSpacing: "-0.02em",
  };

  return (
    <section
      ref={heroRef}
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "100dvh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: BRAND.vanilla,
      }}
    >
      {/* DRAGON video -- blurred background layer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(16px) saturate(1.2) brightness(1.08)",
          transform: "scale(1.12)",
          zIndex: 0,
        }}
      >
        <source src="/dragon-bg.mp4" type="video/mp4" />
      </video>

      {/* Vanilla canvas overlay veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "rgba(239,237,227,0.82)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "64rem",
          padding: "6rem 1.5rem 4rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ marginBottom: "min(3vh, 2rem)", animation: "floatY 7s ease-in-out infinite" }}>
          <img
            src="/gar-logo.png"
            alt="Gar AI Labs"
            style={{ width: "min(7rem, 14vw)", height: "auto", margin: "0 auto" }}
          />
        </div>

        <nav
          className="hero-group"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "min(0.5vh, 0.4rem)",
            marginBottom: "min(3vh, 2rem)",
          }}
        >
          <a href="/#work" className="hero-word" style={wordStyle}>
            Ho<span className="accent">m</span>e
          </a>
          <a href="/#work" className="hero-word" style={wordStyle}>
            Wo<span className="accent">r</span>k
          </a>
          <a href="/#lab" className="hero-word" style={wordStyle}>
            La<span className="accent">b</span>
          </a>
        </nav>

        <p
          className="tagline"
          style={{
            fontSize: "min(1.1rem, 2.4vh)",
            color: "#3a3a34",
            fontWeight: 500,
            maxWidth: "32rem",
            margin: "0 auto min(2vh, 1.5rem)",
          }}
        >
          Building Intelligence -- student-built, research-driven.
        </p>

        <a href="#contact" className="ulink" style={{ fontWeight: 600, color: BRAND.onyxInk, fontSize: "min(1.05rem, 2.4vh)" }}>
          Contact us &rarr;
        </a>
      </div>
    </section>
  );
}
