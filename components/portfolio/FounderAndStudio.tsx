"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PRINCIPLES = [
  {
    title: "Research before release",
    body: "A model is not finished when it predicts. Its inputs, validation split, and failure conditions have to survive inspection.",
  },
  {
    title: "Design is part of the system",
    body: "A fast model with a confusing interface is unfinished. The interaction, the data, and the engineering ship together.",
  },
  {
    title: "Useful beats impressive",
    body: "The strongest outcome is a system someone can use, explain, and maintain after the launch post disappears.",
  },
];

const STUDIO_TOOLS = [
  {
    title: "Spatial interfaces",
    body: "React and WebGL systems with depth, motion, and a little mischief.",
    href: "/#vision-morph",
  },
  {
    title: "Generative studies",
    body: "Small browser experiments for image, light, type, and motion.",
    href: "/studio#vision-morph",
  },
  {
    title: "Open research, odd little tools",
    body: "Reproducible notes and interfaces for quantitative and machine-learning work.",
    href: "/gaia",
  },
];

export default function FounderAndStudio() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <>
      <section id="studio" aria-labelledby="studio-title" className="gar-section studio-section bg-[var(--surface)]">
        <div className="gar-container">
          <div className="gar-section-head">
            <div>
              <p className="gar-overline">Gar AI Studio</p>
              <h2 id="studio-title" className="gar-display-2">
                A studio for the odd little idea.
              </h2>
            </div>
            <p className="gar-intro">
              Experiments stay close to the work: inspectable, browser-based, and built to teach
              something specific.
            </p>
          </div>

          <div className="studio-media-stage" aria-label="Selected studio visual studies">
            <figure className="studio-media-primary">
              <img
                src="/assets/backup/image-stream/98f89cb9994f5c382ab964062c4039db.jpg"
                alt="A silhouetted figure releasing a luminous bubble into a blue sky"
                loading="lazy"
              />
              <figcaption>Light, held briefly.</figcaption>
            </figure>
            <figure className="studio-media-secondary">
              <img
                src="/assets/backup/image-stream/crimson-aura-02.png"
                alt="A red and cyan light trail moving through a dark field"
                loading="lazy"
              />
              <figcaption>Signal / 02</figcaption>
            </figure>
            <figure className="studio-cat-cutout">
              <img
                src="/assets/cutouts/studio-cat-transparent.png"
                alt="A cat in sunglasses raising one paw"
                loading="lazy"
              />
            </figure>
            <span className="studio-media-caption" aria-hidden="true">
              field notes / 04
            </span>
          </div>

          <div className="studio-list">
            {STUDIO_TOOLS.map((tool, index) => (
              <Link href={tool.href} className="studio-row" key={tool.title}>
                <span className="studio-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{tool.title}</h3>
                <p>{tool.body}</p>
                <ArrowUpRight aria-hidden="true" width={19} height={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="lab" aria-labelledby="founder-title" className="gar-section bg-[var(--canvas)]">
        <div className="gar-container founder-layout">
          <div
            ref={portraitRef}
            className="founder-portrait"
            data-founder-portrait
          >
            {!imageFailed ? (
              <img
                src="/founder.jpg"
                alt="Ewoke Lenny Bryan, founder of Gar AI Labs"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="founder-portrait-fallback" aria-hidden="true">
                EB
              </div>
            )}
            <span className="founder-caption">Ewoke Lenny Bryan · Kumasi, Ghana</span>
          </div>

          <div className="founder-copy">
            <p className="gar-overline">Behind the work</p>
            <h2 id="founder-title" className="gar-display-2">
              One practice. Design, engineering, and research.
            </h2>
            <p className="founder-lede">
              I build technology around the decision it needs to support. That means a clear model,
              a usable interface, and enough evidence to know when the system should stop.
            </p>
            <div className="founder-principles">
              {PRINCIPLES.map((principle) => (
                <div key={principle.title}>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              ))}
            </div>
            <div className="founder-socials" aria-label="Social profiles">
              <a href="https://github.com/dbryan-tech" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/ewoke-lenny-bryan" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://x.com/el_dbryan" target="_blank" rel="noreferrer">
                X
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
