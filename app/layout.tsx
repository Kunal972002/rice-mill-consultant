import type { Metadata } from 'next'
import './globals.css'
import { LangProvider } from '@/lib/lang'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import { BUSINESS } from '@/data/business'

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | Rice Mill Consultant in Vidarbha (Gondia, Bhandara, Nagpur)`,
    template: `%s | ${BUSINESS.name} — Vidarbha`,
  },
  description: `${BUSINESS.consultantName} — Rice Mill Machinery Consultant with 30 years of experience. Serving across Maharashtra with a focus on Vidarbha (Gondia, Bhandara, Nagpur, Tumsar, Tirora, Sakoli, Gadchiroli, Chandrapur). Call ${BUSINESS.phone}.`,
  keywords: [
    'rice mill consultant Vidarbha',
    'rice mill consultant Gondia',
    'rice mill consultant Bhandara',
    'rice mill consultant Nagpur',
    'rice mill machinery Vidarbha',
    'rice mill spare parts Vidarbha',
    'rice mill repair Gondia Bhandara',
    'rubber roll sheller Vidarbha',
    'emery stone rice mill Vidarbha',
    'paddy separator repair Bhandara Gondia',
    'Shri Saibaba Trading Company',
    'Mr. Rohit Bhalotia',
    'rice mill consultant Maharashtra',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Rice Mill Consultant in Vidarbha`,
    description: `30 years of rice mill machinery expertise by ${BUSINESS.consultantName}. Serving across Maharashtra, specialized in Vidarbha (Gondia, Bhandara, Nagpur).`,
  },
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Vidarbha, Gondia, Bhandara, Nagpur',
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* LocalBusiness / ProfessionalService Structured Data for Gondia, Bhandara, Nagpur & Vidarbha */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: BUSINESS.name,
              description:
                'Rice mill machinery consultant with 30 years of experience providing repair guidance, troubleshooting, spare parts, and new rice mill machinery across Gondia, Bhandara, Nagpur, Vidarbha, and all of Maharashtra.',
              founder: {
                '@type': 'Person',
                name: BUSINESS.consultantName,
                jobTitle: BUSINESS.title,
              },
              telephone: BUSINESS.phone,
              email: BUSINESS.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Manohar Chowk, Agrawal Complex, Fulchur Tola Rd, beside Agrawal Medical',
                addressLocality: 'Gondia',
                addressRegion: 'Maharashtra',
                postalCode: '441601',
                addressCountry: 'IN',
              },
              url: 'https://[YOUR-DOMAIN].com',
              openingHours: BUSINESS.workingHours,
              areaServed: [
                { '@type': 'AdministrativeArea', name: 'Vidarbha' },
                { '@type': 'City', name: 'Gondia' },
                { '@type': 'City', name: 'Bhandara' },
                { '@type': 'City', name: 'Nagpur' },
                { '@type': 'City', name: 'Tumsar' },
                { '@type': 'City', name: 'Tirora' },
                { '@type': 'City', name: 'Sakoli' },
                { '@type': 'City', name: 'Amgaon' },
                { '@type': 'City', name: 'Chandrapur' },
                { '@type': 'City', name: 'Gadchiroli' },
                { '@type': 'State', name: 'Maharashtra' },
              ],
              knowsAbout: [
                'Rice Mill Machinery',
                'Rubber Roll Sheller',
                'Paddy Separator',
                'Rice Whitener and Polisher',
                'Destoner and Pre-Cleaner',
                'Color Sorter',
                'Bucket Elevator Maintenance',
                'Reducing Broken Rice Percentage',
              ],
            }),
          }}
        />
      </head>
      <body className="pb-nav md:pb-0">
        <LangProvider>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
        </LangProvider>
      </body>
    </html>
  )
}

