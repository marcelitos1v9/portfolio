"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { useLanguage } from "@/contexts/LanguageContext"

// An original, finite arpeggio. Schedule on the audio clock so rendering never affects timing.
function score(context: AudioContext) {
  const analyser = context.createAnalyser()
  analyser.fftSize = 4096
  analyser.smoothingTimeConstant = 0.72
  const master = context.createGain()
  master.gain.value = 0.16
  master.connect(analyser).connect(context.destination)
  const chords = [
    [50, 57, 62, 66, 69, 76],
    [47, 54, 62, 66, 69, 74],
    [43, 50, 59, 62, 66, 69],
    [45, 52, 59, 62, 64, 69],
  ]
  const pattern = [0, 3, 2, 4, 1, 5, 3, 4]
  const start = context.currentTime + 0.05
  chords.forEach((notes, bar) =>
    pattern.forEach((index, beat) => {
      const time = start + bar * 4 + beat * 0.5
      const voice = context.createOscillator()
      const gain = context.createGain()
      voice.type = beat === 0 ? "sine" : "triangle"
      voice.frequency.value = 440 * 2 ** ((notes[index] - 69) / 12)
      gain.gain.setValueAtTime(0, time)
      gain.gain.linearRampToValueAtTime(beat === 0 ? 0.65 : 0.28, time + 0.035)
      const end = time + (beat === 0 ? 4 : 2.45)
      gain.gain.exponentialRampToValueAtTime(0.0001, end)
      voice.connect(gain).connect(master)
      voice.start(time)
      voice.stop(end)
    })
  )
  return { analyser, master, start }
}

export default function SoundStage({ children }: { children: ReactNode }) {
  const { lang } = useLanguage()
  const pt = lang === "pt"
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const stop = useRef<(() => void) | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => () => stop.current?.(), [])

  function toggle() {
    if (stop.current) {
      stop.current()
      return
    }
    const surface = canvas.current!
    const ctx = surface.getContext("2d")
    if (!ctx) return
    let context: AudioContext
    try {
      context = new AudioContext()
    } catch {
      setError(true)
      return
    }
    const { analyser, master, start } = score(context)
    const bins = new Uint8Array(analyser.frequencyBinCount)
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    function finish() {
      if (stop.current !== finish) return
      stop.current = null
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener("visibilitychange", visibility)
      ctx?.clearRect(0, 0, 720, 720)
      const now = context.currentTime
      master.gain.setTargetAtTime(0, now, 0.012)
      setTimeout(() => void context.close(), 80)
      setPlaying(false)
    }
    function visibility() {
      if (document.hidden) finish()
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) finish()
    })
    function render() {
      if (!ctx) return
      const elapsed = context.currentTime - start
      if (elapsed >= 18) {
        finish()
        return
      }
      ctx.clearRect(0, 0, 720, 720)
      if (!motion.matches) {
        analyser.getByteFrequencyData(bins)
        ctx.lineWidth = 2.4
        for (let i = 0; i < 240; i++) {
          const a = (i * Math.PI) / 120
          const bin = Math.round(6 * Math.pow(32, Math.abs(i - 120) / 120))
          const energy = bins[bin] / 255
          const length = 4 + energy * energy * 74
          ctx.strokeStyle = "rgba(245,202,79," + (0.32 + energy * 0.68) + ")"
          ctx.beginPath()
          ctx.moveTo(360 + 274 * Math.cos(a), 360 + 274 * Math.sin(a))
          ctx.lineTo(360 + (274 + length) * Math.cos(a), 360 + (274 + length) * Math.sin(a))
          ctx.stroke()
        }
        ctx.beginPath()
        ctx.strokeStyle = "#ffe5a5"
        ctx.arc(
          360,
          360,
          264,
          -Math.PI / 2,
          (Math.max(0, elapsed) / 18) * 2 * Math.PI - Math.PI / 2
        )
        ctx.stroke()
      }
      frame = requestAnimationFrame(render)
    }
    stop.current = finish
    observer.observe(surface)
    document.addEventListener("visibilitychange", visibility)
    setPlaying(true)
    setError(false)
    void context.resume().catch(() => {
      if (stop.current === finish) {
        finish()
        setError(true)
      }
    })
    render()
  }
  return (
    <div className="sound-stage" data-playing={playing}>
      <div className="sound-visual">
        {children}
        <canvas aria-hidden="true" width={720} height={720} ref={canvas} />
      </div>
      <button className="sound-toggle" onClick={toggle}>
        <span aria-hidden="true">{playing ? "■" : "▶"}</span>
        {playing ? (pt ? "Parar áudio" : "Stop audio") : pt ? "Ouvir trilha" : "Play soundtrack"} ·
        0:18
      </button>
      {error && (
        <p role="status">
          {pt ? "Áudio indisponível neste navegador." : "Audio unavailable in this browser."}
        </p>
      )}
    </div>
  )
}
