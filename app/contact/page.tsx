import type { Metadata } from 'next'
import ContactClient from '@/components/contact/ContactClient'

export const metadata: Metadata = {
  title: 'Contact Shri Saibaba Trading Company — Gondia, Vidarbha',
  description:
    'Visit Manohar Chowk, Agrawal Complex, Fulchur Tola Rd, Gondia 441601 or call Mr. Rohit Bhalotia at +91 93268 12355 for rice mill machinery repair, spare parts & consulting across Vidarbha & Maharashtra.',
  alternates: { canonical: '/contact/' },
}

export default function ContactPage() {
  return <ContactClient />
}

