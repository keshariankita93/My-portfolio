"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"

export function ProjectsSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "Rondou E-Commerce Platform",
      description: "Slagerij Rondou is a well-established artisan butcher shop in Leuven, Belgium, known for its high-quality,sustainably sourced meats. Specializing in custom cuts of beef, lamb, poultry, and wild game, the shop emphasizes animal welfare and environmentally conscious practices. They offer BBQ specials, marinated meats, and cold-packed home delivery, maintaining a strong focus on traditional techniques and exceptional service",
      tech: ["Html", "Css", "JavaScript", "Bootstrap", "Figma" ],
      image: "/rondou.png",
       link: "https://www.slagerijrondou.be/"
    },
    {
      id: 2,
      title: "Renact E-Commerce Platform",
      description: "Renact is an e-commerce and wellness brand website offering hemp-based / phytocannabinoid products (vape pens, oils) with supporting content (blog, resources), targeting adult users (18+) looking for natural wellness / stress / sleep / pain relief solutions.",
      tech: ["Html", "Css", "JavaScript", "Bootstrap", "Figma" ],
      image: "/renact.png",
      link: "https://www.renact.com/"
    },
    {
      id: 3,
      title: "Oil Solution",
      description: "I developed a responsive multi-page website for Oil Solutions, covering 7–8 key pages like Home, About, Services, and Contact. The site highlights the company’s oil and gas solutions with a clean, professional UI. I handled page layouts, component structuring, and consistent branding across the project. This work strengthened my front-end development, UI/UX, and website optimization skills.",
      tech: ["Next.js", "React.js",  "Tailwind"],
      image: "/oil-solution.png",
      link: "https://www.oil-solutions.sa/"
    },
    {
      id: 4,
      title: "Maac",
      description: "I designed and developed the official website for MAAC Indore, a leading institute offering courses in animation, VFX, and multimedia. I created a fully responsive and user-friendly interface using HTML, CSS, and JavaScript. My role involved structuring content, improving navigation, and aligning the design with MAAC’s creative brand identity. This project strengthened my frontend development and user-focused design skills.",
      tech: ["Html", "Css", "Javascript", "Bootstrap", "Jquery"],
      image: "/maac.png",
      link: "https://maacindore.com/"
    },
    {
      id: 5,
      title: "Chalaang",
      description: " designed the official website for Chalaang, a youth development platform focused on skill-building, entrepreneurship, and career readiness. My role involved creating a responsive and user-friendly interface that aligns with their mission of empowering students through training and mentorship. I worked on layout design, UI structure, and content flow to ensure smooth navigation and an engaging user experience",
       tech: ["Html", "Css", "Javascript", "Bootstrap", "Jquery"],
      image: "https://media.licdn.com/dms/image/v2/C4D0BAQEUKEzW8ipIXQ/company-logo_200_200/company-logo_200_200/0/1662358009275?e=1766620800&v=beta&t=9zOso65ygbqLUn0Od_BDLyn0LXhdsTZe1LCjpjntZ-w",
      link: "https://thechalaang.com/"
    },
     {
      id: 6,
      title: "Fresha",
      description: "Fresha.com is a leading online appointment booking and business management platform for the beauty and wellness industry, used worldwide by salons, spas, barbershops, and wellness studios. The platform allows clients to easily search for nearby professionals, view real-time availability, and book appointments 24/7 with instant confirmation. It supports client reviews, secure online payments, and automated reminders. For businesses, Fresha offers tools such as calendar and appointment management, CRM, marketing tools, and point-of-sale features, helping streamline operations and improve customer engagement.",
      tech: ["HTML", "CSS", "JavaScript", "React",],
      image: "/fresha.png",
      link: "https://www.fresha.com/"
    }
   
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 px-4 bg-gradient-to-b from-transparent via-green-500/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          <span className="text-glow">Featured Projects</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative cursor-pointer h-96"
            >
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                  hoveredProject === project.id
                    ? "neon-glow shadow-2xl shadow-purple-500/50"
                    : "shadow-lg shadow-purple-500/20"
                }`}
              />

              <div className="relative h-full glass-effect rounded-2xl overflow-hidden p-6 flex flex-col justify-between">
                {/* Image */}
                <motion.div className="mb-4 h-40 rounded-lg overflow-hidden" whileHover={{ scale: 1.05 }}>
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold mb-2 text-purple-300">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, j) => (
                      <span
                        key={j}
                        className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover action */}
               <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={hoveredProject === project.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            className="mt-4 w-full py-2 rounded-lg bg-purple-600 text-white font-semibold text-sm hover:bg-purple-500 transition-colors text-center block"
          >
            View Project →
          </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
