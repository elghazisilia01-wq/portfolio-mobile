'use client'

import { useEffect, useRef } from 'react'

export default function GeometricBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    // --- DPR + taille sécurisée mobile (iOS 100svh contre 100vh) ---
    const setCanvasSize = () => {
      const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)) // cap DPR à 2 pour éviter la surchauffe
      const w = Math.ceil(window.innerWidth)
      const h = Math.ceil(window.innerHeight)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0) // scale logique → CSS pixels
    }
    setCanvasSize()

    // --- Densité adaptative (moins de points sur mobile) ---
    const area = () => window.innerWidth * window.innerHeight
    const baseDensity = 0.00006 // ~60 points / 1e6 px
    const targetCount = Math.max(
      24,
      Math.min(80, Math.round(area() * baseDensity))
    )

    // Rayon de connexion adaptatif
    const linkRadius = Math.max(90, Math.min(150, Math.sqrt(area()) * 0.08))

    type P = { x: number; y: number; vx: number; vy: number }
    let points: P[] = []

    const initPoints = () => {
      points = []
      for (let i = 0; i < targetCount; i++) {
        points.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.45, // vitesses un peu plus basses pour mobile
          vy: (Math.random() - 0.5) * 0.45,
        })
      }
    }
    initPoints()

    // --- Resize avec rAF (évite spam de recalculs) ---
    let resizeRaf: number | null = null
    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(() => {
        setCanvasSize()
        initPoints()
      })
    }
    window.addEventListener('resize', onResize, { passive: true })

    // --- Pause quand l’onglet est caché ---
    let paused = false
    const onVisibility = () => {
      paused = document.hidden
      if (!paused && rafRef.current == null) {
        rafRef.current = requestAnimationFrame(loop)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    // --- Animation (ou frame statique si reduced motion) ---
    const clear = () => {
      // trailing pour effet "glow" léger
      ctx.fillStyle = 'rgba(0,0,0,0.10)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawFrame = () => {
      clear()

      // Mise à jour + dessin
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        p.x += p.vx
        p.y += p.vy

        // rebonds
        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1

        // lignes (échantillonnage simple pour réduire O(n^2))
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkRadius) {
            const alpha = 0.12 * (1 - dist / linkRadius)
            ctx.beginPath()
            ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        // point
        ctx.beginPath()
        ctx.fillStyle = 'rgba(255,255,255,0.55)'
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (!paused) {
        drawFrame()
        rafRef.current = requestAnimationFrame(loop)
      } else {
        rafRef.current = null
      }
    }

    if (prefersReduced) {
      // une seule frame pour les utilisateurs qui réduisent l’animation
      drawFrame()
    } else {
      rafRef.current = requestAnimationFrame(loop)
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      // - fixed plein écran
      // - pointer-events-none pour laisser interagir la page
      // - -z-10 (Tailwind) pour rester derrière tout
      className="pointer-events-none fixed left-0 top-0 h-[100svh] w-[100vw] -z-10"
      aria-hidden
    />
  )
}
