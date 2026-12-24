"use client";

import { useEffect, useRef } from "react";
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
  { nome: "Câmera", x: 40, y: 61 },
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.camera} src={asset("/images/web/camera.webp")} alt="" />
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
        </div>
      </div>

    </section>
  );
}

/* Profundidade: a casa acompanha de leve o ponteiro. Um único requestAnimationFrame escreve os transforms, e ele só roda enquanto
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
