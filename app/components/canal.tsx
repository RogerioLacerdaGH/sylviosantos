import Cantoneiras from "./cantoneiras";
import { Arrow } from "./button";

export type Foto = {
  src: string;
  alt: string;
  /** Ajuste fino de enquadramento por foto — o padding padrão é `p-8`. */
  padding?: string;
  /** Tratamento da imagem. O padrão serve a recorte de produto: ele flutua no
      visor, contido e sem corte. Foto de cena precisa do oposto — preencher o
      quadro e escurecer, senão o fundo claro dela acende o card inteiro. */
  ajuste?: string;
};

/* Um serviço é um canal do sistema: número de canal, imagem enquadrada e
   legenda. É a peça que carrega a metáfora do feed para dentro do conteúdo —
   ver DESIGN.md §7. */
export default function Canal({
  canal,
  title,
  copy,
  foto,
  href,
  className = "",
}: {
  canal: string;
  title: string;
  copy: string;
  foto: Foto;
  href: string;
  className?: string;
}) {
  return (
    <article className={`group relative ${className}`}>
      <a href={href} className="flex h-full flex-col">
        {/* O visor. Fundo próprio mais claro que a página: produto escuro
            sobre página escura não tem onde se apoiar. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-lamina border border-grade bg-[radial-gradient(90%_80%_at_50%_40%,var(--color-aco)_0%,var(--color-noite)_100%)] transition-colors duration-300 group-hover:border-s2/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={foto.src}
            alt={foto.alt}
            loading="lazy"
            className={`absolute inset-0 size-full transition duration-500 group-hover:scale-[1.04] ${foto.ajuste ?? "object-contain saturate-[0.55]"} ${foto.padding ?? "p-8"}`}
          />
          <span
            aria-hidden="true"
            className="scanline pointer-events-none absolute inset-0"
          />
          <Cantoneiras className="group-hover:text-s2" />
          <span className="absolute top-4 left-4 font-mono text-[0.8125rem] tracking-[0.08em] uppercase text-branco/70">
            {canal}
          </span>
          <span className="absolute top-4 right-4 flex items-center gap-2 font-mono text-[0.8125rem] tracking-[0.08em] uppercase text-branco/70">
            <span className="rec-dot size-1.5 rounded-full bg-s2" />
            live
          </span>
        </div>

        <h3 className="mt-6 flex items-start justify-between gap-4 text-card">
          <span className="underline-grow group-hover:[background-size:100%_1px]">
            {title}
          </span>
          <Arrow className="mt-1 w-5 shrink-0 text-nevoa transition duration-300 group-hover:translate-x-1 group-hover:text-s2" />
        </h3>
        <p className="mt-3 text-mini text-nevoa">{copy}</p>
      </a>
    </article>
  );
}
