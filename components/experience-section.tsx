"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function ExperienceSection() {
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

  const experience = [
    {
      position: "Frontend Developer",
      company: "Tracencode Technology Pvt Ltd",
      duration: "April 2024 - Present",
      description:"I have been working as a Frontend Developer/Web Designer at Tracencode Technology since April 1, 2024, where I design and develop responsive web interfaces using HTML5, CSS3, JavaScript, Bootstrap, and Tailwind CSS. My primary focus is on UI design and layout, with some basic work in React.js and Next. js for structuring and styling components. I collaborate with designers and backend developers to build clean, user-friendly, and mobile-responsive website.",
      technologies: ["Html", "Css", "Javascript", "Bootstarp", "Jquery", "React js", "Figma", "Next.js", "Tailwind CSS", "UI Focused"],
    },
    {
      position: "Web designer",
      company: "Expletus Technology Pvt Ltd",
      duration: "April 2023 - November 2023",
      description:"I started my career as a Web Designer at Expletus Technology, where I worked full-time on designing and developing responsive web pages using HTML, CSS, and JavaScript. I converted design mockups into clean and functional UI, ensured mobile-friendly layouts, and made sure the websites worked well across different browsers. This role helped me build a strong foundation in web design and frontend development while gaining hands-on experience in real-time projects and teamwork.",
      technologies: ["Html", "JavaScript", "CSS", "Bootstrap", "Jquery"],
    },
   
  ]

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-glow">Experience</span>
          </motion.h2>

          <div className="space-y-6">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-effect p-6 rounded-2xl border-l-4 border-cyan-500/50 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-400">{exp.position}</h3>
                    <p className="text-lg text-purple-400">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-400 md:text-right mt-2 md:mt-0">{exp.duration}</span>
                </div>
                <p className="text-gray-300 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 text-sm border border-cyan-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
