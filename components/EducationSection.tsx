'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'

const EducationSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-20 bg-gray-100 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2 
            className="text-black text-3xl md:text-4xl mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Education
          </motion.h2>
          
          <motion.div
            className="w-20 h-1 bg-black mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="p-3 bg-gray-100 rounded-full">
                <GraduationCap size={32} className="text-black" />
              </div>
            </div>
            
            <h3 className="text-black text-xl mb-2">
              Amrita Vishwa Vidyapeetham
            </h3>
            
            <p className="text-gray-700 text-lg mb-2">
              B.Tech in Computer Science & Engineering (AI & ML)
            </p>
            
            <p className="text-gray-500">
              2023 – 2027
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default EducationSection