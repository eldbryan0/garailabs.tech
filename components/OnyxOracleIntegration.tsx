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

      {/* 2. PHASE I SECTION: ARCHITECTURE */}
      <section id="verdicts" className="oracle-section">
        <div className="oracle-container">
          <div className="oracle-section-header">
            <span className="oracle-eyebrow">Architecture: Phase I</span>
            <h2 className="oracle-section-title">A living system for the questions that refuse to sit still.</h2>
            <p className="oracle-section-desc">
              We turn complex research into interfaces, experiments, and small tools people can actually touch.
            </p>
          </div>

          <div className="oracle-grid-3">
            <div className="oracle-card">
              <span className="oracle-card-number">01 / START WITH A QUESTION</span>
              <h3 className="oracle-card-title">Give the idea a shape</h3>
              <p className="oracle-card-body">
                Before the interface, there is a real problem. We find the gesture, story, or system that makes it click.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">02 / MAKE IT LEGIBLE</span>
              <h3 className="oracle-card-title">Turn complexity into a cue</h3>
              <p className="oracle-card-body">
                Motion, type, and honest constraints do the explaining—so the important thing can be felt before it is understood.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">03 / LEAVE ROOM</span>
              <h3 className="oracle-card-title">Keep the useful surprise</h3>
              <p className="oracle-card-body">
                The best result is not a perfect prediction. It is a clearer next move, with enough edge left for a person to explore.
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
