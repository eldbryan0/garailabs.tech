"use client";

import React from "react";
import { motion } from "framer-motion";
import Magnet from "@/components/motion/Magnet";

const BRAND = {
  onyxInk: "#0a0a0a",
  onyx: "#0a0a0a",
  vanilla: "#efede3",
  paper: "#efede3",
};

export default function Hero() {
  const wordStyle: React.CSSProperties = {
    fontSize: "min(clamp(1.6rem, 5.5vw, 4.2rem), 10vh)",
    fontWeight: 800,
    lineHeight: 0.95,
    color: BRAND.onyxInk,
    letterSpacing: "-0.02em",
  };

  // Grounded technical milestones: Research, Engineer, Deploy
  const sloganWords = [
    { first: "Rese", accent: "a", last: "rch", href: "#work" },
    { first: "Engi", accent: "n", last: "eer", href: "#work" },
    { first: "De", accent: "p", last: "loy", href: "#work" },
  ];

  return (
    <section
      id="hero"
      className="hero-section ai-grid"
      style={{
        position: "relative",
        minHeight: "100dvh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: BRAND.vanilla,
      }}
    >
      {/* DRAGON video -- blurred background layer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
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

      {/* Main hero content (centered slogan & logo) */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "68rem",
          padding: "7rem 1.5rem 2rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexGrow: 1,
        }}
      >
        <h1 className="sr-only">Gar AI Labs — Research, Engineer, Deploy</h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ marginBottom: "min(2.5vh, 1.5rem)", animation: "floatY 7s ease-in-out infinite" }}
        >
          <img
            src="/gar-logo.png"
            alt="Gar AI Labs"
            style={{ width: "min(6.5rem, 13vw)", height: "auto", margin: "0 auto" }}
          />
        </motion.div>

        <nav
          className="hero-group"
          aria-label="Core Capabilities"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "min(0.6vh, 0.5rem)",
          }}
        >
          {sloganWords.map((item, idx) => (
            <div key={item.first + item.last + idx} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + idx * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <a href={item.href} className="hero-word block" style={wordStyle}>
                  {item.first}
                  <span className="accent">{item.accent}</span>
                  {item.last}
                </a>
              </motion.div>
            </div>
          ))}
        </nav>
      </div>

      {/* Subtexts anchored at the bottom of the visible screen */}
      <div
        className="hero-subtext-bottom"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "36rem",
          paddingBottom: "min(5vh, 3rem)",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="tagline"
          style={{
            fontSize: "min(1.05rem, 2.2vh)",
            color: "#3a3a34",
            fontWeight: 500,
            maxWidth: "32rem",
            margin: 0,
          }}
        >
          Independent AI systems, living interfaces, and the little surprises between them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
        >
          <Magnet padding={50} strength={2}>
            <a
              href="#work"
              className="ulink"
              style={{ fontWeight: 600, color: BRAND.onyxInk, fontSize: "min(1.05rem, 2.4vh)" }}
            >
              See what moves &rarr;
            </a>
          </Magnet>

          <span style={{ color: "#a09d94", fontSize: "0.85rem" }}>&middot;</span>

          <Magnet padding={50} strength={2}>
            <a
              href="mailto:garailabs@gmail.com"
              className="ulink"
              style={{ fontWeight: 600, color: BRAND.onyxInk, fontSize: "min(1.05rem, 2.4vh)" }}
            >
              Say hello &rarr;
            </a>
          </Magnet>
        </motion.div>
      </div>
    </section>
  );
}
