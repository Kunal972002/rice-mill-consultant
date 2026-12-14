'use client'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { Phone, MessageCircle } from 'lucide-react'

export default function FinalCTA() {
  const { t } = useLang()

  return (
    <section
      className="section bg-paddy-green border-t-2 border-warm-husk/40 text-white text-center"
      aria-label="Final call to action"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
          Machine stopped or output dropping?
        </h2>
        <p className="text-stone-neutral/90 text-base md:text-lg mb-6">
          Talk to us today. One call can save hours of downtime.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="btn-call text-base px-7 py-3.5 shadow-md"
            aria-label={`Call ${BUSINESS.phone}`}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            {t.cta.callNow}
          </a>
          <a
            href={SOCIAL.whatsappMessage('urgent mill problem')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-7 py-3.5 shadow-md"
            aria-label="Send WhatsApp message"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            {t.cta.whatsapp}
          </a>
        </div>
      </div>
    </section>
  )
}

