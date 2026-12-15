import Logo from './Logo.jsx'

export default function TopBar({ points }) {
  return (
    <header className="top-bar">
      <Logo size={22} />
      <div className="points-pill" aria-label={`${points} pontos`}>⭐ {points}</div>
    </header>
  )
}
