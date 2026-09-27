'use client'

import { useEffect, useState } from 'react'

interface AudienceModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AudienceModal({ isOpen, onClose }: AudienceModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    firm: '',
    contact: '',
    scope: 'Institutional Verdict Engine',
    brief: '',
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
    }, 2800)
  }

  return (
    <div
      className="oracle-modal-backdrop"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="oracle-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="oracle-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &#x2715;
        </button>

        {submitted ? (
          <div className="oracle-modal-success">
            <div className="oracle-modal-glyph">&#x25C6;</div>
            <h3 className="oracle-modal-title">Inquiry Received.</h3>
            <p className="oracle-modal-subtitle">
              Your technical parameters have been registered. An engineering lead will respond via specified channels within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="oracle-modal-form">
            <div className="oracle-modal-header">
              <span className="oracle-modal-eyebrow">Protocol: Phase IV</span>
              <h3 className="oracle-modal-title">Request Architecture Brief</h3>
              <p className="oracle-modal-subtitle">
                Initiate technical consultation. Strict non-disclosure and evaluation parameters apply.
              </p>
            </div>

            <div className="oracle-form-group">
              <label htmlFor="name">Principal / Name</label>
              <input
                id="name"
                type="text"
                required
                placeholder="e.g. Director V. Sterling"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="oracle-form-grid">
              <div className="oracle-form-group">
                <label htmlFor="firm">Organization / Entity</label>
                <input
                  id="firm"
                  type="text"
                  required
                  placeholder="e.g. Apex Sovereign Fund"
                  value={formData.firm}
                  onChange={(e) => setFormData({ ...formData, firm: e.target.value })}
                />
              </div>

              <div className="oracle-form-group">
                <label htmlFor="contact">Secure Contact</label>
                <input
                  id="contact"
                  type="text"
                  required
                  placeholder="Signal / Encrypted Mail"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </div>

            <div className="oracle-form-group">
              <label htmlFor="scope">Verdict Domain</label>
              <select
                id="scope"
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
              >
                <option value="Institutional Verdict Engine">Institutional Verdict Engine</option>
                <option value="High-Frequency Autonomous Execution">High-Frequency Autonomous Execution</option>
                <option value="Opacity Architecture & Gating">Opacity Architecture &amp; Gating</option>
                <option value="Custom Protocol Integration">Custom Protocol Integration</option>
              </select>
            </div>

            <div className="oracle-form-group">
              <label htmlFor="brief">Mandate Brief (Optional)</label>
              <textarea
                id="brief"
                rows={3}
                placeholder="Specify target parameters or target operational horizon..."
                value={formData.brief}
                onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
              />
            </div>

            <button type="submit" className="oracle-btn-primary">
              Submit Technical Request
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
