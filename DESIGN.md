# Design system — Sylvio Santos Segurança Eletrônica

Fonte da verdade visual do projeto. Está implementado como tokens do Tailwind
em `app/globals.css` (bloco `@theme`); este documento explica **por que** cada
token existe e quando usar. Leia antes de escrever qualquer estilo.

Regra que atravessa tudo: **nunca escreva valor cru** de cor, raio, sombra ou
escala tipográfica dentro de um componente. Se falta um token, adicione ao
`@theme` primeiro.

---

## 1. O princípio

O site é **um feed de CFTV**, não um site institucional com fotos de câmera.
A página inteira se comporta como um monitor de segurança ligado: fundo
quase-preto, cantoneiras de enquadramento, telemetria em monoespaçada, ponto de
gravação piscando, linhas de varredura sobre a imagem.

Isso não é decoração — é o argumento de venda transformado em interface. Quem
chega vê a própria experiência que está comprando.

Três consequências práticas:

- **Escuro é o padrão, não um tema.** Não existe versão clara.
- **Nada é redondo.** Equipamento de segurança tem canto vivo.
- **Uma cor manda por vez.** O vermelho é alerta; se está em dois lugares na
  mesma tela, não é mais alerta.

---

## 2. Tipografia

Três famílias, papéis fechados. Nenhuma delas invade o papel da outra.

| Família              | Token          | Papel                                             |
| -------------------- | -------------- | ------------------------------------------------- |
| **Saira Condensed**  | `font-display` | Título. Caixa alta, 600 ou 800.                   |
| **Inter**            | `font-sans`    | Leitura: parágrafo, legenda, link de rodapé.      |
| **Share Tech Mono**  | `font-mono`    | Telemetria: HUD, eyebrow, canal, timecode, chip.  |
| _Orbitron_           | —              | Só dentro do monograma. Não é fonte de interface. |

`h1`, `h2` e `h3` já saem da camada base em Saira Condensed 800, caixa alta e
tracking −1%. Não repita isso no componente.

A monoespaçada é **sempre em caixa alta e sempre com tracking aberto** — é o
que a faz ler como equipamento em vez de código-fonte. Ela nunca recebe
parágrafo: não tem itálico nem peso alternativo para sustentar texto corrido.

### Escala

| Token          | Tamanho                        | Uso                              |
| -------------- | ------------------------------ | -------------------------------- |
| `text-hero`    | clamp(2.6rem, 7.4vw, 5.4rem)   | H1 do hero, uma vez por página   |
| `text-section` | clamp(1.6rem, 3.4vw, 2.6rem)   | Título de seção                  |
| `text-card`    | 1.25rem                        | Título de card e painel          |
| `text-lead`    | clamp(1rem, 1.6vw, 1.14rem)    | Parágrafo de abertura            |
| `text-body`    | 1rem                           | Corpo                            |
| `text-mini`    | 0.875rem                       | Legenda, apoio                   |
| `text-hud`     | 1.25rem, tracking 0.08em       | Telemetria e navegação           |
| `text-eyebrow` | 0.875rem, tracking 0.22em      | Rótulo de seção                  |
| `text-fine`    | 1rem, tracking 0.06em          | Rodapé, aviso legal              |

Altura de linha, tracking e peso viajam junto com o tamanho no token — não
ajuste `leading-*` por fora sem motivo escrito.

**O piso da escala é alto de propósito.** Os 12px de HUD que a referência de
monitor de vigilância usa não servem aqui: nesta página a monoespaçada é
navegação, telefone, rótulo de spec e localidade, lida por um público que em
boa parte passou dos cinquenta. Nada de interface fica abaixo de 16px, e a
telemetria vai a 20px. Legibilidade vence fidelidade ao clichê — se um layout
não couber com esses corpos, o layout muda, não o corpo.

Duas consequências que já apareceram, e que valem para qualquer peça nova:
a fileira de links do topo só cabe a partir de `xl` (abaixo disso é gaveta), e
`ch` como unidade de coluna mente quando a coluna é mono e o container é sans —
ali use `rem`.

---

## 3. Cor

### Superfícies

| Token        | Hex       | Onde                                        |
| ------------ | --------- | ------------------------------------------- |
| `noite`      | `#070A0F` | Fundo de página. É o preto da casa.         |
| `azul`       | `#0E1724` | Painel elevado: rodapé, folha de spec.      |
| `aco`        | `#16233A` | Fundo de visor, headline fantasma, névoa.   |

