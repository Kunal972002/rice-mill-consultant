'use client'
import { useLang } from '@/lib/lang'
import { MessageSquare, Search, Wrench, Truck } from 'lucide-react'

export default function HowHeHelps() {
  const { t } = useLang()

  const steps = [
    { icon: MessageSquare, label: t.howHeHelps.step1, num: 1 },
    { icon: Search, label: t.howHeHelps.step2, num: 2 },
    { icon: Search, label: t.howHeHelps.step3, num: 3 },
    { icon: Wrench, label: t.howHeHelps.step4, num: 4 },
  ]

  return (
    <section className="section" aria-label="How the consultant helps">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-center mb-10">{t.howHeHelps.title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, label, num }, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-paddy-green flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-golden-husk text-charcoal text-sm font-bold flex items-center justify-center">
                  {num}
                </span>
              </div>
              <p className="font-bold text-charcoal text-lg">{label}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 text-paddy-green text-2xl" aria-hidden="true">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

