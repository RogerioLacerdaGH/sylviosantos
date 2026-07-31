import type { NextConfig } from "next";

/* O site é publicado no GitHub Pages, que serve arquivo estático e nada mais:
   não há Node em execução do outro lado. Daí `output: "export"` — o build
   passa a escrever uma pasta `out/` com um HTML por rota, em vez de um
   servidor. Isso vale para a página inteira porque aqui não existe nada que
   dependa de requisição: sem rota de API, sem server action, sem revalidação.

   Se um dia entrar formulário com backend, é este arquivo que trava primeiro —
   e a saída é trocar de hospedagem, não contornar o export.

   `basePath` vem do ambiente porque o endereço depende de onde o repositório
   mora: em `usuario.github.io` o site fica na raiz, e em qualquer outro
   repositório ele fica em `/nome-do-repo`. Quem calcula isso é o workflow em
   `.github/workflows/pages.yml`; em desenvolvimento a variável não existe e o
   valor cai para vazio, que é o certo para `localhost:3000`. */
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  /* Emite `rota/index.html` em vez de `rota.html`. É o formato que servidor de
     arquivo estático resolve sem regra de reescrita. */
  trailingSlash: true,
  /* O otimizador de imagem do Next precisa de servidor. Nada aqui usa
     `next/image` — as camadas do hero são `<img>` puro de propósito —, mas a
     flag evita que um `next/image` futuro quebre o build sem explicar por quê. */
  images: { unoptimized: true },
};

export default nextConfig;
