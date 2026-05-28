import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Certifications = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const certifications = [
    { 
      name: "Google Cloud Computing Foundations Certificate", 
      issuer: "Google / Credly", 
      year: "2025", 
      icon: "fab fa-google",
      image: "/g1.jpeg"
    },
    { 
      name: "Google Cloud Engineering Certificate", 
      issuer: "Google / Credly", 
      year: "2025", 
      icon: "fab fa-google",
      image: "/g2.jpeg"
    },
    { 
      name: "C++ & OOP Certification", 
      issuer: "Great Learning", 
      year: "2024", 
      icon: "fas fa-certificate",
      image: "/image.png"
    }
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
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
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
          {/* Certifications Column - WITH IMAGES */}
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
                  viewport={{ once: false, amount: 0.2 }}
                  variants={certVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-[#171717] rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:border-[#10B981] transition-all"
                >
                  <div className="flex items-center gap-4">
                    {/* Clickable Certificate Image */}
                    <motion.div 
                      className="flex-shrink-0 cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedImage(cert.image)}
                    >
                      <img 
                        src={cert.image} 
                        alt={cert.name}
                        className="w-16 h-16 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/64x64?text=Certificate';
                        }}
                      />
                    </motion.div>
                    
                    {/* Certificate Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <i className={`${cert.icon} text-[#10B981]`}></i>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{cert.name}</h4>
                      </div>
                      <p className="text-gray-500 dark:text-[#A1A1AA] text-sm mt-1">{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Column - NO IMAGES (KEPT SAME) */}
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
                  viewport={{ once: false, amount: 0.2 }}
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

      {/* Image Popup/Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.3, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-[#10B981] transition-colors"
              >
                <i className="fas fa-times text-2xl"></i>
              </button>
              
              {/* Image */}
              <img 
                src={selectedImage} 
                alt="Certificate"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              
              {/* Zoom Hint */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                Click anywhere to close
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications