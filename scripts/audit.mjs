#!/usr/bin/env node
/**
 * Auditoria visual com Playwright.
 *
 * Faz o build de produção, serve a pasta `out/` como o GitHub Pages faria,
 * tira print de cada breakpoint, de cada seção, dos estados de hover e dos
 * frames da intro, e gera audit/index.html como contact sheet para revisão.
 *
 *   npm run audit
 *
 * Saída em audit/ — pasta ignorada pelo git.
 */
import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { servirEstatico } from "./servir.mjs";

/* Caminhos como string: o `path` do screenshot() do Playwright não aceita URL. */
const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, "audit");
/* O que o build de produção escreve — e exatamente o que vai para o GitHub
   Pages. Auditar isto, e não um `next start`, é o que garante que o print é do
   site publicado. */
const SITE = join(ROOT, "out");
const PORT = 3311;
const BASE = `http://localhost:${PORT}`;

/* Estes frames são da versão simples da intro (movimento reduzido), que é CSS e
   dá para cravar no instante. A cena 3D depende de placa de vídeo: confira num
   navegador de verdade. */
const INTRO_FRAMES = [
  { at: 250, name: "intro-01-fade-in", note: "fade in (~0,25s)" },
  { at: 800, name: "intro-02-cheia", note: "opacidade cheia (~0,8s)" },
  { at: 1700, name: "intro-03-fade-out", note: "fade out (~1,7s)" },
  { at: 2400, name: "intro-04-encerrada", note: "encerrada, página liberada (~2,4s)" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, note: "≥1024: hero em 5.4rem, canais em 4 colunas" },
  { name: "tablet", width: 768, height: 1024, note: "768–1023: canais em 2 colunas" },
  { name: "mobile", width: 390, height: 844, note: "≤767: nav colapsada, canais empilhados" },
];

const HERO = "main section[aria-label='Apresentação']";

const SECTIONS = [
  { name: "nav", selector: "header nav", note: "barra reta colada no topo, borda inferior, blur" },
  { name: "hero", selector: HERO, note: "casa à noite, cerca no muro, câmera e etiquetas" },
  { name: "cameras", selector: "#cameras", note: "mão com o celular: 4 câmeras, tocar troca a principal" },
  { name: "alarme", selector: "#alarme", note: "foto da porta na largura toda, sirene" },
  { name: "cerca", selector: "#cerca", note: "faixa de ponta a ponta, cerca sobre o muro" },
  { name: "portao", selector: "#portao", note: "portão abre sozinho e mostra a garagem" },
  { name: "como-funciona", selector: "#como-funciona", note: "instalador + três passos" },
  { name: "contato", selector: "#contato", note: "telefone em letreiro" },
  { name: "footer", selector: "footer", note: "uma linha: marca, serviços e WhatsApp" },
];

/* O Chromium depende de libs (libnspr4, libnss3, libatk…) que não vêm no WSL e
   cuja instalação normal pede root. Este prefixo em espaço de usuário tem os
   .deb extraídos à mão, então basta apontar o loader para lá — sem sudo.
   Se um dia as libs entrarem no sistema, esta linha se torna inofensiva. */
const USER_LIBS = join(
  process.env.HOME ?? "",
  ".local/lib/playwright-deps/usr/lib/x86_64-linux-gnu",
);

/**
 * Sobe o navegador com o prefixo de libs no LD_LIBRARY_PATH. Se ainda faltar
 * dependência, o erro nativo é um muro de log — troca por instrução.
 */
async function launchBrowser() {
  try {
    return await chromium.launch({
      env: {
        ...process.env,
        LD_LIBRARY_PATH: [USER_LIBS, process.env.LD_LIBRARY_PATH]
          .filter(Boolean)
          .join(":"),
      },
    });
  } catch (err) {
    const msg = String(err?.message ?? err);
    if (/shared libraries|libnspr4|libnss3|Executable doesn't exist/.test(msg)) {
      throw new Error(
        [
          "Chromium não subiu: faltam dependências de sistema.",
          "",
          "  sudo npx playwright install-deps chromium",
          "",
          "Ou só o mínimo:",
          "",
          "  sudo apt-get install -y libnspr4 libnss3 libatk1.0-0 \\",
          "    libatk-bridge2.0-0 libatspi2.0-0 libxdamage1",
          "",
          `Erro original: ${msg.split("\n")[0]}`,
        ].join("\n"),
      );
    }
    throw err;
  }
}

/* `selector` recebe o mouse, `frame` é o recorte fotografado — quase sempre um
   ancestral, porque o efeito costuma acontecer em volta do elemento apontado. */
const HOVERS = [
  {
    name: "botao-primario",
    selector: `${HERO} a[href*='wa.me']`,
    frame: HERO,
    note: "vermelho sobe 2px, esquenta e ganha halo",
  },
  {
    name: "botao-contorno",
    selector: "#como-funciona a[href*='wa.me']",
    frame: "#como-funciona",
    note: "contorno e texto viram âmbar, sem preencher",
  },
  {
    name: "link-nav",
    selector: "header nav ul a",
    frame: "header nav",
    note: "o texto clareia",
  },
  {
    name: "whatsapp-nav",
    selector: "header nav a[href*='wa.me']",
    frame: "header nav",
    note: "contorno preenche em vermelho",
  },
];

/**
 * Traz o elemento para a área visível deixando folga para a nav sticky.
 * Sem a folga, `scrollIntoViewIfNeeded` encosta o topo do elemento em y=0, a
 * pílula flutuante fica por cima e o print sai com o cabeçalho da seção
 * coberto — defeito do print, não do site.
 */
async function posicionar(page, locator, { folga = 130 } = {}) {
  await locator.scrollIntoViewIfNeeded();
  await page.evaluate((y) => window.scrollBy(0, -y), folga);
  await page.waitForTimeout(150);
}

/** Roda um comando até o fim, falhando alto se o exit code não for 0. */
function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd: ROOT, stdio: "ignore" });
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`${cmd} ${args.join(" ")} saiu com código ${code}`)),
    );
  });
}

