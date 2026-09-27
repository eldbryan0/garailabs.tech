"use client";

import { useRef, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/ewoke-lenny-bryan",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/el_dbryan",
  email: "mailto:garailabs@gmail.com",
};

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Quantitative AI & Architecture",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-contact-content]", {
        opacity: 0,
        y: 36,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      router.push("/thank-you");
    }, 500);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full pt-16 md:pt-24 pb-24 md:pb-36 px-5 sm:px-8 bg-[#efede3] text-[#0a0a0a]"
    >
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Decorative Divider */}
        <div className="divider-line">
          <span className="dot" />
          <span className="line" />
          <span className="dot" />
        </div>

        {/* Header Content */}
        <div data-contact-content className="text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a] mx-auto flex items-center justify-center p-2.5 shadow-sm">
            <img
              src="/gar-logo.png"
              alt="Gar AI Labs official insignia"
              className="w-full h-full object-contain filter invert"
            />
          </div>

          <h2
            className="font-serif text-[#0a0a0a] leading-[1.08] tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}
          >
            Let&apos;s build <em className="not-italic font-serif italic">something</em> rigorous.
          </h2>

          <p className="text-sm sm:text-base text-[#62605b] max-w-md mx-auto leading-relaxed">
            Have a project mandate, research inquiry, or model deployment question? Inquiries receive an engineering response within 24 hours.
          </p>
        </div>

        {/* Minimalist Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="block text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#62605b]">
                Name / Principal
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="e.g. Lenny Bryan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent border-b border-[#0a0a0a]/20 py-2.5 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors placeholder:text-[#0a0a0a]/30"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-email" className="block text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#62605b]">
                Contact Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="e.g. principal@institution.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-transparent border-b border-[#0a0a0a]/20 py-2.5 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors placeholder:text-[#0a0a0a]/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-subject" className="block text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#62605b]">
              Inquiry Domain
            </label>
            <select
              id="contact-subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full bg-transparent border-b border-[#0a0a0a]/20 py-2.5 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors cursor-pointer"
            >
              <option value="Quantitative AI & Architecture" className="bg-[#efede3]">Quantitative ML &amp; GAIA Microstructure Model</option>
              <option value="AgriVil Campus Food Logistics" className="bg-[#efede3]">AgriVil Campus Food Logistics Integration</option>
              <option value="KNUST Bazaar Trading Ecosystem" className="bg-[#efede3]">KNUST Bazaar Campus Trading Network</option>
              <option value="Custom ROCm Infrastructure" className="bg-[#efede3]">Custom ROCm / AMD GPU Inference Infrastructure</option>
              <option value="Academic Collaboration" className="bg-[#efede3]">Open Research &amp; Academic Collaboration</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-message" className="block text-[11px] font-mono font-semibold uppercase tracking-[0.15em] text-[#62605b]">
              Mandate Parameters &amp; Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              placeholder="Specify parameters, research requirements, or operational timeline..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border-b border-[#0a0a0a]/20 py-2.5 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors placeholder:text-[#0a0a0a]/30 resize-none"
            />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="text-xs font-mono text-[#62605b]">
              Guaranteed response within 24 business hours.
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0a0a0a] text-[#efede3] font-semibold text-xs uppercase tracking-wider hover:bg-[#1a1a1a] transition-all duration-300 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <span>{submitting ? "Transmitting..." : "Send Message"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Direct Email & Social Buttons */}
        <div className="pt-6 border-t border-[#0a0a0a]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={SOCIAL.email}
            className="text-xs font-mono font-bold text-[#0a0a0a] hover:opacity-70 transition-opacity"
          >
            garailabs@gmail.com
          </a>

          <div className="flex items-center gap-4">
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#62605b] hover:text-[#0a0a0a] transition-colors"
            >
              GitHub
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#62605b] hover:text-[#0a0a0a] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL.x}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#62605b] hover:text-[#0a0a0a] transition-colors"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
