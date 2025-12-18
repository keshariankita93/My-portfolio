"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-glow">About Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="glass-effect p-8 rounded-2xl">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
               Creative and detail-oriented Web Designer with 3 years of experience in designing and developing user-friendly,
              visually appealing websites. Proficient in HTML, CSS, JavaScript, and experienced in building UI components
              using React and Next.js. Skilled in using Figma for seamless design collaboration with a strong understanding of
              responsive design, UX/UI principles, and web optimization. Successfully collaborated with cross-functional teams
              on various projects and received an experience certificate for contributing to multiple team-driven initiatives.
              Passionate about crafting modern, intuitive, and functional user interfaces.
              </p>
           
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {["UI Design", "Frontend Dev", "Responsive", "Figma-to-Web"].map((skill, i) => (
                <div key={i} className="glass-effect p-4 rounded-lg text-center hover:neon-glow transition-all">
                  <p className="text-purple-400 font-semibold">{skill}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
