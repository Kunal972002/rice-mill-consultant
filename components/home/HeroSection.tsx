'use client'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { Phone, MessageCircle } from 'lucide-react'
import Image from 'next/image'

export default function HeroSection() {
  const { t } = useLang()

  return (
    <section
      className="relative min-h-[calc(100vh-96px)] flex items-center overflow-hidden bg-paddy-green text-white border-b-2 border-warm-husk/50"
      aria-label="Hero section"
    >
      {/* FHD Rice Mill Plant Floor Background — clear view with left-side text scrim */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/mill-hero.jpg"
          alt="Modern rice mill processing plant floor"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D241B]/85 via-[#0D241B]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D241B]/50 via-transparent to-transparent" />
      </div>

      {/* Content — positioned in upper-middle optical center */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-20 md:pt-10 md:pb-28 w-full">
        <div className="max-w-2xl">
          <div className="inline-block bg-warm-husk text-charcoal text-xs font-bold px-3 py-1 rounded-[6px] mb-3 tracking-wide uppercase">
            {t.hero.badge}
          </div>
          <h1 className="text-white text-balance leading-tight mb-3">
            {t.hero.headline}
          </h1>
          <p className="text-stone-neutral/90 text-base md:text-lg mb-6 leading-relaxed">
            {t.hero.subline.replace('[XX]', BUSINESS.experience)}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-call text-base px-6 py-3 shadow-md"
              aria-label={`Call ${BUSINESS.phone}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              {t.cta.callNow}
            </a>
            <a
              href={SOCIAL.whatsappMessage('rice mill help')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-6 py-3 shadow-md"
              aria-label="Send WhatsApp message"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {t.cta.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

