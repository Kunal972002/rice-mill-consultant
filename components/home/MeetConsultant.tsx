'use client'
import { useLang } from '@/lib/lang'
import { BUSINESS } from '@/data/business'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function MeetConsultant() {
  const { t } = useLang()

  return (
    <section className="section bg-paddy-green border-y-2 border-warm-husk/40 text-white" aria-label="Meet the consultant">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Rice Farm & Field Visual */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-[16/10] w-full rounded-[8px] bg-paddy-green-dark border-2 border-warm-husk shadow-lg overflow-hidden">
                <img
                  src="/images/rice-farm.jpg"
                  alt="Golden and green rice paddy fields in Maharashtra"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="inline-block bg-stone-neutral text-charcoal font-mono text-xs font-semibold px-3 py-1 rounded-[4px] border border-industrial-border shadow-sm -mt-4 ml-4 relative z-10">
                Vidarbha Paddy &amp; Rice Milling Belt
              </span>
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-white mb-3">{t.meetConsultant.title}</h2>
            <p className="text-stone-neutral/90 text-base leading-relaxed mb-5">
              {t.meetConsultant.intro
                .replace('[CONSULTANT NAME]', BUSINESS.consultantName)
                .replace('[XX]', BUSINESS.experience)}
            </p>

            <div className="flex flex-col gap-3 mb-6">
              {[
                t.meetConsultant.highlight1,
                t.meetConsultant.highlight2,
                t.meetConsultant.highlight3,
              ].map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-warm-husk flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-stone-neutral/90">{h}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-primary inline-flex">
              {t.cta.viewAbout}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

