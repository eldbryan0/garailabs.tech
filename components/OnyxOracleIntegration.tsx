'use client'

import { useState } from 'react'
import RitualHero from '@/components/RitualHero'
import AudienceModal from '@/components/AudienceModal'

export default function OnyxOracleIntegration() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="w-full bg-[#000000] text-[#F4F1EC]">
      {/* 1. SCROLL RITUAL HERO */}
      <RitualHero onOpenModal={() => setIsModalOpen(true)} />

      {/* 2. PHASE I SECTION — THE VERDICTS */}
      <section id="verdicts" className="oracle-section">
        <div className="oracle-container">
          <div className="oracle-section-header">
            <span className="oracle-eyebrow">Architecture &mdash; Phase I</span>
            <h2 className="oracle-section-title">Systems that decide before anyone thinks to ask.</h2>
            <p className="oracle-section-desc">
              Every verdict is rendered in silence. We build the autonomous execution frameworks and triple-barrier models that operate beyond emotional noise.
            </p>
          </div>

          <div className="oracle-grid-3">
            <div className="oracle-card">
              <span className="oracle-card-number">01 / CAPABILITY</span>
              <h3 className="oracle-card-title">Autonomous Execution</h3>
              <p className="oracle-card-body">
                Lead-time enforcement guarantees every decision window is sealed and published &ge; 30 minutes ahead of structural volatility shifts.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">02 / INTEGRITY</span>
              <h3 className="oracle-card-title">Absolute Opacity</h3>
              <p className="oracle-card-body">
                Purged and embargoed features prevent temporal leakage. Black diamond opacity refusal means internal state is never exposed to external probe.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">03 / PRECISION</span>
              <h3 className="oracle-card-title">Conformal Gating</h3>
              <p className="oracle-card-body">
                Staged ensemble ladders targeting &gt; 90% precision under conformal coverage bounds, validated on un-touched multi-regime holdouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE MODAL DIALOG */}
      <AudienceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
