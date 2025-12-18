"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.button
          onClick={() => scrollToSection("hero")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-green-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
         Ankita Keshari
        </motion.button>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex gap-8 items-center">
          <motion.button
            onClick={() => scrollToSection("about")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            About
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("skills")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Skills
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("education")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Education
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("experience")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Experience
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("projects")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Projects
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("services")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Services
          </motion.button>
          <motion.button
            onClick={() => scrollToSection("contact")}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            Contact
          </motion.button>
        </nav>

        {/* Social Links - Desktop */}
        {/* <div className="hidden md:flex gap-4 items-center">
          <motion.a
            href="https://linkedin.com/in/ankita-keshari"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-2 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 transition-all"
            title="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
            </svg>
          </motion.a>
          <motion.a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 hover:text-green-300 transition-all"
            title="WhatsApp"
          >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20.52 3.48A11.78 11.78 0 0 0 12 .75 11.86 11.86 0 0 0 .12 12.31a11.66 11.66 0 0 0 1.7 6L0 24l5.85-1.53a11.9 11.9 0 0 0 5.67 1.44h.01c6.43 0 11.78-5.24 11.93-11.66A11.84 11.84 0 0 0 20.52 3.48ZM12 21.35a9.61 9.61 0 0 1-4.89-1.34l-.35-.21-3.47.91.93-3.38-.23-.35a9.64 9.64 0 0 1-1.5-5.2A9.74 9.74 0 0 1 12 2.96a9.64 9.64 0 0 1 6.82 2.83 9.53 9.53 0 0 1 2.85 6.79c-.13 5.37-4.6 9.77-10.06 9.77Zm5.48-7.27c-.3-.15-1.77-.88-2.05-.98-.28-.1-.48-.15-.68.15-.19.29-.77.98-.95 1.17-.17.19-.35.21-.64.07-.29-.15-1.22-.45-2.33-1.43-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.53.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.68-1.64-.93-2.25-.24-.58-.47-.5-.68-.51h-.58c-.2 0-.5.07-.76.36-.26.29-1 1-1 2.44s1.03 2.83 1.17 3.03c.15.19 2.03 3.1 4.94 4.35.69.3 1.23.48 1.65.62.69.22 1.31.19 1.8.11.55-.08 1.77-.72 2.02-1.41.25-.7.25-1.29.18-1.41-.07-.12-.26-.19-.56-.34Z"/>
          </svg>
                    </motion.a>
                  </div> */}
                  {/* Hire Me Button - Desktop */}
        <div className="hidden md:flex items-center">
          <motion.a
            href="mailto:ankita.keshari@gmail.com"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium shadow-md hover:shadow-purple-400/30 transition-all"
          >
            Hire Me
          </motion.a>
        </div>



        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-purple-500/10 transition-colors"
        >
          <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-purple-500/10 bg-background/95 backdrop-blur-md"
        >
          <nav className="flex flex-col gap-4 p-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-300 hover:text-purple-400 transition-colors text-left"
            >
              Contact
            </button>
            <div className="flex gap-4 pt-4 border-t border-purple-500/10">
              <a
                href="https://www.linkedin.com/in/ankita-keshari-415518205/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
                </svg>
              </a>
             
            </div>
          </nav>
        </motion.div>
      )}
    </header>
  )
}
