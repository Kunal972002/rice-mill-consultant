'use client'
import { useEffect, useState } from 'react'
import { useLang } from '@/lib/lang'
import { PROBLEMS, type Problem } from '@/data/problems'
import { SOCIAL, BUSINESS } from '@/data/business'
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  AlertTriangle,
  X,
  Wheat,
  TrendingDown,
  ShieldAlert,
  RefreshCw,
  Thermometer,
  Gem,
  Zap,
  Activity,
  type LucideIcon,
} from 'lucide-react'

const PROBLEM_ICONS: Record<string, LucideIcon> = {
  'broken-rice': Wheat,
  'low-yield': TrendingDown,
  'paddy-in-rice': ShieldAlert,
  'rubber-rolls-wearing': RefreshCw,
  'polisher-heating': Thermometer,
  'stones-in-rice': Gem,
  'motor-tripping': Zap,
  'vibration-noise': Activity,
}

export default function ProblemSection() {
  const { t, lang } = useLang()
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)

  // Close on Escape key & lock background scroll on mobile when dialog is open
  useEffect(() => {
    if (!selectedProblem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProblem(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProblem])

  const getTitle = (p: Problem) =>
    lang === 'hi' ? p.titleHi : lang === 'mr' ? p.titleMr : p.title
  const getReasons = (p: Problem) =>
    lang === 'hi' ? p.possibleReasonsHi : lang === 'mr' ? p.possibleReasonsMr : p.possibleReasons
  const getChecks = (p: Problem) =>
    lang === 'hi' ? p.whatToCheckFirstHi : lang === 'mr' ? p.whatToCheckFirstMr : p.whatToCheckFirst

  const tapHint =
    lang === 'hi' ? 'समाधान देखें' : lang === 'mr' ? 'उपाय पहा' : 'See causes & checks'

  const SelectedIcon = selectedProblem
    ? PROBLEM_ICONS[selectedProblem.id] || AlertTriangle
    : AlertTriangle

  return (
    <section className="section bg-rice-white" aria-label="Common mill problems">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title">{t.problems.title}</h2>
          <p className="section-subtitle max-w-2xl mx-auto">{t.problems.subtitle}</p>
        </div>

        {/* Modern industrial cards — crisp icons, numbered badges, clean hover/tap states */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROBLEMS.map((problem, index) => {
            const title = getTitle(problem)
            const Icon = PROBLEM_ICONS[problem.id] || AlertTriangle
            const numLabel = String(index + 1).padStart(2, '0')

            return (
              <button
                key={problem.id}
                type="button"
                onClick={() => setSelectedProblem(problem)}
                className="group relative w-full text-left bg-white hover:bg-stone-neutral/60 active:scale-[0.99] border border-industrial-border hover:border-golden-husk rounded-[8px] p-4 flex flex-col justify-between gap-3 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer overflow-hidden"
                aria-haspopup="dialog"
              >
                {/* Top accent bar */}
                <span
                  className="absolute top-0 left-0 right-0 h-1 bg-paddy-green group-hover:bg-golden-husk transition-colors duration-200"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-2 pt-0.5">
                  {/* Icon badge */}
                  <div className="w-10 h-10 rounded-[6px] bg-paddy-green text-warm-husk group-hover:bg-golden-husk group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors duration-200 shadow-sm">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <span className="font-mono text-xs font-semibold text-machine-steel bg-stone-neutral border border-industrial-border px-2 py-0.5 rounded-[4px]">
                    #{numLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-charcoal group-hover:text-paddy-green font-bold text-base leading-snug transition-colors">
                    {title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-industrial-border/70">
                  <span className="text-xs font-semibold text-paddy-green group-hover:text-golden-husk-dark transition-colors">
                    {tapHint}
                  </span>
                  <span className="w-7 h-7 rounded-[6px] bg-stone-neutral group-hover:bg-paddy-green text-paddy-green group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Floating Dialog / Mobile Bottom-Sheet */}
      {selectedProblem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="problem-dialog-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
            onClick={() => setSelectedProblem(null)}
            aria-hidden="true"
          />

          {/* Floating Box */}
          <div className="relative z-10 w-full sm:max-w-xl bg-rice-white border-t-4 sm:border-2 border-golden-husk rounded-t-[14px] sm:rounded-[8px] shadow-2xl max-h-[88vh] flex flex-col animate-slide-up">
            {/* Dialog Header with Cross Button */}
            <div className="flex items-center justify-between gap-3 p-4 sm:p-5 bg-paddy-green text-white rounded-t-[10px] sm:rounded-t-[6px]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[6px] bg-warm-husk/20 border border-warm-husk/50 text-warm-husk flex items-center justify-center flex-shrink-0">
                  <SelectedIcon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3
                  id="problem-dialog-title"
                  className="text-white font-bold text-xl leading-snug"
                >
                  {getTitle(selectedProblem)}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProblem(null)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[6px] bg-white/15 hover:bg-white/25 text-white flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer"
                aria-label={t.diagram.close}
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
              {/* Safety note */}
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-300 rounded-[6px] p-3.5">
                <AlertTriangle
                  className="w-5 h-5 text-golden-husk flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-charcoal text-sm sm:text-base font-semibold leading-snug">
                  {selectedProblem.safetyNote}
                </p>
              </div>

              {/* Possible reasons */}
              <div>
                <h4 className="font-bold text-paddy-green text-lg mb-2">
                  {t.problems.possibleReasons}
                </h4>
                <ul className="space-y-2">
                  {getReasons(selectedProblem).map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-charcoal text-base">
                      <span className="text-golden-husk font-bold mt-0.5 flex-shrink-0">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What to check first */}
              <div>
                <h4 className="font-bold text-paddy-green text-lg mb-2">
                  {t.problems.whatToCheck}
                </h4>
                <ol className="space-y-2">
                  {getChecks(selectedProblem).map((c, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-charcoal text-base">
                      <span className="font-mono font-bold text-paddy-green bg-stone-neutral border border-industrial-border rounded-[4px] w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm mt-0.5">
                        {i + 1}
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="draft-notice">
                DRAFT: Content to be reviewed and approved by consultant
              </p>
            </div>

            {/* Sticky Mobile-Friendly Action Footer */}
            <div className="p-4 sm:p-5 bg-stone-neutral border-t border-industrial-border flex flex-col sm:flex-row gap-2.5">
              <a
                href={SOCIAL.whatsappMessage(`${getTitle(selectedProblem)} problem in my mill`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-1 justify-center text-base"
                aria-label={`Talk to ${BUSINESS.consultantName} on WhatsApp about ${getTitle(selectedProblem)}`}
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {t.problems.talkToUs} (WhatsApp)
              </a>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-call sm:w-auto justify-center text-base"
                aria-label={`Call ${BUSINESS.phone}`}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                {t.cta.callNow}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
