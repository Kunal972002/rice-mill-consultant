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
  title: 'Shri Saibaba Trading Company | Mr. Rohit Bhalotia — Rice Mill Consultant in Vidarbha',
  description:
    'Mr. Rohit Bhalotia (Shri Saibaba Trading Company, Gondia) — 30 years of rice mill machinery expertise across Vidarbha (Gondia, Bhandara, Nagpur, Tumsar, Tirora, Sakoli, Chandrapur, Gadchiroli) & Maharashtra. Repair guidance, spare parts & plant solutions. Call +91 93268 12355.',
  alternates: { canonical: '/' },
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

