import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      name: "Frontend",
      icon: "fas fa-laptop-code",
      skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5/CSS3", "JavaScript", "TypeScript"]
    },
    {
      name: "Backend",
      icon: "fas fa-server",
      skills: ["Node.js", "Express.js", "Django", "Python", "REST API", "GraphQL"]
    },
    {
      name: "Database & Cloud",
      icon: "fas fa-database",
      skills: ["MongoDB", "PostgreSQL", "Google Cloud", "AWS", "Firebase", "Redis"]
    },
    {
      name: "Tools",
      icon: "fas fa-tools",
      skills: ["Git/GitHub", "Docker", "Vercel", "Postman", "VS Code", "Figma"]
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

  const categoryVariants = {
    hidden: (idx) => ({ 
      opacity: 0, 
      y: 30 
    }),
    visible: (idx) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { 
        delay: idx * 0.1, 
        duration: 0.6 
      }
    })
  }

  const dsaVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        delay: 0.4, 
        duration: 0.6 
      }
    }
  }

  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Header - Animates in both directions */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-[#10B981] mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-[#A1A1AA] mt-4 max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
              variants={categoryVariants}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-[#171717] rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#10B981]/20 rounded-lg flex items-center justify-center">
                  <i className={`${category.icon} text-[#10B981] text-lg`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-gray-100 dark:bg-[#0A0A0A] text-gray-600 dark:text-[#A1A1AA] rounded-full text-xs border border-gray-200 dark:border-gray-800 hover:border-[#10B981] hover:text-[#10B981] transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DSA Section - Animates in both directions */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={dsaVariants}
          whileHover={{ scale: 1.01 }}
          className="mt-12 p-8 bg-white dark:bg-[#171717] rounded-2xl border border-gray-200 dark:border-gray-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#10B981]/20 rounded-2xl flex items-center justify-center">
                <i className="fas fa-brain text-3xl text-[#10B981]"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Data Structures & Algorithms</h3>
                <p className="text-gray-500 dark:text-[#A1A1AA]">200+ problems solved on LeetCode & GeeksforGeeks</p>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-[#A1A1AA] mb-3">Key Topics:</p>
            <div className="flex flex-wrap gap-2">
              {['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Recursion', 'Stacks', 'Queues', 'Hash Tables'].map((topic, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.05, backgroundColor: "#10B981", color: "#FFFFFF" }}
                  className="px-3 py-1 bg-gray-100 dark:bg-[#0A0A0A] text-gray-600 dark:text-[#A1A1AA] rounded-full text-xs cursor-pointer transition-all"
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills