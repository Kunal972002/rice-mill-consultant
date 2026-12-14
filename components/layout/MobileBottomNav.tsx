'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/lib/lang'
import { Home, Package, User, Phone } from 'lucide-react'

export default function MobileBottomNav() {
  const { t } = useLang()
  const pathname = usePathname()

  const items = [
    { href: '/', label: t.nav.home, Icon: Home },
    { href: '/products', label: t.nav.products, Icon: Package },
    { href: '/about', label: t.nav.about, Icon: User },
    { href: '/contact', label: t.nav.contact, Icon: Phone },
  ]

  return (
    <nav
      className="bottom-nav md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex h-full">
        {items.map(({ href, label, Icon }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 ${
                isActive ? 'text-golden-husk' : 'text-white hover:text-golden-husk/80'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-semibold">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

