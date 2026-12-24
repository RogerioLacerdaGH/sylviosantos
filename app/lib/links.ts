/* Fora do nav.tsx porque ele é "use client": o rodapé, que é de servidor, não
   consegue ler constante de lá. */
export const LINKS = [
  { label: "Câmeras", href: "#cameras" },
  { label: "Alarme", href: "#alarme" },
  { label: "Cerca elétrica", href: "#cerca" },
  { label: "Portão", href: "#portao" },
  { label: "Contato", href: "#contato" },
];
