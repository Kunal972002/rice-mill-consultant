import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import ConsultantVisionQuote from '@/components/home/ConsultantVisionQuote'
import ProblemSection from '@/components/home/ProblemSection'
import MeetConsultant from '@/components/home/MeetConsultant'
import HowHeHelps from '@/components/home/HowHeHelps'
import PartnerCompanies from '@/components/home/PartnerCompanies'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import RegionalFaqAeo from '@/components/home/RegionalFaqAeo'
import FinalCTA from '@/components/home/FinalCTA'

export const metadata: Metadata = {
  title: 'Rice Mill Machinery Consultant in Vidarbha | Mr. Rohit Bhalotia — Shri Saibaba Trading Company',
  description: '30 years of rice mill machinery expertise by Mr. Rohit Bhalotia (Shri Saibaba Trading Company). Serving across Maharashtra with dedicated SEO focus on Vidarbha (Gondia, Bhandara, Nagpur). Call +91 93268 12355.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ConsultantVisionQuote />
      <ProblemSection />
      <MeetConsultant />
      <HowHeHelps />
      <PartnerCompanies />
      <FeaturedProducts />
      <RegionalFaqAeo />
      <FinalCTA />
    </>
  )
}

