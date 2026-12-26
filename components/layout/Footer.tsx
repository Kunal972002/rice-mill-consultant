'use client'
import Link from 'next/link'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-mill-charcoal text-white mt-16 border-t border-industrial-border/20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white rounded-[6px] px-2 py-1 flex items-center justify-center flex-shrink-0">
              <img
                src={BUSINESS.logoFile || '/images/logo.png'}
                alt={`${BUSINESS.name} logo`}
                className="h-8 w-auto object-contain"
              />
            </div>
            <span className="font-bold text-xl">{BUSINESS.name}</span>
          </div>
          <p className="text-white/80 mb-4">{t.footer.tagline}</p>
          <div className="flex flex-col gap-2">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="flex items-center gap-2 text-golden-husk font-bold hover:text-white transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              {BUSINESS.phone}
            </a>
            <a
              href={SOCIAL.whatsappMessage('inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-300 font-bold hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-golden-husk font-bold text-lg mb-4">{t.footer.links}</h3>
          <ul className="flex flex-col gap-2">
            {[
              { href: '/', label: t.nav.home },
              { href: '/products', label: t.nav.products },
              { href: '/about', label: t.nav.about },
              { href: '/contact', label: t.nav.contact },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/80 hover:text-golden-husk transition-colors font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-golden-husk font-bold text-lg mb-4">{t.footer.contact}</h3>
          <div className="flex flex-col gap-3 text-white/80">
            <div className="flex items-start gap-2">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-golden-husk" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-golden-husk" aria-hidden="true" />
              <span>{BUSINESS.workingHours}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {BUSINESS.areasServed.map((area) => (
                <span
                  key={area}
                  className="bg-white/10 text-white text-sm px-2 py-0.5 rounded-full"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-white/60">
          <p>{t.footer.copyright.replace('[YEAR]', String(year))}</p>
          <p className="text-center md:text-right max-w-lg">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}

