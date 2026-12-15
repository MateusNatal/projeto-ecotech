// Destinos possíveis no jogo "Descarte correto"
export const DESTINOS = [
  { id: 'eletronico', label: 'Ponto de coleta de eletrônicos', icon: '🔌' },
  { id: 'reciclavel', label: 'Lixeira de recicláveis', icon: '♻️' },
  { id: 'organico', label: 'Orgânicos', icon: '🍂' },
  { id: 'comum', label: 'Lixo comum', icon: '🗑️' },
]

export const DISCARD_ITEMS = [
  { id: 'celular', name: 'Celular antigo', emoji: '📱', answer: 'eletronico', isE: true,
    explain: 'Celulares vão para pontos de coleta de eletrônicos. Se ainda funciona, pode ser doado!' },
  { id: 'pilha', name: 'Pilha usada', emoji: '🔋', answer: 'eletronico', isE: true,
    explain: 'Pilhas têm substâncias que contaminam o solo. Muitos mercados têm coletores de pilhas.' },
  { id: 'carregador', name: 'Carregador velho', emoji: '🔌', answer: 'eletronico', isE: true,
    explain: 'Carregadores e cabos também são lixo eletrônico. Leve a um ponto de coleta.' },
  { id: 'fone', name: 'Fone de ouvido quebrado', emoji: '🎧', answer: 'eletronico', isE: true,
    explain: 'Fones têm fios e peças eletrônicas. O lugar certo é o ponto de coleta de eletrônicos.' },
  { id: 'mouse', name: 'Mouse de computador', emoji: '🖱️', answer: 'eletronico', isE: true,
    explain: 'Mouse é um eletrônico. Nada de lixo comum: leve a um ponto de coleta.' },
  { id: 'pet', name: 'Garrafa PET', emoji: '🧴', answer: 'reciclavel',
    explain: 'Garrafa PET é plástico reciclável. Vai na lixeira de recicláveis (vermelha).' },
  { id: 'jornal', name: 'Jornal', emoji: '📰', answer: 'reciclavel',
    explain: 'Jornal é papel reciclável. Vai na lixeira de recicláveis (azul).' },
  { id: 'lata', name: 'Lata de alumínio', emoji: '🥫', answer: 'reciclavel',
    explain: 'Latas de alumínio são recicláveis. Vão na lixeira de metal (amarela).' },
  { id: 'vidro', name: 'Pote de vidro', emoji: '🫙', answer: 'reciclavel',
    explain: 'Vidro limpo é reciclável. Vai na lixeira de vidro (verde).' },
  { id: 'banana', name: 'Casca de banana', emoji: '🍌', answer: 'organico',
    explain: 'Casca de fruta é orgânico. Pode virar adubo na compostagem!' },
  { id: 'maca', name: 'Resto de maçã', emoji: '🍎', answer: 'organico',
    explain: 'Restos de frutas são orgânicos e podem virar adubo.' },
  { id: 'papel-hig', name: 'Papel higiênico usado', emoji: '🧻', answer: 'comum',
    explain: 'Papel higiênico usado não é reciclável. Vai no lixo comum.' },
]
