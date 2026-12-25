'use client'
import { useEffect, useState } from 'react'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { Phone, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const HERO_SLIDES = [
  {
    src: '/images/mill-real-5.jpg',
    alt: 'Aerial view of modern commercial rice mill complex with elevator towers',
    position: 'object-center',
  },
  {
    src: '/images/mill-real-4.jpg',
    alt: 'Rice mill machinery floor with pulleys, belts and grain elevators',
    position: 'object-center',
  },
  {
    src: '/images/mill-hero-real.jpg',
    alt: 'Auto rice mill plant with grain silos, elevator towers and boiler chimney',
    position: 'object-[center_25%]',
  },
  {
    src: '/images/mill-exterior-2.jpg',
    alt: 'Commercial rice mill buildings and overhead grain conveyors',
    position: 'object-center',
  },
]

export default function HeroSection() {
  const { t } = useLang()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 8000)

    return () => clearInterval(timer)
  }, [])

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)

  return (
    <section
      className="relative min-h-[calc(100vh-96px)] flex items-center overflow-hidden bg-paddy-green text-white border-b-2 border-warm-husk/50"
      aria-label="Hero section"
    >
      {/* Inside & Outside Rice Mill Carousel */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover ${slide.position} transition-opacity duration-1000 ease-in-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Scrim for crisp text contrast on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D241B]/90 via-[#0D241B]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D241B]/60 via-transparent to-transparent" />
      </div>

      {/* Content — positioned in upper-middle optical center */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-24 md:pt-10 md:pb-28 w-full">
        <div className="max-w-2xl">
          <div className="inline-block bg-warm-husk text-charcoal text-xs font-bold px-3 py-1 rounded-[6px] mb-3 tracking-wide uppercase shadow-sm">
            {t.hero.badge}
          </div>
          <h1 className="text-white text-balance leading-tight mb-3 drop-shadow-sm">
            {t.hero.headline}
          </h1>
          <p className="text-stone-neutral/95 text-base md:text-lg mb-6 leading-relaxed drop-shadow-sm">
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

      {/* Carousel Controls (no inside/outside tags) */}
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={goPrev}
          className="w-9 h-9 rounded-[6px] bg-black/50 hover:bg-black/75 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
          aria-label="Previous rice mill photo"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5 px-1">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-6 bg-warm-husk' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Show slide ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="w-9 h-9 rounded-[6px] bg-black/50 hover:bg-black/75 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
          aria-label="Next rice mill photo"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
