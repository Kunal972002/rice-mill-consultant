'use client'

import { useLang } from '@/lib/lang'
import { BUSINESS } from '@/data/business'
import { Quote, Wrench, Cog, Factory } from 'lucide-react'

const VISION_COPY = {
  en: {
    eyebrow: 'Vision & Commitment',
    quote:
      '"My goal is simple: every rice mill in Gondia, Bhandara, Nagpur, and across Vidarbha should run smoothly without sudden breakdowns or unnecessary grain loss. Whether it is a worn rubber roll, a machine setting issue, or choosing the right equipment, I believe in honest, practical guidance that saves your time and protects your grain quality."',
    attributionRole: 'Rice Mill Machinery Consultant · Gondia, Bhandara, Nagpur & Vidarbha',
    pillarsTitle: 'What We Serve',
    pillars: [
      {
        icon: Wrench,
        title: 'Repair & Troubleshooting',
        desc: 'Practical fault diagnosis for broken rice, low yield, heating, and machine stoppages.',
      },
      {
        icon: Cog,
        title: 'Genuine Spare Parts',
        desc: 'Right-grade rubber rolls, emery stones, sieves, V-belts, bearings, and elevator parts.',
      },
      {
        icon: Factory,
        title: 'Machinery & Plant Guidance',
        desc: 'Honest advice on selecting, upgrading, and maintaining cleaning, shelling, and polishing lines.',
      },
    ],
  },
  hi: {
    eyebrow: 'दृष्टिकोण और सेवा संकल्प',
    quote:
      '"मेरा उद्देश्य सीधा है: गोंदिया, भंडारा, नागपुर और पूरे विदर्भ की हर राइस मिल बिना अचानक रुकावट और अनावश्यक दाने के नुकसान के सुचारू रूप से चले। चाहे घिसा रबर रोल हो, मशीन सेटिंग की समस्या हो या सही मशीन चुननी हो — मैं ईमानदार और व्यावहारिक सलाह में विश्वास रखता हूँ।"',
    attributionRole: 'राइस मिल मशीनरी कंसल्टेंट · गोंदिया, भंडारा, नागपुर और विदर्भ',
    pillarsTitle: 'हमारी प्रमुख सेवाएं',
    pillars: [
      {
        icon: Wrench,
        title: 'मरम्मत और समस्या समाधान',
        desc: 'टूटे चावल, कम आउटटर्न, पॉलिशर हीटिंग और मशीन बंद होने की समस्या का सटीक समाधान।',
      },
      {
        icon: Cog,
        title: 'सही स्पेयर पार्ट्स',
        desc: 'सही ग्रेड के रबर रोल, एमरी स्टोन, चलनी, वी-बेल्ट, बेयरिंग और एलिवेटर पार्ट्स।',
      },
      {
        icon: Factory,
        title: 'मशीनरी और प्लांट मार्गदर्शन',
        desc: 'क्लीनिंग, शेलिंग और पॉलिशिंग लाइन चुनने व रखरखाव पर ईमानदार सलाह।',
      },
    ],
  },
  mr: {
    eyebrow: 'दृष्टिकोन आणि सेवा वचनबद्धता',
    quote:
      '"माझा उद्देश सोपा आहे: गोंदिया, भंडारा, नागपूर आणि संपूर्ण विदर्भातील प्रत्येक राइस मिल अचानक बंद न पडता आणि तांदळाचे नुकसान न होता सुरळीत चालावी. झिजलेला रबर रोल असो, मशीन सेटिंगची अडचण असो किंवा योग्य मशीन निवडायची असो — मी प्रामाणिक आणि व्यावहारिक मार्गदर्शनावर विश्वास ठेवतो."',
    attributionRole: 'राइस मिल मशीनरी सल्लागार · गोंदिया, भंडारा, नागपूर आणि विदर्भ',
    pillarsTitle: 'आम्ही काय सेवा देतो',
    pillars: [
      {
        icon: Wrench,
        title: 'दुरुस्ती आणि समस्या निवारण',
        desc: 'तुटका तांदूळ, कमी आउटटर्न, पॉलिशर गरम होणे आणि मशीन बंद पडण्यावर अचूक मार्गदर्शन.',
      },
      {
        icon: Cog,
        title: 'योग्य स्पेअर पार्ट्स',
        desc: 'योग्य ग्रेडचे रबर रोल, एमरी स्टोन, चाळण्या, व्ही-बेल्ट, बेअरिंग आणि एलिव्हेटर पार्ट्स.',
      },
      {
        icon: Factory,
        title: 'मशीनरी आणि प्लांट सल्ला',
        desc: 'क्लीनिंग, शेलिंग आणि पॉलिशिंग लाइन निवडणे व देखभालीसाठी प्रामाणिक सल्ला.',
      },
    ],
  },
}

export default function ConsultantVisionQuote() {
  const { lang } = useLang()
  const copy = VISION_COPY[lang] || VISION_COPY.en

  return (
    <section
      className="section bg-stone-neutral border-b border-industrial-border"
      aria-label="Consultant vision and services"
    >
      <div className="max-w-6xl mx-auto">
        {/* Free, Center-Aligned Editorial Quote (no box) */}
        <div className="max-w-3xl mx-auto text-center py-4 md:py-6 mb-10">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-golden-husk" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-paddy-green">
              {copy.eyebrow}
            </span>
            <span className="h-px w-8 bg-golden-husk" aria-hidden="true" />
          </div>

          <div className="flex justify-center mb-3">
            <Quote className="w-7 h-7 text-golden-husk/80" aria-hidden="true" />
          </div>

          <blockquote className="font-heading text-xl md:text-2xl font-medium text-charcoal leading-relaxed mb-5">
            {copy.quote}
          </blockquote>

          <div className="flex flex-col items-center gap-1">
            <span className="font-bold text-paddy-green text-base">
              — {BUSINESS.consultantName}
            </span>
            <span className="text-sm text-machine-steel">
              {copy.attributionRole}
            </span>
            <span className="draft-notice mt-2">
              DRAFT: to be approved by consultant
            </span>
          </div>
        </div>

        {/* What We Serve Pillars */}
        <div className="pt-8 border-t border-industrial-border">
          <h2 className="text-lg font-bold text-paddy-green mb-4 text-center">
            {copy.pillarsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-rice-white border border-industrial-border rounded-[8px] p-5 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-[6px] bg-paddy-green text-warm-husk flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal text-base mb-1">{title}</h3>
                  <p className="text-machine-steel text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
