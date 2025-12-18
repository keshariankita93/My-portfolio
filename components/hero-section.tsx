"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import Particles, { initParticlesEngine } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"

export function HeroSection() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  // ⭐ FIXED PARTICLES ENGINE
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => {
      setInit(true)
    })
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-10"
    >

      {/* ⭐ PARTICLES BACKGROUND */}
      {init && (
        <Particles
          id="tsparticles"
          className="absolute inset-0 -z-10"
        options={{
  background: { color: "transparent" },
  fpsLimit: 60,

  particles: {
    number: { value: 70, density: { enable: true, width: 900 } },
    color: { value: ["#00ffff", "#ff00ff", "#ffcc00"] },
    opacity: { value: 0.6, random: true },
    size: { value: { min: 1, max: 3 } },

    links: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.3,
      width: 1
    },

    move: {
      enable: true,
      speed: 0.5,
      direction: "none",
      outModes: { default: "bounce" }
    }
  },

  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" }
    },
    modes: {
      repulse: { distance: 100, duration: 0.4 }
    }
  }
}}

        />

      )}

      {/* CONTENT */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-500 via-green-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-shift">
            Ankita Keshari
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl font-light text-gray-300 mb-4">
            Crafting pixel-perfect digital experiences
          </p>
          <p className="text-gray-400 text-lg mb-8">
            Specializing in UI/UX Design, Frontend Development, and Figma-to-Web conversion.
            Let's build something amazing together!
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-400 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
          >
            View My Project
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3 rounded-lg border border-purple-500/50 text-purple-300 font-semibold hover:bg-purple-500/10 transition-all duration-300"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center"
      >
        <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
