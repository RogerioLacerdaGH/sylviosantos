"use client";

import { useEffect, useRef, useState } from "react";
import Button from "./button";
import Cerca from "./cerca";
import Zap from "./zap";
import { asset } from "../lib/asset";
import { WHATSAPP_URL, external } from "../lib/contact";
import styles from "./hero.module.css";

/* Profundidade de cada camada, de 0 (parada, no infinito) a 1 (colada na
   lente). É o único número que precisa mexer para recalibrar o parallax
   inteiro — ver DESIGN.md §6. */
const CAMADAS = [
  {
    nome: "casa",
    depth: 0.05,
    className: styles.fundo,
    src: asset("/images/web/casa.webp"),
  },
  /* A cerca é a única camada desenhada — ver `cerca.tsx` para o porquê. */
  { nome: "cerca", depth: 0.2, className: styles.cerca, desenho: <Cerca /> },
  {
    nome: "camera",
    depth: 0.36,
    className: styles.camera,
    src: asset("/images/web/camera.webp"),
  },
  {
    nome: "sensor",
    depth: 0.54,
    className: styles.sensor,
    src: asset("/images/web/sensor.webp"),
  },
];

export default function Hero() {
  const palco = useRef<HTMLDivElement>(null);
  const cena = useRef<HTMLDivElement>(null);
  const conteudo = useRef<HTMLDivElement>(null);

  useParallax({ palco, cena, conteudo });

  return (
    <div className={styles.palco} ref={palco}>
      <section className={styles.feed} aria-label="Apresentação">
        <div className={styles.cena} ref={cena} aria-hidden="true">
          {CAMADAS.map((camada) => (
            <div
              key={camada.nome}
              className={`${styles.camada} ${camada.className}`}
              data-depth={camada.depth}
            >
              {/* <img> puro, não next/image: o wrapper dele atrapalha o
                  object-fit numa camada de 112% e o ganho de otimização não
                  compensa perder o controle do enquadramento. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {camada.desenho ?? <img src={camada.src} alt="" />}
            </div>
          ))}
          <div
            className={`${styles.camada} ${styles.nevoa}`}
            data-depth="0.92"
          />
        </div>

        <div className={`${styles.fx} ${styles.varredura}`} aria-hidden="true" />
        <div className={`${styles.fx} scanline`} aria-hidden="true" />
        <div className={`${styles.fx} ${styles.grao}`} aria-hidden="true" />
        <div className={`${styles.fx} ${styles.vinheta}`} aria-hidden="true" />

        <div className={styles.moldura} aria-hidden="true">
          <span className={`${styles.canto} ${styles.tl}`} />
          <span className={`${styles.canto} ${styles.tr}`} />
          <span className={`${styles.canto} ${styles.bl}`} />
          <span className={`${styles.canto} ${styles.br}`} />
        </div>

        <Telemetria />

        <div className={styles.conteudo} ref={conteudo}>
          {/* O tracking cede em tela estreita, não o corpo: com 0.22em a linha
              quebrava em duas e duas linhas de telemetria parecem defeito. */}
          <p className="enter font-mono text-eyebrow tracking-[0.12em] uppercase text-ambar sm:tracking-[0.22em]">
            Segurança eletrônica · Caruaru-PE
          </p>
          <h1 className="enter mt-5 text-hero [animation-delay:1.62s]">
            SEGURANÇA ELETRÔNICA
            <br />
            É COM <em className="not-italic text-s2">SYLVIO SANTOS</em>
          </h1>
          <p className="enter mt-5 max-w-[44ch] text-lead text-nevoa [animation-delay:1.74s]">
            Câmera, alarme, cerca elétrica e tudo que você precisar para sua proteção —
            com a imagem no seu celular e garantia profissional.
          </p>
          <p className="enter mt-5 max-w-[44ch] text-lead text-nevoa [animation-delay:1.74s]">
            com a imagem no seu celular e garantia profissional.
          </p>
          <div className="enter mt-9 flex flex-wrap gap-4 [animation-delay:1.86s]">
            <Button href={WHATSAPP_URL} {...external}>
              <Zap className="size-5" />
              Agendar visita técnica
            </Button>
            <Button href="#servicos" variant="outline">
              Ver o que instalamos
            </Button>
          </div>
        </div>
      </section>
    </div>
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
          encostariam na cantoneira de baixo. */}
      <span className="flex items-center gap-2">
        <span className="rec-dot size-[9px] shrink-0 rounded-full bg-s2" />
        rec · ch 01
        <span className="hidden sm:inline">· setor perimetral</span>
      </span>
      <span className="tabular-nums">
        <span className="hidden sm:inline">{relogio.data} </span>
        {relogio.hora}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   O movimento. Um único requestAnimationFrame lê o estado acumulado pelos
   eventos e escreve os transforms; nenhum listener escreve estilo direto —
   ponteiro dispara dezenas de vezes por frame e engasgaria o compositor.

   A interpolação (`lerp` de 0.07) é o que separa "camera em tripé" de "mão
   trêmula": sem ela o cenário gruda no cursor e denuncia o truque.
   --------------------------------------------------------------------------- */
type Refs = {
  palco: React.RefObject<HTMLDivElement | null>;
  cena: React.RefObject<HTMLDivElement | null>;
  conteudo: React.RefObject<HTMLDivElement | null>;
};

function useParallax({ palco, cena, conteudo }: Refs) {
  useEffect(() => {
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (parado.matches) return;

    const camadas = [
      ...(cena.current?.querySelectorAll<HTMLElement>("[data-depth]") ?? []),
    ].map((el) => ({ el, depth: Number(el.dataset.depth) }));

    let alvoX = 0;
    let alvoY = 0;
    let x = 0;
    let y = 0;
    let scroll = window.scrollY;
    let frame = 0;

    const ponteiro = (e: PointerEvent) => {
      alvoX = (e.clientX / window.innerWidth - 0.5) * 2;
      alvoY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    /* Celular: o giroscópio faz o mesmo papel do ponteiro. O iOS exige
       permissão via gesto do usuário, então lá o evento simplesmente não
       chega e o hero segue no parallax de scroll, sem quebrar. */
    const giro = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      alvoX = Math.max(-1, Math.min(1, e.gamma / 30));
      alvoY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };

    const rolou = () => {
      scroll = window.scrollY;
    };

    const loop = () => {
      x += (alvoX - x) * 0.07;
      y += (alvoY - y) * 0.07;

      const curso = (palco.current?.offsetHeight ?? 0) - window.innerHeight;
      const progresso = curso > 0 ? Math.min(1, scroll / curso) : 0;

      for (const { el, depth } of camadas) {
        const px = -x * 46 * depth;
        const py = -y * 30 * depth - progresso * 260 * depth;
        el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(${1 + depth * 0.06})`;
      }

      if (conteudo.current) {
        conteudo.current.style.transform = `translate3d(${(-x * 10).toFixed(2)}px, ${(progresso * -90).toFixed(2)}px, 0)`;
        /* Some antes do fim do palco: o texto precisa sair de cena enquanto
           ainda há imagem, senão ele encosta na seção seguinte. */
        conteudo.current.style.opacity = String(
          Math.max(0, 1 - progresso * 1.25),
        );
      }

      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", ponteiro, { passive: true });
    window.addEventListener("deviceorientation", giro, { passive: true });
    window.addEventListener("scroll", rolou, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", ponteiro);
      window.removeEventListener("deviceorientation", giro);
      window.removeEventListener("scroll", rolou);
    };
  }, [palco, cena, conteudo]);
}
