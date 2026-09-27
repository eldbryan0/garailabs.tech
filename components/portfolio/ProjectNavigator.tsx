"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: "gaia",
    index: "01",
    name: "GAIA Organism",
    category: "Signal with a temper",
    description:
      "A market-reading model that waits for the interesting bit, then makes its next move legible.",
    image: "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
    secondary: "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    href: "/gaia",
    facts: [
      ["Precision gate", ">90%"],
      ["Lead time", "≥ 30 min"],
      ["Accelerator", "AMD MI300X"],
    ],
  },
  {
    id: "agrivil",
    index: "02",
    name: "AgriVil Market",
    category: "A fresher route",
    description:
      "A direct campus food network connecting smallholder farms with residence halls, from first light to the final order.",
    image: "/assets/backup/project-carousel/hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png",
    secondary: "/assets/backup/project-carousel/hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png",
    href: "/agrivil",
    facts: [
      ["Farm partners", "45+"],
      ["Delivery target", "< 24 hrs"],
      ["Student savings", "25–35%"],
    ],
  },
  {
    id: "knust-bazaar",
    index: "03",
    name: "KNUST Bazaar",
    category: "A small city in your pocket",
    description:
      "A verified student exchange for the things that make campus life easier, smarter, and a little more social.",
    image: "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    secondary: "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
    href: "/knust-bazaar",
    facts: [
      ["Student traders", "3,200+"],
      ["Trust score", "99.4%"],
      ["Exchange time", "< 15 min"],
    ],
  },
  {
    id: "studio",
    index: "04",
    name: "Gar AI Studio",
    category: "Open toys and serious studies",
    description:
      "A working space for generative systems, real-time canvases, motion studies, and mathematical tools that can be inspected in the browser.",
    image: "/sculptures/greek-kings-1.png",
    secondary: "/showcase/project-spatial.jpg",
    href: "/studio",
    facts: [
      ["Focus", "Open research"],
      ["Formats", "WebGL + AI"],
      ["Access", "Public demos"],
    ],
  },
];

export default function ProjectNavigator() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const [direction, setDirection] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeIndex = PROJECTS.findIndex((project) => project.id === activeId);
  const active = PROJECTS[activeIndex];

  const selectProject = (id: string) => {
    const nextIndex = PROJECTS.findIndex((project) => project.id === id);
    setDirection(nextIndex >= activeIndex ? 1 : -1);
    setActiveId(id);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="gar-section bg-[var(--canvas)]"
    >
      <div className="gar-container">
        <div className="gar-section-head">
          <div>
            <p className="gar-overline">A few things in motion</p>
            <h2 id="work-title" className="gar-display-2">
              Work that likes to misbehave.
            </h2>
          </div>
          <p className="gar-intro">
            Models, markets, and browser toys for people who would rather make the hard part feel
            good.
          </p>
        </div>

        <div className="project-navigator">
          <div className="project-index" role="tablist" aria-label="Featured projects">
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  id={`project-tab-${project.id}`}
                  aria-controls="project-panel"
                  aria-selected={isActive}
                  onClick={() => selectProject(project.id)}
                  className={`project-index-row ${isActive ? "is-active" : ""}`}
                >
                  <span className="project-index-number">{project.index}</span>
                  <span className="project-index-copy">
                    <span className="project-index-name">{project.name}</span>
                    <span className="project-index-category">{project.category}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" width={18} height={18} />
                </button>
              );
            })}
          </div>

          <motion.div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${active.id}`}
            className="project-stage"
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="project-stage-media" aria-live="polite">
              <motion.img
                key={`${active.id}-primary`}
                src={active.image}
                alt={`${active.name} visual study`}
                initial={reduceMotion ? false : { opacity: 0, x: direction * 34, scale: 1.025 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="project-stage-primary"
              />
              <motion.img
                key={`${active.id}-secondary`}
                src={active.secondary}
                alt=""
                aria-hidden="true"
                initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="project-stage-secondary"
              />
              <div className="project-stage-topline">
                <span>{active.category}</span>
                <span>{active.index} / 04</span>
              </div>
            </div>

            <div className="project-stage-detail">
              <div>
                <h3>{active.name}</h3>
                <p>{active.description}</p>
              </div>
              <dl className="project-facts">
                {active.facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a className="gar-arrow-link" href={active.href}>
                Open case study <ArrowUpRight aria-hidden="true" width={17} height={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <a className="gar-section-next" href="#coverflow-showcase">
          <span>Motion index</span>
          <ArrowDown aria-hidden="true" width={20} height={20} />
        </a>
      </div>
    </section>
  );
}
