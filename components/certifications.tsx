"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Award, CheckCircle } from 'lucide-react'

const certifications = [
  {
    icon: CheckCircle,
    title: 'MCA Approved',
    description: 'Registered and approved by the Ministry of Corporate Affairs',
    badge: 'Government Approved',
  },
  {
    icon: Award,
    title: 'MSME Certified',
    description: 'Recognized Micro, Small and Medium Enterprise',
    badge: 'MSME Registered',
  },
  {
    icon: Shield,
    title: 'ISO Certified',
    description: 'International standards compliance for quality management',
    badge: 'ISO 9001:2015',
  },
]

export function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-sm font-medium mb-4">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognized credentials that validate our commitment to quality and excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-white to-[#f8fbff] rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg shadow-[#007BFF]/5 border border-border hover:border-[#007BFF]/30 transition-all duration-300 text-center overflow-hidden hover:shadow-xl hover:shadow-[#007BFF]/10 h-full">
                {/* Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                  <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-[10px] sm:text-xs font-medium">
                    {cert.badge}
                  </span>
                </div>

                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <cert.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{cert.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
