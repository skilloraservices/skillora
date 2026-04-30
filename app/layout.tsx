import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Skillora Engineering Services | Opportunities Today, Engineers Tomorrow',
  description: 'Skillora Engineering Services Pvt Ltd - Leading organization offering internships, industrial training, skill development programs, real-time projects, and placement support. Empowering engineering careers with 15K+ placements.',
  keywords: 'internships, engineering placements, industrial training, skill development, Telangana, Hyderabad, engineering careers',
  icons: {
    icon: '/logo.jpg',
    apple: '/logo.jpg',
  },
  openGraph: {
    title: 'Skillora Engineering Services | Opportunities Today, Engineers Tomorrow',
    description: 'Empowering Engineering Careers with Internships, Industrial Training & Placement Support',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
