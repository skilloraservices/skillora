"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Eye, Lightbulb, Award } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'Bridge the gap between academics and industry by providing practical training and real-world exposure to engineering students.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'Empower students with real-world skills that transform them into industry-ready professionals and future leaders.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Continuously evolving our training methodologies to align with the latest industry trends and technologies.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering high-quality training programs that meet international standards of engineering education.',
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#f0f7ff] to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Skillora Engineering Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Skillora Engineering Services Pvt Ltd is a leading organization dedicated to offering internships, 
            industrial training, skill development programs, and real-time projects. We believe in transforming 
            students into skilled professionals ready to excel in the competitive engineering industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg shadow-[#007BFF]/5 border border-border hover:border-[#007BFF]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#007BFF]/10 h-full">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl gradient-bg flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 sm:mt-16 text-center"
        >
          <div className="inline-block px-5 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#1E90FF]/10 via-[#007BFF]/10 to-[#0056D2]/10 border border-[#007BFF]/20">
            <p className="text-base sm:text-xl md:text-2xl font-semibold italic text-[#007BFF]">
              &ldquo;Opportunities Today, Engineers Tomorrow&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
