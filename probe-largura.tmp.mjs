import { chromium } from "playwright";
import { servirEstatico } from "./scripts/servir.mjs";

const LIBS = `${process.env.HOME}/.local/lib/playwright-deps/usr/lib/x86_64-linux-gnu`;
const PORT = 3323;
const server = await servirEstatico(`${process.cwd()}/out`, PORT);
const browser = await chromium.launch({
  env: { ...process.env, LD_LIBRARY_PATH: LIBS },
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(`http://localhost:${PORT}`, { waitUntil: "load" });
await page.waitForTimeout(1500);

console.log(
  await page.evaluate(() => {
    const vw = window.innerWidth;
    const linhas = [];
    for (const el of document.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.right <= vw + 1) continue;
      /* Um ancestral que corta o transbordo mata o assunto: o elemento é
         largo, mas não empurra o documento. */
      let cortado = false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") {
          cortado = true;
          break;
        }
      }
      if (cortado) continue;
      linhas.push(
        `${el.tagName.toLowerCase()}#${el.id || "-"}.${String(el.className).slice(0, 70)} → ${Math.round(r.left)}..${Math.round(r.right)}`,
      );
    }
    return {
      scrollWidth: document.documentElement.scrollWidth,
      bodyScroll: document.body.scrollWidth,
      semCorte: linhas.slice(0, 15),
    };
  }),
);

await browser.close();
server.close();
