"use client";

import { useEffect, useRef, useState } from "react";
import Button from "./button";
import Cerca from "./cerca";
import Zap from "./zap";
import { asset } from "../lib/asset";
import { whatsapp, external } from "../lib/contact";
import styles from "./hero.module.css";

/* O que aparece na cena e onde fica, em % da foto. É o que faz a pessoa
   entender em um olhar o que a empresa instala. */
const ETIQUETAS = [
  { nome: "Cerca elétrica", x: 34, y: 19 },
  { nome: "Alarme", x: 11, y: 57 },
  { nome: "Portão automático", x: 71.5, y: 67 },
];

export default function Hero() {
  const cena = useRef<HTMLDivElement>(null);
  useParallax(cena);

  return (
    <section className={styles.feed} aria-label="Apresentação">
      <div className={styles.conteudo}>
        <h1 className="enter text-hero">
          Segurança eletrônica é&nbsp;com{" "}
          <em className="whitespace-nowrap not-italic text-s2-texto">Sylvio Santos</em>
        </h1>
        <p className="enter mt-5 max-w-[34ch] text-lead text-branco/85 [animation-delay:1.18s]">
          Câmera, alarme, cerca elétrica e portão automático em Caruaru. A
          gente vende, instala e você vê sua casa pelo celular.
        </p>
        <div className="enter mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 [animation-delay:1.26s]">
          <Button href={whatsapp()} size="lg" {...external}>
            <Zap className="size-6" />
            Agendar visita técnica
          </Button>
        </div>
      </div>

      <div className={styles.palco}>
        <div className={styles.cena} ref={cena} aria-hidden="true">
          <div className={styles.casa} data-depth="0.25">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/web/casa_noite.webp")} alt="" width={1600} height={900} fetchPriority="high" />
            <Cerca />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.sirene} src={asset("/images/web/alarme.webp")} alt="" />
            {ETIQUETAS.map((e) => (
              <span
                key={e.nome}
                className={styles.etiqueta}
                style={{ left: `${e.x}%`, top: `${e.y}%` }}
              >
                {e.nome}
              </span>
            ))}
          </div>
          <div className={styles.camera} data-depth="1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/web/camera.webp")} alt="" />
            <span className={styles.etiqueta} style={{ left: "6%", top: "104%" }}>
              Câmera
            </span>
          </div>
        </div>
      </div>

      <Telemetria />
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Telemetria da base do feed. O relógio começa com traços e só ganha valor no
   cliente: hora renderizada no servidor não bate com a do visitante e o React
   acusa divergência de hidratação.
   --------------------------------------------------------------------------- */
function Telemetria() {
  const [relogio, setRelogio] = useState({
    data: "--/--/----",
    hora: "--:--:--",
  });

  useEffect(() => {
    const tick = () => {
      const agora = new Date();
      setRelogio({
        data: agora.toLocaleDateString("pt-BR"),
        hora: agora.toLocaleTimeString("pt-BR"),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-[clamp(20px,3vw,30px)] pb-[clamp(18px,2.4vw,26px)] font-mono text-hud uppercase text-branco/70 [text-shadow:0_1px_6px_rgb(0_0_0/0.8)]"
    >
      {/* Em tela estreita sobra rótulo para uma linha só: setor e data saem, o
          que identifica o canal e a hora fica. Duas linhas de telemetria
          encostariam na borda de baixo. */}
      <span className="flex items-center gap-2">
        <span className="rec-dot size-[9px] shrink-0 rounded-full bg-s2" />
        gravando
      </span>
      <span className="tabular-nums">
        <span className="hidden sm:inline">{relogio.data} </span>
        {relogio.hora}
      </span>
    </div>
  );
}

/* Profundidade: a câmera, mais perto de quem olha, anda mais que a casa. Um
   único requestAnimationFrame escreve os transforms, e ele só roda enquanto
   há movimento a fazer. */
function useParallax(cena: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const camadas = [
      ...(cena.current?.querySelectorAll<HTMLElement>("[data-depth]") ?? []),
    ].map((el) => ({ el, depth: Number(el.dataset.depth) }));
    let alvoX = 0;
    let alvoY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const loop = () => {
      x += (alvoX - x) * 0.07;
      y += (alvoY - y) * 0.07;
      for (const { el, depth } of camadas) {
        el.style.transform = `translate3d(${(-x * 26 * depth).toFixed(2)}px, ${(-y * 16 * depth).toFixed(2)}px, 0)`;
      }
      const falta = Math.abs(alvoX - x) + Math.abs(alvoY - y);
      frame = falta > 0.002 ? requestAnimationFrame(loop) : 0;
    };
    const ponteiro = (e: PointerEvent) => {
      alvoX = (e.clientX / window.innerWidth - 0.5) * 2;
      alvoY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", ponteiro, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", ponteiro);
    };
  }, [cena]);
}
