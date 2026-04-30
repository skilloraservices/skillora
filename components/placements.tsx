"use client"

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Users, Trophy, Building2, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: 15000,
    suffix: '+',
    label: 'Internships & Placements',
    description: 'Students placed in top companies',
  },
  {
    icon: Trophy,
    value: 100,
    suffix: '+',
    label: 'Placement Drives',
    description: 'Successful recruitment events',
  },
  {
    icon: Building2,
    value: 50,
    suffix: '+',
    label: 'Partner Companies',
    description: 'Industry collaborations',
  },
  {
    icon: TrendingUp,
    value: 95,
    suffix: '%',
    label: 'Success Rate',
    description: 'Student satisfaction rate',
  },
]

function AnimatedCounter({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value, isInView])

  return (
    <span className="gradient-text">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export function Placements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="placements" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#f8fbff] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-sm font-medium mb-4">
            Our Achievements
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Placement <span className="gradient-text">Highlights</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Numbers that reflect our commitment to student success and industry excellence
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-xl shadow-[#007BFF]/5 border border-border hover:border-[#007BFF]/30 transition-all duration-300 text-center overflow-hidden hover:shadow-2xl hover:shadow-[#007BFF]/10">
                {/* Top gradient bar */}
                <div className="absolute top-0 left-0 right-0 h-1 gradient-bg" />
                
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                
                <p className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                </p>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">{stat.label}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-5 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#1E90FF]/5 via-[#007BFF]/10 to-[#0056D2]/5 border border-[#007BFF]/20">
            <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#007BFF]" />
            <p className="text-sm sm:text-lg font-medium text-foreground text-center">
              Strong Industry Network with Leading Companies
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
