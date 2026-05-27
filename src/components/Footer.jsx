import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-500 dark:text-[#A1A1AA] text-sm"
        >
          © 2026 Narayan Lal Mali. All rights reserved.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 dark:text-[#A1A1AA]/50 text-xs mt-2"
        >
          Built with React, Vite, Tailwind CSS & Framer Motion
        </motion.p>
      </div>
    </footer>
  )
}

export default Footer