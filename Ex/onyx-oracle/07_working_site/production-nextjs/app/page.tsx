'use client'

import { useState } from 'react'
import RitualHero from '../components/RitualHero'
import AudienceModal from '../components/AudienceModal'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <main style={{ background: '#000000' }}>
      {/* 1. HERO SCROLL RITUAL */}
      <RitualHero onOpenModal={() => setIsModalOpen(true)} />

      {/* 2. THE VERDICTS — SYSTEM ARCHITECTURE */}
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

      {/* 3. THE RECORD — METRICS & LONGEVITY */}
      <section id="record" className="oracle-section">
        <div className="oracle-container">
          <div className="oracle-section-header">
            <span className="oracle-eyebrow">The Record &mdash; Phase II</span>
            <h2 className="oracle-section-title">Nine years of un-compromised presence.</h2>
            <p className="oracle-section-desc">
              The authority is written, not personal. Measured under rigorous empirical validation without proxy-metric gaming or theater.
            </p>
          </div>

          <div className="oracle-record-banner">
            <div>
              <div className="oracle-metric-val">9 YRS</div>
              <div className="oracle-metric-lbl">Continuous Record</div>
            </div>
            <div>
              <div className="oracle-metric-val">200+</div>
              <div className="oracle-metric-lbl">Deployments Built</div>
            </div>
            <div>
              <div className="oracle-metric-val">&ge; 30M</div>
              <div className="oracle-metric-lbl">Lead-Time Window</div>
            </div>
            <div>
              <div className="oracle-metric-val">&gt; 90%</div>
              <div className="oracle-metric-lbl">Conformal Precision</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE CANON — OPERATIONAL RULES */}
      <section id="canon" className="oracle-section">
        <div className="oracle-container">
          <div className="oracle-section-header">
            <span className="oracle-eyebrow">The Canon &mdash; Phase III</span>
            <h2 className="oracle-section-title">The three laws that are never broken.</h2>
          </div>

          <div className="oracle-grid-3">
            <div className="oracle-card">
              <span className="oracle-card-number">LAW I</span>
              <h3 className="oracle-card-title">Absolute Void Background</h3>
              <p className="oracle-card-body">
                The canvas is absolute #000000. Never a near-black, never a gradient. The system floats directly within the medium without border or seam.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">LAW II</span>
              <h3 className="oracle-card-title">Specular Restraint</h3>
              <p className="oracle-card-body">
                Diamonds ignite only when geometry shifts relative to key light. Restraint is the entire luxury — no idle twinkle, no artificial overlays.
              </p>
            </div>

            <div className="oracle-card">
              <span className="oracle-card-number">LAW III</span>
              <h3 className="oracle-card-title">Withheld Reveal</h3>
              <p className="oracle-card-body">
                The face does not rise until the final 25% of scroll progress. The discomfort of the stillness is where authority is established.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <button onClick={() => setIsModalOpen(true)} className="oracle-cta-link">
              Request an Audience
            </button>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="oracle-footer">
        <div className="oracle-footer-inner">
          <div className="oracle-footer-brand">The Onyx Oracle</div>
          <div className="oracle-footer-copy">
            &copy; {new Date().getFullYear()} Onyx Oracle Systems. Judgement, rendered.
          </div>
        </div>
      </footer>

      {/* AUDIENCE MODAL DIALOG */}
      <AudienceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
