# sylviosantos-seg

Site em Next.js 16 (App Router) com Tailwind CSS 4 e TypeScript.

## Desenvolvimento

```bash
npm install
npm run dev
```

A aplicação sobe em http://localhost:3000.

## Scripts

| Script          | Descrição                          |
| --------------- | ---------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento        |
| `npm run build` | Build de produção                  |
| `npm start`     | Serve `out/` como o GitHub Pages faz |
| `npm run lint`  | ESLint                             |
| `npm run audit` | Auditoria visual com Playwright    |

`python3 scripts/prep_imagens.py` regenera as imagens servidas
(`public/images/web/`) a partir dos originais em `public/images/`.

## Publicação (GitHub Pages)

O site é 100% estático: `next.config.ts` usa `output: "export"`, e o build
escreve uma pasta `out/` com um HTML por rota.

O modo de publicação é **Deploy from a branch**. A cada push na `main`, o
workflow `.github/workflows/pages.yml` constrói o site e empurra o conteúdo de
`out/` para a raiz da branch **`gh-pages`**; o GitHub serve essa branch como
está.

Configuração no GitHub, uma vez só — **Settings → Pages**:

| Campo  | Valor                  |
| ------ | ---------------------- |
| Source | Deploy from a branch   |
| Branch | `gh-pages` · `/ (root)` |

Duas coisas que decorrem disso:

- **`gh-pages` é artefato, não código.** O workflow reescreve a branch inteira
  a cada publicação (`push --force`, história órfã). Não faça commit nela e não
  a mantenha como cópia local — se ela tiver o código-fonte em vez do site, o
  Pages mostra o `README.md` no lugar da página.
- **`.nojekyll` é obrigatório.** Sem ele o GitHub roda Jekyll na branch, e
  Jekyll ignora tudo que começa com underscore: o site sobe sem a pasta
  `_next/`, ou seja, sem CSS e sem JavaScript. O arquivo vem de `public/` e o
  workflow ainda o recria por garantia.

### Sobre o endereço e o `basePath`

Quem calcula o prefixo é o workflow, olhando o nome do repositório:

| Repositório         | Endereço                                        | Prefixo         |
| ------------------- | ----------------------------------------------- | --------------- |
| `usuario.github.io` | `https://usuario.github.io/`                    | vazio           |
| `sylviosantos`      | `https://rogeriolacerdagh.github.io/sylviosantos/` | `/sylviosantos` |
| com `public/CNAME`  | raiz do domínio próprio                         | vazio           |

Hoje o remoto é `sylviosantos`, então o site fica no subdiretório e o prefixo é
`/sylviosantos`. Renomear o repositório muda o endereço e o prefixo junto — o
workflow recalcula sozinho, não há nada para editar no código.

Para usar domínio próprio, crie `public/CNAME` com o domínio dentro (uma linha,
sem `https://`) e aponte o DNS para o GitHub Pages. O workflow detecta o
arquivo e publica na raiz.

### Se o Pages abrir o README em vez do site

Quer dizer que a branch publicada tem o **código-fonte**, não o `out/`. Sem um
`index.html` na raiz dela, o Jekyll promove o `README.md` a página inicial.

Confira, nesta ordem:

1. **Settings → Pages** está apontando para `gh-pages` · `/ (root)`?
2. A última execução do workflow passou? (aba **Actions**)
3. A branch `gh-pages` tem `index.html` e `_next/` na raiz?

   ```bash
   git ls-tree --name-only origin/gh-pages
   ```

Se ela ainda for cópia da `main`, é só rodar o workflow (Actions → "Publicar no
GitHub Pages" → *Run workflow*): ele sobrescreve a branch inteira.

### Se o site abrir sem estilo nenhum

Falta o `.nojekyll` na raiz da branch — Jekyll comeu a pasta `_next/`. O
workflow cria o arquivo; se sumiu, foi porque alguém publicou a branch na mão.

**Cuidado ao adicionar imagem nova:** caminho absoluto em `<img src>` não
recebe o prefixo sozinho. Use o helper `asset()` de `app/lib/asset.ts` — é o
que impede o site de subir sem nenhuma imagem quando ele mora num
subdiretório.

## Design

`DESIGN.md` é a fonte da verdade visual: paleta, tipografia, forma, botões e as
regras do hero em parallax. Os tokens vivem no bloco `@theme` de
`app/globals.css`.
