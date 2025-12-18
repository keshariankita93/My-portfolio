"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function EducationSection() {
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  const education = [
    {
      degree: "Master of Science",
      field: "Computer Science",
      institution: "Maharishi Mahesh Yogi Vedic Vishwavidyalaya",
      year: "2021-2023",
    },
    {
      degree: "Bachelor of Science",
      field: "Computer Science",
      institution: "Rani Durgavati Vishwavidyalaya, Jabalpur ·",
      year: "2014-2018",
    },
    {
    degree: "SSC CGL Preparation",
    field: "Competitive Exams",
   
    year: "2017-2020",
    description:
      "Focused on SSC CGL exam preparation, developing strong analytical reasoning, quantitative aptitude, general awareness, and time-management skills. Gained disciplined study habits and improved problem-solving abilities through regular practice and mock tests.",
  },
    {
      degree: "Web designer",
      field: "Design",
      institution: "Indra Institute Of Computer Education",
      year: "2022",
      description: "Completed professional training in modern web design, including UI layout fundamentals, responsive design, color theory, and creating clean web interfaces using HTML, CSS, and design tools.",
    },
  ]

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 px-4 bg-gradient-to-b from-transparent via-green-500/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-glow">Education</span>
          </motion.h2>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-effect p-6 rounded-2xl border-l-4 border-green-500/50 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-green-400">{edu.degree}</h3>
                    <p className="text-lg text-purple-400">{edu.field}</p>
                  </div>
                  <span className="text-sm text-gray-400 md:text-right mt-2 md:mt-0">{edu.year}</span>
                </div>
                <p className="text-gray-300 font-semibold mb-2">{edu.institution}</p>
                <p className="text-gray-400">{edu.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
