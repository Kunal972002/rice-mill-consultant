import type { Metadata } from 'next'
import ContactClient from '@/components/contact/ContactClient'

export const metadata: Metadata = {
  title: 'Contact — Gondia, Bhandara, Nagpur & Vidarbha',
  description: 'Call +91 93268 12355, WhatsApp or message Mr. Rohit Bhalotia for rice mill machinery help and spare parts in Gondia, Bhandara, Nagpur and Vidarbha.',
}

export default function ContactPage() {
  return <ContactClient />
}

