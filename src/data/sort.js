// Cores da coleta seletiva (CONAMA 275/2001). Eletrônicos: laranja, como resíduo perigoso.
export const BINS = [
  { id: 'papel', label: 'Papel', color: '#1f6fd1', icon: '📄' },
  { id: 'plastico', label: 'Plástico', color: '#d63a2f', icon: '🧴' },
  { id: 'vidro', label: 'Vidro', color: '#2e9b4a', icon: '🍾' },
  { id: 'metal', label: 'Metal', color: '#e8b923', icon: '🥫' },
  { id: 'organico', label: 'Orgânico', color: '#8a5a2b', icon: '🍂' },
  { id: 'eletronico', label: 'Eletrônico', color: '#e8692c', icon: '🔋' },
]

export const SORT_ITEMS = [
  { name: 'Caixa de papelão', emoji: '📦', bin: 'papel' },
  { name: 'Folha de caderno', emoji: '📃', bin: 'papel' },
  { name: 'Garrafa PET', emoji: '🧴', bin: 'plastico' },
  { name: 'Copo plástico', emoji: '🥤', bin: 'plastico' },
  { name: 'Garrafa de vidro', emoji: '🍾', bin: 'vidro' },
  { name: 'Pote de vidro', emoji: '🫙', bin: 'vidro' },
  { name: 'Lata de refrigerante', emoji: '🥫', bin: 'metal' },
  { name: 'Clipe de metal', emoji: '📎', bin: 'metal' },
  { name: 'Casca de banana', emoji: '🍌', bin: 'organico' },
  { name: 'Resto de maçã', emoji: '🍎', bin: 'organico' },
  { name: 'Pilha', emoji: '🔋', bin: 'eletronico', isE: true },
  { name: 'Celular velho', emoji: '📱', bin: 'eletronico', isE: true },
  { name: 'Carregador', emoji: '🔌', bin: 'eletronico', isE: true },
  { name: 'Controle remoto', emoji: '🎮', bin: 'eletronico', isE: true },
]
