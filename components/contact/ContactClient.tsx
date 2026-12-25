'use client'
import { useState } from 'react'
import { useLang } from '@/lib/lang'
import { BUSINESS, SOCIAL } from '@/data/business'
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactClient() {
  const { t, lang } = useLang()

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    millName: '',
    location: '',
    helpType: '',
    message: '',
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = lang === 'hi' ? 'नाम जरूरी है' : lang === 'mr' ? 'नाव आवश्यक आहे' : 'Name is required'
    if (!form.mobile.trim() || !/^[0-9+\s]{10,13}$/.test(form.mobile.replace(/\s/g, '')))
      e.mobile = lang === 'hi' ? 'सही मोबाइल नंबर दर्ज करें' : lang === 'mr' ? 'योग्य मोबाइल नंबर टाका' : 'Enter a valid mobile number'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length > 0) { setErrors(v); return }
    setErrors({})
    setStatus('submitting')

    try {
      // Using Web3Forms — replace ACCESS_KEY with actual key from web3forms.com
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '[WEB3FORMS_ACCESS_KEY]',
          subject: `New inquiry from ${form.name} — ${form.helpType || 'General'}`,
          from_name: form.name,
          name: form.name,
          mobile: form.mobile,
          mill_name: form.millName,
          location: form.location,
          help_type: form.helpType,
          message: form.message,
          email: BUSINESS.email,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', mobile: '', millName: '', location: '', helpType: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const whatsappText = encodeURIComponent(
    `Namaste! Mera naam ${form.name || '[Name]'} hai.\nMobile: ${form.mobile || '[Mobile]'}\nMill: ${form.millName || '-'}\nLocation: ${form.location || '-'}\nMujhe help chahiye: ${form.helpType || '-'}\n${form.message}`
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-paddy-green mb-1.5">{t.contact.title}</h1>
        <p className="text-base text-machine-steel">{t.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: direct contact + info */}
        <div>
          {/* Direct contact buttons — always first */}
          <div className="flex flex-col gap-2.5 mb-8">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-call text-base py-3 justify-center shadow-sm"
              aria-label={`Call ${BUSINESS.phone}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              {t.cta.callNow}: {BUSINESS.phone}
            </a>
            <a
              href={SOCIAL.whatsappMessage('inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base py-3 justify-center shadow-sm"
              aria-label="Open WhatsApp"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {t.cta.whatsapp}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="btn-secondary text-base py-3 justify-center"
              aria-label={`Email ${BUSINESS.email}`}
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </div>

          {/* Info */}
          <div className="bg-stone-neutral rounded-[8px] p-5 border border-industrial-border space-y-4 text-sm">
            <div>
              <h2 className="font-bold text-paddy-green text-base mb-1.5 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-golden-husk" aria-hidden="true" />
                {t.contact.address}
              </h2>
              <p className="text-charcoal">{BUSINESS.address}</p>
              {BUSINESS.mapsLink !== '[GOOGLE MAPS LINK]' && (
                <a
                  href={BUSINESS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paddy-green font-semibold hover:underline mt-1 inline-block"
                >
                  Open in Google Maps →
                </a>
              )}
              {/* Embedded Google Map */}
              <div className="mt-3 h-44 bg-rice-white rounded-[6px] overflow-hidden border border-industrial-border">
                <iframe
                  title="Shri Saibaba Trading Company — Gondia Location"
                  src="https://maps.google.com/maps?q=Manohar%20Chowk%2C%20Agrawal%20Complex%2C%20Fulchur%20Tola%20Rd%2C%20Gondia%2C%20Maharashtra%20441601&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <h2 className="font-bold text-paddy-green text-base mb-1 flex items-center gap-2">
                <Clock className="w-4 h-4 text-golden-husk" aria-hidden="true" />
                {t.contact.hours}
              </h2>
              <p className="text-charcoal">{BUSINESS.workingHours}</p>
            </div>

            <div>
              <h2 className="font-bold text-paddy-green text-base mb-2">{t.contact.areasServed}</h2>
              <div className="flex flex-wrap gap-1.5">
                {BUSINESS.areasServed.map((area) => (
                  <span key={area} className="bg-paddy-green/10 text-paddy-green font-mono text-xs font-semibold px-2.5 py-1 rounded-[4px]">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: inquiry form */}
        <div>
          <h2 className="font-bold text-paddy-green text-xl mb-4">Send a Message</h2>

          {status === 'success' ? (
            <div className="flex items-start gap-3 bg-green-50 border border-green-300 rounded-[8px] p-5">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold text-green-800 text-base">{t.contact.form.success}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-green-700 underline mt-1.5 text-sm"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Hidden honeypot */}
              <input type="hidden" name="_honeypot" defaultValue="" className="hidden" aria-hidden="true" />

              <div>
                <label className="form-label" htmlFor="contact-name">
                  {t.contact.form.name} <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`form-input ${errors.name ? 'border-red-500' : ''}`}
                  placeholder={t.contact.form.namePlaceholder}
                  aria-required="true"
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <p id="name-error" className="text-red-600 text-sm mt-1" role="alert">{errors.name}</p>}
              </div>

              <div>
                <label className="form-label" htmlFor="contact-mobile">
                  {t.contact.form.mobile} <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  id="contact-mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className={`form-input ${errors.mobile ? 'border-red-500' : ''}`}
                  placeholder={t.contact.form.mobilePlaceholder}
                  aria-required="true"
                  aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                />
                {errors.mobile && <p id="mobile-error" className="text-red-600 text-sm mt-1" role="alert">{errors.mobile}</p>}
              </div>

              <div>
                <label className="form-label" htmlFor="contact-mill">{t.contact.form.millName}</label>
                <input
                  id="contact-mill"
                  type="text"
                  value={form.millName}
                  onChange={(e) => setForm({ ...form, millName: e.target.value })}
                  className="form-input"
                  placeholder={t.contact.form.millNamePlaceholder}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="contact-location">{t.contact.form.location}</label>
                <input
                  id="contact-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="form-input"
                  placeholder={t.contact.form.locationPlaceholder}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="contact-help">{t.contact.form.helpType}</label>
                <select
                  id="contact-help"
                  value={form.helpType}
                  onChange={(e) => setForm({ ...form, helpType: e.target.value })}
                  className="form-input"
                >
                  <option value="">— Select —</option>
                  {t.contact.form.helpOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label" htmlFor="contact-message">{t.contact.form.message}</label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="form-input h-28 resize-none"
                  placeholder={t.contact.form.messagePlaceholder}
                />
              </div>

              {status === 'error' && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-4" role="alert">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-red-800">
                    {t.contact.form.error} <a href={`tel:${BUSINESS.phoneRaw}`} className="font-bold underline">{BUSINESS.phone}</a>
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-secondary w-full justify-center text-base py-3"
                  aria-busy={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending…' : t.contact.form.submit}
                </button>

                <span className="text-center text-xs text-machine-steel font-semibold uppercase tracking-wide">— {t.contact.form.orWhatsapp} —</span>

                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center text-base py-3"
                  aria-label="Send inquiry via WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  {t.cta.sendOnWhatsapp}
                </a>
              </div>

              <p className="text-xs text-machine-steel mt-2">{t.contact.form.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

