'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useState, useEffect } from 'react'

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setIsVisible(latest > 0.05)
    })

    return unsubscribe
  }, [scrollYProgress])

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-40 h-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background bar */}
      <div className="h-full bg-gray-800/30 backdrop-blur-sm" />
      
      {/* Progress bar with gradient */}
      <motion.div
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left"
        style={{ scaleX, transformOrigin: '0%' }}
      />
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        animate={{
          x: ['-100px', 'calc(100vw + 100px)']
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 1
        }}
      />
    </motion.div>
  )
}

export default ScrollProgress