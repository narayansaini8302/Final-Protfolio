import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  const stats = [
    { value: "200+", label: "DSA Problems", icon: "fas fa-code" },
    { value: "2x", label: "GCP Certified", icon: "fab fa-google" },
    { value: "5+", label: "Projects", icon: "fas fa-project-diagram" },
    { value: "8.63", label: "CGPA", icon: "fas fa-graduation-cap" },
  ]

  // Animation variants for container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  // Animation variants for items
  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, type: "spring", stiffness: 100 }
    },
  }

  const statVariants = {
    hidden: { opacity: 0, scale: 0, rotateY: 90 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateY: 0, 
      transition: { duration: 0.5, type: "spring" }
    },
  }

  return (
    <section id="about" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }} // ← once: false for both directions
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4">
              About Me
            </motion.h2>
            <motion.div 
              variants={itemVariants}
              className="w-20 h-1 bg-[#10B981] rounded-full mb-6" 
            />
            <motion.p variants={itemVariants} className="text-gray-600 dark:text-[#A1A1AA] leading-relaxed mb-4">
              I'm a B.Tech Computer Science student at <span className="text-[#10B981] font-semibold">JECRC University, Jaipur</span>, 
              with a strong foundation in Data Structures, Algorithms, and Object-Oriented Programming.
            </motion.p>
            <motion.p variants={itemVariants} className="text-gray-600 dark:text-[#A1A1AA] leading-relaxed mb-4">
              Proficient in <span className="text-[#10B981] font-semibold">C++, Python, and JavaScript</span>, 
              with hands-on experience in full-stack development, databases, and cloud computing.
            </motion.p>
            <motion.p variants={itemVariants} className="text-gray-600 dark:text-[#A1A1AA] leading-relaxed">
              Certified in <span className="text-[#10B981] font-semibold">Google Cloud (GCP)</span> with basic exposure to AWS. 
              I'm passionate about problem-solving, clean coding practices, and modern software technologies.
            </motion.p>
          </motion.div>
          
          {/* Right Column - Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }} // ← once: false for both directions
                variants={statVariants}
                custom={idx}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="bg-white dark:bg-[#171717] rounded-2xl p-6 text-center border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all shadow-lg"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <i className={`${stat.icon} text-3xl text-[#10B981] mb-3 block`}></i>
                </motion.div>
                <motion.h3 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 + idx * 0.1, type: "spring" }}
                  className="text-2xl font-bold text-gray-900 dark:text-white"
                >
                  {stat.value}
                </motion.h3>
                <p className="text-gray-500 dark:text-[#A1A1AA] text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About