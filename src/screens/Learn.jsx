import { useState } from 'react'
import { FACTS } from '../data/facts.js'
import Mascot from '../components/Mascot.jsx'

export default function Learn() {
  const [open, setOpen] = useState(FACTS[0].id)
  return (
    <div>
      <div className="learn-head">
        <Mascot size={64} />
        <div>
          <h1 className="screen-title">Você Sabia?</h1>
          <p className="muted">Toque em um card para saber mais.</p>
        </div>
      </div>
      <div className="facts">
        {FACTS.map((f) => {
          const isOpen = open === f.id
          return (
            <button
              key={f.id}
              className={`fact c-${f.color} ${isOpen ? 'open' : ''}`}
              onClick={() => setOpen(isOpen ? null : f.id)}
              aria-expanded={isOpen}
            >
              <span className="fact-title"><span className="fact-icon">{f.icon}</span>{f.title}</span>
              {isOpen && (
                <span className="fact-body">
                  <span>{f.text}</span>
                  <span className="fact-extra">{f.extra}</span>
                  {f.source && <small>{f.source}</small>}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="tip-card">
        <img src="./img/mascote-fala.jpg" alt="" />
        <p><strong>Lembre-se:</strong> nunca abra ou desmonte aparelhos. Peça ajuda a um adulto para levá-los a um ponto de coleta.</p>
      </div>
    </div>
  )
}
