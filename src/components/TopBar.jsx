import Logo from './Logo.jsx'

export default function TopBar({ points, showLogo = true }) {
  return (
    <header className="top-bar">
      {showLogo ? <Logo height={30} /> : <span />}
      <div className="points-pill" aria-label={`${points} pontos`}>⭐ {points}</div>
    </header>
  )
}