### Traço

| Token          | Hex       | Onde                                        |
| -------------- | --------- | ------------------------------------------- |
| `grade`        | `#1D2B40` | Toda borda e divisor de repouso.            |
| `grade-forte`  | `#2C405C` | Borda de controle e estado hover neutro.    |

Borda nasce de token, **nunca** de `white/10` cru: alfa sobre alfa muda de cor
conforme a superfície e a grade deixa de ser uma grade só.

### Texto

| Token     | Hex       | Onde                                     |
| --------- | --------- | ---------------------------------------- |
| `branco`  | `#EDF2F7` | Texto principal. Branco puro nunca.      |
| `nevoa`   | `#9AA9BC` | Parágrafo secundário, link em repouso.   |
| `fumaca`  | `#78899F` | Rótulo de coluna, aviso, metadado.       |

`fumaca` é o piso: sobre `azul` ele dá 5.1:1, e escurecer um passo já derruba
abaixo dos 4.5:1 que o texto de 11px do rodapé precisa.

### Alerta

| Token       | Hex       | Regra                                                     |
| ----------- | --------- | --------------------------------------------------------- |
| `s2`        | `#E11D2E` | Ação e alerta. **Um sólido por tela.**                     |
| `s2-quente` | `#F22C3D` | Só o hover do `s2`.                                        |
| `ambar`     | `#F5B301` | Telemetria e foco. Nunca em botão sólido.                  |

O vermelho é do **sistema**, não da marca: ele marca o que age (CTA principal,
cantoneira acesa, ponto de REC). Quando um CTA vermelho já existe na tela, o
par dele é `outline` — dois sólidos lado a lado empatam a leitura.

O âmbar é o oposto: ele nunca age, só informa. Eyebrow, chave de spec, contorno
de foco.

### Marca

`brand-red` (`#EB001B`) e `brand-yellow` (`#F79E1B`) existem **exclusivamente**
dentro do monograma (`app/components/ss-mark.tsx`). Não são cor de UI e não
entram em nenhum outro componente. O monograma é ativo fechado: não muda de
cor, de fonte nem de construção.

`zap` (`#25D366`) segue a mesma regra e vive só dentro do glifo do WhatsApp
(`app/components/zap.tsx`): é o verde que faz o ícone ser reconhecido antes de
o rótulo ser lido. Não vira fundo de botão nem cor de texto.

**Todo link que abre o WhatsApp carrega o glifo** — topo, CTA, rodapé. Ele é
verde sobre superfície neutra e herda o branco dentro do botão vermelho: verde
e vermelho saturados lado a lado vibram e o ícone some.

---

## 4. Superfície e forma

- **Raio:** `rounded-lamina` (2px) é o único raio de superfície. Círculo
  perfeito (`rounded-full`) só em ponto de estado — LED, REC, marcador. Não
  existe raio intermediário, e a ausência dele é a identidade.
- **Sombra:** sobre fundo escuro sombra não aparece. Quem separa plano é a
  **borda** e o **brilho**. Use `shadow-lift` para painel destacado,
  `shadow-glow-s2` e `shadow-glow-ambar` para estado ativo.
- **Elevação:** subir um plano significa `noite → azul → aco`, mais borda
  `grade`. Não clareie superfície com branco em alfa.
- **Enquadramento:** o retângulo se fecha com **cantoneiras**, não com moldura
  completa — ver §7.

---

## 5. Botões

`app/components/button.tsx`. Três variantes, hierarquia rígida:

| Variante  | Aparência                        | Quando                                  |
| --------- | -------------------------------- | --------------------------------------- |
| `primary` | `s2` sólido, texto branco        | A ação da tela. Uma por tela cheia.     |
| `outline` | contorno `branco/35`             | O par da principal.                     |
| `ghost`   | só texto `nevoa`                 | Ação terciária.                         |

Todo botão é retângulo de 2px, `font-display` 600, caixa alta, tracking 0.06em,
altura mínima 44px. O hover sobe 2px; o `outline` vira âmbar em vez de
preencher, e o `primary` esquenta e ganha halo.

**Não existe botão sólido claro.** Branco cheio sobre o noturno vira farol e
rouba a hierarquia do vermelho.

Tamanho e variante são dimensões separadas (`size` cuida de padding, `variant`
de cor): assim nenhum consumidor precisa sobrescrever utilitário via
`className`, o que dependeria da ordem no stylesheet e quebraria em silêncio.

