# EcoTech

App educativo gamificado sobre reciclagem e lixo eletrônico, feito para celular (roda no navegador).

**Jogar agora:** https://mateusnatal.github.io/projeto-ecotech/ (abra no celular)

Projeto de extensão do curso de Análise e Desenvolvimento de Sistemas, alinhado aos ODS 4 (Educação de Qualidade) e 13 (Ação Contra a Mudança Global do Clima).

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173 (use --host para acessar pelo celular na mesma rede)
npm test         # testes da lógica (pontuação, medalhas, caça-palavras, quebra-cabeça)
npm run build    # gera a versão final em dist/
```

## Estrutura

- `src/screens/`: telas (Início, Jogar, Aprender, Ranking, Perfil, Cadastro)
- `src/games/`: os 5 minigames
- `src/components/`: peças reutilizáveis (navegação, mascote, moldura dos jogos)
- `src/data/`: **conteúdo** (perguntas, itens, curiosidades, ranking fictício, medalhas). Para adicionar perguntas ou itens, edite estes arquivos.
- `src/logic/`: regras puras (pontuação, medalhas, geração do caça-palavras), com testes
- `public/img/`: ilustrações do EcoTech

## Regras de pontuação

- +10 por acerto; +5 de bônus a cada 3 acertos seguidos.
- Erro não tira pontos e sempre mostra uma explicação.
- O progresso fica salvo no próprio aparelho (localStorage).
