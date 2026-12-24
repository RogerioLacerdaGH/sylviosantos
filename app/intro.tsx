"use client";

import { useEffect, useRef } from "react";
import SSMark from "./components/ss-mark";
import { criaCena, T_FIM, T_SAIDA } from "./intro-cena";
import styles from "./intro.module.css";

/* Três caminhos, escolhidos aqui e pintados pelo CSS via `data-modo`:
   - "cena": o SS em 3D (intro-cena.ts);
   - "simples": a marca parada, com fade. Para quem pede menos movimento e para
     aparelho sem placa de vídeo;
   - nenhum: se o JavaScript não chegar, o CSS abre a página sozinho. */
export default function Intro() {
  const caixa = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = caixa.current, canvas = tela.current;
    if (!el || !canvas) return;
    // conexão lenta: se a página já está se abrindo sozinha, não volta atrás
    const passou = Number(el.getAnimations()[0]?.currentTime ?? 0);
    if (passou > 2400) return;

    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raiz = document.documentElement;
    const cena = parado ? null : criaCena(canvas, document.querySelector("[data-marca-barra] > span"));
    if (!cena) {
      el.dataset.modo = "simples";
      return;
    }
    el.dataset.modo = "cena";
    raiz.dataset.intro = "";

    let raf = 0, inicio = 0, antes = 0, lentos = 0;
    const acaba = () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointerdown", pula);
      removeEventListener("wheel", pula);
      removeEventListener("keydown", pula);
      delete raiz.dataset.intro;
      el.dataset.modo = "fim";
    };
    // quem toca, rola ou digita quer o site: vai direto para a saída
    const pula = () => {
      inicio = Math.min(inicio, performance.now() - T_SAIDA * 1000);
    };
    const passo = (agora: number) => {
      inicio ||= agora;
      const t = (agora - inicio) / 1000;
      if (t >= T_FIM) {
        acaba();
        cena.fecha();
        return;
      }
      // aparelho que não acompanha ganha uma tela com menos pontos
      if (antes && agora - antes > 30 && ++lentos === 4) {
        cena.alivia();
        lentos = 0;
      }
      antes = agora;
      cena.quadro(t);
      raf = requestAnimationFrame(passo);
    };
    addEventListener("pointerdown", pula, { passive: true });
    addEventListener("wheel", pula, { passive: true });
    addEventListener("keydown", pula);
    cena.quadro(0); // aquece a placa antes de o relógio começar
    raf = requestAnimationFrame(passo);
    return acaba;
  }, []);

  return (
    <div ref={caixa} className={styles.overlay} aria-hidden="true">
      <canvas ref={tela} className={styles.tela} />
      <div className={styles.stage}>
        <SSMark className={styles.mark} />
      </div>
    </div>
  );
}
