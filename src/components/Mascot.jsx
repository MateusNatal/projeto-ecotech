// Mascote EcoTech simplificado (celular simpático), usado nas reações.
export default function Mascot({ mood = 'happy', size = 96 }) {
  const mouth = {
    happy: <path d="M40 64 Q50 74 60 64" stroke="#073D2D" strokeWidth="3.5" fill="#e98a7c" strokeLinecap="round" />,
    cheer: <path d="M38 62 Q50 80 62 62 Z" stroke="#073D2D" strokeWidth="3" fill="#e98a7c" strokeLinejoin="round" />,
    think: <path d="M42 67 Q50 64 58 67" stroke="#073D2D" strokeWidth="3.5" fill="none" strokeLinecap="round" />,
  }[mood]
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" className={`mascot mascot-${mood}`} aria-hidden="true">
      <ellipse cx="50" cy="115" rx="30" ry="4" fill="rgba(0,0,0,.18)" />
      {/* braços */}
      <path d="M18 62 Q6 70 12 84" stroke="#2c3b33" strokeWidth="6" fill="none" strokeLinecap="round" />
      {mood === 'cheer' ? (
        <path d="M82 58 Q96 44 92 28" stroke="#2c3b33" strokeWidth="6" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M82 62 Q94 70 88 84" stroke="#2c3b33" strokeWidth="6" fill="none" strokeLinecap="round" />
      )}
      {/* pernas */}
      <path d="M38 100 L38 112 M62 100 L62 112" stroke="#2c3b33" strokeWidth="6" strokeLinecap="round" />
      {/* corpo */}
      <rect x="16" y="8" width="68" height="96" rx="14" fill="#2c3b33" stroke="#073D2D" strokeWidth="3" />
      <rect x="23" y="18" width="54" height="76" rx="9" fill="#a8dca0" />
      <rect x="40" y="11" width="20" height="3" rx="1.5" fill="#073D2D" />
      {/* olhos */}
      {mood === 'think' ? (
        <>
          <circle cx="40" cy="48" r="4.5" fill="#073D2D" />
          <circle cx="60" cy="48" r="4.5" fill="#073D2D" />
          <path d="M34 38 L45 40 M55 40 L66 38" stroke="#073D2D" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="40" cy="48" rx="4.5" ry="6" fill="#073D2D" />
          <ellipse cx="60" cy="48" rx="4.5" ry="6" fill="#073D2D" />
          <path d="M35 37 Q40 34 45 37 M55 37 Q60 34 65 37" stroke="#073D2D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {mouth}
    </svg>
  )
}
