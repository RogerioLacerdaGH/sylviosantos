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
escreve uma pasta `out/` com um HTML por rota. O workflow
`.github/workflows/pages.yml` faz isso a cada push na `main` e publica.

Falta fazer uma vez, na mão:

1. Criar o repositório no GitHub e apontar o remoto:

   ```bash
   git remote add origin git@github.com:USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

2. No GitHub, em **Settings → Pages**, escolher **Source: GitHub Actions**.
   (Não é "Deploy from a branch" — o workflow publica direto o artefato.)

O endereço sai no resumo da execução, na aba Actions.

### Sobre o endereço e o `basePath`

Quem calcula o prefixo é o workflow, olhando o nome do repositório:

| Repositório            | Endereço                          | Prefixo         |
| ---------------------- | --------------------------------- | --------------- |
| `usuario.github.io`    | `https://usuario.github.io/`      | vazio           |
| `sylviosantos-seg`     | `.../sylviosantos-seg/`           | `/sylviosantos-seg` |
| com `public/CNAME`     | raiz do domínio próprio           | vazio           |

Para usar domínio próprio, crie `public/CNAME` com o domínio dentro (uma linha,
sem `https://`) e aponte o DNS para o GitHub Pages. O workflow detecta o
arquivo e publica na raiz.

**Cuidado ao adicionar imagem nova:** caminho absoluto em `<img src>` não
recebe o prefixo sozinho. Use o helper `asset()` de `app/lib/asset.ts` — é o
que impede o site de subir sem nenhuma imagem quando ele mora num
subdiretório.

## Design

`DESIGN.md` é a fonte da verdade visual: paleta, tipografia, forma, botões e as
regras do hero em parallax. Os tokens vivem no bloco `@theme` de
`app/globals.css`.
