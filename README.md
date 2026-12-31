# Dale

App de lições curtas de idiomas. O primeiro curso é espanhol para quem fala português.

## Rodar

    npm install
    npm run dev      # http://localhost:3000
    npm test         # conteúdo do curso, correção e progresso
    npm run build

Requer Node 22.18 ou mais novo.

## Contas

Sem configurar nada, o app funciona inteiro e guarda o progresso no navegador. Com as
variáveis de `.env.example`, aparece o login por código enviado ao e-mail (Neon Auth), e o
progresso passa a acompanhar a conta.

1. Crie um projeto no Neon, ligue o Neon Auth e aplique os arquivos de `db/` em ordem.
2. No Neon Auth, mantenha e-mail e senha habilitado com verificação obrigatória. O app não
   oferece senha, mas desligar essa opção desliga também o login por código.
3. Preencha `.env.local` com as três variáveis.
4. Ao publicar, cadastre as três no Netlify e inclua o endereço do site nos domínios confiáveis do Neon Auth.

O remetente padrão do Neon é compartilhado e tem limite de envios. Para abrir ao público,
configure um SMTP próprio.

Sem conta, só a seção 1 fica aberta (`isFree`, em `src/courses/index.ts`); o resto mostra o convite
para entrar (`src/components/gate.tsx`). É um convite, não um cofre: o conteúdo vai no código do site.

Dois aparelhos podem jogar ao mesmo tempo ou sem internet: `mergeProgress` junta os dois
sem perder nem dobrar XP, e o servidor nunca sobrescreve sem fundir antes.

## Onde fica cada coisa

- `src/courses/es/`: o curso de espanhol. Doze seções, duas por nível do A1 ao C2, as áreas (medicina e
  mercado financeiro) e os assuntos de gramática e escrita. As funções curtas usadas para escrever
  as lições estão em `src/courses/write.ts`.
- `src/lib/exercises.ts`: transforma cada lição em exercícios e corrige as respostas.
- `src/lib/progress.ts`: XP, vidas, dias seguidos e repetição espaçada. Só funções puras.
- `src/lib/store.ts`: guarda o progresso no `localStorage` do navegador e sabe de que conta ele é.
- `src/lib/sync.ts`: envia e recebe o progresso da conta.
- `src/app/api/progress/route.ts`: confere a sessão e salva só na linha de quem entrou.
- `src/components/tile.tsx`: o desenho dos azulejos, um motivo por unidade.
- `src/lib/recorder.ts`: grava o microfone e converte para WAV.
- `src/lib/spoken.ts`: compara a frase pedida com o que foi ouvido, palavra por palavra.
- `src/app/api/fala/route.ts`: transcreve a gravação, com limite por pessoa e por dia.
- `src/components/guide-screen.tsx`: o guia de cada unidade, montado com o conteúdo das lições.
- `src/components/mascot.tsx`: a capivara, suas expressões e a cena de cada unidade.

## Perfil e outras contas

`/perfil` mostra o nível, as estatísticas e as conquistas, calculados do progresso em
`src/lib/profile.ts`. A cada gravação o servidor refaz um resumo em `profiles` e o XP da semana em
`weekly_xp` (`db/003_profiles.sql`); é só isso que as outras contas veem, e só quem tem conta. O e-mail
não sai do servidor, quem não escolhe nome aparece como "Capivara 1234", e dá para se esconder em
Conta. Seguir é um pedido: vale depois que a outra pessoa aceita.

A divisão sai do histórico: 100 XP numa semana sobem uma, uma semana em branco desce uma. O XP vem
do aparelho, então o ranking serve para brincar, não para valer prêmio.

As vidas estão infinitas nesta fase (`INFINITE_HEARTS`, em `src/lib/progress.ts`).

## Treino de fala

A pessoa repete a frase, o Qwen (pela OpenRouter) transcreve e o app mostra quais palavras ele
reconheceu. Isso mede se dá para entender, não a pronúncia fina de cada som. Só aparece com
`SPEECH_OPENROUTER_KEY` preenchida, `db/002_speech_usage.sql` aplicado e a pessoa na conta, porque o
limite de uso é por conta. O Dale não guarda o áudio.

## Publicar

Cada envio ao `main` publica o site no Netlify. O adaptador do Next.js está declarado em
`netlify.toml`.

## Adicionar uma lição ou um idioma

Uma lição tem uma dica, seis palavras, quatro frases e uma cena (`src/courses/es/cenas/`): um
diálogo ou texto curto com duas falas para completar e duas perguntas. Os exercícios são gerados a
partir disso. Nos níveis A as perguntas são em português; do B1 em diante, em espanhol. Para outro idioma, crie uma pasta como `es/` e inclua o curso em `src/courses/index.ts`.
O app ainda usa só o primeiro curso da lista: falta a tela de escolha de idioma.

Depois de mudar o curso, rode `npm run audio`: ele grava na voz da Sarah (ElevenLabs, pela
OpenRouter) o que ainda não tem arquivo em `public/audio`, e outro modelo transcreve cada
gravação para conferir. `BUDGET=1` para quando a voz custou perto de
US$ 1; o que ficar sem arquivo sai com a voz do aparelho. Precisa de `OPENROUTER_API_KEY` no `.env.local` e do ffmpeg. O site usa
só os arquivos prontos; a chave nunca vai para ele.

`npm test` avisa se faltar algum áudio e confere o conteúdo: lacuna que não existe na frase, opção "errada" que também
estaria certa, peças ambíguas e palavras repetidas.
