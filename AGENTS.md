<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design system

`DESIGN.md` é a fonte da verdade visual deste projeto. Leia antes de escrever
qualquer estilo — o resumo abaixo existe só para você saber o que procurar lá.

O sistema é **um feed de CFTV**: fundo quase-preto, canto vivo, tipografia
condensada em caixa alta e um único vermelho de alerta. Está implementado como
tokens do Tailwind em `app/globals.css` (bloco `@theme`).

- **Nunca escreva valor cru** de cor, raio, sombra ou escala tipográfica em
  componente. Se falta um token, adicione ao `@theme` primeiro.
- Fundo de página é `bg-noite` (`#070A0F`). Nunca branco, nunca tema claro.
  Elevar plano é `noite → azul → aco` mais borda `grade`, nunca branco em alfa.
- Raio: `rounded-lamina` (2px) é o único de superfície; `rounded-full` só em
  ponto de estado (LED, REC). Não existe raio no meio — o vazio é intencional.
- Três famílias com papéis fechados: `font-display` (Saira Condensed) em
  título, `font-sans` (Inter) em leitura, `font-mono` (Share Tech Mono) em
  telemetria — sempre caixa alta, nunca em parágrafo.
- `bg-s2` (`#E11D2E`) é ação e alerta: **um sólido por tela**. O par dele é
  `outline`. `text-ambar` informa e nunca age.
- Vermelho e amarelo de marca existem só no monograma
  (`app/components/ss-mark.tsx`), que é ativo fechado — não mexa nele.
- Sobre fundo escuro sombra não aparece: quem separa plano é borda e brilho
  (`shadow-lift`, `shadow-glow-s2`, `shadow-glow-ambar`).

Imagens: `public/images/` são os originais; a página carrega as derivadas de
`public/images/web/`, geradas por `python3 scripts/prep_imagens.py`. Trocou uma
imagem, rode o script.
