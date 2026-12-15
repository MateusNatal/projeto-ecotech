// Logotipo EcoTech: ícone de circuito + nome
export default function Logo({ size = 28 }) {
  return (
    <div className="logo" style={{ fontSize: size }}>
      <svg width={size * 1.15} height={size * 1.15} viewBox="0 0 48 48" aria-hidden="true">
        <rect x="3" y="3" width="42" height="42" rx="11" fill="#2fa36b" stroke="#0b4f33" strokeWidth="3.5" />
        <path d="M24 4 V44" stroke="#0b4f33" strokeWidth="3" />
        <path d="M14 14 V22 L20 28 V36" stroke="#0b4f33" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M33 14 L33 18 L28 23" stroke="#0b4f33" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="14" cy="13" r="3.2" fill="#2fa36b" stroke="#0b4f33" strokeWidth="2.6" />
        <circle cx="20" cy="37" r="3.2" fill="#2fa36b" stroke="#0b4f33" strokeWidth="2.6" />
        <circle cx="34" cy="13" r="3.2" fill="#2fa36b" stroke="#0b4f33" strokeWidth="2.6" />
      </svg>
      <span>EcoTech</span>
    </div>
  )
}
