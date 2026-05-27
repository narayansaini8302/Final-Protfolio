import React from 'react'
import { motion } from 'framer-motion'

const Certifications = () => {
  const certifications = [
    { name: "Google Cloud Computing Foundations Certificate", issuer: "Google / Credly", year: "2025", icon: "fab fa-google" },
    { name: "Google Cloud Engineering Certificate", issuer: "Google / Credly", year: "2025", icon: "fab fa-google" },
    { name: "C++ & OOP Certification", issuer: "Great Learning", year: "2024", icon: "fas fa-certificate" }
  ]

  const achievements = [
    "200+ DSA problems on LeetCode & GeeksforGeeks — arrays, trees, linked list, STL",
    "Participated in Smart India Hackathon (SIH) 2025 — India's largest national-level hackathon"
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

  const certVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (idx) => ({ 
      opacity: 1, 
      x: 0, 
      transition: { delay: idx * 0.1, duration: 0.5 }
    })
  }

  const achievementVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (idx) => ({ 
      opacity: 1, 
      x: 0, 
      transition: { delay: idx * 0.1, duration: 0.5 }
    })
  }

  return (
    <section id="certifications" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Header - Animates in both directions */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Certifications & Achievements</h2>
          <div className="w-24 h-1 bg-[#10B981] mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-[#A1A1AA] mt-4 max-w-2xl mx-auto">
            Recognitions and milestones in my learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Certifications Column */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <i className="fas fa-award text-[#10B981]"></i> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
                  variants={certVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-[#171717] rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all"
                >
                  <div className="flex items-center gap-4">
                    <i className={`${cert.icon} text-2xl text-[#10B981]`}></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{cert.name}</h4>
                      <p className="text-gray-500 dark:text-[#A1A1AA] text-sm">{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <i className="fas fa-trophy text-[#10B981]"></i> Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
                  variants={achievementVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-[#171717] rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all"
                >
                  <div className="flex items-start gap-3">
                    <i className="fas fa-star text-[#10B981] mt-1"></i>
                    <p className="text-gray-600 dark:text-[#A1A1AA]">{achievement}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications