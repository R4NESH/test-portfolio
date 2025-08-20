'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const ExperienceSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: "AI Research Intern",
      company: "Tech Innovation Labs",
      period: "Jun 2024 - Aug 2024",
      location: "Remote",
      description: "Developed machine learning models for computer vision applications. Worked on optimizing neural networks for edge deployment and contributed to research papers on efficient AI architectures.",
      technologies: ["Python", "TensorFlow", "OpenCV", "Docker", "AWS"]
    },
    {
      title: "Cloud Engineering Intern",
      company: "CloudScale Solutions",
      period: "Dec 2023 - Feb 2024",
      location: "Bangalore, India",
      description: "Designed and implemented scalable cloud infrastructure solutions. Automated deployment processes and optimized cloud costs by 30% through efficient resource management.",
      technologies: ["AWS", "Terraform", "Kubernetes", "CI/CD", "Python"]
    },
    {
      title: "Software Development Intern",
      company: "StartupTech",
      period: "Jun 2023 - Aug 2023",
      location: "Coimbatore, India",
      description: "Built full-stack web applications using modern frameworks. Implemented RESTful APIs and worked on database optimization to improve application performance by 40%.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "JavaScript"]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-black text-3xl md:text-4xl mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Experience
          </motion.h2>
          
          <motion.div
            className="w-20 h-1 bg-black mx-auto"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />
          
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-8'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-black rounded-full transform -translate-x-1/2 border-4 border-white shadow-lg z-10" />
              
              <div className="ml-16 md:ml-0 bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase size={18} className="text-gray-600" />
                  <h3 className="text-black text-xl">{exp.title}</h3>
                </div>
                
                <p className="text-gray-800 mb-2">{exp.company}</p>
                
                <div className="flex items-center gap-4 text-gray-600 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection