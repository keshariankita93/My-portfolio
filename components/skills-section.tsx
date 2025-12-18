"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function SkillsSection() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "Bootstrap", level: 88 },
    { name: "jQuery", level: 85 },
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Figma", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "Framer Motion", level: 90 },
    { name: "Responsive Design", level: 95 },
  ]

  return (
    <section id="skills" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          <span className="text-glow">Technical Skills</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="flex justify-between mb-3">
                <span className="font-semibold text-gray-300 group-hover:text-purple-400 transition-colors">
                  {skill.name}
                </span>
                <span className="text-purple-400">{skill.level}%</span>
              </div>
              <motion.div
                className="h-2 bg-gray-800 rounded-full overflow-hidden"
                whileHover={{ height: 8 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-purple-500 to-green-500 rounded-full"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