/** Espera o servidor responder, com teto de tempo. */
async function waitForServer(timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      /* ainda subindo */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Servidor não respondeu em ${BASE} dentro do limite`);
}

const shots = [];

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  /* Auditoria roda sobre o build de produção, não sobre o dev server: é o que
     o visitante enxerga, e o `next dev` recusa segunda instância no mesmo
     diretório — um dev server esquecido em outra janela derrubava a rodada. */
  console.log("  · build de produção…");
  await run("npx", ["next", "build"]);

  const server = await servirEstatico(SITE, PORT);
  const browser = await launchBrowser();
  try {
    await waitForServer();

    /* --- Frames da intro --- */
    for (const frame of INTRO_FRAMES) {
      const page = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
      });
      await page.goto(BASE, { waitUntil: "load" });
      await fontsReady(page);
      await page.waitForSelector("[data-modo='simples']", { state: "attached" });
      await seekIntro(page, frame.at);
      await shoot(page, frame.name, frame.note, "Intro");
      await page.close();
    }

    /* --- Breakpoints, página inteira --- */
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
      });
      await page.goto(BASE, { waitUntil: "load" });
      await settle(page);
      await conferirTransbordo(page, vp.name);
      await shoot(page, `pagina-${vp.name}`, vp.note, "Página inteira", {
        fullPage: true,
      });
      await page.close();
    }

    /* --- Seções em 1440, uma por print --- */
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(BASE, { waitUntil: "load" });
    await settle(page);

    for (const section of SECTIONS) {
      const el = page.locator(section.selector).first();
      if ((await el.count()) === 0) {
        console.warn(`  ! seletor sem match, pulando: ${section.selector}`);
        continue;
      }
      /* A nav é sticky: sem folga ela aparece por cima do topo da seção. */
      await posicionar(page, el, { folga: section.selector.includes("nav") ? 0 : 130 });
      await shoot(page, `secao-${section.name}`, section.note, "Seções", {
        locator: el,
      });
    }

    /* --- Estados de hover: o print é o único jeito de conferir se o estado
       existe mesmo e se não quebra o layout ao redor. --- */
    for (const alvo of HOVERS) {
      const el = page.locator(alvo.selector).first();
      if ((await el.count()) === 0) {
        console.warn(`  ! seletor sem match, pulando: ${alvo.selector}`);
        continue;
      }
      /* O conteúdo do hero desaparece conforme o palco rola — é o efeito
         pretendido, mas deixaria o print de hover sem o botão. Ali o único
         enquadramento válido é o topo absoluto da página. */
      if (alvo.frame === HERO) {
        await page.evaluate(() => window.scrollTo(0, 0));
        /* A interpolação do parallax leva ~600ms para assentar. */
        await page.waitForTimeout(800);
      } else {
        await posicionar(page, el, {
          folga: alvo.frame.includes("nav") ? 0 : 130,
        });
      }
      await el.hover();
      /* Tempo das transições (200–500ms) mais folga. */
      await page.waitForTimeout(700);
      await shoot(page, `hover-${alvo.name}`, alvo.note, "Hover", {
        locator: page.locator(alvo.frame).first(),
      });
      /* Tira o mouse de cima para o próximo print sair em repouso. */
      await page.mouse.move(0, 0);
      await page.waitForTimeout(400);
    }

    /* --- Menu mobile aberto --- */
    const mobile = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    await mobile.goto(BASE, { waitUntil: "load" });
    await settle(mobile);
    await mobile.getByRole("button", { name: "Abrir menu" }).click();
    await mobile.waitForTimeout(200);
    await shoot(mobile, "menu-mobile-aberto", "overlay de tela cheia, links empilhados", "Seções");
    await mobile.close();
    await page.close();

    await writeFile(join(OUT, "index.html"), contactSheet(shots));
    console.log(`\n${shots.length} prints em audit/ — abra audit/index.html`);
  } finally {
    await browser.close();
    server.close();
  }
}

/**
 * Acusa rolagem horizontal e aponta quem a causou.
 *
 * É o defeito de mobile que o print não mostra: a página fica mais larga que a
 * tela, o navegador só oferece uma barra de rolagem lateral, e nos screenshots
 * tudo parece normal. Já aconteceu duas vezes aqui — a última foi uma linha de
 * três blocos que perdeu o `flex-wrap` e empurrou o documento 60px para fora.
 *
 * Um ancestral que corta (`overflow` diferente de `visible`) tira o elemento
 * da lista: ele é largo, mas não empurra nada — é o caso das camadas do hero,
 * que são 112% da tela de propósito.
 */
async function conferirTransbordo(page, nome) {
  const largura = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const culpados = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.right <= vw + 1) continue;
      let cortado = false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        if (getComputedStyle(p).overflowX !== "visible") {
          cortado = true;
          break;
        }
      }
      if (cortado) continue;
      const classe = String(el.className).slice(0, 70);
      culpados.push(`${el.tagName.toLowerCase()}.${classe} → sai em ${Math.round(r.right)}px`);
    }
    return { scroll: document.documentElement.scrollWidth, vw, culpados };
  });

  if (largura.scroll <= largura.vw + 1) return;

  console.warn(
    `  ! ${nome}: a página rola de lado (${largura.scroll}px numa tela de ${largura.vw}px)`,
  );
  for (const culpado of largura.culpados.slice(0, 6)) {
    console.warn(`      ${culpado}`);
  }
  process.exitCode = 1;
}

async function fontsReady(page) {
  await page.waitForFunction(() => document.fonts.status === "loaded");
}

/**
 * Posiciona a intro num instante exato da animação, em vez de tentar
 * cronometrar o print pelo relógio de parede.
 *
 * Por que: a animação começa no primeiro paint, que acontece antes do
 * `domcontentloaded` — e no primeiro acesso ao servidor o DCL pode levar
 * segundos. Esperar "250ms depois do goto" já caía fora dos 2s da animação, e
 * o print saía com a intro encerrada. Pausar e cravar o currentTime torna cada
 * frame determinístico e reprodutível.
 */
async function seekIntro(page, ms) {
  await page.evaluate((at) => {
    /* Só as animações da intro: as de scroll (`animation-timeline: view()`) são
       progress-based e recusam currentTime em milissegundos. O nome vem do CSS
       module, então carrega o prefixo do arquivo. */
    for (const anim of document.getAnimations()) {
      if (!anim.animationName?.includes("intro")) continue;
      anim.pause();
      anim.currentTime = at;
    }
  }, ms);
  /* Um frame para o compositor aplicar o novo currentTime. */
  await page.waitForTimeout(80);
}

/**
 * Prepara a página para print: leva a intro e as entradas ao estado final.
 * As animações de scroll ficam de fora — elas já estão na posição certa para
 * o trecho visível, e forçar `finish()` numa animação progress-based lança.
 */
async function settle(page) {
  await fontsReady(page);
  /* A cena 3D não é animação CSS: espera ela terminar. */
  await page.waitForFunction(() => !document.querySelector("[data-modo='cena']"));
  await page.evaluate(() => {
    for (const anim of document.getAnimations()) {
      try {
        anim.finish();
      } catch {
        /* progress-based (scroll): não tem fim absoluto, segue como está */
      }
    }
  });
  await page.waitForTimeout(160);
}

async function shoot(page, name, note, group, { fullPage, locator } = {}) {
  const file = `${name}.png`;
  const target = locator ?? page;
  /* Teto generoso: a primeira captura de cada página rasteriza o hero inteiro
     — cinco camadas com blur, grayscale e drop-shadow — e passa bem dos 30s
     padrão do Playwright em máquina carregada. */
  await target.screenshot({
    path: join(OUT, file),
    timeout: 90_000,
    ...(locator ? {} : { fullPage: Boolean(fullPage) }),
  });
  shots.push({ file, name, note, group });
  console.log(`  ✓ ${file}`);
}

function contactSheet(items) {
  const groups = [...new Set(items.map((i) => i.group))];
  const body = groups
    .map(
      (group) => `<h2>${group}</h2>
    <div class="grid">
      ${items
        .filter((i) => i.group === group)
        .map(
          (i) => `<figure>
        <a href="${i.file}" target="_blank"><img src="${i.file}" alt="${i.name}" loading="lazy"></a>
        <figcaption><strong>${i.name}</strong><span>${i.note}</span></figcaption>
      </figure>`,
        )
        .join("\n      ")}
    </div>`,
    )
    .join("\n    ");

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Auditoria visual — Sylvio Santos Segurança Eletrônica</title>
<style>
  :root { color-scheme: light dark }
  body { margin:0; padding:48px; background:#f3f0ee; color:#141413;
         font:450 16px/1.4 system-ui, sans-serif }
  h1 { font-size:36px; font-weight:500; letter-spacing:-.02em; margin:0 0 8px }
  p.meta { color:#696969; margin:0 0 48px }
  h2 { font-size:14px; font-weight:700; letter-spacing:.04em; text-transform:uppercase;
       margin:56px 0 20px; display:flex; align-items:center; gap:8px }
  h2::before { content:""; width:6px; height:6px; border-radius:999px; background:#f37338 }
  .grid { display:grid; gap:32px; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)) }
  figure { margin:0 }
  img { width:100%; display:block; border-radius:20px; background:#fff;
        box-shadow:0 24px 48px rgb(0 0 0 / .08) }
  figcaption { margin-top:12px; display:flex; flex-direction:column; gap:2px }
  figcaption span { color:#696969; font-size:14px }
  @media (prefers-color-scheme: dark) {
    body { background:#141413; color:#fcfbfa }
    p.meta, figcaption span { color:#d1cdc7 }
  }
</style>
</head>
<body>
  <h1>Auditoria visual</h1>
  <p class="meta">${items.length} prints · gerado em ${new Date().toLocaleString("pt-BR")}</p>
  ${body}
</body>
</html>
`;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
