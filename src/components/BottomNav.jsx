const ITEMS = [
  { id: 'home', label: 'Início', icon: '🏠' },
  { id: 'play', label: 'Jogar', icon: '🎮' },
  { id: 'learn', label: 'Aprender', icon: '💡' },
  { id: 'ranking', label: 'Ranking', icon: '🏆' },
  { id: 'profile', label: 'Perfil', icon: '👤' },
]

export default function BottomNav({ current, onChange }) {
  return (
    <nav className="bottom-nav">
      {ITEMS.map((it) => (
        <button
          key={it.id}
          className={current === it.id ? 'active' : ''}
          onClick={() => onChange(it.id)}
          aria-current={current === it.id ? 'page' : undefined}
        >
          <span className="nav-icon">{it.icon}</span>
          <span>{it.label}</span>
        </button>
      ))}
    </nav>
  )
}
