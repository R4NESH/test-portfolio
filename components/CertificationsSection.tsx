'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Award } from 'lucide-react'

const CertificationsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const certifications = [
    "AWS Certified Cloud Practitioner",
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Machine Learning – Specialty",
    "Red Hat Certified System Administrator (RHCSA)",
    "Red Hat Certified Engineer"
  ]

  return (
    <section id="certifications" className="py-20 bg-white relative">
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
            Certifications
          </motion.h2>
          
          <motion.div
            className="w-20 h-1 bg-black mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          
          <div className="grid gap-6 max-w-2xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-4 bg-gray-50 rounded-lg p-6 hover:bg-gray-100 hover:shadow-md transition-all duration-300"
              >
                <div className="p-2 bg-black rounded-full flex-shrink-0">
                  <Award size={20} className="text-white" />
                </div>
                <p className="text-gray-800 text-lg">{cert}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CertificationsSection