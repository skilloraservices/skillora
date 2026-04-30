"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2 } from 'lucide-react'

const partners = [
  { name: 'Schneider Electricals', industry: 'Electronics' },
  { name: 'Premier Photovoltaic Energies', industry: 'Renewable Energy' },
  { name: 'Radiant Electronics', industry: 'Electronics' },
  { name: 'Skyquad Electronics', industry: 'Electronics' },
  { name: 'Avishkaran Industries', industry: 'Manufacturing' },
  { name: 'Cygni Energies Pvt Ltd', industry: 'Energy' },
  { name: 'Foxconn India Pvt Ltd', industry: 'Manufacturing' },
]

export function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="partners" className="py-24 bg-gradient-to-b from-white to-[#f8fbff] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#007BFF]/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#007BFF]/10 text-[#007BFF] text-sm font-medium mb-4">
            Our Partners
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Trusted By <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We collaborate with top companies to provide the best opportunities for our students
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg shadow-[#007BFF]/5 border border-border hover:border-[#007BFF]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#007BFF]/10 hover:-translate-y-1">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#1E90FF]/10 to-[#0056D2]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                    <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-[#007BFF]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground group-hover:text-[#007BFF] transition-colors duration-300 text-sm sm:text-base truncate">
                      {partner.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{partner.industry}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More partners indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            And many more industry partners across India...
          </p>
        </motion.div>
      </div>
    </section>
  )
}
