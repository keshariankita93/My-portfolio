"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function ServicesSection() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const services = [
    {
      icon: "🎨",
      title: "UI/UX Web Design",
      description: "Beautiful, intuitive interfaces designed with modern principles and user experience at the core.",
    },
    {
      icon: "⚛️",
      title: "Frontend UI Development",
      description: "Bring designs to life with clean, maintainable React and Next.js code.",
    },
    {
      icon: "🔄",
      title: "Figma-to-Website Conversion",
      description: "Pixel-perfect conversion of Figma designs into responsive, animated websites.",
    },
    {
      icon: "📱",
      title: "Responsive Website Design",
      description: "Mobile-first responsive designs that work flawlessly across all devices and screen sizes.",
    },
    {
      icon: "🚀",
      title: "Landing Page Design",
      description: "Conversion-focused landing pages with compelling visuals and smooth interactions.",
    },
    {
      icon: "✨",
      title: "UI Animations",
      description: "Smooth, delightful animations using Framer Motion that enhance user experience.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section id="services" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          <span className="text-glow">Services</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="group glass-effect p-8 rounded-xl cursor-pointer hover:neon-glow transition-all duration-300"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-purple-300 group-hover:text-green-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
