"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Button from "./button";
import { CercaPerto } from "./cerca";
import Zap from "./zap";
import { asset } from "../lib/asset";
import { whatsapp, external } from "../lib/contact";
import styles from "./servicos.module.css";

/* Os quatro serviços. Cada um tem a sua composição, tirada do que ele é: a mão
   que segura o celular, a sala escura, o muro de ponta a ponta, a garagem
   grande. O que se repete é só o título, a frase e o botão vermelho. */

const largura = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const frase = "text-lead text-branco/80";

/** O botão da demonstração: contorno, para não competir com o vermelho. */
function Acao({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center rounded-lamina border-[1.5px] border-branco/45 px-7 font-display text-[1.25rem] font-semibold uppercase leading-none tracking-[0.03em] transition-colors duration-200 hover:border-branco sm:w-auto"
    >
      {children}
    </button>
  );
}

function Pedir({ mensagem, children }: { mensagem: string; children: string }) {
  return (
    <Button
      href={whatsapp(`Olá! Vi o site e quero um orçamento de ${mensagem}`)}
      size="lg"
      className="w-full sm:w-auto"
      {...external}
    >
      <Zap className="size-6" />
      {children}
    </Button>
  );
}

/** Chama `aoVer` uma vez, quando a peça já está bem visível na tela. */
function usePrimeiraVez(ref: RefObject<HTMLElement | null>, aoVer: () => void) {
  const acao = useRef(aoVer);
  useEffect(() => {
    if (!ref.current) return;
    let espera = 0;
    const olho = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        olho.disconnect();
        espera = window.setTimeout(() => acao.current(), 400);
      },
      { threshold: 0.6 },
    );
    olho.observe(ref.current);
    return () => {
      olho.disconnect();
      clearTimeout(espera);
    };
  }, [ref]);
}

/* ---------------------------- câmeras ---------------------------- */

const VISTAS = [
  { nome: "Frente", zoom: 128, x: 52, y: 78 },
  { nome: "Portão", zoom: 235, x: 92, y: 74 },
  { nome: "Entrada", zoom: 330, x: 36, y: 66 },
  { nome: "Muro", zoom: 300, x: 4, y: 40 },
];

export function Cameras() {
  const [aberta, setAberta] = useState(0);
  const [hora, setHora] = useState("--:--:--");

  useEffect(() => {
    const tique = () => setHora(new Date().toLocaleTimeString("pt-BR"));
    tique();
    const id = setInterval(tique, 1000);
    return () => clearInterval(id);
  }, []);

  const imagem = (i: number) => ({
    backgroundImage: `url(${asset("/images/web/casa_noite.webp")})`,
    backgroundSize: `${VISTAS[i].zoom}% auto`,
    backgroundPosition: `${VISTAS[i].x}% ${VISTAS[i].y}%`,
  });

  return (
    <section id="cameras" className="overflow-hidden bg-linear-to-b from-aco to-noite">
      <div className={`${largura} grid gap-x-10 pt-16 pb-16 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:pt-24 lg:pb-0`}>
        <div className="lg:pt-10">
          <h2 className="text-section text-balance">Veja sua casa pelo celular</h2>
          <p className={`${frase} mt-5 max-w-[32ch]`}>
            As câmeras gravam e você acompanha as imagens de onde estiver.
            Toque numa câmera para ver.
          </p>
        </div>

        <div className="mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <div className={styles.mao}>
            <div className={styles.tela}>
              <p className={styles.barra}>Minha casa</p>
              <div className={styles.principal} style={imagem(aberta)}>
                <span className={styles.rec}>
                  <i className="rec-dot" />
                  {VISTAS[aberta].nome}
                </span>
                <span className={styles.hora}>{hora}</span>
              </div>
              <div className={styles.grade}>
                {VISTAS.map((v, i) => (
                  <button
                    key={v.nome}
                    type="button"
                    aria-pressed={i === aberta}
                    onClick={() => setAberta(i)}
                    className={styles.vista}
                  >
                    <span style={imagem(i)} />
                    {v.nome}
                  </button>
                ))}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/web/mao_celular.webp")}
              alt="Mão segurando um celular com as imagens das câmeras da casa"
              width={990}
              height={950}
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-12 lg:mt-9 lg:pb-14">
          <div>
            <Pedir mensagem="câmeras para o meu imóvel.">Quero câmeras</Pedir>
          </div>
          <figure className="hidden items-end gap-6 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/web/kit_cameras_drv.webp")}
              alt="Quatro câmeras e um gravador Intelbras"
              width={806}
              height={373}
              loading="lazy"
              className="w-[220px] xl:w-[300px]"
            />
            <figcaption className="whitespace-nowrap text-mini text-nevoa">Câmeras e gravador</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- alarme ---------------------------- */

/* A foto ocupa a largura toda e o preto dela é o fundo do bloco (`screen`).
   Na primeira vez que a pessoa chega, a sirene dispara por alguns segundos. */
