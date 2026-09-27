"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, MapPin, Clock } from "lucide-react";
import Magnet from "@/components/motion/Magnet";

const DISCIPLINES = [
  { id: "frontend", label: "Modern Frontend", count: "14 builds" },
  { id: "motion", label: "Motion Choreography", count: "60fps" },
  { id: "spatial", label: "Spatial UI", count: "WebXR & Glass" },
  { id: "ai", label: "AI Software Design", count: "Autonomous" },
];

export default function EditorialHero() {
  const [time, setTime] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Africa/Accra",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="editorial-hero"
      className="relative w-full bg-[#FAFAFA] text-[#0a0a0a] pt-32 pb-24 px-6 md:px-12 lg:px-16 border-b border-black/[0.06] overflow-hidden"
    >
      {/* Background architectural grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#0a0a0a 1px, transparent 1px), linear-gradient(90deg, #0a0a0a 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Status & Timestamp Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-black/[0.08]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-[11px] font-semibold tracking-wider uppercase font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for Q4 Mandates
            </span>
            <span className="text-xs font-medium text-black/40 hidden sm:inline-block">
              · Creative Technologist &amp; Design Engineer
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs text-black/60 font-mono tracking-tight">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-black/40" />
              Kumasi, Ghana
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-black/40" />
              {time ? `${time} GMT` : "00:00:00 GMT"}
            </span>
          </div>
        </motion.div>

        {/* Main Mobbin-Grade Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-black/50 mb-4"
            >
              Lenny Bryan Ewoke &middot; dbryan
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-[-0.04em] leading-[0.94] text-[#0a0a0a]"
            >
              Building interfaces <br />
              that <span className="underline decoration-black/20 underline-offset-8">move</span> people.
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg font-light text-black/70 leading-relaxed mb-6"
            >
              Engineering high-contrast web experiences with fluid spring motion,
              spatial depth, and AI-augmented software architecture.
            </motion.p>

            <div className="flex items-center gap-3">
              <Magnet padding={30} strength={2}>
                <a
                  href="#featured-projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0a0a0a] text-white text-xs font-semibold uppercase tracking-wider transition-transform hover:scale-[1.03] active:scale-[0.98] shadow-sm"
                >
                  Featured Builds
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
              </Magnet>

              <Magnet padding={30} strength={2}>
                <a
                  href="#car-showcase"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-black/15 text-[#0a0a0a] text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-pink-600" />
                  Motion Engine
                </a>
              </Magnet>
            </div>
          </div>
        </div>

        {/* Interactive Discipline Pills */}
        <div className="pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/40 mr-2">
              Capabilities:
            </span>
            {DISCIPLINES.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-black text-white shadow-sm"
                    : "bg-white border border-black/10 text-black/70 hover:border-black/30 hover:text-black"
                }`}
              >
                {item.label}
                <span className="ml-1.5 opacity-50 text-[10px]">{item.count}</span>
              </button>
            ))}
          </div>

          <div className="text-xs text-black/40 font-mono tracking-tight hidden md:block">
            01 / ACT I &mdash; EDITORIAL DIRECTORY
          </div>
        </div>
      </div>
    </section>
  );
}
