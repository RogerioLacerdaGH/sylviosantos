import { spawn } from "node:child_process";
import { chromium } from "playwright";
const P = `${process.env.HOME}/.local/lib/playwright-deps/usr/lib/x86_64-linux-gnu`;
const PORT = 3315, BASE = `http://localhost:${PORT}`;
const DIR = "/mnt/d/pip-temp/claude-1000/-home-rogerio-projetos-sylviosantos-seg/c9262d40-187d-46d7-ac2d-3528e07dbea0/scratchpad/video";
const server = spawn("npx", ["next","start","--port",String(PORT)], { stdio:"ignore", detached:true });
const wait = ms => new Promise(r => setTimeout(r, ms));
for (let i=0;i<60;i++){ try { if ((await fetch(BASE)).ok) break } catch {} await wait(500) }
const browser = await chromium.launch({ env:{...process.env, LD_LIBRARY_PATH:P} });
const ctx = await browser.newContext({
  viewport: { width: 900, height: 500 },
  recordVideo: { dir: DIR, size: { width: 900, height: 500 } },
});
const page = await ctx.newPage();
await page.goto(BASE, { waitUntil: "load" });
await wait(3000);
// enquadra os botões do hero
await page.evaluate(() => window.scrollTo(0, 180));
await wait(600);
console.log("posição do mouse: fora");
await page.mouse.move(10, 10);
await wait(500);
const btn = page.locator("main a").filter({ hasText: "Ver serviços" });
const box = await btn.boundingBox();
console.log("caixa do botão:", JSON.stringify(box));
// entra devagar para o vídeo pegar o primeiro frame do hover
await page.mouse.move(box.x + box.width/2, box.y + box.height/2, { steps: 2 });
await wait(1200);
await page.mouse.move(10, 10);
await wait(800);
await ctx.close();
await browser.close();
try { process.kill(-server.pid, "SIGTERM") } catch {}
console.log("vídeo em", DIR);