export function Alarme() {
  const cena = useRef<HTMLDivElement>(null);
  const [tocando, setTocando] = useState(false);
  usePrimeiraVez(cena, () => setTocando(true));

  useEffect(() => {
    if (!tocando) return;
    const id = setTimeout(() => setTocando(false), 6500);
    return () => clearTimeout(id);
  }, [tocando]);

  return (
    <section id="alarme" className="relative overflow-hidden bg-noite" data-tocando={tocando || undefined}>
      <div ref={cena} className={styles.sala}>
        <div className={styles.quadro}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.porta}
            src={asset("/images/web/porta.webp")}
            alt="Porta se abrindo numa sala escura"
            width={1800}
            height={1256}
            loading="lazy"
          />
          <span className={styles.vermelho} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.sirene} src={asset("/images/web/alarme.webp")} alt="Sirene na parede" loading="lazy" />
        </div>
      </div>

      <div className={`${largura} relative pt-8 pb-16 lg:flex lg:min-h-[680px] lg:flex-col lg:justify-center lg:py-20`}>
        <h2 className="text-section">
          Abriu a porta,
          <br />a sirene toca
        </h2>
        <p className={`${frase} mt-5 max-w-[32ch]`}>
          Sensores na porta e dentro de casa avisam na hora. Você liga e
          desliga pelo controle.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Pedir mensagem="alarme para o meu imóvel.">Quero alarme</Pedir>
          <Acao onClick={() => setTocando(!tocando)}>
            {tocando ? "Desligar a sirene" : "Tocar a sirene"}
          </Acao>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- cerca ---------------------------- */

export function CercaEletrica() {
  const [toques, setToques] = useState(0);
  return (
    <section id="cerca" className="overflow-hidden bg-azul pt-16 pb-16 lg:pt-24 lg:pb-20">
      <h2 className={`${largura} text-section`}>Quem tenta pular leva choque</h2>
      <div className={styles.muro}>
        <CercaPerto faisca={toques} />
      </div>
      <div className={`${largura} mt-8 flex flex-col gap-7 lg:mt-10 lg:flex-row lg:items-center lg:justify-between`}>
        <p className={`${frase} max-w-[36ch]`}>
          Hastes, fios e a central que liga a cerca, instalados no seu muro.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row-reverse sm:justify-end">
          <Pedir mensagem="cerca elétrica para o meu muro.">Quero cerca elétrica</Pedir>
          <Acao onClick={() => setToques(toques + 1)}>Encostar no fio</Acao>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- portão ---------------------------- */

/* Recorte da casa do topo, nas coordenadas dela (1600x900). A folha do portão é
   o próprio pedaço da foto, que corre para o lado e mostra a garagem. */
export function Portao() {
  const quadro = useRef<HTMLDivElement>(null);
  // null: ninguém mexeu ainda, e a primeira visita pode abrir sozinha
  const [aberto, setAberto] = useState<boolean | null>(null);
  usePrimeiraVez(quadro, () => setAberto((a) => a ?? true));
  const foto = asset("/images/web/casa_noite.webp");

  return (
    <section id="portao" className="overflow-hidden bg-noite pt-16 pb-16 lg:pt-24 lg:pb-24">
      <h2 className={`${largura} text-section text-balance`}>Abra o portão sem sair do carro</h2>
      <div className={`${largura} mt-9 grid gap-x-10 lg:mt-12 lg:grid-cols-[3fr_1fr]`}>
        <div ref={quadro} className={styles.portao} data-aberto={aberto ?? false}>
          <svg viewBox="740 300 860 480" role="img" aria-label="Portão automático abrindo a garagem de uma casa à noite">
            <defs>
              <clipPath id="vao">
                <rect x="815" y="422" width="655" height="317" />
              </clipPath>
              <linearGradient id="verga" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#000" stopOpacity="0.75" />
                <stop offset="1" stopColor="#000" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="farol">
                <stop offset="0" stopColor="#fff6e2" stopOpacity="0.95" />
                <stop offset="0.14" stopColor="#ffe6b8" stopOpacity="0.34" />
                <stop offset="0.45" stopColor="#ffd9a0" stopOpacity="0.09" />
                <stop offset="1" stopColor="#ffcf8a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <image href={foto} width="1600" height="900" />
            <g clipPath="url(#vao)">
              <image href={asset("/images/web/garagem.webp")} x="815" y="422" width="655" height="317" preserveAspectRatio="none" />
              <rect x="815" y="422" width="655" height="46" fill="url(#verga)" />
              <g className={styles.folha}>
                <svg x="815" y="422" width="655" height="317" viewBox="815 422 655 317">
                  <image href={foto} width="1600" height="900" />
                </svg>
              </g>
            </g>
            <g className={styles.farois}>
              <circle cx="933" cy="601" r="120" fill="url(#farol)" />
              <circle cx="1194" cy="601" r="105" fill="url(#farol)" />
              <ellipse cx="1050" cy="752" rx="330" ry="34" fill="url(#farol)" opacity="0.55" />
            </g>
          </svg>
        </div>

        <div className="mt-6 flex flex-col gap-6 lg:mt-0 lg:justify-end">
          <figure className="mb-auto hidden lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/web/kit_motor.webp")}
              alt="Motor de portão, placa eletrônica, dois controles e cremalheiras"
              width={634}
              height={633}
              loading="lazy"
              className="w-[200px]"
            />
            <figcaption className="mt-3 text-mini text-nevoa">Motor e controles</figcaption>
          </figure>
          <p className={`${frase} order-2 lg:order-none`}>
            Motor para portão de correr ou basculante, com controle remoto.
          </p>
          <div className="order-3 lg:order-none">
            <Pedir mensagem="motor para o meu portão.">Quero motor</Pedir>
          </div>
          <div className="order-1 lg:order-none">
            <Acao onClick={() => setAberto(!aberto)}>
              {aberto ? "Fechar o portão" : "Abrir o portão"}
            </Acao>
          </div>
        </div>
      </div>
    </section>
  );
}
