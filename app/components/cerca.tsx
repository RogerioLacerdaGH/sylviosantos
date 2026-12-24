import styles from "./hero.module.css";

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
        <linearGradient id="haste" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#5d6b7d" />
          <stop offset="0.3" stopColor="#f2f6fa" />
          <stop offset="0.55" stopColor="#a9b6c5" />
          <stop offset="1" stopColor="#3c4756" />
        </linearGradient>
        <linearGradient id="isolador" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6a7482" />
          <stop offset="0.35" stopColor="#1a2028" />
          <stop offset="1" stopColor="#05070a" />
        </linearGradient>
        <g id="peca-isolador">
          <rect x="-11" y="-3" width="22" height="6" rx="2" fill="url(#isolador)" />
          <rect x="-9" y="-6" width="4" height="12" rx="2" fill="url(#isolador)" />
          <rect x="-2" y="-7" width="4" height="14" rx="2" fill="url(#isolador)" />
          <rect x="5" y="-6" width="4" height="12" rx="2" fill="url(#isolador)" />
        </g>
        <g id="peca-poste">
          {/* sapata parafusada no muro */}
          <path d="M-13 0h26v-5h-26z" fill="#1a222d" />
          <path d="M-13 -5h26v-3h-26z" fill="#8896a7" />
          <circle cx="-8.5" cy="-6.5" r="1.6" fill="#2a3340" />
          <circle cx="8.5" cy="-6.5" r="1.6" fill="#2a3340" />
          <rect x="-4" y={-ALTURA} width="8" height={ALTURA - 8} fill="url(#haste)" />
          <rect x="-5.5" y={-ALTURA - 4} width="11" height="5" rx="1.5" fill="#d5dee8" />
        </g>
        <g id="peca-placa">
          <path d="M-46 -34v-12M46 -34v-12" stroke="#c4ced9" strokeWidth="2" />
          <rect x="-60" y="-36" width="120" height="70" rx="4" fill="#0a0d12" />
          <rect x="-57" y="-33" width="114" height="64" rx="2" fill="#ffc400" />
          <path d="M-32 -20 -13 14h-38z" fill="#0a0d12" strokeLinejoin="round" stroke="#0a0d12" strokeWidth="4" />
          <path d="m-30 -14-7 13h5l-3 12 10-15h-6l5-10z" fill="#ffc400" />
          <text x="-6" y="-13" className={styles.placaMenor}>PERIGO</text>
          <text x="-6" y="5" className={styles.placa}>CERCA</text>
          <text x="-6" y="22" className={styles.placa}>ELÉTRICA</text>
        </g>
      </defs>
  );
}

function Trecho({ lance, atraso = 0 }: { lance: Lance; atraso?: number }) {
  return (
    <g>
      {FIOS.map((h) => (
        <path key={h} d={fio(lance, h)} fill="none" stroke="#c9d5e2" strokeWidth="2.2" />
      ))}
      {FIOS.map((h, i) => (
        <g
          key={h}
          className={styles.choque}
          style={{ animationDelay: `${-(i * 1.7 + atraso)}s` }}
          fill="none"
          strokeLinecap="round"
        >
          <path d={fio(lance, h)} pathLength={100} stroke="#4cc3ff" strokeOpacity="0.28" strokeWidth="13" />
          <path d={fio(lance, h)} pathLength={100} stroke="#e8f8ff" strokeWidth="3.4" />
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
      <use href="#peca-placa" x="267" y="272" />
      <use href="#peca-placa" x="1007" y="209" />
    </svg>
  );
}

const CLOSE: Lance = { x0: -60, x1: 520, y: 176, vaos: 4 };

/** Close da cerca em cima do muro. `faisca` acende o choque no fio do meio. */
export function CercaPerto({ faisca }: { faisca: number }) {
  return (
    <svg viewBox="0 0 460 260" role="img" aria-label="Cerca elétrica em cima do muro, com placa de aviso" className="block size-full" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="reboco" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4a5a75" />
          <stop offset="1" stopColor="#1b2740" />
        </linearGradient>
        <radialGradient id="clarao">
          <stop offset="0" stopColor="#dff6ff" />
          <stop offset="0.25" stopColor="#6fd0ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4cc3ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect y="184" width="460" height="76" fill="url(#reboco)" />
      <rect y="174" width="460" height="12" fill="#8796ad" />
      <rect y="186" width="460" height="5" fill="#0a1222" opacity="0.45" />
      <Trecho lance={CLOSE} />
      <use href="#peca-placa" x="158" y="124" />
      {faisca > 0 && (
        <g key={faisca} className={styles.faisca} transform="translate(302 118)">
          <circle r="62" fill="url(#clarao)" />
          <path
            d="M0 0-14-26-6-24-16-52M0 0 20-20 14-28 38-46M0 0 26 10 24 20 50 26M0 0-22 14-18 22-44 34M0 0 4 28 12 30 6 52"
            fill="none"
            stroke="#f3fcff"
            strokeWidth="2.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
