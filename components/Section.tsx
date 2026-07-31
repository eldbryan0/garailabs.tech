"use client";

import Reveal from "./Reveal";

export default function Section({
  id,
  eyebrow,
  title,
  tone = "cream",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  tone?: "cream" | "soft";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`section ${tone === "soft" ? "section-soft" : ""}`}
    >
      <div className="container">
        {(eyebrow || title) && (
          <Reveal>
            <div className="section-head">
              {eyebrow && <span className="eyebrow">{eyebrow}</span>}
              {title && <h2 className="section-title">{title}</h2>}
            </div>
          </Reveal>
        )}
        <Reveal delay={0.06}>{children}</Reveal>
      </div>
    </section>
  );
}
