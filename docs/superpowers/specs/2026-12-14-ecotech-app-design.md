# EcoTech — Design (versão básica)

## Intenção
App web mobile, educativo e gamificado, para crianças e adolescentes aprenderem sobre reciclagem, com foco no lixo eletrônico. Vai ser apresentado e testado em escolas. Base: relatório em PDF + protótipos e posts da pasta do projeto.

## Objetivos
- Telas: Início, Jogar, Aprender ("Você Sabia?"), Ranking, Perfil, com navegação inferior fixa.
- 5 minigames jogáveis: Descarte correto, Quiz, Caça-palavras, Quebra-cabeça, Separação de resíduos.
- Pontos, bônus por sequência, medalhas e progresso salvos no aparelho (localStorage).
- Ranking demonstrativo (jogadores/turmas/escolas) com o jogador real inserido.

## Não-objetivos
- Backend, login ou contas.
- Versão desktop (no PC, o app aparece numa coluna centralizada com largura de celular).
- Projeto complexo: o usuário pediu "bem básico".

## Anti-objetivos
- Telas estáticas ou botões que não funcionam.
- Estatísticas sem fonte. O dado "Brasil 5º maior produtor" só aparece com a fonte (Global E-waste Monitor 2020).
- Conteúdo que sugira abrir ou desmontar aparelhos.
- Visual infantil demais ou com cara de app corporativo.

## Abordagens consideradas
1. **React + Vite** (escolhida): componentes reutilizáveis e fácil de expandir. Precisa de build (`npm run dev`).
2. HTML/JS puro: zero dependências, mas difícil de organizar com 5 jogos.
3. Framework mobile nativo (React Native etc.): fora do escopo, porque o app precisa rodar no navegador.

## Decisões (do usuário)
- Stack livre, simples; armazenamento local; foco mobile; identidade visual dos protótipos preservada.

## Decisões minhas
- Dependências mínimas: só React e Vite. Sem roteador (a tela atual fica no estado do app) e sem bibliotecas de UI. Arrastar com Pointer Events nativos.
- Identidade visual: verde #0f8a55 / verde-escuro #0b4f33 / verde-claro #cfeccf / creme #f6f3df, com laranja #e8692c e azul #1f86b8 de destaque. Fonte Nunito (com fallback do sistema).
- Mascote: arte original (`mascote-*.jpg` em `public/img`) em cartões arredondados + mascote simples em SVG para as reações.
- Pontuação: +10 por acerto e +5 a cada 3 acertos seguidos. Erro não tira ponto e mostra a explicação.
- Medalhas: Guardião da Natureza, Mestre da Reciclagem, Especialista em Eletrônicos, Herói Sustentável e Primeiro Passo.
- Conteúdo em `src/data/*.js`, separado dos componentes.

## Fica para quem implementar
Layout exato de cada tela, quantidade de perguntas, tamanho da grade do caça-palavras.
