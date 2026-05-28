import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 15 
      }
    },
  }

  // Handle resume download
  const handleResumeDownload = () => {
    const resumeUrl = '/resume.pdf'
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Narayan_Lal_Mali_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gray-50 dark:bg-[#0A0A0A]" />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-96 h-96 bg-[#10B981]/10 rounded-full filter blur-3xl top-20 left-10"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-96 h-96 bg-[#059669]/5 rounded-full filter blur-3xl bottom-20 right-10"
        />
      </div>
      
      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 text-center px-4 sm:px-6"
      >
        <motion.div variants={itemVariants} className="inline-block mb-4">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-white dark:bg-[#171717] text-[#10B981] rounded-full text-sm font-mono shadow-md border border-gray-200 dark:border-gray-800"
          >
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block w-2 h-2 rounded-full bg-[#10B981] mr-2"
            ></motion.span>
            👋 Welcome to my portfolio
          </motion.span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
          Narayan{' '}
          <motion.span 
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="text-gradient bg-[length:200%_auto]"
          >
            Lal Mali
          </motion.span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg sm:text-xl text-gray-600 dark:text-[#A1A1AA] max-w-2xl mx-auto mb-4">
          Full-Stack Developer | Problem Solver | Cloud Enthusiast
        </motion.p>
        
        <motion.p variants={itemVariants} className="text-gray-500 dark:text-[#A1A1AA]/70 max-w-xl mx-auto mb-8 text-sm sm:text-base">
          200+ DSA problems solved | Google Cloud Certified | B.Tech CSE @ JECRC University
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-wrap gap-3 sm:gap-4 justify-center">
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(16,185,129,0.4)" }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-5 sm:px-8 py-2.5 sm:py-3 bg-[#10B981] text-white rounded-full font-semibold hover:shadow-lg transition-all text-sm sm:text-base"
          >
            Get In Touch
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="px-5 sm:px-8 py-2.5 sm:py-3 border-2 border-[#10B981] text-[#10B981] rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-[#171717] transition-all text-sm sm:text-base"
          >
            View Projects
          </motion.a>
        </motion.div>
        
        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex gap-4 sm:gap-6 justify-center mt-10 sm:mt-12">
          {[
            { icon: "fab fa-github", link: "https://github.com/narayansaini8302" },
            { icon: "fab fa-linkedin", link: "https://linkedin.com/in/narayansaini8302" },
            { icon: "fas fa-envelope", link: "https://mail.google.com/mail/?view=cm&fs=1&to=narayansaini8302@gmail.com&su=Contact%20from%20Portfolio&body=Hi%20Narayan%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you." },
            { icon: "fab fa-leetcode", link: "https://leetcode.com/narayansaini8302" },
          ].map((social, idx) => (
            <motion.a
              key={idx}
              whileHover={{ y: -8, scale: 1.2, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-[#A1A1AA] hover:text-[#10B981] dark:hover:text-[#10B981] transition-all text-xl sm:text-2xl"
            >
              <i className={social.icon}></i>
            </motion.a>
          ))}
        </motion.div>

        {/* Floating Resume Download Button */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-center mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleResumeDownload}
            className="px-5 sm:px-6 py-2 sm:py-2.5 bg-[#10B981]/10 border border-[#10B981] text-[#10B981] rounded-full font-semibold hover:bg-[#10B981] hover:text-white transition-all duration-300 flex items-center gap-2 text-xs sm:text-sm"
          >
            <i className="fas fa-download"></i>
            Download Resume
          </motion.button>
        </motion.div>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-0 right-0 mx-auto w-fit cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 dark:text-[#A1A1AA] text-xs sm:text-sm">Scroll Down</span>
          <i className="fas fa-chevron-down text-[#10B981] animate-bounce"></i>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero