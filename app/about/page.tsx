import type { Metadata } from 'next'
import AboutClient from '@/components/about/AboutClient'

export const metadata: Metadata = {
  title: 'About Mr. Rohit Bhalotia — Rice Mill Consultant Vidarbha',
  description: 'Meet Mr. Rohit Bhalotia, Rice Mill Machinery Consultant serving Gondia, Bhandara, Nagpur and the Vidarbha region with repair guidance, spare parts and new machines.',
}

export default function AboutPage() {
  return <AboutClient />
}

