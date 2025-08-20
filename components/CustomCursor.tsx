'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [isOnDarkBackground, setIsOnDarkBackground] = useState(true)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const trail = trailRef.current
    
    if (!cursor || !trail) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    let trailX = 0
    let trailY = 0

    // Define sections and their background types
    const sections = [
      { id: 'hero', isDark: true },
      { id: 'about', isDark: false },
      { id: 'skills', isDark: true },
      { id: 'experience', isDark: false },
      { id: 'projects', isDark: false },
      { id: 'education', isDark: false },
      { id: 'certifications', isDark: false }, // White background
      { id: 'contact', isDark: false }
    ]

    const checkBackgroundType = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const currentViewportCenter = scrollY + windowHeight / 2

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const rect = element.getBoundingClientRect()
          const elementTop = rect.top + scrollY
          const elementBottom = elementTop + rect.height

          if (currentViewportCenter >= elementTop && currentViewportCenter <= elementBottom) {
            setIsOnDarkBackground(section.isDark)
            break
          }
        }
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      
      // Check background type on mouse move for more responsive updates
      checkBackgroundType()
    }

    const handleScroll = () => {
      checkBackgroundType()
    }

    const handleMouseEnter = () => {
      cursor.style.opacity = '1'
      trail.style.opacity = '1'
    }

    const handleMouseLeave = () => {
      cursor.style.opacity = '0'
      trail.style.opacity = '0'
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.matches('button, a, input, textarea, select, [role="button"], [tabindex], .cursor-pointer') ||
                           target.closest('button, a, input, textarea, select, [role="button"], [tabindex], .cursor-pointer')
      setIsHovering(!!isInteractive)
    }

    const animate = () => {
      // Smooth cursor follow with different speeds
      const cursorSpeed = isHovering ? 0.3 : 0.25
      const trailSpeed = isHovering ? 0.15 : 0.12
      
      cursorX += (mouseX - cursorX) * cursorSpeed
      cursorY += (mouseY - cursorY) * cursorSpeed
      
      trailX += (mouseX - trailX) * trailSpeed
      trailY += (mouseY - trailY) * trailSpeed

      const cursorSize = isHovering ? 15 : 10
      cursor.style.transform = `translate(${cursorX - cursorSize}px, ${cursorY - cursorSize}px)`
      trail.style.transform = `translate(${trailX - 20}px, ${trailY - 20}px)`

      requestAnimationFrame(animate)
    }

    // Initial check
    setTimeout(checkBackgroundType, 100) // Small delay to ensure elements are rendered

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', checkBackgroundType)
    
    animate()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkBackgroundType)
    }
  }, [])

  // Dynamic colors based on background
  const cursorColor = isOnDarkBackground ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.8)'
  const trailColor = isOnDarkBackground ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
  const trailBorder = isOnDarkBackground ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)'
  const hoverRingColor = isOnDarkBackground ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.3)'

  return (
    <div className="fixed inset-0 pointer-events-none z-50 hidden lg:block">
      {/* Trail cursor */}
      <motion.div
        ref={trailRef}
        className="absolute rounded-full opacity-0 transition-all duration-300"
        style={{
          width: isHovering ? '50px' : '40px',
          height: isHovering ? '50px' : '40px',
          border: `1px solid ${trailBorder}`,
          background: `radial-gradient(circle, ${trailColor} 0%, transparent 70%)`
        }}
        animate={{
          scale: isHovering ? 1.1 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Main cursor */}
      <motion.div
        ref={cursorRef}
        className="absolute rounded-full opacity-0 transition-all duration-200 backdrop-blur-sm"
        style={{
          width: isHovering ? '30px' : '20px',
          height: isHovering ? '30px' : '20px',
          backgroundColor: cursorColor,
          boxShadow: isOnDarkBackground 
            ? '0 0 20px rgba(255, 255, 255, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.1)' 
            : '0 0 20px rgba(0, 0, 0, 0.2), inset 0 0 20px rgba(0, 0, 0, 0.1)',
          border: isHovering ? `2px solid ${hoverRingColor}` : 'none'
        }}
        animate={{
          scale: isHovering ? 1.2 : 1,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />

      {/* Interactive element indicator */}
      {isHovering && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '60px',
            height: '60px',
            border: `2px solid ${hoverRingColor}`,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 0.6,
            x: cursorRef.current ? parseFloat(cursorRef.current.style.transform.match(/translateX?\(([^)]+)px/)?.[1] || '0') : 0,
            y: cursorRef.current ? parseFloat(cursorRef.current.style.transform.match(/translateY?\(([^,)]+)px/)?.[1] || '0') : 0,
          }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </div>
  )
}

export default CustomCursor