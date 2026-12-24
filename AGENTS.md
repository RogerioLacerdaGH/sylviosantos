<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design system

`DESIGN.md` é a fonte da verdade visual deste projeto. Leia antes de escrever
qualquer estilo — o resumo abaixo existe só para você saber o que procurar lá.

O site é **uma casa protegida em quatro demonstrações**: um bloco por
serviço, fundo azul quase preto, canto vivo e tipografia condensada em caixa alta. Está implementado como
tokens do Tailwind em `app/globals.css` (bloco `@theme`).

- **Nunca escreva valor cru** de cor, raio, sombra ou escala tipográfica em
  componente. Se falta um token, adicione ao `@theme` primeiro.
- Fundo de bloco é só `noite`, `azul` ou `aco`. **Nunca vermelho, amarelo ou
  claro**: a cor fica nos botões, nos números e nas cenas. Sem card no bloco.
- Raio: `rounded-lamina` (2px) é o único de superfície; `rounded-full` só em
  ponto de estado (LED, REC). Não existe raio no meio — o vazio é intencional.
- Três famílias com papéis fechados: `font-display` (Saira Condensed) em
  título, `font-sans` (Inter) em leitura, `font-mono` (Share Tech Mono) só em
  tela de câmera.
- Botão cheio é `primary` (vermelho), um por bloco. Vermelho em letra é
  `text-s2-texto`.
- Vermelho e amarelo de marca existem só no monograma
  (`app/components/ss-mark.tsx`), que é ativo fechado — não mexa nele.
- Sobre fundo escuro sombra não aparece: quem separa plano é borda e brilho
  (`shadow-lift`, `shadow-glow-s2`, `shadow-glow-ambar`).

Imagens: `public/images/` são os originais; a página carrega as derivadas de
`public/images/web/`, geradas por `python3 scripts/prep_imagens.py`. Trocou uma
imagem, rode o script. Fotos de banco ficam em `public/images/banco/` e passam
por `python3 scripts/prep_banco.py` ou `prep_cenas.py`.
