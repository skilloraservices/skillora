"use client"

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react'

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#placements', label: 'Placements' },
  { href: '#partners', label: 'Partners' },
  { href: '#contact', label: 'Contact' },
]

const services = [
  'Internships',
  'Industrial Training',
  'Skill Development',
  'Real-Time Projects',
  'Placement Drives',
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0a1628] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1E90FF]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0056D2]/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer */}
        <div className="py-10 sm:py-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <Image
                src="/logo.jpg"
                alt="Skillora Engineering Services"
                width={50}
                height={50}
                className="rounded-lg sm:w-[60px] sm:h-[60px]"
              />
              <div>
                <span className="text-lg sm:text-xl font-bold">Skillora</span>
                <p className="text-xs sm:text-sm text-white/60">Engineering Services</p>
              </div>
            </div>
            <p className="text-white/70 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Empowering engineering careers through internships, industrial training, and placement support.
            </p>
            <p className="text-xs sm:text-sm italic text-[#1E90FF]">
              &ldquo;Opportunities Today, Engineers Tomorrow&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 sm:w-12 h-0.5 gradient-bg" />
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#1E90FF] transition-colors flex items-center gap-2 group text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#007BFF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-10 sm:w-12 h-0.5 gradient-bg" />
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-white/70 flex items-center gap-2 text-sm sm:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#007BFF] shrink-0" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 relative">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-10 sm:w-12 h-0.5 gradient-bg" />
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E90FF] shrink-0 mt-0.5" />
                <span className="text-white/70 text-xs sm:text-sm">
                  Gandimaisamma, Medchal Malkajgiri District, Telangana, 500043
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E90FF] shrink-0" />
                <a href="tel:9989022657" className="text-white/70 hover:text-[#1E90FF] transition-colors text-xs sm:text-sm">
                  +91 9989022657
                </a>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E90FF] shrink-0 mt-0.5" />
                <a href="mailto:skilloraengineeringservices@gmail.com" className="text-white/70 hover:text-[#1E90FF] transition-colors text-xs sm:text-sm break-all">
                  skilloraengineeringservices@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-4 sm:py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-white/60 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Skillora Engineering Services Pvt Ltd. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl gradient-bg hover:shadow-lg hover:shadow-[#007BFF]/30 transition-all duration-300 hover:scale-110"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  )
}
