'use client'

import { useLang } from '@/lib/lang'

interface PartnerCompany {
  id: string
  name: string
  specialty: string
  logo: JSX.Element
}

const PARTNERS: PartnerCompany[] = [
  {
    id: 'hsf',
    name: 'HSF Dryers & Paraboiling',
    specialty: 'Dryers & Parboiling',
    logo: (
      <svg viewBox="0 0 180 56" className="w-full h-14" aria-hidden="true">
        <rect x="6" y="8" width="40" height="40" rx="6" fill="#143628" />
        <path d="M26 16C26 16 33 23 33 29C33 33.4 29.9 37 26 37C22.1 37 19 33.4 19 29C19 26 21 23.2 22.5 21.5C22.5 24 24 25.5 24 25.5C24 25.5 24.5 20 26 16Z" fill="#E5A93B" />
        <text x="56" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="19" fill="#143628" letterSpacing="0.5">HSF</text>
        <text x="56" y="43" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="9.5" fill="#D97706" letterSpacing="0.4">DRYERS &amp; PARBOILING</text>
      </svg>
    ),
  },
  {
    id: 'thermodyne',
    name: 'Thermodyne Boilers',
    specialty: 'Industrial Boilers',
    logo: (
      <div className="w-full h-14 bg-black rounded-[4px] px-2 py-1 flex items-center justify-center">
        <img
          src="/images/partners/thermodyne.png"
          alt="Thermodyne Boilers logo"
          loading="lazy"
          className="h-full w-auto object-contain"
        />
      </div>
    ),
  },
  {
    id: 'golden-rolls',
    name: 'Golden Rolls',
    specialty: 'Rubber Rolls',
    logo: (
      <img
        src="/images/partners/golden-rolls.png"
        alt="Golden Rolls Pvt. Ltd. logo"
        loading="lazy"
        className="h-14 w-full object-contain rounded-[4px]"
      />
    ),
  },
  {
    id: 'sterling-stones',
    name: 'Sterling Stones',
    specialty: 'Emery Stones',
    logo: (
      <img
        src="/images/partners/sterling.png"
        alt="Sterling Abrasives Ltd. logo"
        loading="lazy"
        className="h-14 w-full object-contain rounded-[4px]"
      />
    ),
  },
  {
    id: 'inweon',
    name: 'InWeOn Scanners',
    specialty: 'Optical Sorters & Analyzers',
    logo: (
      <img
        src="/images/partners/inweon.png"
        alt="InWeOn Grams Scanners logo"
        loading="lazy"
        className="h-14 w-full object-contain rounded-[4px]"
      />
    ),
  },
  {
    id: 'bezalel',
    name: 'Bezalel Air Cleaning System',
    specialty: 'Air Cleaning',
    logo: (
      <img
        src="/images/partners/bezalel.png"
        alt="Bezalel Air Cleaning System logo"
        loading="lazy"
        className="h-14 w-full object-contain rounded-[4px]"
      />
    ),
  },
  {
    id: 'flower-westrup',
    name: 'Fowler Westrup',
    specialty: 'Grain Cleaning & Grading',
    logo: (
      <img
        src="/images/partners/fowler-westrup.png"
        alt="Fowler Westrup (India) Pvt. Ltd. logo"
        loading="lazy"
        className="h-14 w-full object-contain rounded-[4px]"
      />
    ),
  },
]

const COPY = {
  en: {
    eyebrow: 'Trusted Brands & Equipment',
    title: 'Partner Companies',
    subtitle: 'Machinery and spare parts from reliable industry names we work with.',
  },
  hi: {
    eyebrow: 'विश्वसनीय ब्रांड और उपकरण',
    title: 'सहयोगी कंपनियां',
    subtitle: 'प्रमुख उद्योग ब्रांड्स की मशीनें और स्पेयर पार्ट्स जिनके साथ हम काम करते हैं।',
  },
  mr: {
    eyebrow: 'विश्वासार्ह ब्रँड्स आणि उपकरणे',
    title: 'सहभागी कंपन्या',
    subtitle: 'आम्ही ज्या नामांकित उद्योग ब्रँड्सच्या मशीन आणि स्पेअर पार्ट्ससोबत काम करतो.',
  },
}

export default function PartnerCompanies() {
  const { lang } = useLang()
  const copy = COPY[lang] || COPY.en

  return (
    <section
      className="section bg-stone-neutral border-y border-industrial-border"
      aria-label="Partner Companies"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-paddy-green mb-1.5">
            {copy.eyebrow}
          </span>
          <h2 className="section-title">{copy.title}</h2>
          <p className="section-subtitle max-w-2xl mx-auto">{copy.subtitle}</p>
        </div>

        {/* Clean responsive grid with bespoke brand logos */}
        <div className="flex flex-wrap justify-center gap-4">
          {PARTNERS.map(({ id, name, specialty, logo }) => (
            <div
              key={id}
              className="w-full sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.75rem)] lg:w-[calc(25%-0.75rem)] bg-white border border-industrial-border hover:border-golden-husk rounded-[8px] p-4 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md transition-all duration-200"
            >
              {/* Company Logo */}
              <div className="bg-rice-white border border-industrial-border/70 rounded-[6px] px-2 py-2 flex items-center justify-center">
                {logo}
              </div>

              <div className="text-center pt-1">
                <h3 className="font-heading font-bold text-charcoal text-sm leading-snug">
                  {name}
                </h3>
                <span className="inline-block mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-machine-steel bg-stone-neutral border border-industrial-border px-2 py-0.5 rounded-[4px]">
                  {specialty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
