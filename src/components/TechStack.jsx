import React from 'react'
import { motion } from 'framer-motion'

const TechStack = () => {
  const techCategories = [
    {
      name: "Frontend Development",
      icon: "fas fa-laptop-code",
      technologies: [
        { name: "React.js", icon: "fab fa-react", color: "#61DAFB" },
        { name: "Next.js", icon: "fas fa-code", color: "#FAFAFA" },
        { name: "Tailwind CSS", icon: "fab fa-css3-alt", color: "#06B6D4" },
        { name: "HTML5/CSS3", icon: "fab fa-html5", color: "#E34F26" },
        { name: "JavaScript", icon: "fab fa-js", color: "#F7DF1E" },
      ]
    },
    {
      name: "Backend Development",
      icon: "fas fa-server",
      technologies: [
        { name: "Node.js", icon: "fab fa-node-js", color: "#339933" },
        { name: "Express.js", icon: "fas fa-code", color: "#FAFAFA" },
        { name: "Django", icon: "fab fa-python", color: "#092E20" },
        { name: "Python", icon: "fab fa-python", color: "#3776AB" },
        { name: "REST API", icon: "fas fa-plug", color: "#10B981" },
      ]
    },
    {
      name: "Database & Cloud",
      icon: "fas fa-database",
      technologies: [
        { name: "MongoDB", icon: "fas fa-database", color: "#47A248" },
        { name: "PostgreSQL", icon: "fas fa-database", color: "#4169E1" },
        { name: "Google Cloud", icon: "fab fa-google", color: "#4285F4" },
        { name: "AWS", icon: "fab fa-aws", color: "#FF9900" },
      ]
    },
    {
      name: "Tools & Version Control",
      icon: "fas fa-tools",
      technologies: [
        { name: "Git/GitHub", icon: "fab fa-github", color: "#FAFAFA" },
        { name: "Docker", icon: "fab fa-docker", color: "#2496ED" },
        { name: "Vercel", icon: "fas fa-cloud", color: "#FAFAFA" },
        { name: "Postman", icon: "fas fa-envelope", color: "#FF6C37" },
      ]
    }
  ]

  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-200 dark:border-card-dark">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-accent-light dark:bg-accent-dark mx-auto rounded-full" />
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-4 max-w-2xl mx-auto">
            Technologies and tools I work with to build scalable solutions
          </p>
        </motion.div>

        <div className="space-y-12">
          {techCategories.map((category, categoryIdx) => (
            <motion.div
              key={categoryIdx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIdx * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  className="w-10 h-10 bg-gradient-to-r from-accent-light to-accent-dark rounded-lg flex items-center justify-center"
                >
                  <i className={`${category.icon} text-white text-lg`}></i>
                </motion.div>
                <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">{category.name}</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {category.technologies.map((tech, techIdx) => (
                  <motion.div
                    key={techIdx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIdx * 0.1 + techIdx * 0.05 }}
                    whileHover={{ y: -8, scale: 1.08, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white dark:bg-card-dark rounded-xl p-4 text-center cursor-pointer border border-gray-200 dark:border-card-dark hover:border-accent-light dark:hover:border-accent-dark transition-all shadow-md hover:shadow-xl"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <i className={`${tech.icon} text-3xl mb-2 block`} style={{ color: tech.color }}></i>
                    </motion.div>
                    <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">{tech.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          className="mt-16 p-8 bg-white dark:bg-card-dark rounded-2xl border border-gray-200 dark:border-card-dark shadow-lg"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-gradient-to-r from-accent-light to-accent-dark rounded-2xl flex items-center justify-center"
              >
                <i className="fas fa-brain text-3xl text-white"></i>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-text-light dark:text-text-dark">Data Structures & Algorithms</h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark">200+ problems solved on LeetCode & GeeksforGeeks</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-card-dark">
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">Key Topics:</p>
            <div className="flex flex-wrap gap-2">
              {['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Recursion', 'Stacks', 'Queues', 'Hash Tables'].map((topic, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.05, backgroundColor: "#10B981", color: "#FFFFFF" }}
                  className="px-3 py-1 bg-gray-100 dark:bg-background-dark text-accent-light dark:text-accent-dark rounded-full text-xs cursor-pointer transition-all"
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

export default TechStack