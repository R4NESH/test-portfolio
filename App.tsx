'use client'

import { useEffect } from 'react'
import Navigation from './components/Navigation'
import ScrollProgress from './components/ScrollProgress'
import LoadingAnimation from './components/LoadingAnimation'
import CustomCursor from './components/CustomCursor'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import EducationSection from './components/EducationSection'
import CertificationsSection from './components/CertificationsSection'
import ContactSection from './components/ContactSection'
import { motion } from 'motion/react'

export default function App() {
  useEffect(() => {
    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth'
    
    // Disable default cursor on desktop for custom cursor
    if (window.innerWidth >= 1024) {
      document.body.style.cursor = 'none'
    }
    
    // Add custom scrollbar styles
    const style = document.createElement('style')
    style.textContent = `
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #1a1a1a;
      }
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #3b82f6, #8b5cf6, #ec4899);
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, #2563eb, #7c3aed, #db2777);
      }
    `
    document.head.appendChild(style)
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
      document.body.style.cursor = 'auto'
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div className="min-h-screen relative bg-black overflow-x-hidden">
      <LoadingAnimation />
      <CustomCursor />
      <ScrollProgress />
      <Navigation />
      
      <main className="relative">
        <HeroSection />
        
        {/* Section transitions with reveal animations */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <AboutSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SkillsSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ExperienceSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ProjectsSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <EducationSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <CertificationsSection />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ContactSection />
        </motion.div>
      </main>
      
      {/* Enhanced Footer with animations */}
      <motion.footer 
        className="bg-gray-900 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Footer background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-white" />
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.1, 0.5, 0.1],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 py-16 border-t border-gray-800">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-white text-xl mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  Ranesh Kumar
                </motion.h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Passionate about creating intelligent solutions that bridge the gap between innovation and real-world impact.
                </p>
                <div className="flex gap-3">
                  {['🚀', '⚡', '💡', '🎯'].map((emoji, i) => (
                    <motion.span
                      key={i}
                      className="text-lg cursor-pointer"
                      whileHover={{ scale: 1.3, rotate: 15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white text-lg mb-4">Quick Navigation</h3>
                <div className="space-y-3">
                  {[
                    { label: 'About', id: 'about' },
                    { label: 'Skills', id: 'skills' },
                    { label: 'Projects', id: 'projects' },
                    { label: 'Contact', id: 'contact' }
                  ].map((link) => (
                    <motion.button
                      key={link.id}
                      onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                      className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm text-left"
                      whileHover={{ x: 5, color: '#ffffff' }}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white text-lg mb-4">Specializations</h3>
                <div className="space-y-2">
                  {['Artificial Intelligence', 'Cloud Architecture', 'Full-Stack Development', 'Machine Learning'].map((skill, i) => (
                    <motion.div
                      key={skill}
                      className="text-gray-400 text-sm"
                      whileHover={{ color: '#ffffff', x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white text-lg mb-4">Connect</h3>
                <div className="space-y-3">
                  {[
                    { label: 'ranesh@example.com', href: 'mailto:ranesh@example.com', icon: '✉️' },
                    { label: 'GitHub', href: 'https://github.com/ranesh', icon: '🔗' },
                    { label: 'LinkedIn', href: 'https://linkedin.com/in/ranesh', icon: '💼' }
                  ].map((contact) => (
                    <motion.a
                      key={contact.label}
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                      whileHover={{ x: 5, scale: 1.02 }}
                    >
                      <span>{contact.icon}</span>
                      <span>{contact.label}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              className="border-t border-gray-800 pt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm">
                  © 2025 Ranesh Kumar. Crafted with passion and precision.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>Built with</span>
                  <div className="flex gap-2">
                    {['React', 'Motion', 'Tailwind'].map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="px-2 py-1 bg-gray-800 rounded-md text-xs hover:bg-gray-700 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.05, y: -1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  <span>Made with ❤️ in India</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}