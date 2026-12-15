import { useState } from 'react'
import { useProgress } from './state/useProgress.js'
import BottomNav from './components/BottomNav.jsx'
import TopBar from './components/TopBar.jsx'
import Onboarding from './screens/Onboarding.jsx'
import Home from './screens/Home.jsx'
import Play from './screens/Play.jsx'
import Learn from './screens/Learn.jsx'
import Ranking from './screens/Ranking.jsx'
import Profile from './screens/Profile.jsx'
import DiscardGame from './games/DiscardGame.jsx'
import QuizGame from './games/QuizGame.jsx'
import WordSearchGame from './games/WordSearchGame.jsx'
import PuzzleGame from './games/PuzzleGame.jsx'
import SortGame from './games/SortGame.jsx'
import MemoryGame from './games/MemoryGame.jsx'
import MythGame from './games/MythGame.jsx'
import StepsGame from './games/StepsGame.jsx'

const GAME_COMPONENTS = {
  descarte: DiscardGame,
  quiz: QuizGame,
  palavras: WordSearchGame,
  puzzle: PuzzleGame,
  separar: SortGame,
  memoria: MemoryGame,
  mito: MythGame,
  caminho: StepsGame,
}

export default function App() {
  const { progress, setProfile, recordResult, reset } = useProgress()
  const [screen, setScreen] = useState('home')
  const [game, setGame] = useState(null)
  const [round, setRound] = useState(0)

  const go = (s) => {
    setGame(null)
    setScreen(s)
    window.scrollTo(0, 0)
  }
  const openGame = (id) => {
    setGame(id)
    setRound((r) => r + 1)
    window.scrollTo(0, 0)
  }

  if (!progress.name) {
    return (
      <div className="app">
        <Onboarding onDone={setProfile} />
      </div>
    )
  }

  if (game) {
    const Game = GAME_COMPONENTS[game]
    return (
      <div className="app">
        <Game
          key={round}
          points={progress.points}
          onFinish={(result) => recordResult(game, result)}
          onReplay={() => setRound((r) => r + 1)}
          onExit={() => go('play')}
        />
      </div>
    )
  }

  const screens = {
    home: <Home progress={progress} onPlay={() => go('play')} onQuiz={() => openGame('quiz')} onRanking={() => go('ranking')} />,
    play: <Play progress={progress} onOpen={openGame} />,
    learn: <Learn />,
    ranking: <Ranking progress={progress} />,
    profile: <Profile progress={progress} setProfile={setProfile} reset={reset} />,
  }

  return (
    <div className="app">
      <TopBar points={progress.points} showLogo={screen !== 'home'} />
      <main className="screen" key={screen}>{screens[screen]}</main>
      <BottomNav current={screen} onChange={go} />
    </div>
  )
}
