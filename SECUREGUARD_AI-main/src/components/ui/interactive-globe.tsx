"use client"

import { useRef, useEffect } from "react"

const AGENTS = [
  { lat: 37.77, lng: -122.42 },
  { lat: 51.50, lng: -0.12 },
  { lat: 28.61, lng: 77.20 },
  { lat: 35.68, lng: 139.69 },
  { lat: -33.86, lng: 151.20 },
  { lat: 48.85, lng: 2.35 }
]

export function Component({ size = 650, activeAgent = -1, paused = false }) {

  const canvasRef = useRef(null)
  const rotationRef = useRef(0)
  const animationRef = useRef(null)

  const avatarRef = useRef(null)

  function latLngToXYZ(lat, lng, r) {

    const phi = (90 - lat) * Math.PI / 180
    const theta = (lng + 180) * Math.PI / 180

    return [
      -(r * Math.sin(phi) * Math.cos(theta)),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    ]

  }

  useEffect(() => {

    const avatar = new Image()
    avatar.src = "/agents/bitmoji.png"
    avatarRef.current = avatar

  }, [])

  useEffect(() => {

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    const dots = []
    const total = 1200
    const golden = (1 + Math.sqrt(5)) / 2

    for (let i = 0; i < total; i++) {

      const theta = (2 * Math.PI * i) / golden
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total)

      dots.push([
        Math.cos(theta) * Math.sin(phi),
        Math.cos(phi),
        Math.sin(theta) * Math.sin(phi)
      ])

    }

    function draw() {

      const w = canvas.width = canvas.clientWidth
      const h = canvas.height = canvas.clientHeight

      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) * 0.38

      ctx.clearRect(0, 0, w, h)

      let rot = rotationRef.current

      if (activeAgent >= 0) {

        const target = -AGENTS[activeAgent].lng * Math.PI / 180
        rot += (target - rot) * 0.05

      } else if (!paused) {

        rot += 0.002

      }

      rotationRef.current = rot

      /* DRAW GLOBE */

      for (const d of dots) {

        let x = d[0] * radius
        let y = d[1] * radius
        let z = d[2] * radius

        const cos = Math.cos(rot)
        const sin = Math.sin(rot)

        const x2 = x * cos + z * sin
        const z2 = -x * sin + z * cos

        if (z2 > 0) continue

        const scale = 600 / (600 + z2)

        const sx = x2 * scale + cx
        const sy = y * scale + cy

        ctx.beginPath()
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(90,170,255,0.9)"
        ctx.fill()

      }

      /* DRAW BITMOJI WHEN PAUSED */

      if (paused && avatarRef.current) {

        const img = avatarRef.current

        const size = 70

        ctx.drawImage(
          img,
          cx - size / 2,
          cy - size / 2,
          size,
          size
        )

      }

      animationRef.current = requestAnimationFrame(draw)

    }

    animationRef.current = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(animationRef.current)

  }, [activeAgent, paused])

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: size,
        height: size
      }}
    />
  )
}