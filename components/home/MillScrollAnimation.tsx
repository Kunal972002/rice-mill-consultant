'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '@/lib/lang'

gsap.registerPlugin(ScrollTrigger)

interface Stage {
  badge: string
  title: string
  desc: string
}

const STAGES_BY_LANG: Record<'en' | 'hi' | 'mr', Stage[]> = {
  en: [
    {
      badge: 'Stage 1 of 4',
      title: 'Paddy Intake & Pre-Cleaning',
      desc: 'Raw harvested paddy enters the hopper where air aspirators and vibrating sieves remove dust, stones, and straw.',
    },
    {
      badge: 'Stage 2 of 4',
      title: 'Rubber Roll De-Husking',
      desc: 'Precision rollers gently strip the outer husk from the paddy without breaking the kernel inside.',
    },
    {
      badge: 'Stage 3 of 4',
      title: 'Whitening & Silky Polishing',
      desc: 'Bran layers are removed and grains are mist-polished to achieve a clean, uniform pearl finish.',
    },
    {
      badge: 'Stage 4 of 4',
      title: 'Color Sorting & Bagging',
      desc: 'Optical sensors separate broken or discolored grains before final weighing and hygienic packaging.',
    },
  ],
  hi: [
    {
      badge: 'चरण 1 / 4',
      title: 'धान इनटेक और प्री-क्लीनिंग',
      desc: 'कच्चा धान हॉपर में जाता है जहाँ एयर एस्पिरेटर और चलनी धूल, पत्थर और भूसा हटाते हैं।',
    },
    {
      badge: 'चरण 2 / 4',
      title: 'रबर रोल डी-हस्किंग',
      desc: 'सटीक रबर रोल अंदर के दाने को तोड़े बिना धान के ऊपर का छिलका अलग करते हैं।',
    },
    {
      badge: 'चरण 3 / 4',
      title: 'व्हाइटनिंग और सिल्की पॉलिशिंग',
      desc: 'चोकर की परत हटाई जाती है और दानों को साफ, चमकदार रूप देने के लिए पॉलिश किया जाता है।',
    },
    {
      badge: 'चरण 4 / 4',
      title: 'कलर सॉर्टिंग और पैकिंग',
      desc: 'ऑप्टिकल सेंसर टूटे या खराब दानों को अलग करते हैं और फिर साफ-सुथरी पैकिंग होती है।',
    },
  ],
  mr: [
    {
      badge: 'टप्पा 1 / 4',
      title: 'धान इनटेक आणि प्री-क्लीनिंग',
      desc: 'कच्चा धान हॉपरमध्ये येतो जिथे एअर अ‍ॅस्पिरेटर आणि चाळणी धूळ, दगड व काड काढतात.',
    },
    {
      badge: 'टप्पा 2 / 4',
      title: 'रबर रोल डी-हस्किंग',
      desc: 'अचूक रबर रोल आतील दाणा न तोडता धानावरील भुसा हळुवारपणे वेगळा करतात.',
    },
    {
      badge: 'टप्पा 3 / 4',
      title: 'व्हाइटनिंग आणि सिल्की पॉलिशिंग',
      desc: 'कोंड्याचा थर काढून दाण्यांना स्वच्छ आणि चमकदार रूप देण्यासाठी पॉलिश केले जाते.',
    },
    {
      badge: 'टप्पा 4 / 4',
      title: 'कलर सॉर्टिंग आणि पॅकिंग',
      desc: 'ऑप्टिकल सेन्सर तुटलेले किंवा रंगीत दाणे वेगळे करतात आणि त्यानंतर स्वच्छ पॅकिंग होते.',
    },
  ],
}

