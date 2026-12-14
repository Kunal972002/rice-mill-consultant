'use client'
import { useState } from 'react'
import { useLang } from '@/lib/lang'
import { MACHINES, SPARE_PARTS, type Product } from '@/data/products'
import { SOCIAL, BUSINESS } from '@/data/business'
import { X, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react'

type Tab = 'machines' | 'spare-parts'

const MACHINE_CATEGORIES = [
  { id: 'all', en: 'All', hi: 'सभी', mr: 'सर्व' },
  { id: 'cleaning', en: 'Cleaning', hi: 'सफाई', mr: 'स्वच्छता' },
  { id: 'shelling', en: 'Shelling & Separation', hi: 'शेलिंग और पृथक्करण', mr: 'शेलिंग व पृथक्करण' },
  { id: 'whitening', en: 'Whitening & Polishing', hi: 'व्हाइटनिंग और पॉलिशिंग', mr: 'व्हाइटनिंग व पॉलिशिंग' },
  { id: 'grading', en: 'Grading & Sorting', hi: 'ग्रेडिंग और सॉर्टिंग', mr: 'ग्रेडिंग व सॉर्टिंग' },
  { id: 'handling', en: 'Material Handling', hi: 'सामग्री हैंडलिंग', mr: 'मटेरियल हॅण्डलिंग' },
]
const PARTS_CATEGORIES = [
  { id: 'all', en: 'All', hi: 'सभी', mr: 'सर्व' },
  { id: 'rubber-rolls', en: 'Rubber Rolls', hi: 'रबर रोल', mr: 'रबर रोल' },
  { id: 'emery', en: 'Emery & Screens', hi: 'एमरी और स्क्रीन', mr: 'एमरी व स्क्रीन' },
  { id: 'sieves', en: 'Sieves', hi: 'चलनी', mr: 'चाळणी' },
  { id: 'belts', en: 'Belts & Pulleys', hi: 'बेल्ट और पुली', mr: 'बेल्ट व पुली' },
  { id: 'bearings', en: 'Bearings', hi: 'बेयरिंग', mr: 'बेअरिंग' },
  { id: 'elevator-parts', en: 'Elevator Parts', hi: 'एलिवेटर पार्ट', mr: 'एलिव्हेटर पार्ट' },
  { id: 'motors', en: 'Motors & Blowers', hi: 'मोटर और ब्लोअर', mr: 'मोटर व ब्लोअर' },
]

export default function ProductsClient() {
  const { t, lang } = useLang()
  const [tab, setTab] = useState<Tab>('machines')
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState<Product | null>(null)
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null)

  const products = tab === 'machines' ? MACHINES : SPARE_PARTS
  const categories = tab === 'machines' ? MACHINE_CATEGORIES : PARTS_CATEGORIES

  const filtered = category === 'all'
    ? products
    : products.filter((p) => p.category === category)

  const getName = (p: Product) => lang === 'hi' ? p.nameHi : lang === 'mr' ? p.nameMr : p.name
  const getOneLiner = (p: Product) => lang === 'hi' ? p.oneLinerHi : lang === 'mr' ? p.oneLinerMr : p.oneLiner
  const getCategoryLabel = (c: typeof MACHINE_CATEGORIES[0]) =>
    lang === 'hi' ? c.hi : lang === 'mr' ? c.mr : c.en

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-8" role="tablist">
        {(['machines', 'spare-parts'] as Tab[]).map((tabId) => (
          <button
            key={tabId}
            role="tab"
            aria-selected={tab === tabId}
            onClick={() => { setTab(tabId); setCategory('all') }}
            className={`flex-1 md:flex-none py-3 px-6 rounded-lg font-bold text-lg transition-all ${
              tab === tabId
                ? 'bg-paddy-green text-white shadow-md'
                : 'bg-white border-2 border-paddy-green text-paddy-green hover:bg-paddy-green/5'
            }`}
          >
            {tabId === 'machines' ? t.products.machines : t.products.spareParts}
          </button>
        ))}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            aria-pressed={category === cat.id}
            className={`px-4 py-2 rounded-full font-semibold text-base transition-all ${
              category === cat.id
                ? 'bg-golden-husk text-charcoal shadow'
                : 'bg-white border border-gray-200 text-charcoal hover:border-paddy-green'
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {filtered.map((product) => (
          <div key={product.id} className="product-card">
            {/* FHD Photo */}
            <button
              onClick={() => setSelected(product)}
              className="w-full h-36 bg-stone-neutral overflow-hidden border-b border-industrial-border cursor-pointer block"
              aria-label={`View details for ${getName(product)}`}
            >
              <img
                src={product.photo}
                alt={getName(product)}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </button>

            <div className="p-4">
              <button
                onClick={() => setSelected(product)}
                className="w-full text-left"
              >
                <h3 className="font-bold text-paddy-green text-lg mb-1 hover:underline">
                  {getName(product)}
                </h3>
              </button>
              <p className="text-charcoal text-sm mb-3 leading-relaxed">{getOneLiner(product)}</p>

              {product.capacity && (
                <p className="text-xs text-machine-steel mb-3">
                  <strong>Capacity:</strong> {product.capacity}
                </p>
              )}

              <button
                onClick={() => setInquiryProduct(product)}
                className="btn-whatsapp w-full justify-center text-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {t.cta.sendInquiry}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Help box */}
      <div className="bg-paddy-green/5 border-2 border-paddy-green/20 rounded-2xl p-6 text-center max-w-2xl mx-auto mb-4">
        <p className="font-bold text-paddy-green text-xl mb-3">{t.products.helpBox}</p>
        <a
          href={SOCIAL.whatsappMessage('spare part photo')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp inline-flex"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          {t.cta.whatsapp}
        </a>
      </div>

      {/* Product detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={getName(selected)}
        >
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} aria-hidden="true" />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 z-10">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="h-52 bg-stone-neutral rounded-[8px] overflow-hidden border border-industrial-border mb-4">
                <img
                  src={selected.photo}
                  alt={getName(selected)}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-paddy-green font-bold text-2xl mb-2">{getName(selected)}</h3>
              <p className="text-charcoal leading-relaxed">{selected.description}</p>
            </div>

            {selected.capacity && (
              <p className="bg-paddy-green/5 rounded-lg px-4 py-2 font-semibold text-paddy-green mb-4">
                Capacity: {selected.capacity}
              </p>
            )}

            <div className="mb-6">
              <h4 className="font-bold text-charcoal mb-3">Key Points</h4>
              <ul className="space-y-2">
                {selected.keyPoints.map((kp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-golden-husk font-bold">✓</span>
                    <span className="text-charcoal">{kp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => { setInquiryProduct(selected); setSelected(null) }}
                className="btn-whatsapp w-full justify-center"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {t.cta.sendInquiry}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry modal */}
      {inquiryProduct && (
        <InquiryModal
          product={inquiryProduct}
          onClose={() => setInquiryProduct(null)}
          getName={getName}
        />
      )}
    </div>
  )
}

function InquiryModal({
  product, onClose, getName,
}: {
  product: Product
  onClose: () => void
  getName: (p: Product) => string
}) {
  const { t } = useLang()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [message, setMessage] = useState('')

  const whatsappText = encodeURIComponent(
    `Namaste! I need inquiry about: ${getName(product)}\nName: ${name}\nMobile: ${mobile}\nMessage: ${message}`
  )

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 z-10">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-gray-100" aria-label="Close">
          <X className="w-5 h-5" />
        </button>
        <h3 className="font-bold text-paddy-green text-xl mb-1">{t.products.inquiryForm.title}</h3>
        <p className="text-machine-steel mb-4 text-base">{getName(product)}</p>

        <div className="space-y-3 mb-4">
          <div>
            <label className="form-label">{t.contact.form.name} *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder={t.products.inquiryForm.namePlaceholder}
              required
            />
          </div>
          <div>
            <label className="form-label">{t.contact.form.mobile} *</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="form-input"
              placeholder={t.products.inquiryForm.mobilePlaceholder}
              required
            />
          </div>
          <div>
            <label className="form-label">{t.contact.form.message}</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="form-input h-24 resize-none"
              placeholder={t.products.inquiryForm.messagePlaceholder}
            />
          </div>
        </div>

        <a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp w-full justify-center"
          aria-label="Send inquiry via WhatsApp"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          {t.cta.sendOnWhatsapp}
        </a>

        <p className="text-xs text-machine-steel text-center mt-3">
          {t.contact.form.privacy}
        </p>
      </div>
    </div>
  )
}

