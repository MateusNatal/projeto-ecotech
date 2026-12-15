import { useRef, useState } from 'react'
import { GameShell, Feedback, GameResult } from '../components/GameShell.jsx'
import { BINS, SORT_ITEMS } from '../data/sort.js'
import { pick } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const TOTAL = 8

function explain(item) {
  const bin = BINS.find((b) => b.id === item.bin)
  if (item.bin === 'eletronico') return `${item.name} é lixo eletrônico: vai para um ponto de coleta especial, nunca no lixo comum.`
  if (item.bin === 'organico') return `${item.name} é orgânico (lixeira marrom) e pode virar adubo.`
  return `${item.name} vai na lixeira de ${bin.label.toLowerCase()}.`
}

export default function SortGame({ points, onFinish, onReplay, onExit }) {
  const [items] = useState(() => pick(SORT_ITEMS, TOTAL))
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [selected, setSelected] = useState(false)
  const [drag, setDrag] = useState(null) // { x, y, dx, dy }
  const [overBin, setOverBin] = useState(null)
  const startRef = useRef(null)
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={result.correct} total={TOTAL} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} />
  }

  const item = items[idx]

  function drop(binId) {
    if (answer || !binId) return
    const ok = binId === item.bin
    const gained = ok ? score.hit(item.isE) : (score.miss(), 0)
    setAnswer({ choice: binId, ok, gained })
    setSelected(false)
  }

  function binAt(x, y) {
    // o item arrastado fica por cima: procura a lixeira entre todos os elementos no ponto
    const el = document.elementsFromPoint(x, y).find((n) => n.closest?.('[data-bin]'))
    return el?.closest('[data-bin]')?.dataset.bin || null
  }

  function onDown(e) {
    if (answer) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = { x: e.clientX, y: e.clientY }
    setDrag({ dx: 0, dy: 0 })
  }
  function onMove(e) {
    if (!drag || !startRef.current) return
    const dx = e.clientX - startRef.current.x
    const dy = e.clientY - startRef.current.y
    setDrag({ dx, dy })
    setOverBin(binAt(e.clientX, e.clientY))
  }
  function onUp(e) {
    if (!drag) return
    const moved = Math.hypot(drag.dx, drag.dy) > 10
    const bin = moved ? binAt(e.clientX, e.clientY) : null
    setDrag(null)
    setOverBin(null)
    startRef.current = null
    if (bin) drop(bin)
    else if (!moved) setSelected((s) => !s) // toque simples: seleciona
  }

  function next() {
    if (idx + 1 >= TOTAL) {
      finish({ points: score.points, correct: score.correct, wrong: score.wrong, eCorrect: score.eCorrect, bestStreak: score.bestStreak })
    } else {
      setIdx(idx + 1)
      setAnswer(null)
    }
  }

  return (
    <GameShell title="Separe o Lixo" step={idx + 1} total={TOTAL} points={points + score.points} onExit={onExit}>
      <p className="hint">Arraste o item até a lixeira certa (ou toque no item e depois na lixeira).</p>
      <div className="sort-stage">
        {!answer && (
          <div
            key={idx}
            className={`sort-item ${selected ? 'sel' : ''} ${drag ? 'dragging' : ''}`}
            style={drag ? { transform: `translate(${drag.dx}px, ${drag.dy}px) scale(1.08)` } : undefined}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => { setDrag(null); setOverBin(null) }}
          >
            <span className="item-emoji">{item.emoji}</span>
            <strong>{item.name}</strong>
          </div>
        )}
      </div>
      <div className="bins">
        {BINS.map((b) => {
          let cls = ''
          if (answer) cls = b.id === item.bin ? 'right' : b.id === answer.choice ? 'wrong' : 'dim'
          if (overBin === b.id) cls += ' over'
          return (
            <button
              key={b.id}
              data-bin={b.id}
              className={`bin ${cls}`}
              style={{ '--bin': b.color }}
              onClick={() => selected && drop(b.id)}
              disabled={!!answer}
            >
              <span className="bin-lid" />
              <span className="bin-body">
                <span className="bin-icon">{b.icon}</span>
                <span>{b.label}</span>
              </span>
            </button>
          )
        })}
      </div>
      {answer && <Feedback ok={answer.ok} gained={answer.gained} text={explain(item)} onNext={next} nextLabel={idx + 1 >= TOTAL ? 'Ver resultado' : 'Próximo'} />}
    </GameShell>
  )
}
