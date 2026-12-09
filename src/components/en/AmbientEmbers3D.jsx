"use client"

import { useEffect, useRef } from 'react'

export default function AmbientEmbers3D({ className }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let visible = true
    let width = 0
    let height = 0

    const COUNT = 44
    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 2.0,
      z: Math.random() * 1.6 + 0.25,
      vx: (Math.random() - 0.5) * 0.00055,
      vy: -(0.0004 + Math.random() * 0.0009),
      vz: (Math.random() - 0.5) * 0.0007,
      radius: 1.1 + (i % 3) * 0.85,
      amber: i % 3 !== 0,
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    let t = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      if (!visible) return

      t += 0.014
      ctx.clearRect(0, 0, width, height)

      const cx = width * 0.52
      const cy = height * 0.5
      const focal = Math.min(width, height) * 0.68

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx + Math.sin(t + p.phase) * 0.00022
        p.y += p.vy
        p.z += p.vz

        if (p.y < -1.15) {
          p.y = 1.15
          p.x = (Math.random() - 0.5) * 2.1
        }
        if (p.z < 0.2) p.z = 1.8
        if (p.z > 1.85) p.z = 0.25

        const scale = focal / (focal + p.z * 320)
        const sx = cx + p.x * width * 0.55 * scale
        const sy = cy + p.y * height * 0.55 * scale
        const r = Math.max(0.6, p.radius * scale * 1.45)
        const alpha = Math.max(0.05, Math.min(0.55, (1.6 - p.z) * 0.34 * (0.7 + 0.3 * Math.sin(t * 1.6 + p.phase))))

        ctx.beginPath()
        ctx.arc(sx, sy, r, 0, Math.PI * 2)
        ctx.fillStyle = p.amber
          ? `rgba(229, 154, 46, ${alpha.toFixed(3)})`
          : `rgba(244, 239, 230, ${(alpha * 0.7).toFixed(3)})`
        ctx.fill()
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
