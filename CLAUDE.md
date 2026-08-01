@AGENTS.md

# Auditoria visual com Playwright

O Playwright **está instalado** neste projeto (`playwright` em `dependencies`,
Chromium em `~/.cache/ms-playwright`). Use-o para conferir com os próprios olhos
qualquer mudança visual, em vez de deduzir do CSS.

```bash
npm run audit
```

`scripts/audit.mjs` faz o build, serve a pasta `out/` numa porta própria
(3311), captura os frames da intro, a página inteira nos três breakpoints, cada
seção individualmente, os estados de hover e o menu mobile aberto, gera
`audit/index.html` como contact sheet e derruba o servidor no fim.

O servidor é um estático de dez linhas dentro do próprio script, não
`next start`: o projeto usa `output: "export"` e o Next recusa subir servidor
nesse modo — corretamente, porque em produção (GitHub Pages) não existe um.
Auditar `out/` servido como arquivo é o que mais se aproxima do site publicado.

- Os prints ficam em **`audit/`**, que está no `.gitignore` — pasta descartável,
  regenerada a cada rodada (o script limpa antes de começar).
- Depois de rodar, **leia os PNGs** com a ferramenta Read: é o único jeito de
  verificar de fato alinhamento, contraste, espessura de traço e sobreposição.
- Ao adicionar seção nova na página, acrescente a entrada correspondente em
  `SECTIONS` no script, senão ela não entra na auditoria.

## O que essa página tem de particular na hora de auditar

- **A primeira captura de cada página é lenta.** O hero rasteriza cinco camadas
  com blur, grayscale e drop-shadow; por isso o `shoot()` usa timeout de 90s em
  vez dos 30s padrão do Playwright. Se voltar a estourar, o caminho é aliviar as
  imagens (`scripts/prep_imagens.py`), não subir mais o teto.
- **No print de página inteira o hero deixa um vão preto.** É esperado: o palco
  tem 200svh e o feed é `sticky`, que em `fullPage` pinta na posição inicial.
  Para julgar o hero de verdade, use `secao-hero.png` ou um print de viewport.
- **O conteúdo do hero some conforme a página rola** — é o efeito pretendido.
  Qualquer print que envolva o hero precisa estar em `scrollY = 0`, e depois
  esperar ~800ms para a interpolação do parallax assentar.
- **Seções fora da viewport aparecem vazias em `fullPage`.** É o `reveal`
  (`animation-timeline: view()`), que fica no estado inicial. Julgue seção por
  seção nos prints de `secao-*`.
- **A auditoria falha (exit 1) se a página rolar de lado** em qualquer
  breakpoint, e imprime quem transbordou. Esse defeito não aparece em print
  nenhum — o navegador só oferece uma barra de rolagem —, e já apareceu duas
  vezes aqui. Se acusar, conserte o elemento apontado; não relaxe a checagem.

## Dependências de sistema (uma vez por máquina)

O Chromium precisa de bibliotecas que não vêm no WSL. Sem elas o script falha
com instrução na tela. Requer sudo, então é você quem roda:

```bash
sudo npx playwright install-deps chromium
```

Se a versão do pacote `playwright` subir, os binários do navegador precisam
acompanhar: `npx playwright install chromium`.

# Publicação

Site estático no GitHub Pages em modo **Deploy from a branch**: a cada push na
`main`, `.github/workflows/pages.yml` constrói e empurra o `out/` para a raiz
da branch `gh-pages`, sobrescrevendo-a por inteiro.

`gh-pages` é artefato de build. Não faça commit nela, não a use como base de
nada: se ela contiver código-fonte em vez do site, o Pages passa a mostrar o
`README.md`. E o `.nojekyll` na raiz dela não é opcional — sem ele o Jekyll
descarta a pasta `_next/` e o site sobe sem CSS nem JavaScript.

O que mais quebra aqui: **caminho absoluto de imagem**. O `basePath` do Next
não alcança o `src` de uma `<img>` escrita à mão, e é isso que as camadas do
hero e os visores dos canais usam. Toda referência a `public/` passa por
`asset()` (`app/lib/asset.ts`) — sem isso o site sobe sem nenhuma imagem, e só
em produção, quando ele mora num subdiretório.

Nada de rota de API, server action ou revalidação: qualquer um deles quebra o
`output: "export"` e exige trocar de hospedagem.

# Imagens

`python3 scripts/prep_imagens.py` regenera `public/images/web/` a partir dos
originais em `public/images/`. Precisa de `pillow` e `numpy`. Rode sempre que
trocar uma imagem — os componentes apontam para as derivadas, não para os
originais.
