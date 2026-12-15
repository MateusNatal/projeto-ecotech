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
- `src/games/`: os 8 minigames (descarte correto, quiz, caça-palavras, quebra-cabeça, separação, memória, mito ou verdade e caminho da reciclagem)
- `src/components/`: peças reutilizáveis (navegação, mascote, moldura dos jogos)
- `src/data/`: **conteúdo** (perguntas, itens, curiosidades, ranking fictício, medalhas). Para adicionar perguntas ou itens, edite estes arquivos.
- `src/logic/`: regras puras (pontuação, medalhas, geração do caça-palavras), com testes
- `public/img/`: logomarca, ícone e ilustrações em SVG (mascote, lixeiras, eletrônicos, planeta e reciclagem)

## Identidade visual

- Fonte: Baloo 2.
- Cores: verde principal `#087A50`, verde-limão `#B6F22A`, creme `#F5F3D9`, verde escuro `#073D2D` e verde secundário `#159C83`.

## Regras de pontuação

- +10 por acerto; +5 de bônus a cada 3 acertos seguidos.
- Erro não tira pontos e sempre mostra uma explicação.
- O progresso fica salvo no próprio aparelho (localStorage).
