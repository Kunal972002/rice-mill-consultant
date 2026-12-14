'use client'
import { useLang } from '@/lib/lang'
import { MACHINES } from '@/data/products'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SOCIAL } from '@/data/business'

export default function FeaturedProducts() {
  const { t, lang } = useLang()
  const featured = MACHINES.slice(0, 6)

  return (
    <section className="section" aria-label="Featured products">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">{t.products.title}</h2>
          <p className="section-subtitle">{t.products.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featured.map((product) => {
            const name = lang === 'hi' ? product.nameHi : lang === 'mr' ? product.nameMr : product.name
            const oneLiner = lang === 'hi' ? product.oneLinerHi : lang === 'mr' ? product.oneLinerMr : product.oneLiner

            return (
              <div key={product.id} className="product-card bg-white">
                {/* FHD Photo */}
                <div className="h-36 bg-stone-neutral overflow-hidden border-b border-industrial-border">
                  <img
                    src={product.photo}
                    alt={name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-paddy-green text-lg mb-1 leading-tight">{name}</h3>
                  <p className="text-charcoal text-sm mb-3 leading-relaxed">{oneLiner}</p>

                  {product.capacity && (
                    <p className="text-xs text-machine-steel mb-3">
                      <strong>Capacity:</strong> {product.capacity}
                    </p>
                  )}

                  <a
                    href={SOCIAL.whatsappMessage(`${name} inquiry`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full justify-center text-sm"
                    aria-label={`Send inquiry about ${name}`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {t.cta.sendInquiry}
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/products" className="btn-secondary text-base px-6 py-3 inline-flex">
            {t.cta.seeAllProducts}
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

