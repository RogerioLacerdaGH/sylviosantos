import type { ComponentPropsWithoutRef, ReactNode } from "react";

/* Variantes do DESIGN.md §5. Só existem três, e a hierarquia é rígida:
   `primary` é o vermelho de alerta e só aparece uma vez por tela cheia;
   `outline` é o par dele; `ghost` é link com cara de botão, para ação
   terciária. Não existe botão sólido claro — branco cheio sobre o noturno
   vira farol e rouba a hierarquia do vermelho. */
type Variant = "primary" | "outline" | "ghost";

/* Tamanho e variante moram em dimensões separadas de propósito: variante só
   cuida de cor e borda, tamanho só de padding. Assim nenhum consumidor precisa
   sobrescrever `px-*` via className — sobrescrita entre utilitários do mesmo
   tipo depende da ordem no stylesheet, não da ordem no atributo. */
type Size = "md" | "lg";

/* Todo botão é retângulo de 2px em display condensado, caixa alta e tracking
   aberto: é a mesma gramática da placa de equipamento.

   `transition` (lista padrão do Tailwind) em vez de lista escrita à mão: no v4
   as utilidades de movimento emitem `translate` e `scale`, não `transform`.
   Uma lista com "transform" não pega nenhuma das duas e o deslocamento salta
   num frame enquanto a cor leva 180ms. */
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lamina border-[1.5px] font-display text-[1rem] font-semibold uppercase leading-none tracking-[0.06em] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "border-transparent bg-s2 text-white hover:bg-s2-quente hover:shadow-glow-s2",
  /* O contorno vira âmbar no hover em vez de preencher: preencher com branco
     colocaria dois botões sólidos lado a lado e empataria a leitura. */
  outline:
    "border-branco/35 text-branco hover:border-ambar hover:text-ambar",
  ghost: "border-transparent px-0! text-nevoa hover:text-branco",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3.5",
  lg: "px-8 py-4",
};

type Props = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...rest
}: Props) {
  return (
    <a
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

/* Botão quadrado só-ícone: menu, controles. Quadrado e não círculo — o único
   círculo do sistema é ponto de estado (LED, REC). */
export function IconButton({
  className = "",
  label,
  children,
  ...rest
}: ComponentPropsWithoutRef<"button"> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid size-12 place-items-center rounded-lamina border-[1.5px] border-grade-forte text-branco transition duration-200 hover:border-ambar hover:text-ambar active:scale-95 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
