import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  const experiences = [
    {
      title: "Web Development Intern",
      company: "InternPe",
      period: "Jun 2025 - Jul 2025",
      description: [
        "Built and deployed responsive full-stack web applications on cloud platforms (Vercel/Render)",
        "Improved code quality, version control practices, and project delivery through real-world tasks",
        "Collaborated with team members to implement features and ensure seamless user experience"
      ]
    }
  ]

  // Animation variants
  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6 } 
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, type: "spring", stiffness: 100 }
    }
  }

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ 
      opacity: 1, 
      x: 0, 
      transition: { delay: 0.3 + i * 0.1, duration: 0.5 }
    })
  }

  return (
    <section id="experience" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Header - Animates in both directions */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h2>
          <div className="w-24 h-1 bg-[#10B981] mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-[#A1A1AA] mt-4 max-w-2xl mx-auto">
            Professional journey and hands-on experience
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-[#171717] rounded-2xl p-8 border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                  <p className="text-[#10B981] font-semibold">{exp.company}</p>
                </div>
                <span className="text-gray-500 dark:text-[#A1A1AA] text-sm mt-2 md:mt-0">{exp.period}</span>
              </div>
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <motion.li
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
                    variants={listItemVariants}
                    className="flex items-start gap-3"
                  >
                    <i className="fas fa-check-circle text-[#10B981] mt-1"></i>
                    <span className="text-gray-600 dark:text-[#A1A1AA]">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience