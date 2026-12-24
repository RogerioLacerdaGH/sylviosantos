# Design system — Sylvio Santos Segurança Eletrônica

Fonte da verdade visual do projeto. Está implementado como tokens do Tailwind
em `app/globals.css` (bloco `@theme`); este documento explica **por que** cada
token existe e quando usar. Leia antes de escrever qualquer estilo.

Regra que atravessa tudo: **nunca escreva valor cru** de cor, raio, sombra ou
escala tipográfica dentro de um componente. Se falta um token, adicione ao
`@theme` primeiro.

---

## 1. O princípio

O site é **uma casa protegida, mostrada em quatro demonstrações**. Quem abre
precisa entender em segundos o que a empresa faz: câmera, alarme, cerca elétrica
e portão automático. Por isso cada serviço ocupa um bloco inteiro e mostra o equipamento funcionando, com um botão para a pessoa mexer.

Três consequências práticas:

- **Fundo sóbrio, sempre.** Azul puxado para o preto: `noite`, `azul` e `aco` se
  revezam entre os blocos. **Nunca fundo vermelho, amarelo ou claro**: é empresa
  de segurança. A cor fica nos botões, nos números e dentro das cenas.
- **Nada é redondo.** Equipamento de segurança tem canto vivo.
- **Título diz o que a pessoa ganha**, em palavra de conversa. Sem rótulo em cima
  do título, sem numeração de canal, sem telemetria de enfeite. "Gravando" e
  relógio só aparecem onde há mesmo uma tela de câmera.

---

## 2. Tipografia

Três famílias, papéis fechados. Nenhuma delas invade o papel da outra.

| Família              | Token          | Papel                                             |
| -------------------- | -------------- | ------------------------------------------------- |
| **Saira Condensed**  | `font-display` | Título. Caixa alta, 600 ou 800.                   |
| **Inter**            | `font-sans`    | Leitura: parágrafo, legenda, link de rodapé.      |
| **Share Tech Mono**  | `font-mono`    | Só em tela de câmera: gravando, relógio.          |
| _Orbitron_           | —              | Só dentro do monograma. Não é fonte de interface. |

`h1`, `h2` e `h3` já saem da camada base em Saira Condensed 800, caixa alta e
tracking −1%. Não repita isso no componente.

A monoespaçada é **sempre em caixa alta e sempre com tracking aberto** — é o
que a faz ler como equipamento em vez de código-fonte. Ela nunca recebe
parágrafo: não tem itálico nem peso alternativo para sustentar texto corrido.

### Escala

| Token          | Tamanho                        | Uso                              |
| -------------- | ------------------------------ | -------------------------------- |
| `text-hero`    | clamp(2.6rem, 5vw, 5.6rem)     | H1 do hero, uma vez por página   |
| `text-section` | clamp(2.5rem, 5.4vw, 4.8rem)   | Título de seção                  |
| `text-card`    | 1.6rem                         | Título de card e painel          |
| `text-lead`    | clamp(1.19rem, 1.6vw, 1.4rem)  | A frase de apoio de cada bloco   |
| `text-body`    | 1rem                           | Corpo                            |
| `text-mini`    | 1rem                           | Legenda, apoio                   |
| `text-hud`     | 1.25rem, tracking 0.08em       | Gravando e relógio               |

Altura de linha, tracking e peso viajam junto com o tamanho no token — não
ajuste `leading-*` por fora sem motivo escrito.

**O piso da escala é alto de propósito.** O público em boa parte passou dos
cinquenta: nada de interface fica abaixo de 16px. Se um layout não couber com
esses corpos, o layout muda, não o corpo.

---

## 3. Cor

### Superfícies

| Token        | Hex       | Onde                                        |
| ------------ | --------- | ------------------------------------------- |
| `noite`      | `#070A0F` | Fundo de página. É o preto da casa.         |
| `azul`       | `#0E1724` | Painel elevado: rodapé, folha de spec.      |
| `aco`        | `#16233A` | Câmeras e portão, em degradê até `noite`.   |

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
| `s2`        | `#E11D2E` | Ação e alerta: botão, sirene, REC. Nunca fundo de bloco.   |
| `s2-quente` | `#F22C3D` | Só o hover do `s2`.                                        |
| `s2-texto`  | `#FF4B57` | O vermelho em letra sobre o noturno (o `s2` não tem contraste). |
| `ambar`     | `#F5B301` | Foco, número e placa. Nunca fundo de bloco.                |

O vermelho é do **sistema**, não da marca.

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

---

## 5. Botões

`app/components/button.tsx`. Um botão cheio por bloco:

| Variante  | Aparência                 | Quando                               |
| --------- | ------------------------- | ------------------------------------ |
| `primary` | `s2` sólido, texto branco | A ação do bloco.                     |
| `outline` | contorno `branco/35`      | O par da principal (manutenção).     |

Retângulo de 2px, `font-display` 600, caixa alta, 20px, altura mínima 56px,
largura total no celular. Todo botão de serviço abre o WhatsApp **com o pedido já
escrito** (`whatsapp(mensagem)` em `app/lib/contact.ts`). O botão de brincar com
a demonstração é só contorno, na cor do texto do bloco, para não competir.

Tamanho e variante são dimensões separadas (`size` cuida de padding, `variant`
de cor): assim nenhum consumidor precisa sobrescrever utilitário via
`className`, o que dependeria da ordem no stylesheet e quebraria em silêncio.

---

## 6. O topo

