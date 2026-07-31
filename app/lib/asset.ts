/* Caminho de arquivo estático servido a partir de `public/`.

   Por que não basta escrever "/images/…": no GitHub Pages o site pode morar
   num subdiretório (`usuario.github.io/nome-do-repo/`), e aí todo caminho
   absoluto precisa do prefixo. O Next aplica o `basePath` sozinho em
   `next/link`, `next/image` e nos arquivos de metadata — mas **não** no `src`
   de uma `<img>` escrita à mão, que é justamente o que as camadas do hero e os
   visores dos canais usam. Sem este helper, publicar em subdiretório derruba
   todas as imagens de uma vez, e só na produção.

   `NEXT_PUBLIC_BASE_PATH` é lida em tempo de build e embutida no bundle, então
   isto funciona igual em componente de servidor e de cliente. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(caminho: string): string {
  return `${BASE}${caminho}`;
}
