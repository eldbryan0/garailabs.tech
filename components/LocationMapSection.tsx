"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";

export default function LocationMapSection() {
  const coordinates = {
    lat: "6.6745° N",
    lng: "1.5716° W",
    address: "KNUST Commercial Area, Tech Junction, Kumasi, Ghana",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=6.6745,-1.5716",
  };

  return (
    <section
      id="location"
      className="relative w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 md:py-36 px-5 sm:px-8 border-t border-[#0a0a0a]/10"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0a0a0a]/15 pb-8">
          <FadeIn delay={0} y={20}>
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#62605b]">
                Physical Hub &middot; West Africa
              </span>
              <h2
                className="font-serif font-normal text-[#0a0a0a] leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
              >
                Location &amp; <span className="italic font-serif">Directions</span>
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} y={20}>
            <div className="text-left md:text-right">
              <span className="text-xs font-mono text-[#62605b] uppercase tracking-wider block">
                GPS Coordinates
              </span>
              <span className="text-sm font-mono font-bold text-[#0a0a0a]">
                {coordinates.lat}, {coordinates.lng}
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Map Frame */}
          <div className="lg:col-span-7 h-[340px] sm:h-[400px] rounded-2xl overflow-hidden bg-[#0a0a0a] border border-[#0a0a0a]/15 shadow-sm">
            <iframe
              title="Gar AI Labs Location Map — KNUST Tech Junction, Kumasi, Ghana"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15835.405786847425!2d-1.579998!3d6.6745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb96d194511d73%3A0x6b82531d0440366!2sKwame%20Nkrumah%20University%20of%20Science%20and%20Technology!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover filter contrast-[0.95] grayscale-[25%]"
            />
          </div>

          {/* Directions and Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 pb-6 border-b border-[#0a0a0a]/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#62605b]">
                Headquarters Address
              </span>
              <h3 className="text-xl font-serif font-bold text-[#0a0a0a]">
                Gar AI Labs Research Desk
              </h3>
              <p className="text-xs sm:text-sm text-[#4a4844] leading-relaxed">
                KNUST Commercial Area &middot; Tech Junction<br />
                Kumasi, Ashanti Region &middot; Ghana (00233)
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#62605b]">
                Transit &amp; Access Guide
              </span>
              <div className="space-y-3 text-xs sm:text-sm text-[#4a4844] leading-relaxed">
                <p>
                  <strong>Transit Access:</strong> Situated at the KNUST Tech Junction corridor, approximately 15 minutes from Kumasi Airport.
                </p>
                <p>
                  <strong>Campus Access:</strong> Located adjacent to the College of Engineering innovation cluster.
                </p>
                <p>
                  <strong>Virtual Lab:</strong> Global engagements, quantitative reviews, and model deployments are hosted through asynchronous encrypted channels.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={coordinates.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0a0a0a] hover:opacity-70 transition-opacity"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
