import Button from "./components/button";
import Hero from "./components/hero";
import { Alarme, Cameras, CercaEletrica, Portao } from "./components/servicos";
import Zap from "./components/zap";
import { asset } from "./lib/asset";
import { whatsapp, WHATSAPP_DISPLAY, external } from "./lib/contact";

/* Copy construída só com o que a empresa informou: câmeras, alarme, cerca
   elétrica e motor de portão, venda, instalação e manutenção, linha Intelbras
   com garantia de 1 ano, em Caruaru-PE. Nenhum número, prazo ou certificação
   foi inventado: esses precisam vir da empresa. */
export default function Home() {
  return (
    <>
      <Hero />

      <Cameras />
      <Alarme />
      <CercaEletrica />
      <Portao />

      {/* ---------- Como funciona ---------- */}
      <section id="como-funciona" className="bg-azul py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <h2 className="text-section text-balance">A gente vai até aí, vende e instala</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/web/instalador.webp")}
            alt="Instalador fixando uma câmera de segurança na parede"
            width={1500}
            height={1014}
            loading="lazy"
            className="mt-9 aspect-3/2 w-full object-cover object-[50%_32%] lg:mt-12 lg:aspect-21/9"
          />
          <ol className="mt-10 grid gap-9 lg:mt-12 lg:grid-cols-3 lg:gap-12">
            {etapas.map((etapa, i) => (
              <li key={etapa.titulo}>
                <h3 className="text-[2.1rem] leading-none">
                  {i + 1}. {etapa.titulo}
                </h3>
                <p className="mt-3 max-w-[30ch] text-lead text-branco/80">{etapa.texto}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-6 border-t border-grade-forte pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-lead">Toda a linha Intelbras, com garantia de 1 ano.</p>
            <Button
              href={whatsapp(
                "Olá! Vi o site e preciso de manutenção no meu equipamento de segurança.",
              )}
              variant="outline"
              className="w-full self-start sm:w-auto"
              {...external}
            >
              Já tenho e quero manutenção
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Contato: o letreiro ---------- */}
      <section id="contato" className="bg-noite px-5 py-16 md:px-10 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-section">Chame no WhatsApp</h2>
          <div className="mt-4 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-lead text-branco/80">
              Diga o que quer proteger. Atendemos Caruaru e região.
            </p>
            <Button
              href={whatsapp()}
              size="lg"
              className="order-last w-full self-start sm:w-auto"
              {...external}
            >
              <Zap className="size-6" />
              Agendar visita técnica
            </Button>
          </div>
          <a
            href={whatsapp()}
            {...external}
            className="mt-9 block font-display text-[min(14.6vw,13.4rem)] leading-[0.9] font-extrabold tracking-[-0.02em] whitespace-nowrap hover:underline hover:decoration-[0.05em] hover:underline-offset-[0.1em]"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}

const etapas = [
  {
    titulo: "Visita",
    texto: "Olhamos o local com você antes do orçamento.",
  },
  {
    titulo: "Orçamento",
    texto: "Você fica sabendo o que vai em cada ponto.",
  },
  {
    titulo: "Instalação",
    texto: "Passamos os cabos, fixamos e deixamos tudo configurado.",
  },
];
