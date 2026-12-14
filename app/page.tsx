import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import ConsultantVisionQuote from '@/components/home/ConsultantVisionQuote'
import ProblemSection from '@/components/home/ProblemSection'
import MeetConsultant from '@/components/home/MeetConsultant'
import HowHeHelps from '@/components/home/HowHeHelps'
import VideoSection from '@/components/home/VideoSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import RegionalFaqAeo from '@/components/home/RegionalFaqAeo'
import FinalCTA from '@/components/home/FinalCTA'

export const metadata: Metadata = {
  title: 'Rice Mill Machinery Consultant — Gondia, Bhandara, Nagpur & Vidarbha | Mr. Rohit Bhalotia',
  description: 'Problem in your rice mill? Consult Mr. Rohit Bhalotia — Rice Mill Machinery Consultant serving Gondia, Bhandara, Nagpur and Vidarbha. Repair guidance, spare parts and new machines. Call +91 93268 12355.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ConsultantVisionQuote />
      <ProblemSection />
      <MeetConsultant />
      <HowHeHelps />
      <VideoSection />
      <FeaturedProducts />
      <RegionalFaqAeo />
      <FinalCTA />
    </>
  )
}

