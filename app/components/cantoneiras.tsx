/* As quatro cantoneiras do enquadramento de câmera. Só ficam nos cantos e
   nunca fecham o retângulo: moldura fechada vira card, e card não é a
   gramática deste sistema — ver DESIGN.md §7.

   A cor sai de `currentColor`, então quem controla o estado é o container:
   `group-hover:text-s2` no pai acende as quatro de uma vez. */
export default function Cantoneiras({
  className = "",
  tamanho = "size-4",
}: {
  className?: string;
  /** Braço da cantoneira. `size-4` em card, `size-8` em painel grande. */
  tamanho?: string;
}) {
  const canto = `absolute ${tamanho} border-current`;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-2 text-branco/35 transition-colors duration-300 ${className}`}
    >
      <span className={`${canto} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${canto} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${canto} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${canto} right-0 bottom-0 border-r-2 border-b-2`} />
    </span>
  );
}