`app/components/hero.tsx` + `hero.module.css`. Uma casa à noite com tudo que a
empresa instala, cada coisa com o nome em cima.

- A cena inteira vive num quadro 1600x900 igual ao da foto. Cerca, sirene e
  etiquetas usam coordenadas dela, e por isso ficam no lugar em qualquer tela.
- A noite é feita no arquivo (`scripts/prep_noite.py`): céu transparente, casa
  escurecida e luzes acesas. Não há filtro de CSS por cima.
- **A cerca é desenhada** (`app/components/cerca.tsx`): dois lances em cima do
  muro, hastes, isoladores, cinco fios com folga e placa. As peças ficam num
  `<defs>` só; `CercaPerto` reaproveita tudo no bloco da cerca. O metal é fosco
  e quente, porque a luz da casa vem de baixo: nada de azul nem de branco nele.
- **A intro** (`app/intro.tsx` + `intro-cena.ts`) é o monograma em 3D num shader
  próprio, sem biblioteca: faíscas correm os dois "S", o emblema acende e pousa
  na marca da barra. O contorno é o do Orbitron e não muda. Dura 3,5s; toque,
  rolagem ou tecla pulam. Sem placa de vídeo ou com movimento reduzido, a marca
  aparece parada; sem JavaScript, a página abre sozinha.
- O movimento por ponteiro é leve e o `requestAnimationFrame` para quando a cena
  assenta. No toque não há parallax.

---

## 7. Os blocos de serviço

`app/components/servicos.tsx` tem os quatro. **Cada um tem a sua composição**,
tirada do que ele é; não volte para o molde "quadro de um lado, texto do outro"
repetido quatro vezes, que é o que dá cara de página gerada.

- **Câmeras:** a mão com o celular, encostada na base do bloco. A tela é um furo
  na foto; o que aparece atrás é HTML. Mudou a foto, confira a posição da tela
  impressa pelo `prep_banco.py`.
- **Alarme:** foto na largura toda, com o texto na parte escura dela. A sirene
  toca sozinha uma vez, por alguns segundos, quando o bloco aparece.
- **Cerca:** faixa de ponta a ponta, título em cima e botões embaixo.
- **Portão:** quadro dominante. A folha é o recorte da própria foto da casa e a
  garagem atrás dela também é foto. Abre sozinho **uma vez**, na primeira vez
  que a pessoa chega; se ela já mexeu no botão, não.
- **Ambiente é foto, nunca desenho.** Porta, garagem, carro e parede desenhados
  em CSS ou SVG já foram feitos aqui e recusados. Só a cerca é desenhada, porque
  precisa casar com o muro.
- Nenhuma demonstração tem som.
- `rec-dot` pisca em `steps(1)`: é LED, não respiração.

---

## 8. Movimento (regras da casa)

- Decoração e entrada **sempre** dentro de `prefers-reduced-motion:
  no-preference`. O parallax inteiro é desligado nessa preferência; só o
  relógio continua.
- Hover fica com as variantes do Tailwind, que já se limitam a ponteiro fino
  (`@media (hover: hover)`) e portanto não disparam no toque.
- `enter` = entrada no carregamento, só no topo, para o texto estar pronto
  quando a intro abre. Os blocos não têm entrada por rolagem.

---

## 9. Celular

O celular é a maioria das visitas, e o layout de coluna única não é o de
desktop empilhado — algumas peças precisam sair.

- **Linha de blocos sempre com `flex-wrap`.** Sem ele o último bloco empurra o
  documento para fora da tela, e o site inteiro passa a rolar de lado. A
  auditoria falha quando isso acontece (ver `CLAUDE.md`), porque em print o
  defeito é invisível.
- **Tracking cede antes do corpo.** Quando uma linha em monoespaçada não cabe,
  reduza o `letter-spacing` — encolher a fonte contraria §2.

---

## 10. Imagens

Três pastas, papéis distintos:

- `public/images/` — **originais**. Fonte, nunca servidos direto.
- `public/images/web/` — **derivadas**, geradas por
  `python3 scripts/prep_imagens.py`. É o que a página carrega.

- `public/images/banco/` — fotos de banco (Unsplash, uso comercial livre),
  tratadas por `python3 scripts/prep_banco.py` e `prep_cenas.py`. O endereço de cada uma está no
  cabeçalho dos scripts. Só entra foto com licença clara e sem marca d'água.

O `prep_imagens.py` faz duas coisas: derruba o fundo chapado das artes de fabricante
(branco ou verde, que sobre o noturno viram um retângulo aceso) e converte
tudo para WebP com o lado maior limitado. A maioria das visitas vem do
4G.

Ao trocar uma imagem: substitua o original, rode o script, aponte o componente
para a derivada em `/images/web/`.

A prévia do link no WhatsApp é `public/images/og.jpg` (1200x630), com endereço
absoluto em `app/layout.tsx`. Mudou o topo, refaça a foto.

---

## 11. O que não fazer

- Branco puro como fundo ou como texto.
- Raio entre 3px e 999px. Ou é lâmina, ou é círculo de estado.
- Card dentro de bloco, ou bloco com fundo colorido.
- `s2` em letra sobre fundo escuro: use `s2-texto`.
- Inventar preço, prazo, número de clientes ou certificação.
- Cor de marca (`brand-*`) fora do monograma.
- Monoespaçada em parágrafo; Saira Condensed em corpo de texto.
- Sombra clara para simular elevação — use borda e brilho.
- Animação decorativa sem `prefers-reduced-motion`.
- Mexer no monograma. Ele é ativo fechado.
