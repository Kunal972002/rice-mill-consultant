'use client'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

export default function AboutClient() {
  const { t, lang } = useLang()
  const [openTip, setOpenTip] = useState<number | null>(null)

  return (
    <div>
      {/* Large photo + name */}
      <div className="bg-paddy-green border-b-2 border-warm-husk/40 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="relative flex-shrink-0">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-[8px] bg-paddy-green-dark border-2 border-warm-husk shadow-md flex items-center justify-center overflow-hidden">
              {/* Replace:
                <Image src="/images/consultant.jpg" alt={BUSINESS.consultantName} width={256} height={256} className="object-cover" />
              */}
              <span className="text-8xl" aria-hidden="true">👷</span>
            </div>
            <span className="draft-notice absolute -bottom-3 left-0 right-0 text-center">
              [PHOTO: {BUSINESS.consultantName}]
            </span>
          </div>
          <div>
            <h1 className="text-white text-4xl md:text-5xl font-bold mb-2">
              {BUSINESS.consultantName}
            </h1>
            <p className="text-warm-husk font-bold text-xl mb-3">{BUSINESS.title}</p>
            <p className="font-mono text-stone-neutral/90 text-base">
              {BUSINESS.experience} years · {BUSINESS.location}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Story */}
        <section className="mb-14" aria-label="Consultant's story">
          <h2 className="section-title mb-4">My Story</h2>
          <div className="bg-rice-white rounded-2xl p-6 border border-gray-200 relative">
            <span className="draft-notice absolute top-4 right-4">
              DRAFT: to be written by consultant
            </span>
            <p className="text-charcoal leading-relaxed italic text-lg">
              {t.about.story
                .replace('[CONSULTANT NAME]', BUSINESS.consultantName)
                .replace('[XX]', BUSINESS.experience)}
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-14" aria-label="Experience timeline">
          <h2 className="section-title mb-6">Experience Timeline</h2>
          <div className="relative">
            <span className="draft-notice block mb-4">
              [PLACEHOLDER: Add timeline milestones below — year and what you achieved]
            </span>
            {[
              { year: '[YEAR]', event: '[PLACEHOLDER: First milestone or start of career]' },
              { year: '[YEAR]', event: '[PLACEHOLDER: Second milestone — major project, learning, achievement]' },
              { year: '[YEAR]', event: '[PLACEHOLDER: Third milestone]' },
              { year: 'Today', event: `Serving rice mills across ${BUSINESS.areasServed.join(', ')}` },
            ].map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="font-bold text-golden-husk text-lg mb-1">{item.year}</div>
                <div className="text-charcoal">{item.event}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Expertise */}
        <section className="mb-14" aria-label="Areas of expertise">
          <h2 className="section-title mb-6">{t.about.expertise}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.about.expertiseItems.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <CheckCircle className="w-6 h-6 text-paddy-green flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-charcoal font-medium">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Knowledge tips */}
        <section className="mb-14" aria-label="Practical tips from the field">
          <h2 className="section-title mb-2">{t.about.tips.title}</h2>
          <p className="text-machine-steel mb-6">{t.about.tips.subtitle}</p>
          <span className="draft-notice block mb-4">
            DRAFT: All tips below require consultant review and approval before publishing
          </span>
          <div className="flex flex-col gap-3">
            {t.about.tips.items.map((tip, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenTip(openTip === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openTip === i}
                >
                  <span className="font-bold text-paddy-green text-lg">{tip.title}</span>
                  {openTip === i ? (
                    <ChevronUp className="w-5 h-5 text-paddy-green flex-shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-paddy-green flex-shrink-0" aria-hidden="true" />
                  )}
                </button>
                {openTip === i && (
                  <div className="px-5 pb-5 border-t border-gray-100 pt-4">
                    <p className="text-charcoal leading-relaxed">{tip.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="mb-14" aria-label="Photo gallery">
          <h2 className="section-title mb-6">Rice Farms &amp; Milling Machinery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: '/images/rice-farm.jpg', alt: 'Golden and green rice paddy farm in Maharashtra' },
              { src: '/images/mill-hero.jpg', alt: 'Modern automated rice mill plant floor' },
              { src: '/images/mill-walkthrough.jpg', alt: 'Polished white rice processing line' },
              { src: '/images/products/sheller.jpg', alt: 'Pneumatic rubber roll paddy sheller' },
              { src: '/images/products/colour-sorter.jpg', alt: 'Optical rice colour sorter machine' },
              { src: '/images/products/destoner.jpg', alt: 'Industrial rice mill destoner machine' },
            ].map((img, n) => (
              <div
                key={n}
                className="aspect-video bg-stone-neutral rounded-[8px] overflow-hidden border border-industrial-border shadow-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials — only shown when real testimonials are supplied */}
        <section aria-label="Customer testimonials">
          <div className="bg-paddy-green/5 border-2 border-dashed border-paddy-green/20 rounded-2xl p-8 text-center">
            <h2 className="section-title mb-3">Customer Words</h2>
            <p className="draft-notice inline-block">
              [PLACEHOLDER: Testimonials section will appear here when real testimonials with permission are provided]
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

