import type { Metadata } from 'next'
import './globals.css'
import { LangProvider } from '@/lib/lang'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import { BUSINESS } from '@/data/business'

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} | Rice Mill Consultant in Gondia, Bhandara, Nagpur & Vidarbha`,
    template: `%s | ${BUSINESS.name} — Vidarbha`,
  },
  description: `${BUSINESS.consultantName} — Rice Mill Machinery Consultant serving Gondia, Bhandara, Nagpur & Vidarbha. Expert repair guidance, spare parts (rubber rolls, emery stones, sieves) and new rice mill machines. Call ${BUSINESS.phone}.`,
  keywords: [
    'rice mill consultant Gondia',
    'rice mill consultant Bhandara',
    'rice mill consultant Nagpur',
    'rice mill consultant Vidarbha',
    'rice mill machinery Gondia Bhandara',
    'rice mill spare parts Vidarbha',
    'rubber roll sheller Gondia',
    'emery stone rice mill Nagpur',
    'paddy separator repair Bhandara',
    'Mr. Rohit Bhalotia',
    'Bhalotia Rice Mill Consultancy',
    'rice mill troubleshooting Maharashtra',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Rice Mill Consultant — Gondia, Bhandara, Nagpur & Vidarbha`,
    description: `Rice mill machinery consultation, repair guidance and spare parts in Gondia, Bhandara, Nagpur & Vidarbha by ${BUSINESS.consultantName}.`,
  },
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Gondia, Bhandara, Nagpur, Vidarbha',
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
                'Rice mill machinery consultant providing repair guidance, troubleshooting, spare parts, and new rice mill machinery across Gondia, Bhandara, Nagpur, and the Vidarbha region.',
              founder: {
                '@type': 'Person',
                name: BUSINESS.consultantName,
                jobTitle: BUSINESS.title,
              },
              telephone: BUSINESS.phone,
              email: BUSINESS.email,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Gondia, Bhandara & Nagpur',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              url: 'https://[YOUR-DOMAIN].com',
              openingHours: BUSINESS.workingHours,
              areaServed: [
                { '@type': 'City', name: 'Gondia' },
                { '@type': 'City', name: 'Bhandara' },
                { '@type': 'City', name: 'Nagpur' },
                { '@type': 'City', name: 'Tumsar' },
                { '@type': 'City', name: 'Tirora' },
                { '@type': 'City', name: 'Sakoli' },
                { '@type': 'AdministrativeArea', name: 'Vidarbha, Maharashtra' },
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

