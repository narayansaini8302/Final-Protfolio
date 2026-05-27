import React from 'react'
import { motion } from 'framer-motion'

const tools = [
  {
    name: 'Full-Stack Dev',
    description: 'Build complete applications with modern frameworks',
    icon: 'fas fa-layer-group',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    name: 'Cloud Computing',
    description: 'Deploy and scale with GCP & AWS',
    icon: 'fas fa-cloud',
    color: 'from-purple-600 to-pink-600',
  },
  {
    name: 'DSA Mastery',
    description: '200+ problems solved on LeetCode',
    icon: 'fas fa-code',
    color: 'from-green-600 to-emerald-600',
  },
  {
    name: 'AI Integration',
    description: 'Intelligent features for modern apps',
    icon: 'fas fa-brain',
    color: 'from-orange-600 to-red-600',
  },
]

const Tools = () => {
  return (
    <section id="tools" className="py-24 px-6 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-400 font-mono text-sm mb-2"
          >
            OUR TOOLS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            ones made for you
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            (and not the giants)
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 text-center cursor-pointer group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${tool.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <i className={`${tool.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
              <p className="text-gray-400 text-sm">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tools