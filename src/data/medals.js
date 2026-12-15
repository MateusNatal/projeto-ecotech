export const GAME_IDS = ['descarte', 'quiz', 'palavras', 'puzzle', 'separar']

const allDone = (p) => GAME_IDS.every((g) => g in p.completed)

export const MEDALS = [
  { id: 'primeiro-passo', name: 'Primeiro Passo', icon: '🌱', desc: 'Complete sua primeira atividade.', test: (p) => p.plays >= 1 },
  { id: 'guardiao', name: 'Guardião da Natureza', icon: '🌳', desc: 'Junte 200 pontos.', test: (p) => p.points >= 200 },
  { id: 'especialista', name: 'Especialista em Eletrônicos', icon: '🔋', desc: 'Acerte 10 questões sobre eletrônicos.', test: (p) => p.stats.eCorrect >= 10 },
  { id: 'mestre', name: 'Mestre da Reciclagem', icon: '♻️', desc: 'Complete os 5 jogos.', test: allDone },
  { id: 'heroi', name: 'Herói Sustentável', icon: '🦸', desc: 'Complete os 5 jogos e junte 600 pontos.', test: (p) => allDone(p) && p.points >= 600 },
]