---

## 6. O hero — feed e parallax

`app/components/hero.tsx` + `hero.module.css`.

O palco tem `200svh` e o feed fica `sticky top-0` com `100svh`. Essa folga é a
pista de corrida do parallax de scroll: sem ela o feed sai da tela antes de a
câmera terminar o movimento.

### Camadas

Cinco planos, cada um com uma `data-depth` de 0 (parado, no infinito) a 1
(colado na lente). **É o único número que se mexe para recalibrar a cena.**

| Plano | Depth  | Conteúdo                          |
| ----- | ------ | --------------------------------- |
| 1     | `0.05` | A casa. Fundo, virado para noite. |
| 2     | `0.20` | Cerca elétrica — **desenhada**.    |
| 3     | `0.36` | Câmera — o objeto principal.      |
| 4     | `0.54` | Sensor de presença, na parede.    |
| 5     | `0.92` | Névoa de primeiro plano (só CSS). |

Regras que sustentam a ilusão:

- Cada camada tem **112% da tela e começa em −6%**. É a margem que o
  deslocamento consome; sem ela, mover a camada mostraria a borda. O fundo é a
  exceção: com depth `0.05` ele anda ~15px no total, então a folga dele é dada
  em pixel, não em porcentagem — cada ponto percentual ali seria zoom que a
  casa levaria à toa.
- O fundo é **`contain`, nunca `cover`**. A foto é 16:9 e a tela quase nunca é;
  `cover` amplia até encher o lado que sobra e come o resto (em retrato,
  chegava a cortar três quartos da largura). A faixa que sobra é o gradiente do
  próprio feed — letterbox não é defeito aqui, é o que um monitor de segurança
  faz com um sinal 16:9. Em retrato a caixa assume a proporção da foto e as
  bordas dissolvem em `mask-image`, senão a emenda aparece como um risco
  horizontal.
- **Desfoque é distância.** O fundo leva `blur(1.5px)` e a névoa `blur(5px)`.
  Isso engana o olho mais que o próprio deslocamento — não remova achando que
  é defeito.
- A camada de frente existe para **passar na frente de quem olha**. É ela que
  vende a profundidade, e por isso é a mais rápida.
- **Objeto claro dispensa truque; objeto escuro cobra caro.** A camada 4 já foi
  uma sirene preta e só existia à custa de um halo vermelho atrás dela. Trocada
  por um sensor branco, ela se desenha sozinha — e o ajuste passou a ser o
  oposto: escurecer, para não roubar da câmera o ponto focal da cena.
- Imagem de dia vira noite no CSS, não no arquivo: `grayscale` + `saturate`
  baixo + `brightness` baixo + `contrast` alto, com um véu azul por cima.
- **A cerca é desenhada, não fotografada** (`app/components/cerca.tsx`). A foto
  de campo só cobria um canto e, esticada para atravessar a tela, perdia a
  malha. Desenhada, a barreira vai de borda a borda em qualquer largura, os
  fios ficam retos e a silhueta sai direto dos tokens, sem filtro. Vale a regra
  geral: quando o elemento é forma repetida e não textura, desenhar é mais
  barato e escala melhor que fotografar.

### Movimento

Um único `requestAnimationFrame` lê o estado acumulado pelos eventos e escreve
os transforms. **Nenhum listener escreve estilo direto** — ponteiro dispara
dezenas de vezes por frame e engasgaria o compositor.

A interpolação (`lerp` de 0.07) é o que separa "câmera em tripé" de "mão
trêmula": sem ela o cenário gruda no cursor e denuncia o truque.

No celular o giroscópio faz o papel do ponteiro. O iOS exige permissão por
gesto, então lá o evento não chega e o hero segue no parallax de scroll — sem
quebrar e sem pedir nada.

O conteúdo do hero é transformado por JS, então **nenhuma animação CSS pode
tocar aquele elemento**: com `fill: both` ela venceria o estilo inline para
sempre e mataria o parallax. Quem faz a entrada são os filhos.

### Efeitos de câmera

`scanline` (utilitário global, aplicável a qualquer superfície), `grao`,
`varredura` e `vinheta`. Todos `pointer-events: none`, todos
`aria-hidden`. O grão e a varredura param em `prefers-reduced-motion`.

---

## 7. Cantoneiras, HUD e canais

**Cantoneiras** (`app/components/cantoneiras.tsx`): quatro cantos de 2px que
nunca fecham o retângulo. Moldura fechada vira card, e card não é a gramática
deste sistema. A cor sai de `currentColor`, então o container controla o
estado: `group-hover:text-s2` acende as quatro de uma vez.

**Telemetria:** mono, caixa alta, `branco/70`, com sombra de texto para
sobreviver sobre imagem. Fica na **base** do feed — em cima ela colidiria com a
barra de navegação. Em tela estreita, setor e data saem: duas linhas de
telemetria encostam na cantoneira.

**Ponto de REC** (`rec-dot`): pisca em `steps(1)`, não em fade. É LED, não
respiração. **Um por tela.**

**Canal** (`app/components/canal.tsx`): a peça que leva a metáfora do feed para
dentro do conteúdo. Cada serviço é um canal numerado (`CH 01`…), com visor
próprio mais claro que a página — produto escuro sobre página escura não tem
onde se apoiar.

---

## 8. Movimento (regras da casa)

- Decoração e entrada **sempre** dentro de `prefers-reduced-motion:
  no-preference`. O parallax inteiro é desligado nessa preferência; só o
  relógio continua.
- Hover fica com as variantes do Tailwind, que já se limitam a ponteiro fino
  (`@media (hover: hover)`) e portanto não disparam no toque.
- `reveal` = entrada por scroll (`animation-timeline: view()`), gated em
  `@supports`: sem suporte o elemento simplesmente já está visível, que é o
  estado correto.
- `enter` = entrada no carregamento, atrasada em 1.5s para acontecer conforme a
  intro sai de cena.

---

## 9. Celular

O celular é a maioria das visitas, e o layout de coluna única não é o de
desktop empilhado — algumas peças precisam sair.

- **Linha de blocos sempre com `flex-wrap`.** Sem ele o último bloco empurra o
  documento para fora da tela, e o site inteiro passa a rolar de lado. A
  auditoria falha quando isso acontece (ver `CLAUDE.md`), porque em print o
  defeito é invisível.
- **Par título/descrição não cabe lado a lado.** Em tela estreita a descrição
  desce para a linha de baixo, alinhada à esquerda; a partir de `sm` ela volta
  para a direita. Grade resolve isso com uma classe; `flex` + `ml-auto` não.
- **O rodapé perde as colunas de navegação.** Sobram o contato e a linha de
  informações. As outras três são atalhos para seções que a pessoa acabou de
  rolar por inteiro — empilhadas, viram doze itens que só afastam o WhatsApp do
  dedo. Quem chega ao fim do site no celular quer falar com alguém.
- **Objeto de cena não fica em cima de texto.** As camadas do hero têm posição
  própria em retrato: o sensor desce para a faixa vazia ao lado dos botões, e a
  cerca alarga para não virar uma tira no rodapé.
- **Tracking cede antes do corpo.** Quando uma linha em monoespaçada não cabe,
  reduza o `letter-spacing` — encolher a fonte contraria §2.

---

## 10. Imagens

Duas pastas, papéis distintos:

- `public/images/` — **originais**. Fonte, nunca servidos direto.
- `public/images/web/` — **derivadas**, geradas por
  `python3 scripts/prep_imagens.py`. É o que a página carrega.

O script faz duas coisas: derruba o fundo chapado das artes de fabricante
(branco ou verde, que sobre o noturno viram um retângulo aceso) e converte
tudo para WebP com o lado maior limitado. Isso não é só conta de visitante no
4G: cada frame do hero rasteriza as camadas com blur e drop-shadow por cima, e
em PNG cru a primeira pintura passava de dez segundos.

Ao trocar uma imagem: substitua o original, rode o script, aponte o componente
para a derivada em `/images/web/`.

Nas camadas do parallax use `<img>` puro, não `next/image`: o wrapper dele
atrapalha o `object-fit` numa camada de 112% e o ganho não compensa perder o
controle do enquadramento.

---

## 11. O que não fazer

- Branco puro como fundo ou como texto.
- Raio entre 3px e 999px. Ou é lâmina, ou é círculo de estado.
- Dois vermelhos sólidos na mesma tela.
- `s2` ou `ambar` em texto corrido.
- Cor de marca (`brand-*`) fora do monograma.
- Monoespaçada em parágrafo; Saira Condensed em corpo de texto.
- Sombra clara para simular elevação — use borda e brilho.
- Animação decorativa sem `prefers-reduced-motion`.
- Mexer no monograma. Ele é ativo fechado.
