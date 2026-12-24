import type { ComponentPropsWithoutRef, ReactNode } from "react";

/* Variantes do DESIGN.md §5. Um botão cheio por bloco de cor: `primary` sobre
   fundo escuro ou claro, `escuro` sobre vermelho e âmbar, `outline` é o par. */
type Variant = "primary" | "escuro" | "outline";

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
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-lamina border-[1.5px] font-display text-[1.25rem] font-semibold uppercase leading-none tracking-[0.03em] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "border-transparent bg-s2 text-white hover:bg-s2-quente hover:shadow-glow-s2",
  /* O contorno vira âmbar no hover em vez de preencher: preencher com branco
     colocaria dois botões sólidos lado a lado e empataria a leitura. */
  outline:
    "border-branco/35 text-branco hover:border-ambar hover:text-ambar",
  /* Sobre o vermelho, o âmbar e o claro: quem se destaca é o noturno. */
  escuro: "border-transparent bg-noite text-branco hover:bg-aco",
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
