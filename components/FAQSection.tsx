"use client";

import { useState } from "react";
import FadeIn from "@/components/motion/FadeIn";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FAQItem[] = [
  {
    category: "About & Vision",
    question: "What is Gar AI Labs and what is your core mission?",
    answer:
      "Gar AI Labs is a research-driven AI laboratory founded by Ewoke Lenny Bryan in Ghana. We engineer high-assurance predictive machines, community market networks, and open research tooling. Our work bridges mathematical rigor with direct, tangible community utility -- from sovereign quantitative signal modeling to campus agricultural supply chains.",
  },
  {
    category: "Quantitative ML",
    question: "How does the GAIA market microstructure model operate?",
    answer:
      "GAIA is an evidence-gated autonomous machine learning organism for financial microstructure. Unlike standard models that overfit on continuous time bars, GAIA utilizes CUSUM volatility-driven event sampling to eliminate non-informative tick noise. Predictions are governed by purged and embargoed cross-validation and conformal prediction bounds targeting >90% precision.",
  },
  {
    category: "Quantitative ML",
    question: "What is the 30-Minute Lead-Time Law?",
    answer:
      "The Lead-Time Law is a non-negotiable architectural invariant: GAIA signals are sealed and published at least 30 minutes before any structural volatility outcome can occur. This eliminates lookahead leakage and ensures actionable lead time for quantitative execution systems.",
  },
  {
    category: "Agri-Tech Logistics",
    question: "How does AgriVil deliver fresh farm produce to students in under 24 hours?",
    answer:
      "AgriVil aggregates real-time harvest schedules across 45+ partner smallholder farms in Ghana. Students and campus residents pool orders by residence hall, allowing batch logistics hubs to pick up produce at dawn directly from farms and deliver directly to student doorsteps within the same day.",
  },
  {
    category: "Campus Micro-Economy",
    question: "How does KNUST Bazaar establish student safety and trade verification?",
    answer:
      "KNUST Bazaar verifies student credentials via institutional authentication, assigning a transparent reputation score (99.4% trust rating across 3,200+ traders). It also designates high-visibility campus meetup zones to guarantee secure physical exchanges.",
  },
  {
    category: "Hardware & Stack",
    question: "What hardware accelerators and deep learning frameworks do you utilize?",
    answer:
      "We build primarily with PyTorch and ROCm on AMD MI300X accelerators, leveraging unified memory-pinned architectures for sub-15ms inference execution. For web systems, we deploy Next.js, WebGL, Three.js, and TypeScript.",
  },
  {
    category: "Engagement Protocol",
    question: "What is your response time commitment for inquiries?",
    answer:
      "All formal inquiries, research proposals, and collaboration requests submitted via our contact channels are reviewed and answered within 24 guaranteed business hours.",
  },
];

export default function FAQSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-[#efede3] text-[#0a0a0a] py-24 md:py-36 px-5 sm:px-8 border-t border-[#0a0a0a]/10"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-4 border-b border-[#0a0a0a]/15 pb-8">
          <FadeIn delay={0} y={20}>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#62605b]">
              Inquiries &amp; Knowledgebase
            </span>
            <h2
              className="font-serif font-normal text-[#0a0a0a] leading-[1.05] tracking-tight mt-2"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
            >
              Frequently Asked <span className="italic font-serif">Questions</span>
            </h2>
            <p className="text-sm text-[#62605b] max-w-lg mt-3 leading-relaxed">
              Essential details regarding our research methods, predictive models, community infrastructure, and 24-hour response commitment.
            </p>
          </FadeIn>
        </div>

        {/* Minimalist Accordion List */}
        <div className="divide-y divide-[#0a0a0a]/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);

            return (
              <div key={faq.question} className="py-6 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-start justify-between gap-6 cursor-pointer group focus:outline-none"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#62605b]">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0a0a0a] group-hover:opacity-75 transition-opacity">
                      {faq.question}
                    </h3>
                  </div>

                  <span className="text-lg font-mono text-[#0a0a0a]/40 group-hover:text-[#0a0a0a] transition-colors shrink-0 pt-1 select-none">
                    {isOpen ? "—" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-12">
                    <p className="text-sm text-[#4a4844] leading-relaxed font-normal">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
