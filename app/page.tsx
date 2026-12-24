import Button from "./components/button";
import { DemoAlarme, DemoCameras, DemoCerca, DemoPortao } from "./components/demos";
import Hero from "./components/hero";
import Servico from "./components/servico";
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

      <Servico
        id="cameras"
        tom="aco"
        titulo="Veja sua casa pelo celular"
        texto="As câmeras gravam e você acompanha as imagens de onde estiver. Toque numa câmera para ver."
        botao="Quero câmeras"
        mensagem="Olá! Vi o site e quero um orçamento de câmeras para o meu imóvel."
        rente
        produto={{
          src: asset("/images/web/kit_cameras_drv.webp"),
          alt: "Kit Intelbras com quatro câmeras e gravador",
          largura: 806,
          altura: 373,
        }}
      >
        <DemoCameras />
      </Servico>

      <Servico
        id="alarme"
        tom="s2"
        titulo="Abriu a porta, a sirene toca"
        texto="Sensores na porta e dentro de casa avisam na hora. Você liga e desliga pelo controle."
        botao="Quero alarme"
        mensagem="Olá! Vi o site e quero um orçamento de alarme para o meu imóvel."
        invertido
      >
        <DemoAlarme />
      </Servico>

      <Servico
        id="cerca"
        tom="ambar"
        titulo="Quem tenta pular leva choque"
        texto="Hastes, fios e a central que liga a cerca, instalados no seu muro."
        botao="Quero cerca elétrica"
        mensagem="Olá! Vi o site e quero um orçamento de cerca elétrica para o meu muro."
      >
        <DemoCerca />
      </Servico>

      <Servico
        id="portao"
        tom="claro"
        titulo="Abra o portão sem sair do carro"
        texto="Motor para portão de correr ou basculante, com controle remoto."
        botao="Quero motor de portão"
        mensagem="Olá! Vi o site e quero um orçamento de motor para o meu portão."
        invertido
        produto={{
          src: asset("/images/web/kit_motor.webp"),
          alt: "Motor de portão, placa eletrônica, dois controles e cremalheiras",
          largura: 634,
          altura: 633,
        }}
      >
        <DemoPortao />
      </Servico>

      {/* ---------- Como funciona ---------- */}
      <section id="como-funciona" className="bg-noite">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/web/instalador.webp")}
            alt="Instalador fixando uma câmera de segurança na parede"
            width={1500}
            height={1014}
            loading="lazy"
            className="h-full max-h-[26rem] w-full object-cover object-[12%_40%] lg:max-h-none"
          />
          <div className="px-5 py-16 md:px-10 lg:py-24 lg:pl-16">
            <h2 className="text-section text-balance">
              A gente vai até aí, vende e instala
            </h2>
            <ol className="mt-10 grid gap-7">
              {etapas.map((etapa, i) => (
                <li key={etapa.titulo} className="grid grid-cols-[3.4rem_1fr] items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`grid size-14 place-items-center rounded-lamina font-display text-[2rem] leading-none font-extrabold ${etapa.cor}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-card">{etapa.titulo}</h3>
                    <p className="mt-1 text-lead text-nevoa">{etapa.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 border-t border-grade-forte pt-7 text-lead">
              Toda a linha Intelbras, com garantia de 1 ano.
            </p>
            <Button
              href={whatsapp(
                "Olá! Vi o site e preciso de manutenção no meu equipamento de segurança.",
              )}
              variant="outline"
              className="mt-6 w-full sm:w-auto"
              {...external}
            >
              Já tenho e quero manutenção
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Contato: o letreiro ---------- */}
      <section id="contato" className="bg-s2 px-5 py-20 text-white md:px-10 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-section">Chame no WhatsApp</h2>
          <p className="mt-4 text-lead">
            Diga o que quer proteger. Atendemos Caruaru e região.
          </p>
          <a
            href={whatsapp()}
            {...external}
            className="mt-7 block font-display text-[min(14.6vw,13.4rem)] leading-[0.9] font-extrabold tracking-[-0.02em] whitespace-nowrap hover:underline hover:decoration-[0.05em] hover:underline-offset-[0.1em]"
          >
            {WHATSAPP_DISPLAY}
          </a>
          <Button
            href={whatsapp()}
            variant="escuro"
            size="lg"
            className="mt-9 w-full sm:w-auto"
            {...external}
          >
            <Zap className="size-6 text-zap" />
            Agendar visita técnica
          </Button>
        </div>
      </section>
    </>
  );
}

const etapas = [
  {
    titulo: "Visita",
    texto: "Olhamos o local com você antes do orçamento.",
    cor: "bg-s2 text-white",
  },
  {
    titulo: "Orçamento",
    texto: "Você fica sabendo o que vai em cada ponto.",
    cor: "bg-ambar text-noite",
  },
  {
    titulo: "Instalação",
    texto: "Passamos os cabos, fixamos e deixamos tudo configurado.",
    cor: "bg-claro text-noite",
  },
];
