import { GAME_IDS, MEDALS } from '../data/medals.js'

export default function Home({ progress, onPlay, onQuiz, onRanking }) {
  const done = GAME_IDS.filter((g) => g in progress.completed).length
  return (
    <div className="home">
      <div className="hero-card">
        <img src="./img/mascote.jpg" alt="Mascote EcoTech com lixeira de reciclagem" />
      </div>
      <h1 className="welcome">Oi, {progress.name}! {progress.avatar}</h1>
      <p className="muted center">Vamos dar um novo caminho ao lixo eletrônico?</p>

      <div className="stats-row">
        <div className="stat"><strong>{progress.points}</strong><span>pontos</span></div>
        <div className="stat"><strong>{done}/5</strong><span>jogos</span></div>
        <div className="stat"><strong>{progress.medals.length}/{MEDALS.length}</strong><span>medalhas</span></div>
      </div>

      <button className="btn btn-primary btn-huge" onClick={onPlay}>JOGAR</button>
      <button className="btn btn-light btn-big btn-icon" onClick={onQuiz}><span>❓</span> QUIZZES</button>
      <button className="btn btn-light btn-big btn-icon" onClick={onRanking}><span>📊</span> RANKING</button>
    </div>
  )
}
