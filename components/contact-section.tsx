"use client"

import { motion } from "framer-motion"

export function ContactSection() {
  const contactDetails = [
    {
      type: "Email",
      value: "keshariankita93@gmail.com",
      link: "mailto:keshariankita93@gmail.com",
    },
    {
      type: "Phone",
      value: "+91-9179027270",
      link: "tel:+91-9179027270",
    },
    {
      type: "LinkedIn",
      value: "linkedin.com/in/ankita-keshari",
      link: "https://www.linkedin.com/in/ankita-keshari-415518205/",
    },
    {
      type: "Resume",
      value: "Download PDF",
      link: "\CV_Ankita.pdf",
    },
    {
      type: "Figma",
      value: "View Profile",
      link: "https://www.figma.com/design/jpANPlWmvuQqOq3gHrLs2V/ankita-keshari?node-id=1-2&p=f&t=MV2nTuxboLfzd53Q-0", // replace with your actual Figma profile URL
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-purple-900 to-purple-800 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-12"
        >
          Let's Work Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-md md:text-md font-normal mb-12"
        >
          Welcome inquiries for full-time positions or freelance collaborations. Reach me via email, phone, LinkedIn, or Figma.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
        >
          {contactDetails.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-purple-700/30 rounded-xl hover:bg-purple-700/50 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 flex flex-col items-start gap-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <span className="text-purple-300 font-semibold">{item.type}</span>
              <span className="text-lg font-medium">{item.value}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
