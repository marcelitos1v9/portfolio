"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { createScene } from "./particleScene"
import CanvasTerrain from "./CanvasTerrain"

const interval = 9000

export default function DataLandscape() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  const toggle = useRef<() => void>(() => {})
  const progress = useRef<SVGCircleElement>(null)
  const [mode, setMode] = useState(0)
  const change = useRef<(i: number) => void>(() => {})
  const { lang } = useLanguage()
  const labels = lang === "pt" ? ["Relevo", "Globo", "Galáxia"] : ["Terrain", "Globe", "Galaxy"]

  const pauseLabel = paused
    ? lang === "pt"
      ? "Retomar animação"
      : "Resume animation"
    : lang === "pt"
      ? "Pausar animação"
      : "Pause animation"
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const hero = canvas.parentElement!
    const gl = canvas.getContext("webgl2", { antialias: false, depth: false })
    const scene = gl && createScene(gl)
    function fallback() {
      setFailed(true)
    }
    if (!scene) {
      const id = requestAnimationFrame(fallback)
      return () => cancelAnimationFrame(id)
    }
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let pausedByUser = false
    let elapsed = 0,
      clock = 0,
      previousScroll = -1
    let visible = true,
      frame = 0,
      last = 0
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      px = 0,
      py = 0,
      pulse = -Infinity
    let selected = 0,
      start = -Infinity,
      from = [1, 0, 0],
      blend = from
    function request() {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw)
    }
    toggle.current = () => {
      pausedByUser = !pausedByUser
      if (pausedByUser) start = pulse = -Infinity
      setPaused(pausedByUser)
      last = 0
      request()
    }
    change.current = (i) => {
      elapsed = 0
      setMode(i)
      from = blend
      selected = i
      start = performance.now()
      request()
    }
    function draw(now: number) {
      frame = 0
      if (!visible || !scene || !canvas) return
      const playing = !pausedByUser && !motion.matches
      const dt = last ? Math.min(100, now - last) : 0
      // Idle animation runs at ~30 fps. Keep direct interactions at display rate.
      if (
        playing &&
        last &&
        dt < 31 &&
        now - start > 1800 &&
        now - pulse > 1400 &&
        Math.abs(tx - x) + Math.abs(ty - y) < 0.001
      ) {
        request()
        return
      }
      if (playing) {
        elapsed += dt
        clock += dt / 1000
        if (elapsed >= interval) change.current((selected + 1) % 3)
      }
      progress.current?.setAttribute("stroke-dashoffset", String(100 - (100 * elapsed) / interval))
      const amount = motion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1750))
      const t = amount * amount * (3 - 2 * amount)
      blend = from.map((value, i) => value * (1 - t) + (i === selected ? t : 0))
      const ease = 1 - Math.exp(-Math.min(48, now - last) / 115)
      last = now
      x += (tx - x) * ease
      y += (ty - y) * ease
      const scroll = motion.matches
        ? 0
        : Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight))
      if (scroll !== previousScroll) {
        previousScroll = scroll
        hero.style.setProperty("--drift", scroll * 85 + "px")
      }
      const age = motion.matches ? 1 : Math.min(1, Math.max(0, (now - pulse) / 1400))
      scene.draw(x, y, blend, scroll, px, py, age, clock)
      if (playing || amount < 1 || age < 1 || Math.abs(tx - x) + Math.abs(ty - y) > 0.001) request()
    }
    const resize = new ResizeObserver(() => {
      const scale = Math.min(2, devicePixelRatio)
      const w = canvas.clientWidth,
        h = canvas.clientHeight
      canvas.width = Math.round(w * scale)
      canvas.height = Math.round(h * scale)
      scene.resize(w, h, scale)
      request()
    })
    resize.observe(canvas)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      last = 0
      request()
    })
    observer.observe(canvas)
    function visibility() {
      last = 0
      request()
    }
    document.addEventListener("visibilitychange", visibility)
    function move(e: PointerEvent) {
      if (motion.matches) return
      const rect = hero.getBoundingClientRect()
      tx = (2 * (e.clientX - rect.left)) / rect.width - 1
      ty = (2 * (e.clientY - rect.top)) / rect.height - 1
      request()
    }
    function reset() {
      tx = ty = 0
      if (motion.matches) {
        x = y = 0
        start = pulse = -Infinity
        clock = elapsed = 0
      }
      request()
    }
    function ripple(e: PointerEvent) {
      if (!canvas || motion.matches || (e.target as Element).closest("button,a")) return
      const r = canvas.getBoundingClientRect()
      px = e.clientX - r.left - r.width / 2
      py = e.clientY - r.top - r.height / 2
      pulse = performance.now()
      move(e)
    }
    hero.addEventListener("pointermove", move)
    hero.addEventListener("pointerleave", reset)
    hero.addEventListener("pointerdown", ripple)
    window.addEventListener("scroll", request, { passive: true })
    motion.addEventListener("change", reset)
    canvas.addEventListener("webglcontextlost", fallback)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener("visibilitychange", visibility)
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", reset)
      hero.removeEventListener("pointerdown", ripple)
      window.removeEventListener("scroll", request)
      motion.removeEventListener("change", reset)
      canvas.removeEventListener("webglcontextlost", fallback)
      scene.dispose()
    }
  }, [failed])
  if (failed) return <CanvasTerrain />
  return (
    <>
      <canvas className="landscape gpu-field" ref={ref} aria-hidden="true" />
      <div
        className="scene-picker"
        role="group"
        aria-label={lang === "pt" ? "Visualização 3D" : "3D view"}
      >
        {labels.map((label, i) => (
          <button
            key={i}
            aria-pressed={mode === i}
            onClick={() => {
              if (mode !== i) {
                change.current(i)
              }
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {i === 0 ? (
                <path d="M2 19 9 6l4 7 3-5 6 11H2ZM13 13l-3 6" />
              ) : i === 1 ? (
                <>
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <path d="M3 12h18" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="3" />
                  <ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-35 12 12)" />
                </>
              )}
            </svg>
            {label}
          </button>
        ))}
        <button
          type="button"
          className="scene-play"
          aria-label={pauseLabel}
          title={pauseLabel}
          onClick={() => toggle.current()}
        >
          <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <circle cx="16" cy="16" r="14" fill="none" stroke="#ffffff30" />
            <circle
              ref={progress}
              cx="16"
              cy="16"
              r="14"
              pathLength="100"
              transform="rotate(-90 16 16)"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              strokeDasharray="100"
              strokeDashoffset="100"
            />
            <path
              d={paused ? "M13 10 22 16 13 22Z" : "M12 11h3v10h-3zM17 11h3v10h-3z"}
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </>
  )
}
