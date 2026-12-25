'use client'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { CheckCircle, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function AboutClient() {
  const { t, lang } = useLang()
  const [openTip, setOpenTip] = useState<number | null>(null)
  const [activeReview, setActiveReview] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % 3)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      {/* Large photo + name */}
      <div className="bg-paddy-green border-b-2 border-warm-husk/40 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="relative flex-shrink-0">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-[8px] bg-paddy-green-dark border-2 border-warm-husk shadow-md flex items-center justify-center overflow-hidden">
              <span className="text-8xl" aria-hidden="true">👷</span>
            </div>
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
          <div className="bg-rice-white rounded-[8px] p-6 border border-industrial-border relative">
            <p className="text-charcoal leading-relaxed text-base md:text-lg">
              {t.about.story
                .replace('[CONSULTANT NAME]', BUSINESS.consultantName)
                .replace('[XX]', BUSINESS.experience)}
            </p>
          </div>
        </section>

        {/* Expertise — Highlighted Section */}
        <section
          className="mb-14 bg-paddy-green text-white rounded-[8px] p-6 md:p-8 border-2 border-warm-husk shadow-md"
          aria-label="Areas of expertise"
        >
          <div className="mb-6">
            <span className="inline-block bg-warm-husk text-charcoal font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] mb-2">
              Core Expertise
            </span>
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              {t.about.expertise}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.about.expertiseItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-white rounded-[8px] border border-warm-husk/60 shadow-sm"
              >
                <div className="w-8 h-8 rounded-[6px] bg-golden-husk text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-charcoal font-medium text-base leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Knowledge tips */}
        <section className="mb-14" aria-label="Practical tips from the field">
          <h2 className="section-title mb-2">{t.about.tips.title}</h2>
          <p className="text-machine-steel mb-6">{t.about.tips.subtitle}</p>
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

        {/* Testimonials Carousel — Sample drafts ready for client names & photos */}
        <section aria-label="Customer testimonials">
          <div className="mb-6">
            <h2 className="section-title mb-1">
              {lang === 'hi' ? 'ग्राहकों के शब्द' : lang === 'mr' ? 'ग्राहकांचे अभिप्राय' : 'Customer Words'}
            </h2>
            <p className="text-machine-steel text-sm">
              {lang === 'hi'
                ? 'राइस मिल मालिकों के अनुभव'
                : lang === 'mr'
                  ? 'राइस मिल मालकांचे अनुभव'
                  : 'What rice mill owners say about working with us.'}
            </p>
          </div>

          {(() => {
            const reviews =
              lang === 'hi'
                ? [
                    {
                      name: '[ग्राहक का नाम 1]',
                      role: '[राइस मिल का नाम], गोंदिया',
                      image: '/images/testimonials/miller-1.jpg',
                      quote:
                        'हमारे शेलर में लगातार टूटे चावल की समस्या आ रही थी। श्री रोहित भालोटिया ने मिल में आकर रोल गैप और सही ग्रेड के रबर रोल की सलाह दी। कुछ ही घंटों में मिल फिर से सुचारू चलने लगी और दाने का नुकसान काफी कम हुआ।',
                    },
                    {
                      name: '[ग्राहक का नाम 2]',
                      role: '[राइस मिल का नाम], भंडारा',
                      image: '/images/mill-real-4.jpg',
                      quote:
                        'जब पॉलिशर ज़्यादा गर्म हो रहा था और बिजली की खपत बढ़ रही थी, तब हमें एक फोन पर सही मार्गदर्शन मिला। उनकी समय पर जांच और सही स्पेयर पार्ट की सलाह से हमारा मेंटेनेंस खर्च और डाउनटाइम दोनों कम हुए।',
                    },
                    {
                      name: '[ग्राहक का नाम 3]',
                      role: '[राइस मिल का नाम], नागपुर',
                      image: '/images/rice-farm.jpg',
                      quote:
                        'नई धान की किस्म के अनुसार मशीन की सेटिंग बदलने में उन्होंने पूरी मदद की। आज हमारी मिल कम रनिंग कॉस्ट में बेहतर क्वालिटी का चावल तैयार कर रही है।',
                    },
                  ]
                : lang === 'mr'
                  ? [
                      {
                        name: '[ग्राहकाचे नाव 1]',
                        role: '[राइस मिलचे नाव], गोंदिया',
                        image: '/images/testimonials/miller-1.jpg',
                        quote:
                          'आमच्या शेलरमध्ये सतत तुटक्या तांदळाची समस्या येत होती. श्री रोहित भालोटिया यांनी मिलला भेट देऊन रोल गॅप आणि योग्य ग्रेडच्या रबर रोलबद्दल मार्गदर्शन केले. काही तासांतच मिल सुरळीत सुरू झाली आणि धान्याचे नुकसान कमी झाले.',
                      },
                      {
                        name: '[ग्राहकाचे नाव 2]',
                        role: '[राइस मिलचे नाव], भंडारा',
                        image: '/images/mill-real-4.jpg',
                        quote:
                          'पॉलिशर जास्त गरम होत होता आणि वीज खर्च वाढला होता, तेव्हा एका फोनवर योग्य सल्ला मिळाला. त्यांच्या मार्गदर्शनामुळे आमचा मेंटेनेंस खर्च आणि मिल बंद पडण्याचा वेळ दोन्ही वाचले.',
                      },
                      {
                        name: '[ग्राहकाचे नाव 3]',
                        role: '[राइस मिलचे नाव], नागपूर',
                        image: '/images/rice-farm.jpg',
                        quote:
                          'धानाच्या वेगवेगळ्या जातीनुसार मशीनची सेटिंग जुळवून घेण्यासाठी त्यांनी मोलाची मदत केली. आज आमची मिल कमी चालू खर्चात चांगल्या दर्जाचा तांदूळ तयार करत आहे.',
                      },
                    ]
                  : [
                      {
                        name: '[Client Name 1]',
                        role: '[Rice Mill Name], Gondia',
                        image: '/images/testimonials/miller-1.jpg',
                        quote:
                          'We were facing heavy rice breakage in our sheller line during peak season. Mr. Rohit Bhalotia inspected the roll gap, suggested the right rubber roll hardness, and got our mill running smoothly the same day without unnecessary part replacements.',
                      },
                      {
                        name: '[Client Name 2]',
                        role: '[Rice Mill Name], Bhandara',
                        image: '/images/mill-real-4.jpg',
                        quote:
                          'Our polisher was overheating and power bills were climbing. His practical troubleshooting on belt tension, screen condition, and feed rate helped bring down both our maintenance and daily running costs.',
                      },
                      {
                        name: '[Client Name 3]',
                        role: '[Rice Mill Name], Nagpur',
                        image: '/images/rice-farm.jpg',
                        quote:
                          'Whenever we switch between raw and steamed paddy varieties, his guidance on tuning the separator, whitener, and polisher keeps our grain quality consistent and output steady.',
                      },
                    ]

            const current = reviews[activeReview] || reviews[0]

            return (
              <div className="bg-stone-neutral border border-industrial-border rounded-[8px] p-5 md:p-7 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 items-center">
                  {/* Sample Mill / Miller Visual */}
                  <div className="aspect-[4/3] md:aspect-square w-full max-w-[220px] mx-auto rounded-[8px] overflow-hidden border-2 border-warm-husk bg-rice-white shadow-sm">
                    <img
                      src={current.image}
                      alt={`${current.name} — ${current.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Quote & Author */}
                  <div>
                    <Quote className="w-7 h-7 text-golden-husk mb-3" aria-hidden="true" />
                    <p className="text-charcoal text-base md:text-lg leading-relaxed mb-5">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-industrial-border">
                      <div>
                        <div className="font-bold text-paddy-green text-base">{current.name}</div>
                        <div className="text-sm text-machine-steel">{current.role}</div>
                      </div>

                      {/* Carousel Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length)}
                          className="w-9 h-9 rounded-[6px] bg-white hover:bg-paddy-green hover:text-white text-paddy-green border border-industrial-border flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Previous testimonial"
                        >
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-1.5 px-1">
                          {reviews.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveReview(idx)}
                              className={`h-2 rounded-full transition-all cursor-pointer ${
                                idx === activeReview ? 'w-6 bg-golden-husk' : 'w-2 bg-industrial-border hover:bg-paddy-green/50'
                              }`}
                              aria-label={`Show testimonial ${idx + 1}`}
                              aria-current={idx === activeReview ? 'true' : undefined}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveReview((prev) => (prev + 1) % reviews.length)}
                          className="w-9 h-9 rounded-[6px] bg-white hover:bg-paddy-green hover:text-white text-paddy-green border border-industrial-border flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Next testimonial"
                        >
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </section>
      </div>
    </div>
  )
}

