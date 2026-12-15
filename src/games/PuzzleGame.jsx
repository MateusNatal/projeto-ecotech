import { useState } from 'react'
import { GameShell, GameResult } from '../components/GameShell.jsx'
import { isSolved, shuffleTiles, swap } from '../logic/puzzle.js'
import { useFinish } from '../state/useFinish.js'

const N = 3
const IMAGES = [
  { id: 'mascote', label: 'Mascote EcoTech', src: './img/mascote.svg' },
  { id: 'reciclagem', label: 'Símbolo da reciclagem', src: './img/reciclagem.svg' },
  { id: 'planeta', label: 'Planeta Terra', src: './img/planeta.svg' },
  { id: 'lixeiras', label: 'Coleta seletiva', src: './img/lixeiras.svg' },
  { id: 'eletronicos', label: 'Aparelhos eletrônicos', src: './img/eletronicos.svg' },
]

function Tile({ src, piece }) {
  const r = Math.floor(piece / N)
  const c = piece % N
  return (
    <img
      src={src}
      alt=""
      draggable="false"
      style={{ width: `${N * 100}%`, height: `${N * 100}%`, left: `${-c * 100}%`, top: `${-r * 100}%` }}
    />
  )
}

export default function PuzzleGame({ points, onFinish, onReplay, onExit }) {
  const [image, setImage] = useState(null)
  const [tiles, setTiles] = useState([])
  const [sel, setSel] = useState(null)
  const [moves, setMoves] = useState(0)
  const [peek, setPeek] = useState(false)
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return (
      <GameResult
        points={result.points}
        correct={1}
        total={1}
        newMedals={result.newMedals}
        onReplay={onReplay}
        onExit={onExit}
        message={`Imagem montada em ${moves} trocas!`}
      />
    )
  }

  if (!image) {
    return (
      <GameShell title="Quebra-Cabeça" step={0} total={0} points={points} onExit={onExit}>
        <p className="question">Escolha uma imagem para montar:</p>
        <div className="puzzle-pick">
          {IMAGES.map((img) => (
            <button
              key={img.id}
              className="pick-card"
              onClick={() => {
                setImage(img)
                setTiles(shuffleTiles(N * N))
              }}
            >
              <img src={img.src} alt="" />
              <span>{img.label}</span>
            </button>
          ))}
        </div>
      </GameShell>
    )
  }

  const solved = isSolved(tiles)
  const earned = moves < 20 ? 30 : 20

  function tap(i) {
    if (solved) return
    if (sel === null) return setSel(i)
    if (sel === i) return setSel(null)
    setTiles(swap(tiles, sel, i))
    setMoves(moves + 1)
    setSel(null)
  }

  return (
    <GameShell title="Quebra-Cabeça" step={0} total={0} points={points} onExit={onExit}>
      <p className="hint">Toque em duas peças para trocá-las de lugar.</p>
      <div className={`puzzle-board ${solved ? 'solved' : ''}`}>
        {peek ? (
          <img className="puzzle-full" src={image.src} alt={image.label} />
        ) : (
          tiles.map((piece, i) => (
            <button key={i} className={`puzzle-tile ${sel === i ? 'sel' : ''} ${piece === i ? 'ok' : ''}`} onClick={() => tap(i)} aria-label={`Peça ${i + 1}`}>
              <Tile src={image.src} piece={piece} />
            </button>
          ))
        )}
      </div>
      <div className="puzzle-bar">
        <span>Trocas: <b>{moves}</b></span>
        <button className="btn btn-light btn-small" onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)}>
          👀 Segure para ver
        </button>
      </div>
      {solved && (
        <div className="feedback ok pop-in">
          <div className="feedback-row">
            <div>
              <strong>Você montou: {image.label}! +{earned}</strong>
              <p>{moves < 20 ? 'Rápido! Bônus de agilidade.' : 'Monte em menos de 20 trocas para ganhar mais pontos.'}</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => finish({ points: earned, correct: 1, wrong: 0, eCorrect: 0, bestStreak: 0 })}>
            Ver resultado
          </button>
        </div>
      )}
    </GameShell>
  )
}
