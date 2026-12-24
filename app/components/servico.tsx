import type { ReactNode } from "react";
import Button from "./button";
import Zap from "./zap";
import { whatsapp, external } from "../lib/contact";

const TONS = {
  aco: { fundo: "bg-aco text-branco", apoio: "text-branco/85", botao: "primary" },
  s2: { fundo: "bg-s2 text-white", apoio: "text-white", botao: "escuro" },
  ambar: { fundo: "bg-ambar text-noite", apoio: "text-noite", botao: "escuro" },
  claro: { fundo: "bg-claro text-noite", apoio: "text-ardosia", botao: "primary" },
} as const;

/* Um serviço por bloco, cada um da sua cor: título que diz o que a pessoa
   ganha, uma frase, a demonstração funcionando e o botão que abre o WhatsApp
   já com o pedido escrito. No celular a demonstração vem antes do botão. */
export default function Servico({
  id,
  tom,
  titulo,
  texto,
  botao,
  mensagem,
  invertido = false,
  rente = false,
  produto,
  children,
}: {
  id: string;
  tom: keyof typeof TONS;
  titulo: string;
  texto: string;
  botao: string;
  mensagem: string;
  invertido?: boolean;
  /** A demonstração encosta na base do bloco (a mão que segura o celular). */
  rente?: boolean;
  /** O equipamento de verdade, embaixo do botão. Só onde sobra espaço. */
  produto?: { src: string; alt: string; largura: number; altura: number };
  children: ReactNode;
}) {
  const t = TONS[tom];
  return (
    <section id={id} className={`overflow-hidden ${t.fundo}`}>
      <div
        className={`mx-auto grid max-w-[1440px] gap-x-16 px-5 pt-16 md:px-10 lg:grid-rows-[1fr_auto_auto_1fr] lg:pt-24 ${rente ? "pb-16 lg:pb-0" : "pb-16 lg:pb-24"} ${invertido ? "lg:grid-cols-[1.15fr_1fr]" : "lg:grid-cols-[1fr_1.15fr]"}`}
      >
        <div className={`lg:row-start-2 ${invertido ? "lg:col-start-2" : ""}`}>
          <h2 className="text-section text-balance">{titulo}</h2>
          <p className={`mt-5 max-w-[32ch] text-lead ${t.apoio}`}>{texto}</p>
        </div>
        <div
          className={`mt-10 lg:row-span-4 lg:row-start-1 lg:mt-0 ${rente ? "lg:self-end" : "lg:self-center"} ${invertido ? "lg:col-start-1" : "lg:col-start-2"}`}
        >
          {children}
        </div>
        <div
          className={`lg:row-start-3 lg:mt-9 ${rente ? "" : "mt-9"} ${invertido ? "lg:col-start-2" : ""}`}
        >
          <Button
            href={whatsapp(mensagem)}
            variant={t.botao}
            size="lg"
            className="w-full sm:w-auto"
            {...external}
          >
            <Zap className="size-6" />
            {botao}
          </Button>
          {produto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={produto.src}
              alt={produto.alt}
              width={produto.largura}
              height={produto.altura}
              loading="lazy"
              className="mt-10 hidden h-44 w-auto lg:block"
            />
          )}
        </div>
      </div>
    </section>
  );
}
