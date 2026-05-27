import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Contact']

  // Animation variants for mobile menu
  const mobileMenuVariants = {
    hidden: { 
      opacity: 0, 
      y: -20,
      transition: { duration: 0.3 }
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.3,
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 }
    }
  }

  const mobileItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    exit: {
      x: -20,
      opacity: 0,
      transition: { duration: 0.2 }
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/90 dark:bg-[#171717]/95 backdrop-blur-xl shadow-lg dark:shadow-2xl py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-2xl font-bold cursor-pointer"
          >
            <span className="text-gradient">Narayan.dev</span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-600 dark:text-[#A1A1AA] hover:text-[#10B981] dark:hover:text-[#10B981] transition-all duration-300 text-sm tracking-wide"
              >
                {item}
              </motion.a>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            
            {/* Hire Me Button */}
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-5 py-2 bg-[#10B981] text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all"
            >
              Hire Me
            </motion.a>
            
            {/* Mobile Menu Button with animation */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden w-10 h-10 rounded-full bg-gray-100 dark:bg-[#171717] flex items-center justify-center border border-gray-200 dark:border-gray-800"
            >
              <motion.i
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
                className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-gray-900 dark:text-white`}
              ></motion.i>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu with improved two-directional animation */}
      <AnimatePresence mode="wait">
        {mobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-16 left-0 right-0 z-40 md:hidden bg-white/95 dark:bg-[#171717]/95 backdrop-blur-xl shadow-2xl border-b border-gray-200 dark:border-gray-800"
          >
            <div className="container mx-auto px-6 py-4">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item}
                  custom={idx}
                  variants={mobileItemVariants}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-gray-600 dark:text-[#A1A1AA] hover:text-[#10B981] dark:hover:text-[#10B981] transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar