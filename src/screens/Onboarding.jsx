import { useState } from 'react'
import Logo from '../components/Logo.jsx'
import Mascot from '../components/Mascot.jsx'
import { AVATARS } from '../data/avatars.js'

export default function Onboarding({ onDone }) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])
  const clean = name.trim().slice(0, 16)

  return (
    <div className="onboarding">
      <Logo className="onb-logo" height="auto" />
      <div className="speech">
        <Mascot size={120} />
        <p className="bubble">Não faça descartes incorretos dos seus eletrônicos!</p>
      </div>
      <h1>Olá! Vamos cuidar do planeta?</h1>
      <p className="muted">Escolha um apelido e um avatar para começar.</p>

      <label className="field">
        <span>Seu apelido</span>
        <input
          value={name}
          maxLength={16}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex.: Lia"
          autoComplete="off"
        />
      </label>

      <div className="avatar-grid" role="radiogroup" aria-label="Avatar">
        {AVATARS.map((a) => (
          <button
            key={a}
            role="radio"
            aria-checked={avatar === a}
            className={`avatar-opt ${avatar === a ? 'sel' : ''}`}
            onClick={() => setAvatar(a)}
          >
            {a}
          </button>
        ))}
      </div>

      <button className="btn btn-primary btn-big" disabled={!clean} onClick={() => { onDone(clean, avatar); window.scrollTo(0, 0) }}>
        COMEÇAR
      </button>
    </div>
  )
}
