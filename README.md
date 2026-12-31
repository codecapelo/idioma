# Dale

App de lições curtas de idiomas. O primeiro curso é espanhol para quem fala português.

## Rodar

    npm install
    npm run dev      # http://localhost:3000
    npm test         # conteúdo do curso, correção e progresso
    npm run build

Requer Node 22.18 ou mais novo.

## Onde fica cada coisa

- `src/courses/es.ts`: o curso de espanhol. Quatro unidades de quatro lições.
- `src/lib/exercises.ts`: transforma cada lição em exercícios e corrige as respostas.
- `src/lib/progress.ts`: XP, vidas, dias seguidos e repetição espaçada. Só funções puras.
- `src/lib/store.ts`: guarda o progresso no `localStorage` do navegador.
- `src/components/tile.tsx`: o desenho dos azulejos, um motivo por unidade.

## Adicionar uma lição ou um idioma

Uma lição tem uma dica, seis palavras e quatro frases; os exercícios são gerados a partir
disso. Para outro idioma, crie um arquivo como `es.ts` e inclua-o em `src/courses/index.ts`.
O app ainda usa só o primeiro curso da lista: falta a tela de escolha de idioma.

`npm test` confere o conteúdo: lacuna que não existe na frase, opção "errada" que também
estaria certa, peças ambíguas e palavras repetidas.
