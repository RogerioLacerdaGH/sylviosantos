#!/usr/bin/env node
/**
 * Serve a pasta `out/` como arquivo estático.
 *
 *   npm start            # depois de `npm run build`
 *
 * Por que isto existe e não `next start`: o projeto usa `output: "export"`, e
 * o Next recusa subir servidor nesse modo — corretamente, porque em produção
 * (GitHub Pages) não existe um. Um servidor de arquivo burro é o análogo mais
 * próximo do que está publicado, então é ele que serve tanto para conferir
 * localmente quanto para a auditoria do Playwright.
 */
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = dirname(dirname(fileURLToPath(import.meta.url)));

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

/** Sobe o servidor e resolve quando ele já está aceitando conexão. */
export function servirEstatico(raiz, porta) {
  const servidor = createServer(async (req, res) => {
    /* `normalize` resolve o ".." mas mantém o que sobrar no começo, então o
       join ainda poderia sair da raiz. O replace fecha isso. */
    const caminho = normalize(decodeURI(req.url.split("?")[0])).replace(
      /^(\.\.[/\\])+/,
      "",
    );
    /* `trailingSlash: true` faz o export escrever `rota/index.html`, então a
       primeira tentativa cobre quase tudo; o `.html` fica para quem digitar a
       rota sem a barra final. */
    const candidatos = caminho.endsWith("/")
      ? [join(raiz, caminho, "index.html")]
      : [join(raiz, caminho), join(raiz, `${caminho}.html`)];

    for (const arquivo of candidatos) {
      try {
        if (!(await stat(arquivo)).isFile()) continue;
      } catch {
        continue;
      }
      res.writeHead(200, {
        "content-type": TIPOS[extname(arquivo)] ?? "application/octet-stream",
      });
      createReadStream(arquivo).pipe(res);
      return;
    }

    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("404");
  });

  return new Promise((resolve) =>
    servidor.listen(porta, () => resolve(servidor)),
  );
}

/* Só quando chamado direto pela linha de comando — importado, exporta a função
   e não sobe nada. */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const porta = Number(process.env.PORT ?? 3000);
  await servirEstatico(join(RAIZ, "out"), porta);
  console.log(`out/ em http://localhost:${porta}`);
}
