'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Play, Star, GitFork } from 'lucide-react'

const ProjectsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: "StackIt",
      description: "A comprehensive Q&A forum platform with role-based access control, AI-powered UI recommendations, and real-time collaboration features. Built with modern web technologies for optimal performance.",
      longDescription: "StackIt is a full-featured Q&A platform that revolutionizes community-driven learning. Features include intelligent question categorization, reputation systems, real-time notifications, and AI-powered content moderation.",
      technologies: ["React", "Node.js", "AI/ML", "MongoDB", "Socket.io", "Redis"],
      github: "https://github.com/ranesh/stackit",
      demo: "https://stackit-demo.vercel.app",
      stars: 45,
      forks: 12,
      status: "Active Development"
    },
    {
      title: "Autonomous Navigation using SLAM",
      description: "Advanced MATLAB implementation of Simultaneous Localization and Mapping (SLAM) algorithm for autonomous vehicle navigation with real-time obstacle detection and path planning.",
      longDescription: "A sophisticated robotics project implementing SLAM algorithms for autonomous navigation. Includes sensor fusion, particle filtering, and advanced path planning algorithms for real-world applications.",
      technologies: ["MATLAB", "Computer Vision", "Robotics", "SLAM", "Sensor Fusion", "ROS"],
      github: "https://github.com/ranesh/slam-navigation",
      demo: "https://slam-demo.netlify.app",
      stars: 32,
      forks: 8,
      status: "Research"
    },
    {
      title: "Automated Attendance System",
      description: "IoT-based smart attendance tracking system using facial recognition technology with real-time data processing, analytics dashboard, and mobile integration.",
      longDescription: "An end-to-end IoT solution for attendance management featuring facial recognition, real-time analytics, mobile notifications, and comprehensive reporting systems.",
      technologies: ["IoT", "Python", "OpenCV", "Raspberry Pi", "Flask", "SQLite"],
      github: "https://github.com/ranesh/iot-attendance",
      demo: "https://attendance-demo.herokuapp.com",
      stars: 67,
      forks: 23,
      status: "Production"
    },
    {
      title: "Daily Tweet Bot",
      description: "Intelligent automated social media bot for Mitosis Community with content scheduling, engagement analytics, and AI-driven content generation for community updates.",
      longDescription: "A sophisticated Twitter automation bot that generates engaging content, schedules posts, analyzes engagement metrics, and maintains consistent community presence with AI-driven insights.",
      technologies: ["Python", "Twitter API", "AWS Lambda", "OpenAI API", "MongoDB", "Cron"],
      github: "https://github.com/ranesh/tweet-bot",
      demo: "https://twitter.com/mitosis_bot",
      stars: 28,
      forks: 15,
      status: "Active"
    },
    {
      title: "CloudML Pipeline",
      description: "Scalable machine learning pipeline on AWS with automated model training, deployment, and monitoring capabilities for production ML workflows.",
      longDescription: "Enterprise-grade ML pipeline featuring automated data preprocessing, model training with hyperparameter optimization, A/B testing, and continuous monitoring with alerting systems.",
      technologies: ["AWS", "SageMaker", "Lambda", "Docker", "Terraform", "MLOps"],
      github: "https://github.com/ranesh/cloudml-pipeline",
      demo: "https://ml-pipeline-demo.aws.com",
      stars: 89,
      forks: 34,
      status: "Production"
    },
    {
      title: "Neural Network Visualizer",
      description: "Interactive web application for visualizing neural network architectures, training processes, and real-time performance metrics with educational tutorials.",
      longDescription: "An educational tool that makes neural networks accessible through interactive visualizations, step-by-step tutorials, and real-time training visualization for students and researchers.",
      technologies: ["React", "D3.js", "TensorFlow.js", "Python", "WebGL", "Three.js"],
      github: "https://github.com/ranesh/nn-visualizer",
      demo: "https://nn-viz.netlify.app",
      stars: 156,
      forks: 42,
      status: "Educational"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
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
            Featured Projects
          </motion.h2>
          
          <motion.div
            className="w-20 h-1 bg-black mx-auto mb-8"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          
          <motion.p 
            className="text-gray-600 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            A showcase of innovative solutions spanning AI, cloud computing, IoT, and web development.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
              className="group bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-gray-200 relative overflow-hidden"
            >
              {/* Status indicator */}
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  project.status === 'Production' ? 'bg-green-100 text-green-700' :
                  project.status === 'Active Development' ? 'bg-blue-100 text-blue-700' :
                  project.status === 'Research' ? 'bg-purple-100 text-purple-700' :
                  project.status === 'Educational' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {project.status}
                </span>
              </div>
              
              <div className="mb-4">
                <h3 className="text-black text-xl mb-3 group-hover:text-gray-800 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={14} />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork size={14} />
                    <span>{project.forks}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                {hoveredProject === index ? project.longDescription : project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.slice(0, hoveredProject === index ? project.technologies.length : 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full group-hover:bg-gray-300 transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
                {hoveredProject !== index && project.technologies.length > 4 && (
                  <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>
              
              <div className="flex gap-3">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors duration-300 text-sm"
                >
                  <Github size={16} />
                  <span>Code</span>
                </motion.a>
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors duration-300 text-sm"
                >
                  <Play size={16} />
                  <span>Demo</span>
                </motion.a>
              </div>
              
              {/* Hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection