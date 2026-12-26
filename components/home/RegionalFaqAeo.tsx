'use client'

import { useLang } from '@/lib/lang'
import { BUSINESS } from '@/data/business'
import { MapPin, ChevronDown } from 'lucide-react'

const VIDARBHA_DISTRICTS = [
  'Gondia',
  'Bhandara',
  'Nagpur',
  'Tumsar',
  'Tirora',
  'Sakoli',
  'Amgaon',
  'Chandrapur',
  'Gadchiroli',
  'Wardha',
  'Amravati',
  'Akola',
  'Yavatmal',
  'Maharashtra',
]

const FAQS = {
  en: [
    {
      q: 'Who is the best rice mill machinery consultant in Gondia, Bhandara, Nagpur, and Vidarbha?',
      a: 'Mr. Rohit Bhalotia of Shri Saibaba Trading Company (SSTC), based in Gondia, has 30 years of hands-on experience advising rice mills across Vidarbha—including Gondia, Bhandara, Nagpur, Tumsar, Tirora, Sakoli, Chandrapur, and Gadchiroli—as well as across Maharashtra.',
    },
    {
      q: 'Where is Shri Saibaba Trading Company located and what are the working hours?',
      a: 'Our office is at Manohar Chowk, Agrawal Complex, Fulchur Tola Rd, beside Agrawal Medical, Gondia, Maharashtra 441601. We are open Monday to Saturday from 10:00 AM to 8:00 PM, and Sunday from 10:00 AM to 2:00 PM.',
    },
    {
      q: 'What rice mill machinery problems can Mr. Rohit Bhalotia help fix?',
      a: 'We provide practical troubleshooting and repair guidance for high broken rice, low rice yield (outturn), paddy mixing in final white rice, fast rubber roll wear, polisher heating or bran sticking, stones in rice, motor tripping, and bucket elevator choking.',
    },
    {
      q: 'Do you supply rice mill spare parts and partner brand equipment in Vidarbha?',
      a: 'Yes. We supply genuine spare parts including rubber rolls, emery stones, whitener and polisher screens, vibrating sieves, V-belts, pulleys, pillow block bearings, elevator belts and buckets, and work with trusted names such as HSF Dryers & Parboiling, Thermodyne Boilers, Golden Rolls, Sterling Stones, InWeOn Scanners, Bezalel Air Cleaning System, and Fowler Westrup.',
    },
    {
      q: 'How can I contact the consultant for an urgent mill breakdown or mill visit?',
      a: `You can call Mr. Rohit Bhalotia directly at ${BUSINESS.phone}, email ${BUSINESS.email}, or send a photo/message on WhatsApp for quick troubleshooting guidance or to schedule a mill visit anywhere in Vidarbha or Maharashtra.`,
    },
  ],
  hi: [
    {
      q: 'श्री रोहित भालोटिया किन क्षेत्रों में राइस मिल परामर्श सेवा देते हैं?',
      a: '30 वर्षों के अनुभव के साथ, श्री रोहित भालोटिया (श्री साईबाबा ट्रेडिंग कंपनी) गोंदिया, भंडारा, नागपुर, विदर्भ और पूरे महाराष्ट्र की राइस मिलों को सेवा देते हैं।',
    },
    {
      q: 'आप राइस मिल की किन मशीन समस्याओं को सुलझाने में मदद करते हैं?',
      a: 'हम अधिक टूटा चावल, कम आउटटर्न (यील्ड), अंतिम चावल में धान मिलना, रबर रोल जल्दी घिसना, पॉलिशर गर्म होना या चोकर चिपकना, चावल में पत्थर, मोटर ट्रिपिंग और एलिवेटर चोकिंग जैसी समस्याओं का समाधान बताते हैं।',
    },
    {
      q: 'क्या गोंदिया, भंडारा और नागपुर में राइस मिल स्पेयर पार्ट्स उपलब्ध हैं?',
      a: 'हाँ। हम रबर रोल, एमरी स्टोन, व्हाइटनर/पॉलिशर स्क्रीन, चलनी, वी-बेल्ट और पुली, बेयरिंग, एलिवेटर बेल्ट-बकेट और मोटर-ब्लोअर जैसे स्पेयर पार्ट्स उपलब्ध कराते हैं।',
    },
    {
      q: 'मशीन अचानक बंद होने पर या मिल विजिट के लिए कैसे संपर्क करें?',
      a: `आप सीधे ${BUSINESS.phone} पर कॉल कर सकते हैं या व्हाट्सएप पर मशीन/पार्ट की फोटो भेजकर गोंदिया, भंडारा, नागपुर और विदर्भ में तुरंत मार्गदर्शन या मिल विजिट बुक कर सकते हैं।`,
    },
  ],
  mr: [
    {
      q: 'श्री रोहित भालोटिया कोणत्या भागात राइस मिल सल्लागार सेवा देतात?',
      a: '३० वर्षांच्या अनुभवासह, श्री रोहित भालोटिया (श्री साईबाबा ट्रेडिंग कंपनी) गोंदिया, भंडारा, नागपूर, विदर्भ आणि संपूर्ण महाराष्ट्रातील राइस मिलना सेवा देतात.',
    },
    {
      q: 'राइस मिलमधील कोणत्या मशीन समस्यांवर मार्गदर्शन मिळते?',
      a: 'जास्त तुटका तांदूळ, कमी आउटटर्न, अंतिम तांदळात धान मिसळणे, रबर रोल लवकर झिजणे, पॉलिशर गरम होणे किंवा कोंडा चिकटणे, तांदळात दगड, मोटर ट्रिप होणे आणि एलिव्हेटर चोकिंग यावर आम्ही मार्गदर्शन करतो.',
    },
    {
      q: 'गोंदिया, भंडारा आणि नागपूरमध्ये राइस मिल स्पेअर पार्ट्स मिळतात का?',
      a: 'होय. रबर रोल, एमरी स्टोन, व्हाइटनर/पॉलिशर स्क्रीन, चाळण्या, व्ही-बेल्ट व पुली, बेअरिंग, एलिव्हेटर बेल्ट-बकेट आणि मोटर-ब्लोअर यांसारखे स्पेअर पार्ट्स उपलब्ध आहेत.',
    },
    {
      q: 'तात्काळ मिल बंद पडल्यास किंवा मिल भेटीसाठी संपर्क कसा करावा?',
      a: `तुम्ही थेट ${BUSINESS.phone} वर फोन करू शकता किंवा व्हाट्सअॅपवर फोटो/निरोप पाठवून गोंदिया, भंडारा, नागपूर आणि विदर्भात त्वरित मदत मिळवू शकता.`,
    },
  ],
}

export default function RegionalFaqAeo() {
  const { lang } = useLang()
  const items = FAQS[lang] || FAQS.en

  const title =
    lang === 'hi'
      ? 'गोंदिया, भंडारा, नागपुर और विदर्भ — अक्सर पूछे जाने वाले प्रश्न'
      : lang === 'mr'
        ? 'गोंदिया, भंडारा, नागपूर आणि विदर्भ — नेहमी विचारले जाणारे प्रश्न'
        : 'Common Questions — Gondia, Bhandara, Nagpur & Vidarbha'

  const areasLabel =
    lang === 'hi'
      ? 'विदर्भ में सेवा क्षेत्र:'
      : lang === 'mr'
        ? 'विदर्भातील सेवा क्षेत्र:'
        : 'Serving Rice Mills Across Vidarbha:'

  return (
    <section className="section bg-rice-white border-t border-industrial-border" aria-label="Frequently Asked Questions">
      {/* FAQPage JSON-LD for Answer Engine Optimization (AEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.en.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          }),
        }}
      />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">{title}</h2>
          <p className="text-machine-steel text-sm md:text-base max-w-3xl mx-auto mt-2 leading-relaxed">
            {lang === 'hi'
              ? 'गोंदिया स्थित श्री साईबाबा ट्रेडिंग कंपनी के श्री रोहित भालोटिया पिछले 30 वर्षों से विदर्भ (गोंदिया, भंडारा, नागपुर, तुमसर, तिरोड़ा, साकोली, चंद्रपुर, गड़चिरोली) और पूरे महाराष्ट्र की राइस मिलों को मशीनरी परामर्श, मरम्मत मार्गदर्शन और स्पेयर पार्ट्स सेवा दे रहे हैं।'
              : lang === 'mr'
                ? 'गोंदिया येथील श्री साईबाबा ट्रेडिंग कंपनीचे श्री रोहित भालोटिया मागील ३० वर्षांपासून विदर्भ (गोंदिया, भंडारा, नागपूर, तुमसर, तिरोडा, साकोली, चंद्रपूर, गडचिरोली) आणि संपूर्ण महाराष्ट्रातील राइस मिलना मशीनरी सल्ला, दुरुस्ती मार्गदर्शन आणि स्पेअर पार्ट्स पुरवत आहेत.'
                : 'Based in Gondia—the rice bowl of Maharashtra—Mr. Rohit Bhalotia (Shri Saibaba Trading Company) brings 30 years of rice mill consulting, breakdown troubleshooting, and genuine spare parts support across Vidarbha and Maharashtra.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 text-paddy-green font-bold text-sm">
              <MapPin className="w-4 h-4 text-golden-husk" aria-hidden="true" />
              {areasLabel}
            </span>
            {VIDARBHA_DISTRICTS.map((area) => (
              <span
                key={area}
                className="bg-stone-neutral border border-industrial-border text-charcoal font-mono text-xs font-semibold px-2.5 py-1 rounded-[6px]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group bg-stone-neutral border border-industrial-border rounded-[8px] overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-bold text-charcoal text-lg list-none">
                <span>{item.q}</span>
                <ChevronDown
                  className="w-5 h-5 text-paddy-green flex-shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 pt-2 border-t border-industrial-border/60 text-machine-steel leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
