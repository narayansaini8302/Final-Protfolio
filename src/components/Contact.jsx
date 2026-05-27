import React from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6 } 
    }
  }

  return (
    <section id="contact" className="py-24 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}  // ← Changed to false
          variants={containerVariants}
          whileHover={{ scale: 1.02 }}
          className="bg-white dark:bg-[#171717] rounded-3xl p-12 text-center border border-gray-200 dark:border-gray-800 shadow-xl"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <i className="fas fa-paper-plane text-4xl text-[#10B981] mb-6"></i>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Let's Connect</h2>
          <p className="text-gray-600 dark:text-[#A1A1AA] mb-8 max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(16,185,129,0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="https://mail.google.com/mail/?view=cm&fs=1&to=narayansaini8302@gmail.com&su=Contact%20from%20Portfolio&body=Hi%20Narayan%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you."
  target="_blank"
  rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#10B981] text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              <i className="fas fa-envelope"></i>
              Email Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://linkedin.com/in/narayansaini8302"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#10B981] text-[#10B981] rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-[#0A0A0A] transition-all"
            >
              <i className="fab fa-linkedin"></i>
              LinkedIn
            </motion.a>
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 dark:text-[#A1A1AA] text-sm">
              <i className="fas fa-map-marker-alt text-[#10B981] mr-2"></i>
              Jaipur, Rajasthan | 
              <i className="fas fa-phone-alt text-[#10B981] ml-2 mr-2"></i>
              +91-8302104624
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact