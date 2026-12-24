import { asset } from "../lib/asset";
import styles from "./cerca.module.css";

/* A cerca elétrica do topo, desenhada em cima do muro da foto.

   O viewBox é o da foto (1600x900, ver scripts/prep_noite.py), então a cerca
   pousa no reboco em qualquer largura de tela. São dois lances porque a
   fachada tem duas alturas: o muro da entrada e a laje da garagem.

   O choque é um traço curto que corre por cima do fio (`stroke-dashoffset`), e
   o brilho dele é um segundo traço largo e transparente: filtro de blur aqui
   repintaria a cena inteira a cada quadro. */

type Lance = { x0: number; x1: number; y: number; vaos: number };

const LANCES: Lance[] = [
  { x0: 62, x1: 746, y: 335, vaos: 5 },
  { x0: 782, x1: 1532, y: 272, vaos: 5 },
];
const ALTURA = 112;
/* Altura de cada fio, a partir do topo do muro. */
const FIOS = [24, 44, 64, 84, 104];

const postes = ({ x0, x1, vaos }: Lance) =>
  Array.from({ length: vaos + 1 }, (_, i) => x0 + ((x1 - x0) / vaos) * i);

/* O fio cede um pouco entre um poste e outro; reto demais parece régua. */
const fio = (lance: Lance, h: number) => {
  const xs = postes(lance);
  const y = lance.y - h;
  return xs
    .slice(1)
    .reduce(
      (d, x, i) => `${d} Q${(xs[i] + x) / 2} ${y + 5} ${x} ${y}`,
      `M${xs[0]} ${y}`,
    );
};

/** As peças ficam numa defs só, no topo da página; o close as reaproveita. */
function Pecas() {
  return (
      <defs>
        {/* Alumínio fosco. A luz da casa vem de baixo e é quente; o céu só
            esfria a ponta. */}
        <linearGradient id="haste" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3a3632" />
          <stop offset="0.35" stopColor="#a89c8c" />
          <stop offset="0.6" stopColor="#6e655b" />
          <stop offset="1" stopColor="#2a2826" />
        </linearGradient>
        <linearGradient id="calor" x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#d9a766" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#d9a766" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="isolador" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a5048" />
          <stop offset="0.4" stopColor="#1c1a19" />
          <stop offset="1" stopColor="#0c0b0b" />
        </linearGradient>
        <linearGradient id="chapa" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9a21b" />
          <stop offset="1" stopColor="#b98212" />
        </linearGradient>
        <g id="peca-isolador" fill="url(#isolador)">
          <rect x="-7.5" y="-2" width="15" height="4" rx="1.5" />
          <rect x="-6.5" y="-4.4" width="2.8" height="8.8" rx="1.4" />
          <rect x="-1.4" y="-5" width="2.8" height="10" rx="1.4" />
          <rect x="3.7" y="-4.4" width="2.8" height="8.8" rx="1.4" />
        </g>
        <g id="peca-poste">
          <path d="M-10 0h20v-4h-20z" fill="#2b2926" />
          <path d="M-10 -4h20v-2h-20z" fill="#8c8172" />
          <rect x="-3" y={-ALTURA} width="6" height={ALTURA - 6} fill="url(#haste)" />
          <rect x="-3" y={-ALTURA} width="6" height={ALTURA - 6} fill="url(#calor)" />
          <rect x="-4" y={-ALTURA - 3} width="8" height="4" rx="1" fill="#8c8172" />
        </g>
        {/* No topo a placa é pequena: só o raio, que se lê de longe. */}
        <g id="peca-aviso">
          <rect x="-39" y="-23" width="78" height="46" rx="2" fill="#17130e" />
          <rect x="-37" y="-21" width="74" height="42" rx="1" fill="url(#chapa)" />
          <path d="M0 -17 19 15h-38z" fill="#17130e" />
          <path d="m3 -8-7 12h5l-3 9 9-12h-6l4-9z" fill="#d9a21b" />
        </g>
        <g id="peca-placa">
          <rect x="-62" y="-36" width="124" height="72" rx="3" fill="#17130e" />
          <rect x="-59.5" y="-33.5" width="119" height="67" rx="1.5" fill="url(#chapa)" />
          <path d="M-35 -19 -16 14h-38z" fill="#17130e" />
          <path d="m-32 -10-7 12h5l-3 9 9-12h-6l4-9z" fill="#d9a21b" />
          <text x="-9" y="-12" className={styles.placaMenor}>PERIGO</text>
          <text x="-9" y="7" className={styles.placa}>CERCA</text>
          <text x="-9" y="25" className={styles.placa}>ELÉTRICA</text>
        </g>
      </defs>
  );
}

function Trecho({ lance, atraso = 0 }: { lance: Lance; atraso?: number }) {
  return (
    <g>
      {FIOS.map((h) => (
        <path key={h} d={fio(lance, h)} fill="none" stroke="#9c9184" strokeWidth="1.4" />
      ))}
      {FIOS.map((h, i) => (
        <g
          key={h}
          className={styles.choque}
          style={{ animationDelay: `${-(i * 1.7 + atraso)}s` }}
          fill="none"
          strokeLinecap="round"
        >
          <path d={fio(lance, h)} pathLength={100} stroke="#ffc77a" strokeOpacity="0.18" strokeWidth="8" />
          <path d={fio(lance, h)} pathLength={100} stroke="#fff3dc" strokeWidth="2.2" />
        </g>
      ))}
      {postes(lance).map((x) => (
        <g key={x} transform={`translate(${x} ${lance.y})`}>
          <use href="#peca-poste" />
          {FIOS.map((h) => (
            <use key={h} href="#peca-isolador" y={-h} />
          ))}
        </g>
      ))}
    </g>
  );
}

export default function Cerca() {
  return (
    <svg viewBox="0 0 1600 900" aria-hidden="true" focusable="false">
      <Pecas />
      {LANCES.map((lance, l) => (
        <Trecho key={lance.x0} lance={lance} atraso={l * 0.9} />
      ))}
      <use href="#peca-aviso" x="404" y="271" />
    </svg>
  );
}

/* A faixa da seção da cerca: 1440x380, com o muro em 262. A cerca é a mesma do
   topo, 1,75 vez maior, e a placa cai no meio para sobreviver ao corte do
   celular. */
const FAIXA: Lance = { x0: -60, x1: 883, y: 0, vaos: 5 };

/** `faisca` muda a cada toque e acende um choque novo no fio. */
export function CercaPerto({ faisca }: { faisca: number }) {
  return (
    <svg viewBox="0 0 1440 380" role="img" aria-label="Cerca elétrica em cima do muro, com placa de aviso" className="block size-full" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="ceu" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0e1724" />
          <stop offset="0.6" stopColor="#152540" />
          <stop offset="1" stopColor="#2c3040" />
        </linearGradient>
        <radialGradient id="clarao">
          <stop offset="0" stopColor="#f4fbff" />
          <stop offset="0.18" stopColor="#bfe3ff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#bfe3ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="380" fill="url(#ceu)" />
      <image href={asset("/images/web/muro.webp")} x="0" y="250" width="1440" height="150" preserveAspectRatio="none" />
      <g transform="translate(0 256) scale(1.75)">
        <Trecho lance={FAIXA} />
        <use href="#peca-placa" x="411" y="-54" />
        {faisca > 0 && (
          <g key={faisca} className={styles.faisca} transform="translate(537 -64)">
            <circle r="70" fill="url(#clarao)" />
            <path
              d="M0 0-9-15-5-14-13-34M0 0 13-12 9-17 25-29M0 0 17 5 15 11 33 15M0 0-15 8-12 13-30 20M0 0 3 17 8 18 4 34"
              fill="none"
              stroke="#f4fbff"
              strokeWidth="1.3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
