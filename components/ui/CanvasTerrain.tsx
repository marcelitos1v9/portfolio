"use client"

import { useEffect, useRef } from "react"

type Point = { x: number; z: number; elevation: number }

// Sample a height field once. Each row is a slice from the horizon to the camera.
function terrain(rows: number, columns: number) {
  return Array.from({ length: rows }, (_, i) => {
    const z = i / rows
    return Array.from({ length: columns }, (_, j): Point => {
      const x = (j / columns - 0.5) * 2.6
      const ridge = (center: number, depth: number, width: number) =>
        Math.exp(
          -(((x - center + 0.09 * Math.sin(12 * z)) / width) ** 2 + ((z - depth) / 0.21) ** 2)
        )
      const elevation =
        0.46 * ridge(0.06, 0.26, 0.24) +
        0.36 * ridge(0.46, 0.58, 0.31) +
        0.23 * ridge(-0.35, 0.65, 0.29) +
        0.065 * Math.sin(7 * x + 9 * z) +
        0.028 * Math.cos(19 * x - 13 * z) +
        0.012 * Math.sin(35 * x + 21 * z)
      return { x, z, elevation }
    })
  })
}

export default function CanvasTerrain() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const hero = canvas.parentElement!
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let grid: Point[][] = []
    let width = 0,
      height = 0,
      frame = 0
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0
    let visible = true
    let pulse: { x: number; y: number; start: number } | undefined

    function requestDraw() {
      if (visible && !frame) frame = requestAnimationFrame(draw)
    }

    function draw(now: number) {
      frame = 0
      if (!visible || !ctx) return
      if (motion.matches) {
        pulse = undefined
        x = y = targetX = targetY = 0
      }
      x += (targetX - x) * 0.1
      y += (targetY - y) * 0.1
      const scroll = motion.matches
        ? 0
        : Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight)
      hero.style.setProperty("--drift", (scroll * 85).toFixed(2) + "px")
      const age = pulse ? (now - pulse.start) / 1450 : 0
      if (age >= 1) pulse = undefined
      ctx.clearRect(0, 0, width, height)
      const light = ctx.createRadialGradient(
        width * (0.54 + x * 0.18),
        height * (0.4 + y * 0.15),
        0,
        width * (0.54 + x * 0.18),
        height * (0.4 + y * 0.15),
        width * 0.45
      )
      light.addColorStop(0, "#e8ae3038")
      light.addColorStop(1, "#a5700000")
      ctx.fillStyle = light
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < grid.length; i++) {
        const row = grid[i]
        const z = row[0].z
        const depth = 1 / (1.45 - z * 0.96 - scroll * 0.22)
        const size = (0.72 + depth * 0.72) * Math.min(1.3, width / 590)
        ctx.fillStyle = i % 9 === 0 ? "#fff3ba" : "#f4c552"
        for (const point of row) {
          const px = width * (0.5 + (point.x + x * 0.14 * (z - 0.32)) * depth)
          if (px < 0 || px > width) continue
          let py =
            height *
            (0.47 +
              depth * (0.32 * z - point.elevation + y * 0.105 * (z - 0.45)) +
              scroll * (0.33 - z * 0.28))
          let wave = 0
          if (pulse) {
            const distance = Math.hypot(px - pulse.x, py - pulse.y) / width
            wave = Math.exp(-(((distance - age * 0.88) / 0.055) ** 2)) * (1 - age)
            py -= wave * height * 0.12
          }
          ctx.globalAlpha = Math.min(1, 0.18 + point.elevation * 1.55 + z * 0.22 + wave)
          ctx.fillRect(px, py, size + wave * 2, size + wave * 2)
        }
      }
      ctx.globalAlpha = 1
      if (pulse || Math.abs(x - targetX) + Math.abs(y - targetY) > 0.001) requestDraw()
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const scale = Math.min(devicePixelRatio, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      ctx!.setTransform(scale, 0, 0, scale, 0, 0)
      grid = width < 600 ? terrain(86, 240) : terrain(132, 420)
      requestDraw()
    }

    function move(e: PointerEvent) {
      if (motion.matches) return
      const rect = hero.getBoundingClientRect()
      targetX = (2 * (e.clientX - rect.left)) / rect.width - 1
      targetY = (2 * (e.clientY - rect.top)) / rect.height - 1
      requestDraw()
    }
    function reset() {
      targetX = targetY = 0
      requestDraw()
    }
    function ripple(e: PointerEvent) {
      if (motion.matches || (e.target as Element).closest("a,button")) return
      const rect = canvas.getBoundingClientRect()
      pulse = { x: e.clientX - rect.left, y: e.clientY - rect.top, start: performance.now() }
      move(e)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      requestDraw()
    })
    observer.observe(hero)
    hero.addEventListener("pointermove", move)
    hero.addEventListener("pointerleave", reset)
    hero.addEventListener("pointerdown", ripple)
    window.addEventListener("scroll", requestDraw, { passive: true })
    motion.addEventListener("change", reset)
    return () => {
      resizeObserver.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", reset)
      hero.removeEventListener("pointerdown", ripple)
      window.removeEventListener("scroll", requestDraw)
      motion.removeEventListener("change", reset)
    }
  }, [])

  return <canvas className="landscape" ref={ref} aria-hidden="true" />
}
