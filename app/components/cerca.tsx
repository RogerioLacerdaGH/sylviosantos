/* Camada 2 do hero: a cerca elétrica, desenhada em vez de fotografada.

   A foto de campo era um fragmento — só cobria um canto da tela e, esticada
   para atravessar, perdia a malha. Desenhada, a barreira vai de borda a borda
   em qualquer largura, os fios ficam retos de verdade e a silhueta sai na cor
   exata do sistema, sem depender de filtro para virar noite.

   Tudo aqui é decoração: a camada inteira é `aria-hidden` no hero. */
export default function Cerca() {
  return (
    <svg
      viewBox="0 0 1600 500"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* A malha é padrão, não desenho: assim ela acompanha a escala do
            viewBox sem virar um arquivo de mil linhas. 34px é o passo que, na
            largura de tela cheia, cai perto do tamanho real de um alambrado. */}
        <pattern
          id="cerca-malha"
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 34 L34 0 M0 0 L34 34"
            stroke="var(--color-aco)"
            strokeWidth="3"
            fill="none"
          />
        </pattern>
      </defs>

      <rect y="190" width="1600" height="310" fill="url(#cerca-malha)" opacity="0.8" />
      {/* Travessa que remata o alambrado por cima. */}
      <rect y="184" width="1600" height="6" fill="#111d2e" />

      {/* Os quatro fios eletrificados, acima do alambrado — é essa faixa que
          identifica a cerca elétrica de longe. */}
      <g stroke="#243851" strokeWidth="3">
        {FIOS.map((y) => (
          <line key={y} x1="0" y1={y} x2="1600" y2={y} />
        ))}
      </g>

      {POSTES.map((x) => (
        <g key={x}>
          <rect x={x} y="18" width="18" height="482" fill="#0b1420" />
          {/* Fio de luz na quina esquerda do poste: sem ele o tubo é um
              retângulo chapado e some contra a malha. */}
          <rect x={x} y="18" width="4" height="482" fill="var(--color-grade)" />
          {FIOS.map((y) => (
            <ellipse key={y} cx={x + 9} cy={y} rx="21" ry="8" fill="#070a0f" />
          ))}
        </g>
      ))}
    </svg>
  );
}

const FIOS = [46, 82, 118, 154];
const POSTES = [120, 520, 920, 1320];
