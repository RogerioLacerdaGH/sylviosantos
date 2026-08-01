import SSMark from "./ss-mark";
import Zap from "./zap";
import { WHATSAPP_URL, WHATSAPP_DISPLAY, external } from "../lib/contact";

/* Rodapé: painel azul-noite sobre o fundo noite, grade de 4 colunas com
   cabeçalho em telemetria, divisor de 1px e linha final com a placa de
   localidade e os atalhos de rede.

   No celular só sobra a coluna de contato. As outras três são atalhos para
   seções que a pessoa acabou de rolar por inteiro — em tela estreita elas
   viram uma lista de doze itens empilhados que só afasta o WhatsApp do dedo.
   Quem chega ao fim do site no celular quer falar com alguém, não navegar de
   novo. A partir de `sm`, onde as colunas ficam lado a lado e não custam
   altura, elas voltam. */
const columns = [
  {
    header: "Serviços",
    links: [
      { label: "CFTV e câmeras", href: "#servicos" },
      { label: "Alarme", href: "#servicos" },
      { label: "Cerca elétrica", href: "#servicos" },
      { label: "Motor de portão", href: "#servicos" },
    ],
  },
  {
    header: "Instalação e venda",
    links: [
      { label: "Orçamento no local", href: "#instalacao" },
      { label: "Instalação e configuração", href: "#instalacao" },
      { label: "Manutenção", href: "#instalacao" },
      { label: "Venda de equipamentos", href: "#equipamentos" },
    ],
  },
  {
    header: "Equipamentos",
    links: [
      { label: "Câmeras e DVR", href: "#equipamentos" },
      { label: "Centrais e sensores", href: "#equipamentos" },
      { label: "Eletrificadores", href: "#equipamentos" },
      { label: "Automatizadores", href: "#equipamentos" },
    ],
  },
  {
    header: "Precisa de ajuda?",
    /* A única que sobrevive em tela estreita. */
    essencial: true,
    links: [
      {
        label: `WhatsApp ${WHATSAPP_DISPLAY}`,
        href: WHATSAPP_URL,
        external: true,
        zap: true,
      },
      { label: "Solicitar orçamento", href: WHATSAPP_URL, external: true, zap: true },
      { label: "Suporte a cliente", href: WHATSAPP_URL, external: true, zap: true },
      { label: "Atendimento em Caruaru e região", href: "#contato" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-grade bg-azul px-5 pt-20 pb-16 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="reveal max-w-[18ch] text-section">
          Estamos aqui sempre que você precisar.
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div
              key={column.header}
              className={"essencial" in column ? "" : "hidden sm:block"}
            >
              <h3 className="font-mono text-hud uppercase text-fumaca">
                {column.header}
              </h3>
              <ul className="mt-6 flex flex-col gap-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="underline-grow inline-flex items-start gap-2 text-lead text-nevoa transition-colors hover:text-branco hover:[background-size:100%_1px]"
                      {...("external" in link && link.external
                        ? external
                        : null)}
                    >
                      {"zap" in link && link.zap && (
                        <Zap className="mt-0.5 size-5 text-zap" />
                      )}
                      {link.label}
                      {"external" in link && link.external && (
                        <span aria-hidden="true" className="text-fumaca">
                          ↗
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="mt-16 border-0 border-t border-grade" />

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <SSMark
              className="text-[32px] [--ss-stroke:0.1em]"
              label="Sylvio Santos Segurança Eletrônica"
            />
            <p className="font-mono text-fine uppercase text-fumaca">
              © {new Date().getFullYear()} Sylvio Santos Segurança Eletrônica
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#privacidade"
              className="font-mono text-fine uppercase text-fumaca transition-colors hover:text-branco"
            >
              Privacidade
            </a>
            <a
              href="#termos"
              className="font-mono text-fine uppercase text-fumaca transition-colors hover:text-branco"
            >
              Termos de uso
            </a>
            {/* Placa de localidade no lugar do seletor de país da referência:
                não há troca de idioma nem de região para oferecer, e um botão
                que não faz nada é pior que um rótulo honesto. */}
            <p className="inline-flex min-h-11 items-center gap-2 rounded-lamina border border-grade-forte px-4 font-mono text-fine uppercase text-branco">
              {/* SVG e não emoji: o 📍 depende de fonte de emoji instalada e
                  cai para tofu (▯) onde ela não existe. */}
              <Pin />
              Caruaru — PE
            </p>
            <ul className="flex items-center gap-2">
              {["Instagram", "Facebook", "WhatsApp"].map((rede) => (
                <li key={rede}>
                  <a
                    href={rede === "WhatsApp" ? WHATSAPP_URL : "#redes"}
                    aria-label={rede}
                    {...(rede === "WhatsApp" ? external : null)}
                    className="grid size-11 place-items-center rounded-lamina border border-grade-forte font-mono text-hud text-nevoa transition duration-200 hover:border-ambar hover:text-ambar"
                  >
                    {rede === "WhatsApp" ? <Zap className="size-5 text-zap" /> : rede[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Pin() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
