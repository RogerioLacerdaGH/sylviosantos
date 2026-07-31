import { chromium } from "playwright";
import { servirEstatico } from "./scripts/servir.mjs";

const LIBS = `${process.env.HOME}/.local/lib/playwright-deps/usr/lib/x86_64-linux-gnu`;
const PORT = 3321;
const BASE = `http://localhost:${PORT}`;
const OUT =
  "/mnt/d/pip-temp/claude-1000/-home-rogerio-projetos-sylviosantos-seg/f46ae632-3135-4e0c-a8fd-a9ebb36b833b/scratchpad/mobile";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const server = await servirEstatico(`${process.cwd()}/out`, PORT);
const browser = await chromium.launch({
  env: { ...process.env, LD_LIBRARY_PATH: LIBS },
});

const ALVOS = [
  { nome: "hero", sel: "main section[aria-label='Apresentação']" },
  { nome: "metodo", sel: "#metodo" },
  { nome: "servicos", sel: "#servicos" },
  { nome: "instalacao", sel: "#instalacao" },
  { nome: "equipamentos", sel: "#equipamentos" },
  { nome: "contato", sel: "#contato" },
  { nome: "footer", sel: "footer" },
];

for (const largura of [390, 360]) {
  const page = await browser.newPage({
    viewport: { width: largura, height: 844 },
    deviceScaleFactor: 2,
  });
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForFunction(() => document.fonts.status === "loaded");
  await page.evaluate(() => {
    for (const a of document.getAnimations()) {
      try {
        a.finish();
      } catch {}
    }
  });
  await wait(500);

  /* Detecta transbordo horizontal: é o defeito de mobile que não aparece no
     print, porque o navegador só mostra a barra de rolagem. */
  const largo = await page.evaluate((vw) => {
    const culpados = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
        const pai = el.parentElement;
        /* Só reporta o elemento mais externo que transborda. */
        if (pai && pai.getBoundingClientRect().right > vw + 1) continue;
        culpados.push(
          `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} → ${Math.round(r.left)}..${Math.round(r.right)}`,
        );
      }
    }
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      culpados: culpados.slice(0, 12),
    };
  }, largura);
  console.log(`\n== ${largura}px ==`);
  console.log(`scrollWidth ${largo.scrollW} / innerWidth ${largo.innerW}`);
  for (const c of largo.culpados) console.log("  transborda:", c);

  if (largura !== 390) {
    await page.close();
    continue;
  }

  for (const alvo of ALVOS) {
    const el = page.locator(alvo.sel).first();
    if (alvo.nome === "hero") {
      await page.evaluate(() => window.scrollTo(0, 0));
    } else {
      await el.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, -100));
    }
    await wait(700);
    await el.screenshot({ path: `${OUT}/${alvo.nome}.png`, timeout: 90000 });
    console.log("  ✓", alvo.nome);
  }
  await page.close();
}

await browser.close();
server.close();
