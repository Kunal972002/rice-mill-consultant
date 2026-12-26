import type { Metadata } from 'next'
import './globals.css'
import { LangProvider } from '@/lib/lang'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import { BUSINESS } from '@/data/business'

const SITE_URL = 'https://www.shrisaibabatradingcompany.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shri Saibaba Trading Company | Mr. Rohit Bhalotia — Rice Mill Consultant in Vidarbha',
    template: '%s | Shri Saibaba Trading Company — Vidarbha',
  },
  description:
    'Mr. Rohit Bhalotia (Shri Saibaba Trading Company, Gondia) — Rice Mill Machinery Consultant with 30 years of experience. Serving rice mills across Vidarbha (Gondia, Bhandara, Nagpur, Tumsar, Tirora, Sakoli, Chandrapur, Gadchiroli, Wardha, Amravati) & Maharashtra. Call +91 93268 12355.',
  keywords: [
    'rice mill consultant Vidarbha',
    'rice mill Gondia',
    'rice mill consultant Gondia',
    'rice mill consultant Bhandara',
    'rice mill consultant Nagpur',
    'rice mill machinery Vidarbha',
    'rice mill spare parts Vidarbha',
    'rice mill repair Gondia',
    'rice mill Tumsar Tirora Sakoli Amgaon',
    'rice mill Chandrapur Gadchiroli Wardha',
    'rice mill Amravati Akola Yavatmal',
    'rubber roll sheller Vidarbha',
    'emery stone rice mill Vidarbha',
    'paddy separator repair Vidarbha',
    'parboiling dryer boiler rice mill Vidarbha',
    'Shri Saibaba Trading Company',
    'SSTC Gondia',
    'Mr. Rohit Bhalotia',
    'Rohit Bhalotia rice mill',
    'rice mill consultant Maharashtra',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Shri Saibaba Trading Company',
    title: 'Shri Saibaba Trading Company | Mr. Rohit Bhalotia — Rice Mill Consultant in Vidarbha',
    description:
      '30 years of rice mill machinery expertise by Mr. Rohit Bhalotia. Troubleshooting, genuine spare parts & plant guidance across Vidarbha (Gondia, Bhandara, Nagpur) & Maharashtra. Call +91 93268 12355.',
    images: [
      {
        url: '/images/mill-real-5.jpg',
        width: 1200,
        height: 630,
        alt: 'Shri Saibaba Trading Company — Rice Mill Machinery Consultant in Vidarbha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shri Saibaba Trading Company | Mr. Rohit Bhalotia — Rice Mill Consultant in Vidarbha',
    description:
      '30 years of rice mill machinery consultation, repair guidance & genuine spare parts across Vidarbha & Maharashtra.',
    images: ['/images/mill-real-5.jpg'],
  },
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Gondia, Bhandara, Nagpur, Vidarbha, Maharashtra',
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
              url: SITE_URL,
              image: `${SITE_URL}/images/mill-real-5.jpg`,
              logo: `${SITE_URL}/images/logo.png`,
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '10:00',
                  closes: '20:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Sunday'],
                  opens: '10:00',
                  closes: '14:00',
                },
              ],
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
                { '@type': 'City', name: 'Wardha' },
                { '@type': 'City', name: 'Amravati' },
                { '@type': 'City', name: 'Akola' },
                { '@type': 'City', name: 'Yavatmal' },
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

