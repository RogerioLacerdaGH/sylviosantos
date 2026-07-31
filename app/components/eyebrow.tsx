/* Rótulo de telemetria: mono, caixa alta, tracking aberto e um traço curto na
   frente. O traço é identidade — não é enfeite opcional, é o que amarra o
   rótulo à gramática de HUD do resto do site. */
export default function Eyebrow({
  children,
  className = "",
  tone = "ambar",
}: {
  children: string;
  className?: string;
  tone?: "ambar" | "s2" | "nevoa";
}) {
  const cor = {
    ambar: "text-ambar",
    s2: "text-s2",
    nevoa: "text-nevoa",
  }[tone];

  return (
    <p
      className={`flex items-center gap-3 font-mono text-eyebrow uppercase ${cor} ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-current" />
      {children}
    </p>
  );
}
