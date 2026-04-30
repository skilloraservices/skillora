"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, GraduationCap, Wrench, Laptop, Users } from 'lucide-react'

const services = [
  {
    icon: Briefcase,
    title: 'Internships',
    description: 'Gain hands-on experience with industry-relevant projects and mentorship from experienced professionals.',
    color: '#1E90FF',
  },
  {
    icon: Wrench,
    title: 'Industrial Training',
    description: 'Comprehensive training programs designed to bridge the gap between theoretical knowledge and practical application.',
    color: '#007BFF',
  },
  {
    icon: GraduationCap,
    title: 'Skill Development',
    description: 'Enhance your technical and soft skills with our specialized programs tailored for engineering students.',
    color: '#0056D2',
  },
  {
    icon: Laptop,
    title: 'Real-Time Projects',
    description: 'Work on live industry projects that provide valuable experience and strengthen your portfolio.',
    color: '#1E90FF',
  },
  {
    icon: Users,
    title: 'Placement Drives',
    description: 'Connect with top companies through our extensive network of industry partners and placement support.',
    color: '#007BFF',
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-[#f8fbff] to-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#1E90FF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#0056D2]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive services designed to prepare you for a successful engineering career
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-lg shadow-[#007BFF]/5 border border-border hover:border-[#007BFF]/30 transition-all duration-500 h-full overflow-hidden hover:shadow-2xl hover:shadow-[#007BFF]/10 hover:-translate-y-2">
                {/* Hover gradient overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }}
                />
                
                <div 
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)` }}
                >
                  <service.icon 
                    className="w-6 h-6 sm:w-8 sm:h-8 transition-colors duration-300" 
                    style={{ color: service.color }}
                  />
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 group-hover:text-[#007BFF] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 gradient-bg transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
