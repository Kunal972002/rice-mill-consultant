'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/lib/lang'
import { Phone, MessageCircle } from 'lucide-react'
import { BUSINESS, SOCIAL } from '@/data/business'

export default function Header() {
  const { t, lang, setLang } = useLang()
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/products', label: t.nav.products },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="bg-paddy-green shadow-lg sticky top-0 z-40">
      {/* Top bar: lang switch + contact */}
      <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between gap-2 border-b border-white/10">
        {/* Language Switcher */}
        <div className="flex items-center gap-1" role="group" aria-label="Language">
          {(['en', 'hi', 'mr'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`lang-btn ${lang === l ? 'active' : ''}`}
              aria-pressed={lang === l}
              aria-label={`Switch to ${t.lang[l]}`}
            >
              {t.lang[l]}
            </button>
          ))}
        </div>

        {/* Quick contact */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="flex items-center gap-1.5 text-warm-husk font-bold text-sm hover:text-white transition-colors"
            aria-label={`Call ${BUSINESS.phone}`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{BUSINESS.phone}</span>
            <span className="sm:hidden">{t.cta.callNow}</span>
          </a>
          <a
            href={SOCIAL.whatsappMessage('rice mill help')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-green-300 font-bold text-sm hover:text-white transition-colors"
            aria-label="Open WhatsApp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Logo / Business name */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="Home">
          <div className="bg-white rounded-[6px] px-2 py-1 flex items-center justify-center flex-shrink-0 shadow-sm">
            <img
              src={BUSINESS.logoFile || '/images/logo.png'}
              alt={`${BUSINESS.name} logo`}
              className="h-8 w-auto object-contain"
            />
          </div>
          <div>
            <div className="text-white font-bold text-base sm:text-lg leading-tight group-hover:text-warm-husk transition-colors">
              {BUSINESS.name === '[BUSINESS NAME]' ? 'Rice Mill Consultant' : BUSINESS.name}
            </div>
            <div className="text-warm-husk text-xs font-semibold leading-tight">
              {BUSINESS.consultantName === '[CONSULTANT NAME]'
                ? '[CONSULTANT NAME]'
                : BUSINESS.consultantName}
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-[6px] font-semibold text-base transition-colors duration-150 ${
                  isActive
                    ? 'bg-golden-husk text-white'
                    : 'text-white hover:bg-white/10'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

