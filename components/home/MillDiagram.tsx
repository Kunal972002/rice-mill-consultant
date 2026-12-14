'use client'
import { useState, useEffect, useRef } from 'react'
import { useLang } from '@/lib/lang'
import { MILL_MACHINES } from '@/data/millMachines'
import { SOCIAL } from '@/data/business'
import { X, MessageCircle, Pause, Play } from 'lucide-react'

export default function MillDiagram() {
  const { t, lang } = useLang()
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const selected = MILL_MACHINES.find((m) => m.id === selectedMachine)

  const getName = (m: typeof MILL_MACHINES[0]) =>
    lang === 'hi' ? m.nameHi : lang === 'mr' ? m.nameMr : m.name

  const getWhatItDoes = (m: typeof MILL_MACHINES[0]) =>
    lang === 'hi' ? m.whatItDoesHi : lang === 'mr' ? m.whatItDoesMr : m.whatItDoes

  const getProblems = (m: typeof MILL_MACHINES[0]) =>
    lang === 'hi' ? m.commonProblemsHi : lang === 'mr' ? m.commonProblemsMr : m.commonProblems

  const animated = isPlaying && !reducedMotion

  return (
    <section className="section bg-machine-steel/5" aria-label="Mill diagram">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">{t.diagram.title}</h2>
          <p className="section-subtitle">{t.diagram.subtitle}</p>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-2 btn-secondary text-base"
            aria-label={isPlaying ? t.diagram.pause : t.diagram.play}
          >
            {isPlaying ? (
              <><Pause className="w-5 h-5" aria-hidden="true" />{t.diagram.pause}</>
            ) : (
              <><Play className="w-5 h-5" aria-hidden="true" />{t.diagram.play}</>
            )}
          </button>
          {reducedMotion && (
            <p className="text-sm text-machine-steel mt-2">
              Animations paused (reduced motion preference active)
            </p>
          )}
        </div>

        {/* Desktop: horizontal SVG flow */}
        <div className="hidden md:block">
          <DesktopDiagram
            machines={MILL_MACHINES}
            animated={animated}
            onSelect={setSelectedMachine}
            selected={selectedMachine}
            getName={getName}
          />
        </div>

        {/* Mobile: vertical step list */}
        <div className="md:hidden">
          <MobileDiagram
            machines={MILL_MACHINES}
            animated={animated}
            onSelect={setSelectedMachine}
            selected={selectedMachine}
            getName={getName}
          />
        </div>

        {/* Detail panel */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={getName(selected)}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setSelectedMachine(null)}
              aria-hidden="true"
            />
            {/* Panel */}
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 z-10">
              <button
                onClick={() => setSelectedMachine(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200"
                aria-label={t.diagram.close}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="bg-paddy-green text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {selected.number}
                </span>
                <h3 className="text-paddy-green font-bold text-xl">{getName(selected)}</h3>
              </div>

              <section className="mb-4">
                <h4 className="font-bold text-charcoal mb-1">{t.diagram.whatItDoes}</h4>
                <p className="text-charcoal leading-relaxed">{getWhatItDoes(selected)}</p>
              </section>

              <section className="mb-4">
                <h4 className="font-bold text-charcoal mb-2">{t.diagram.commonProblems}</h4>
                <ul className="space-y-1">
                  {getProblems(selected).map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-charcoal">
                      <span className="text-golden-husk font-bold mt-0.5">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-6">
                <h4 className="font-bold text-charcoal mb-2">{t.diagram.spareParts}</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.spareParts.map((part, i) => (
                    <span
                      key={i}
                      className="bg-rice-white border border-paddy-green/20 text-charcoal text-sm px-3 py-1 rounded-full"
                    >
                      {part}
                    </span>
                  ))}
                </div>
              </section>

              <a
                href={SOCIAL.whatsappMessage(selected.whatsappSubject)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center"
                aria-label={`Ask about ${getName(selected)} on WhatsApp`}
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {t.cta.askAboutMachine}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---- Desktop diagram ---- */
function DesktopDiagram({
  machines, animated, onSelect, selected, getName,
}: {
  machines: typeof MILL_MACHINES
  animated: boolean
  onSelect: (id: string) => void
  selected: string | null
  getName: (m: typeof MILL_MACHINES[0]) => string
}) {
  // Visual groups for the horizontal flow
  const colors = [
    '#2d6a4f', '#40916c', '#52b788', '#74c69d', // greens
    '#1F4D36', '#264653', '#2a9d8f', '#e9c46a', '#f4a261',
    '#3E5566', '#1E1E1E',
  ]

  return (
    <div className="overflow-x-auto pb-4">
      <svg
        viewBox="0 0 1200 240"
        className="w-full min-w-[800px]"
        role="img"
        aria-label="Rice milling line diagram"
        style={{ minHeight: 200 }}
      >
        {/* Flow arrows between machines */}
        {machines.map((m, i) => {
          if (i === machines.length - 1) return null
          const x1 = 50 + i * 110 + 80
          const x2 = 50 + (i + 1) * 110
          return (
            <g key={`arrow-${i}`}>
              <line x1={x1} y1={120} x2={x2} y2={120} stroke="#E3A92F" strokeWidth={2} strokeDasharray="4 2" />
              <polygon points={`${x2},116 ${x2+8},120 ${x2},124`} fill="#E3A92F" />
            </g>
          )
        })}

        {/* Machine boxes */}
        {machines.map((m, i) => {
          const x = 50 + i * 110
          const isSelected = selected === m.id
          const color = colors[i % colors.length]

          return (
            <g
              key={m.id}
              transform={`translate(${x}, 60)`}
              onClick={() => onSelect(m.id)}
              onKeyDown={(e) => e.key === 'Enter' && onSelect(m.id)}
              tabIndex={0}
              role="button"
              aria-label={`Machine ${m.number}: ${getName(m)}`}
              style={{ cursor: 'pointer' }}
            >
              {/* Machine body */}
              <rect
                width={90}
                height={80}
                rx={8}
                fill={color}
                stroke={isSelected ? '#E3A92F' : 'transparent'}
                strokeWidth={3}
                opacity={0.9}
              />

              {/* Number badge */}
              <circle cx={45} cy={12} r={12} fill="#E3A92F" />
              <text
                x={45}
                y={17}
                textAnchor="middle"
                fill="#1E1E1E"
                fontSize={11}
                fontWeight="bold"
              >
                {m.number}
              </text>

              {/* Machine icon (simplified) */}
              <MachineIcon id={m.id} x={35} y={28} animated={animated} />

              {/* Label */}
              <text
                x={45}
                y={95}
                textAnchor="middle"
                fill="#1E1E1E"
                fontSize={9}
                fontWeight="600"
                className="select-none"
              >
                {getName(m).split(' ').slice(0, 2).join(' ')}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* Simple machine icons as SVG shapes */
function MachineIcon({ id, x, y, animated }: { id: string; x: number; y: number; animated: boolean }) {
  const animClass = animated ? '' : ''
  switch (id) {
    case 'elevator':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x={5} y={0} width={8} height={28} rx={2} fill="rgba(255,255,255,0.3)" />
          <rect x={8} y={0} width={2} height={28} fill="rgba(255,255,255,0.1)" />
          {/* Buckets */}
          <rect x={4} y={2} width={5} height={3} rx={1} fill="#E3A92F" className={animated ? 'anim-elevator' : ''} style={{ transformOrigin: '6px 10px' }} />
          <rect x={4} y={12} width={5} height={3} rx={1} fill="#E3A92F" />
        </g>
      )
    case 'sheller':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx={8} cy={12} r={8} fill="rgba(255,255,255,0.3)" className={animated ? 'anim-rotate-cw' : ''} />
          <circle cx={22} cy={12} r={8} fill="rgba(255,255,255,0.3)" className={animated ? 'anim-rotate-ccw' : ''} />
        </g>
      )
    case 'whitener':
    case 'polisher':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x={4} y={2} width={12} height={22} rx={4} fill="rgba(255,255,255,0.3)" />
          <circle cx={10} cy={13} r={5} fill="rgba(255,255,255,0.4)" className={animated ? 'anim-rotate-cw-fast' : ''} />
        </g>
      )
    case 'grader':
    case 'pre-cleaner':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x={2} y={5} width={16} height={18} rx={3} fill="rgba(255,255,255,0.3)" className={animated ? 'anim-vibrate' : ''} />
          <line x1={4} y1={10} x2={16} y2={10} stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
          <line x1={4} y1={15} x2={16} y2={15} stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
        </g>
      )
    default:
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x={4} y={4} width={16} height={18} rx={3} fill="rgba(255,255,255,0.3)" />
        </g>
      )
  }
}

/* ---- Mobile diagram ---- */
function MobileDiagram({
  machines, animated, onSelect, selected, getName,
}: {
  machines: typeof MILL_MACHINES
  animated: boolean
  onSelect: (id: string) => void
  selected: string | null
  getName: (m: typeof MILL_MACHINES[0]) => string
}) {
  return (
    <div className="flex flex-col items-center gap-0">
      {machines.map((m, i) => (
        <div key={m.id} className="flex flex-col items-center w-full max-w-sm">
          <button
            onClick={() => onSelect(m.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              selected === m.id
                ? 'border-golden-husk bg-paddy-green text-white shadow-lg'
                : 'border-gray-200 bg-white hover:border-paddy-green'
            }`}
            aria-expanded={selected === m.id}
          >
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0"
              style={{ background: '#1F4D36', color: '#E3A92F' }}
            >
              {m.number}
            </span>
            <span className="font-bold text-left">{getName(m)}</span>
            <span className="ml-auto text-golden-husk text-xl" aria-hidden="true">›</span>
          </button>
          {/* Arrow */}
          {i < machines.length - 1 && (
            <div className="flex flex-col items-center py-1" aria-hidden="true">
              <div
                className="w-0.5 h-5 bg-paddy-green/30"
                style={animated ? { animation: 'conveyorMove 1s linear infinite' } : {}}
              />
              <span className="text-paddy-green text-sm">↓</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

