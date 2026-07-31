import { Orbitron } from "next/font/google";
import styles from "./ss-mark.module.css";

/* Orbitron é a única exceção ao sistema de uma fonte só: ela desenha o
   monograma, que é ativo de marca, não tipografia de interface. Nenhum texto
   de UI usa esta família. Peso 400 é o mais fino que a família oferece. */
const orbitron = Orbitron({
  weight: "400",
  subsets: ["latin"],
});

const glyphs = (
  <>
    <span>S</span>
    {/* Isso garante o "S" da fonte exata, porém espelhado. */}
    <span className={styles.mirror}>S</span>
  </>
);

type Props = {
  /** Define o tamanho da marca: tudo dentro dela é medido em em. */
  className?: string;
  /** Nome acessível. Sem ele a marca é tratada como decoração. */
  label?: string;
};

export default function SSMark({ className = "", label }: Props) {
  return (
    <span
      className={`${styles.mark} ${orbitron.className} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className={styles.yellow}>{glyphs}</span>
      <span className={styles.red}>{glyphs}</span>
    </span>
  );
}
