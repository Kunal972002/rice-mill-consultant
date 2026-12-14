export default function MillLogo({
  className = 'w-10 h-10',
  variant = 'light',
}: {
  className?: string
  variant?: 'light' | 'dark'
}) {
  const secondaryStroke = variant === 'dark' ? '#143628' : '#FFFFFF'
  const accentColor = variant === 'dark' ? '#D97706' : '#F59E0B'

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rounded badge background */}
      <rect
        width="48"
        height="48"
        rx="6"
        fill={accentColor}
        fillOpacity="0.14"
        stroke={accentColor}
        strokeWidth="2"
      />
      {/* Rice mill building / silo roof & body */}
      <path
        d="M10 37V20L17 13L24 20V37H10Z"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill={accentColor}
        fillOpacity="0.18"
      />
      {/* Tall grain silo / elevator tower */}
      <path
        d="M24 37V12C24 10.3431 25.3431 9 27 9H33C34.6569 9 36 10.3431 36 12V37H24Z"
        stroke={secondaryStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Industrial gear / roller circle inside mill */}
      <circle cx="17" cy="28" r="3.5" stroke={secondaryStroke} strokeWidth="2" />
      <circle cx="30" cy="18" r="2.2" fill={accentColor} />
      {/* Ground line */}
      <line
        x1="7"
        y1="37"
        x2="41"
        y2="37"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
