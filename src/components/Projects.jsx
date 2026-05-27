import React from 'react'
import { motion } from 'framer-motion'

const Projects = () => {
  const projects = [
    {
      name: "RVisionAI",
      description: "AI-powered career platform analyzing resumes & JDs via OpenAI API to identify skill gaps, generate interview questions, and create ATS-friendly resumes.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API"],
      link: "https://rvision-ai.vercel.app/",
      period: "Feb 2026 - Apr 2026"
    },
    {
      name: "Nexora — Expense Tracker",
      description: "Full-stack expense tracker with JWT auth, multi-category budgeting, Chart.js analytics dashboard, and jsPDF report downloads.",
      tech: ["React.js", "Django", "PostgreSQL", "JWT", "Chart.js"],
      link: "https://nexora-frontend-pink.vercel.app/",
      period: "Jun 2025 - Jul 2025"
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

  const projectVariants = {
    hidden: (idx) => ({ 
      opacity: 0, 
      y: 50, 
      rotateX: -15 
    }),
    visible: (idx) => ({ 
      opacity: 1, 
      y: 0, 
      rotateX: 0, 
      transition: { 
        delay: idx * 0.2, 
        duration: 0.6, 
        type: "spring" 
      }
    })
  }

  return (
    <section id="projects" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Header - Animates in both directions */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-[#10B981] mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-[#A1A1AA] mt-4 max-w-2xl mx-auto">
            Some of my best work and contributions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
              variants={projectVariants}
              whileHover={{ y: -12 }}
              className="bg-white dark:bg-[#171717] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all shadow-lg"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <motion.h3 
                    whileHover={{ x: 5 }}
                    className="text-2xl font-bold text-gray-900 dark:text-white"
                  >
                    {project.name}
                  </motion.h3>
                  <span className="text-gray-500 dark:text-[#A1A1AA] text-sm">{project.period}</span>
                </div>
                <p className="text-gray-600 dark:text-[#A1A1AA] mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1 bg-gray-100 dark:bg-[#0A0A0A] text-[#10B981] rounded-full text-xs cursor-pointer"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                <motion.a
                  whileHover={{ x: 8 }}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#10B981] hover:text-[#059669] transition-all"
                >
                  Live Demo <i className="fas fa-arrow-right"></i>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects