'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown, Download, Mail, Play, Sparkles, Code, Brain } from 'lucide-react'
import { useRef, useState } from 'react'
import AnimatedBackground, { FloatingShapes } from './AnimatedBackground'
import TypingAnimation from './TypingAnimation'

const HeroSection = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const [hoveredButton, setHoveredButton] = useState<string | null>(null)

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const downloadCV = () => {
    const link = document.createElement('a')
    link.href = '/cv-ranesh.pdf'
    link.download = 'Ranesh-CV.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const typingTexts = [
    "AI & ML Enthusiast",
    "Cloud Solutions Architect", 
    "Full-Stack Developer",
    "Innovation Driver"
  ]

  return (
    <section ref={ref} id="hero" className="min-h-screen bg-black relative overflow-hidden">
      {/* Advanced Background Layers */}
      <div className="absolute inset-0">
        {/* Gradient meshes */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/80 to-black" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-900/5 to-transparent" />
        
        {/* Animated mesh gradient */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 80%, rgba(120,119,198,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(120,119,198,0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 40% 40%, rgba(120,119,198,0.1) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <AnimatedBackground />
      <FloatingShapes />
      
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-20 min-h-screen flex items-center justify-center"
      >
        <div className="text-center px-6 max-w-6xl mx-auto">
          {/* Greeting Animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-6 hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles size={16} className="text-yellow-400" />
              </motion.div>
              <span className="text-gray-300 text-sm tracking-wide">Available for opportunities</span>
            </motion.div>
          </motion.div>

          {/* Main Heading with Advanced Animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8"
          >
            <motion.h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight leading-none">
              <motion.span 
                className="block mb-2"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span className="text-gray-400">Hi, I'm</span>
              </motion.span>
              
              <motion.span
                className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                Ranesh
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-white/20 via-transparent to-white/20 rounded-lg opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.span>
            </motion.h1>

            {/* Animated Role Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-xl md:text-3xl lg:text-4xl mb-4"
            >
              <span className="text-gray-300 mr-2">I'm a</span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                <TypingAnimation texts={typingTexts} speed={120} deleteSpeed={60} delayBetween={2500} />
              </span>
            </motion.div>
          </motion.div>

          {/* Enhanced Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mb-12"
          >
            <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
              Building intelligent, scalable solutions in the cloud and beyond. 
              <motion.span
                className="inline-block mx-2"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ⚡
              </motion.span>
              Passionate about creating impactful technology that bridges AI innovation with real-world applications.
            </p>
          </motion.div>

          {/* Advanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              onHoverStart={() => setHoveredButton('download')}
              onHoverEnd={() => setHoveredButton(null)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={downloadCV}
              className="group relative flex items-center gap-3 bg-white text-black px-8 py-4 rounded-xl overflow-hidden transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white"
                initial={{ x: '-100%' }}
                animate={{ x: hoveredButton === 'download' ? '0%' : '-100%' }}
                transition={{ duration: 0.3 }}
              />
              <Download size={20} className="relative z-10" />
              <span className="relative z-10">Download CV</span>
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
            
            <motion.button
              onHoverStart={() => setHoveredButton('contact')}
              onHoverEnd={() => setHoveredButton(null)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative flex items-center gap-3 border-2 border-white/20 text-white px-8 py-4 rounded-xl backdrop-blur-sm overflow-hidden transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-white/10"
                initial={{ scale: 0 }}
                animate={{ scale: hoveredButton === 'contact' ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <Mail size={20} className="relative z-10" />
              <span className="relative z-10">Get In Touch</span>
            </motion.button>

            <motion.button
              onHoverStart={() => setHoveredButton('projects')}
              onHoverEnd={() => setHoveredButton(null)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredButton === 'projects' ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <Play size={20} className="relative z-10" />
              <span className="relative z-10">View Projects</span>
            </motion.button>
          </motion.div>

          {/* Enhanced Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto mb-20"
          >
            {[
              { number: '15+', label: 'Projects', icon: <Code size={24} />, color: 'from-blue-400 to-cyan-400' },
              { number: '5+', label: 'Certifications', icon: <Brain size={24} />, color: 'from-purple-400 to-pink-400' },
              { number: '2+', label: 'Years Experience', icon: <Sparkles size={24} />, color: 'from-green-400 to-emerald-400' },
              { number: '100%', label: 'Passion', icon: <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>❤️</motion.div>, color: 'from-red-400 to-orange-400' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group cursor-pointer"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.8 + index * 0.1 }}
              >
                <motion.div 
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} mb-3 group-hover:shadow-lg transition-shadow duration-300`}
                >
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </motion.div>
                <motion.div 
                  className="text-white text-2xl md:text-3xl mb-1"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.0 }}
        onClick={scrollToAbout}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-300"
        >
          <span className="text-sm mb-3 tracking-wider opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            DISCOVER MORE
          </span>
          <motion.div 
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center group-hover:border-white transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              className="w-1 h-3 bg-gray-600 rounded-full mt-2 group-hover:bg-white transition-colors duration-300"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection