// Caminho da Reciclagem: passos na ordem certa
export const SEQUENCES = [
  { id: 'celular', title: 'Celular sem conserto', emoji: '📱', isE: true,
    steps: ['Pedir ajuda a um adulto', 'Levar a um ponto de coleta', 'A recicladora separa os materiais', 'Os metais viram produtos novos'] },
  { id: 'pilha', title: 'Pilha usada', emoji: '🔋', isE: true,
    steps: ['Guardar a pilha separada do lixo', 'Levar a um coletor de pilhas', 'A pilha vai para a reciclagem', 'Os materiais são reaproveitados'] },
  { id: 'pet', title: 'Garrafa PET', emoji: '🧴', isE: false,
    steps: ['Esvaziar a garrafa', 'Colocar na lixeira de plástico', 'A coleta seletiva leva embora', 'O plástico vira um produto novo'] },
  { id: 'fruta', title: 'Casca de fruta', emoji: '🍌', isE: false,
    steps: ['Separar os restos de comida', 'Colocar na composteira', 'Os restos viram adubo', 'O adubo ajuda as plantas a crescer'] },
  { id: 'lata', title: 'Latinha', emoji: '🥫', isE: false,
    steps: ['Esvaziar a latinha', 'Colocar na lixeira de metal', 'Na recicladora, a lata é derretida', 'Ela vira uma lata nova'] },
]
