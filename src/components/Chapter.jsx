import React, { useEffect, useRef } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'

const Chapter = ({ number, title, subtitle, content, image, side }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  return (
    <section className="py-24 px-6 border-b border-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {side === 'left' ? (
            <>
              <motion.div
                ref={ref}
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0 }
                }}
                initial="hidden"
                animate={controls}
                transition={{ duration: 0.6 }}
              >
                <p className="text-blue-400 font-mono text-sm mb-2">CHAPTER {number}</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
                <p className="text-purple-400 text-lg mb-4">{subtitle}</p>
                <p className="text-gray-400 leading-relaxed">{content}</p>
                <motion.button
                  whileHover={{ x: 10 }}
                  className="mt-6 text-blue-400 flex items-center gap-2 group"
                >
                  CONTINUE STORY
                  <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                </motion.button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
                <img src={image} alt={title} className="relative rounded-2xl shadow-2xl" />
              </motion.div>
            </>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative order-2 md:order-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-2xl opacity-20"></div>
                <img src={image} alt={title} className="relative rounded-2xl shadow-2xl" />
              </motion.div>
              <motion.div
                ref={ref}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 }
                }}
                initial="hidden"
                animate={controls}
                transition={{ duration: 0.6 }}
                className="order-1 md:order-2"
              >
                <p className="text-blue-400 font-mono text-sm mb-2">CHAPTER {number}</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
                <p className="text-purple-400 text-lg mb-4">{subtitle}</p>
                <p className="text-gray-400 leading-relaxed">{content}</p>
                <motion.button
                  whileHover={{ x: 10 }}
                  className="mt-6 text-blue-400 flex items-center gap-2 group"
                >
                  CONTINUE STORY
                  <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                </motion.button>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Chapter