"use client";

import { useEffect, useState } from "react";
import { asset } from "../lib/asset";
import { CercaPerto } from "./cerca";
import styles from "./demos.module.css";

/* As quatro demonstrações. Cada uma mostra o equipamento trabalhando e responde
   ao toque; nenhuma depende do toque para ser entendida. */

const acao =
  "inline-flex min-h-13 cursor-pointer items-center justify-center rounded-lamina border-2 border-current px-6 font-display text-[1.2rem] font-semibold uppercase leading-none tracking-[0.03em] transition duration-200 hover:-translate-y-0.5 active:translate-y-0";

/* ---------------------------- câmeras ---------------------------- */

const VISTAS = [
  { nome: "Frente", zoom: 128, x: 52, y: 78 },
  { nome: "Portão", zoom: 235, x: 92, y: 74 },
  { nome: "Entrada", zoom: 330, x: 36, y: 66 },
  { nome: "Muro", zoom: 300, x: 4, y: 40 },
];

export function DemoCameras() {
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
  );
}

/* ---------------------------- alarme ---------------------------- */

export function DemoAlarme() {
  const [aberta, setAberta] = useState(false);
  return (
    <div>
      <div className={styles.alarme} data-aberta={aberta}>
        <div className={styles.batente}>
          <div className={styles.escuro} />
          <div className={styles.folha}>
            <i />
            <i />
            <b />
          </div>
          <span className={styles.sensor} />
          <span className={styles.sensorPar} />
        </div>
        <div className={styles.sirene}>
          <span className={styles.ondas} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/web/alarme.webp")} alt="Sirene do alarme" width={500} height={500} loading="lazy" />
        </div>
        <p className={styles.estado} role="status">
          {aberta ? "Porta aberta: sirene tocando" : "Alarme ligado"}
        </p>
      </div>
      <button type="button" className={`${acao} mt-5`} onClick={() => setAberta(!aberta)}>
        {aberta ? "Fechar a porta" : "Abrir a porta"}
      </button>
    </div>
  );
}

/* ---------------------------- cerca ---------------------------- */

export function DemoCerca() {
  const [toques, setToques] = useState(0);
  return (
    <div>
      <div className={styles.cerca}>
        <CercaPerto faisca={toques} />
      </div>
      <button type="button" className={`${acao} mt-5`} onClick={() => setToques(toques + 1)}>
        Encostar no fio
      </button>
    </div>
  );
}

/* ---------------------------- portão ---------------------------- */

/* Recorte da casa do topo, nas coordenadas dela (1600x900). A folha do portão é
   o próprio pedaço da foto, que corre para o lado; atrás, a garagem. */
export function DemoPortao() {
  const [aberto, setAberto] = useState(false);
  const foto = asset("/images/web/casa_noite.webp");
  return (
    <div>
      <div className={styles.portao} data-aberto={aberto}>
        <svg viewBox="740 236 860 574" role="img" aria-label="Garagem de uma casa com portão automático">
          <defs>
            <clipPath id="vao">
              <rect x="815" y="422" width="655" height="317" />
            </clipPath>
            <linearGradient id="parede" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e9cfa2" />
              <stop offset="1" stopColor="#a5855a" />
            </linearGradient>
            <linearGradient id="piso" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5d5348" />
              <stop offset="1" stopColor="#8d7b66" />
            </linearGradient>
          </defs>
          <image href={foto} width="1600" height="900" />
          <g clipPath="url(#vao)">
            <rect x="815" y="422" width="655" height="317" fill="#6d573b" />
            <path d="M815 422h655l-90 34H905z" fill="#c9ae84" />
            <path d="M815 422 905 456v196l-90 87z" fill="#7c6445" />
            <path d="M1470 422l-90 34v196l90 87z" fill="#8a7050" />
            <rect x="905" y="456" width="475" height="196" fill="url(#parede)" />
            <path d="M905 652h475l90 87H815z" fill="url(#piso)" />
            <rect x="1062" y="440" width="160" height="7" rx="3" fill="#fff" />
            {/* prateleira e bicicleta encostada: dá escala à garagem */}
            <g fill="#7a5a3a">
              <rect x="940" y="520" width="150" height="8" />
              <rect x="940" y="574" width="150" height="8" />
            </g>
            <rect x="952" y="494" width="34" height="26" fill="#e11d2e" />
            <rect x="992" y="488" width="28" height="32" fill="#16233a" />
            <rect x="1030" y="500" width="46" height="20" fill="#f5b301" />
            <rect x="958" y="548" width="50" height="26" fill="#5d6b7d" />
            <rect x="1020" y="542" width="30" height="32" fill="#a9b6c5" />
            <g fill="none" stroke="#16233a" strokeWidth="6">
              <circle cx="1200" cy="640" r="38" />
              <circle cx="1310" cy="640" r="38" />
              <path d="M1200 640l28-62h62l20 62M1228 578l34 62h-62M1262 640l28-62M1284 560h20M1220 566h22" strokeWidth="7" stroke="#e11d2e" />
            </g>
            <g className={styles.folhaPortao}>
              <svg x="815" y="422" width="655" height="317" viewBox="815 422 655 317">
                <image href={foto} width="1600" height="900" />
              </svg>
            </g>
          </g>
        </svg>
      </div>
      <button type="button" className={`${acao} mt-5`} onClick={() => setAberto(!aberto)}>
        {aberto ? "Fechar o portão" : "Abrir o portão"}
      </button>
    </div>
  );
}
