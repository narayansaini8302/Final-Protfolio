import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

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
      x: '100%'
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 30 
      }
    },
    exit: {
      opacity: 0,
      x: '100%',
      transition: { duration: 0.3 }
    }
  }

  const mobileItemVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: (idx) => ({ 
      x: 0, 
      opacity: 1,
      transition: { delay: idx * 0.05, duration: 0.3 }
    })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/90 dark:bg-[#171717]/95 backdrop-blur-xl shadow-lg dark:shadow-2xl py-3 sm:py-4' 
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="w-full px-4 sm:px-6 md:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xl sm:text-2xl font-bold cursor-pointer"
            >
              <span className="text-gradient">Narayan.dev</span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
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
            
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Theme Toggle Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-[#171717] flex items-center justify-center shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-800"
              >
                {isDark ? (
                  <i className="fas fa-sun text-yellow-500 text-sm sm:text-base"></i>
                ) : (
                  <i className="fas fa-moon text-[#10B981] text-sm sm:text-base"></i>
                )}
              </motion.button>
              
              {/* Hire Me Button */}
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-3 sm:px-5 py-1.5 sm:py-2 bg-[#10B981] text-white rounded-full text-xs sm:text-sm font-semibold hover:shadow-lg transition-all"
              >
                Hire Me
              </motion.a>
              
              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileTap={{ scale: 0.9 }}
                className="md:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-[#171717] flex items-center justify-center border border-gray-200 dark:border-gray-800"
              >
                <motion.i
                  animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-gray-900 dark:text-white text-sm sm:text-base`}
                ></motion.i>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Slide from right */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-64 sm:w-80 z-40 md:hidden bg-white dark:bg-[#171717] shadow-2xl"
            >
              <div className="flex flex-col pt-20 px-6">
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item}
                    custom={idx}
                    variants={mobileItemVariants}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-4 text-gray-600 dark:text-[#A1A1AA] hover:text-[#10B981] dark:hover:text-[#10B981] transition-colors border-b border-gray-200 dark:border-gray-800 text-base"
                  >
                    {item}
                  </motion.a>
                ))}
                
                {/* Mobile Resume Button */}
                <motion.a
                  custom={navItems.length}
                  variants={mobileItemVariants}
                  href="/resume.pdf"
                  download
                  className="mt-6 px-4 py-3 bg-[#10B981] text-white rounded-xl font-semibold text-center hover:bg-[#059669] transition-all"
                >
                  Download Resume
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar