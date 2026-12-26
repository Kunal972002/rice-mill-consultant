import type { Metadata } from 'next'
import AboutClient from '@/components/about/AboutClient'

export const metadata: Metadata = {
  title: 'About Mr. Rohit Bhalotia — 30 Yrs Rice Mill Consultant in Vidarbha',
  description:
    'Meet Mr. Rohit Bhalotia of Shri Saibaba Trading Company, Gondia. 30 years of rice mill consulting across Vidarbha (Gondia, Bhandara, Nagpur, Chandrapur, Gadchiroli) & Maharashtra—reducing production, maintenance & running costs.',
  alternates: { canonical: '/about/' },
}

export default function AboutPage() {
  return <AboutClient />
}

