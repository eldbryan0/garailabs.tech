'use client'

import { useEffect, useRef, useState } from 'react'

export default function AudioAmbientToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const oscRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  const toggleAudio = () => {
    if (isPlaying) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5)
        setTimeout(() => {
          oscRef.current?.stop()
          audioCtxRef.current?.close()
          audioCtxRef.current = null
          setIsPlaying(false)
        }, 500)
      }
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        const ctx = new AudioCtx()
        audioCtxRef.current = ctx

        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sine'
        osc.frequency.setValueAtTime(40, ctx.currentTime) // ~40 Hz deep ambient sub-bass drone

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start()
        oscRef.current = osc
        gainRef.current = gain
        setIsPlaying(true)
      } catch (err) {
        console.error('Web Audio API not supported or blocked:', err)
      }
    }
  }

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
      }
    }
  }, [])

  return (
    <button
      onClick={toggleAudio}
      className={`oracle-audio-toggle ${isPlaying ? 'active' : ''}`}
      aria-label={isPlaying ? 'Mute ambient sound' : 'Unmute ambient sound'}
      title={isPlaying ? 'Mute Sub-Bass Resonance' : 'Enable Ambient Sub-Bass (40Hz)'}
    >
      <span className="oracle-audio-indicator" />
      <span className="oracle-audio-text">{isPlaying ? 'AMB : ON' : 'AMB : OFF'}</span>
    </button>
  )
}
