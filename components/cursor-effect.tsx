"use client"

import { useEffect, useRef } from "react"

export function CursorEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight

    // Set canvas dimensions
    const updateDimensions = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)

    // Check if dark mode is active
    const isDarkMode = () => document.documentElement.classList.contains("dark")

    // Particle system
    const particlesArray: Particle[] = []
    const maxParticles = 100 // Increased number of particles
    let mouseX = 0
    let mouseY = 0
    const mouseRadius = 120 // Increased radius

    class Particle {
      x: number
      y: number
      size: number
      baseX: number
      baseY: number
      density: number
      color: string

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.size = Math.random() * 2 + 0.5 // Slightly larger particles
        this.baseX = this.x
        this.baseY = this.y
        this.density = Math.random() * 20 + 1
        // Color will be updated in the draw method based on theme
        this.color = ""
      }

      draw() {
        if (!ctx) return
        // Set color based on current theme
        const opacity = Math.random() * 0.3 + 0.15
        this.color = isDarkMode() ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`

        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.closePath()
        ctx.fill()
      }

      update() {
        // Calculate distance between particle and mouse
        const dx = mouseX - this.x
        const dy = mouseY - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        // Move particles away from mouse
        if (distance < mouseRadius) {
          const forceDirectionX = dx / distance
          const forceDirectionY = dy / distance
          const maxDistance = mouseRadius
          const force = (maxDistance - distance) / maxDistance
          const directionX = forceDirectionX * force * this.density * -0.5 // Reduced movement
          const directionY = forceDirectionY * force * this.density * -0.5

          this.x += directionX
          this.y += directionY
        } else {
          // Return particles to original position
          if (this.x !== this.baseX) {
            const dx = this.x - this.baseX
            this.x -= dx / 20 // Slower return
          }
          if (this.y !== this.baseY) {
            const dy = this.y - this.baseY
            this.y -= dy / 20
          }
        }
      }
    }

    // Initialize particles
    const init = () => {
      particlesArray.length = 0
      for (let i = 0; i < maxParticles; i++) {
        particlesArray.push(new Particle())
      }
    }

    init()

    // Connect particles with lines
    const connect = () => {
      let opacityValue = 1
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x
          const dy = particlesArray[a].y - particlesArray[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            // Increased from 100 to 150
            opacityValue = 1 - distance / 150
            // Set stroke color based on current theme
            const strokeOpacity = opacityValue * 0.15
            ctx!.strokeStyle = isDarkMode()
              ? `rgba(255, 255, 255, ${strokeOpacity})`
              : `rgba(0, 0, 0, ${strokeOpacity})`
            ctx!.lineWidth = 0.4 // Slightly thicker lines
            ctx!.beginPath()
            ctx!.moveTo(particlesArray[a].x, particlesArray[a].y)
            ctx!.lineTo(particlesArray[b].x, particlesArray[b].y)
            ctx!.stroke()
          }
        }
      }
    }

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      ctx!.clearRect(0, 0, width, height)

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update()
        particlesArray[i].draw()
      }
      connect()
    }

    animate()

    // Mouse move event
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("mousemove", handleMouseMove)

    // Touch move event for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX
        mouseY = e.touches[0].clientY
      }
    }

    window.addEventListener("touchmove", handleTouchMove)

    return () => {
      window.removeEventListener("resize", updateDimensions)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />
}