export default function MillScrollAnimation() {
  const { lang } = useLang()
  const trackRef = useRef<HTMLElement | null>(null)
  const [activeStage, setActiveStage] = useState(0)
  const [progress, setProgress] = useState(0)

  const stages = STAGES_BY_LANG[lang] || STAGES_BY_LANG.en
  const current = stages[activeStage] || stages[0]

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress
            setProgress(p)
            const idx = Math.min(stages.length - 1, Math.floor(p * stages.length))
            setActiveStage(idx)
          },
        },
      })

      // Grain movement across the mill + color shift from golden paddy to white rice
      tl.to('#scrollGrainBatch', { y: 80, duration: 1, ease: 'none' })
        .to('#scrollGrainBatch', { x: 140, duration: 1, ease: 'none' })
        .to('#scrollGrainBatch ellipse', { fill: '#f5e6cc', duration: 0.5 }, '<')
        .to('#scrollGrainBatch', { x: 290, duration: 1, ease: 'none' })
        .to('#scrollGrainBatch ellipse', { fill: '#ffffff', duration: 0.5 }, '<')
        .to('#scrollGrainBatch', {
          x: 410,
          y: 145,
          scale: 0.7,
          opacity: 0,
          duration: 1,
          ease: 'none',
        })

      // Continuous machinery rotation linked to scroll
      gsap.to('#scrollRoller1', {
        rotation: 720,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      gsap.to('#scrollRoller2', {
        rotation: -720,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      gsap.to('#scrollPolisherFan', {
        rotation: 1080,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      gsap.to('#scrollBeltDash', {
        strokeDashoffset: -240,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
    }, trackRef)

    return () => ctx.revert()
  }, [stages.length])

  const headingText =
    lang === 'hi'
      ? 'सुनहरे धान से शुद्ध सफेद चावल तक'
      : lang === 'mr'
        ? 'सोनेरी धानापासून शुद्ध पांढऱ्या तांदळापर्यंत'
        : 'From Golden Paddy to Pure White Rice'

  const subHeadingText =
    lang === 'hi'
      ? 'नीचे स्क्रॉल करें और देखें आधुनिक राइस मिल में हर दाना कैसे प्रोसेस होता है ↓'
      : lang === 'mr'
        ? 'खाली स्क्रोल करा आणि आधुनिक राइस मिलमध्ये प्रत्येक दाणा कसा प्रक्रिया होतो ते पाहा ↓'
        : 'Scroll down to see how a modern rice mill processes every grain ↓'

  return (
    <div aria-label="Rice mill process scroll animation">
      {/* Intro Banner */}
      <div className="py-8 md:py-10 px-4 text-center bg-rice-white border-b border-industrial-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-2">
            {headingText}
          </h2>
          <p className="text-machine-steel text-base">{subHeadingText}</p>
        </div>
      </div>

      {/* Main Scroll Track */}
      <section
        ref={trackRef}
        id="millTrack"
        className="relative h-[300vh]"
      >
        <div className="sticky top-0 h-screen grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] items-center gap-6 lg:gap-8 px-4 sm:px-8 lg:px-[6vw] py-6 bg-gradient-to-b from-[#F7F1E3] to-[#EFE6D0]">
          {/* Left Side: Stage Descriptions */}
          <div className="max-w-md mx-auto lg:mx-0 w-full">
            <span className="inline-block font-mono bg-paddy-green text-white font-semibold text-xs px-3 py-1 rounded-[6px] mb-3 tracking-wide uppercase">
              {current.badge}
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-charcoal mb-2.5 leading-tight">
              {current.title}
            </h3>
            <p className="text-machine-steel text-base leading-relaxed mb-5">
              {current.desc}
            </p>
            <div className="w-full h-2 bg-industrial-border rounded-[6px] overflow-hidden">
              <div
                className="h-full bg-golden-husk rounded-[6px] transition-[width] duration-75"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            {/* Stage pills for quick reference / accessibility */}
            <div className="flex gap-2 mt-4">
              {stages.map((st, idx) => (
                <div
                  key={st.badge}
                  className={`h-1.5 flex-1 rounded-[4px] transition-colors ${
                    idx <= activeStage ? 'bg-warm-husk' : 'bg-industrial-border'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Animated Rice Mill Machine SVG (Clean CAD-sheet style) */}
          <div className="w-full max-w-[540px] mx-auto bg-stone-neutral rounded-[8px] p-4 sm:p-5 border border-industrial-border shadow-sm">
            <svg
              viewBox="0 0 600 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto block"
              role="img"
              aria-label="Animated rice milling process diagram"
            >
              {/* Conveyor Belt Base */}
              <rect x="60" y="250" width="480" height="16" rx="6" fill="#1B4332" />
              <line
                id="scrollBeltDash"
                x1="75"
                y1="258"
                x2="525"
                y2="258"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="12 12"
              />

              {/* 1. Intake Hopper (Left) */}
              <polygon
                points="65,60 155,60 130,135 90,135"
                fill="#F59E0B"
                fillOpacity="0.85"
                stroke="#1B4332"
                strokeWidth="3"
              />
              <text
                x="110"
                y="48"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#1B4332"
              >
                HOPPER
              </text>

              {/* 2. De-Husking Rollers (Center-Left) */}
              <rect
                x="195"
                y="110"
                width="110"
                height="110"
                rx="8"
                fill="#FAFAF8"
                stroke="#1B4332"
                strokeWidth="3"
              />
              <text
                x="250"
                y="98"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#1B4332"
              >
                DE-HUSKER
              </text>
              <g id="scrollRoller1" style={{ transformOrigin: '232px 165px' }}>
                <circle cx="232" cy="165" r="22" fill="#525B65" stroke="#1B4332" strokeWidth="3" />
                <line x1="215" y1="165" x2="249" y2="165" stroke="#ffffff" strokeWidth="2" />
              </g>
              <g id="scrollRoller2" style={{ transformOrigin: '272px 165px' }}>
                <circle cx="272" cy="165" r="18" fill="#1E242B" stroke="#1B4332" strokeWidth="3" />
                <line x1="258" y1="165" x2="286" y2="165" stroke="#ffffff" strokeWidth="2" />
              </g>

              {/* 3. Silky Polisher & Grader (Center-Right) */}
              <rect
                x="345"
                y="110"
                width="110"
                height="110"
                rx="8"
                fill="#FAFAF8"
                stroke="#1B4332"
                strokeWidth="3"
              />
              <text
                x="400"
                y="98"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#1B4332"
              >
                POLISHER
              </text>
              <g id="scrollPolisherFan" style={{ transformOrigin: '400px 165px' }}>
                <circle
                  cx="400"
                  cy="165"
                  r="26"
                  stroke="#D97706"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                />
                <line x1="400" y1="142" x2="400" y2="188" stroke="#1B4332" strokeWidth="3" />
                <line x1="377" y1="165" x2="423" y2="165" stroke="#1B4332" strokeWidth="3" />
              </g>

              {/* 4. Output Bag (Right) */}
              <rect
                x="485"
                y="280"
                width="70"
                height="75"
                rx="6"
                fill="#FAFAF8"
                stroke="#1B4332"
                strokeWidth="3"
              />
              <text
                x="520"
                y="322"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#1B4332"
              >
                GRADE A
              </text>

              {/* Animated Grain Cluster */}
              <g id="scrollGrainBatch">
                <ellipse cx="110" cy="150" rx="12" ry="7" fill="#D97706" stroke="#1F2937" strokeWidth="2" />
                <ellipse cx="122" cy="162" rx="11" ry="6" fill="#F59E0B" stroke="#1F2937" strokeWidth="2" />
                <ellipse cx="102" cy="164" rx="11" ry="6" fill="#B45309" stroke="#1F2937" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
      </section>
    </div>
  )
}
