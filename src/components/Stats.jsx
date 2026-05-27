import React from 'react'
import { motion } from 'framer-motion'

const Stats = () => {
  const stats = [
    { value: '200+', label: 'DSA Problems', icon: 'fas fa-code' },
    { value: '2x', label: 'GCP Certified', icon: 'fab fa-google' },
    { value: '5+', label: 'Projects', icon: 'fas fa-project-diagram' },
    { value: 'SIH', label: 'National Hackathon', icon: 'fas fa-trophy' },
  ]

  return (
    <section id="stats" className="py-24 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${stat.icon} text-3xl text-white`}></i>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-4xl font-bold mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats