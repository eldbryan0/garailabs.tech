"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND = {
  primary: "#00331d",
  gold: "#e09a14",
  cream: "#f4f1ea",
  ink: "#141413",
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // entrance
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
    fontSize: "clamp(3rem, 13vw, 9rem)",
    fontWeight: 800,
    lineHeight: 0.9,
    color: "#141413",
    letterSpacing: "-0.02em",
  };

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        // fill the screen EXACTLY on any device (dvh handles mobile browser bars)
        height: "100dvh",
        minHeight: "100dvh",
        maxHeight: "100dvh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f1ea", // cream canvas base
      }}
    >
      {/* DRAGON video — blurred background layer */}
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

      {/* SOLID CREAM veil with 20% transparency — keeps the brand cream canvas
          while letting the blurred dragon show through softly (no glass feel) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "rgba(244,241,234,0.80)",
          pointerEvents: "none",
        }}
      />

      {/* hero content — sized to fit one screen on every aspect ratio */}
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
          <a href="#" className="heroword" style={{ ...wordStyle, fontSize: "min(clamp(2.4rem, 10vw, 7rem), 15vh)" }}>
            Ho<span className="accent">m</span>e
          </a>
          <a href="#work" className="heroword" style={{ ...wordStyle, fontSize: "min(clamp(2.4rem, 10vw, 7rem), 15vh)" }}>
            Wo<span className="accent">r</span>k
          </a>
          <a href="#about" className="heroword" style={{ ...wordStyle, fontSize: "min(clamp(2.4rem, 10vw, 7rem), 15vh)" }}>
            La<span className="accent">b</span>
          </a>
        </nav>

        <p
          style={{
            fontSize: "min(1.1rem, 2.4vh)",
            color: "#3a3a34",
            fontWeight: 500,
            maxWidth: "32rem",
            margin: "0 auto min(2vh, 1.5rem)",
          }}
        >
          Building Intelligence — student-built, research-driven, production-ready.
        </p>

        <a href="#contact" className="ulink" style={{ fontWeight: 600, color: BRAND.ink, fontSize: "min(1.05rem, 2.4vh)" }}>
          Contact us →
        </a>
      </div>
    </section>
  );
}
