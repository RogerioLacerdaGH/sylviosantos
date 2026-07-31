"use client";

import { useState } from "react";
import SSMark from "./ss-mark";
import { IconButton } from "./button";
import Zap from "./zap";
import { WHATSAPP_URL, external } from "../lib/contact";

/* Máximo de seis links no topo — a barra precisa respirar. */
const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Instalação e venda", href: "#instalacao" },
  { label: "Equipamentos", href: "#equipamentos" },
  { label: "Contato", href: "#contato" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    /* Barra reta colada no topo, não pílula flutuante: ela é a borda superior
       do feed, e qualquer raio aqui brigaria com as cantoneiras do hero.
       O fundo é translúcido com blur para a imagem do hero continuar viva
       por baixo — opaca, a barra cortaria o enquadramento em dois.

       `fixed` e não `sticky`: sticky reserva a própria altura no fluxo, e o
       feed do hero (100svh) começava empurrado para baixo dela — o rodapé de
       telemetria caía fora da tela. Fixa, ela flutua sobre o feed, que é
       exatamente a leitura pretendida. Quem entra por âncora fica coberto?
       Não: `scroll-padding-top` no html já desconta a barra. */
    <header className="fixed inset-x-0 top-0 z-40 border-b border-grade bg-noite/70 backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-nav max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10"
      >
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Sylvio Santos Segurança, página inicial"
        >
          <SSMark className="text-[34px] transition duration-300 group-hover:scale-110 [--ss-stroke:0.1em]" />
          <span className="hidden font-display text-[1.6rem] font-semibold uppercase tracking-[0.04em] sm:block">
            Sylvio Santos
          </span>
        </a>

        {/* A fileira de links só aparece em `xl`. Com a telemetria em 20px ela
            passa de 1100px e, no notebook de 1280, encostava no logo — abaixo
            disso o menu de gaveta lê melhor do que quatro rótulos espremidos. */}
        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline-grow font-mono text-hud uppercase text-nevoa transition-colors hover:text-branco hover:[background-size:100%_1px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* No lugar do ícone de busca: não há o que buscar numa página só, e
              a ponta direita da barra vale mais como atalho de contato.
              Contorno, não vermelho cheio: o vermelho sólido é do CTA da seção
              e ter dois na mesma tela empata a hierarquia. */}
          <a
            href={WHATSAPP_URL}
            {...external}
            className="group/zap inline-flex min-h-12 items-center gap-2.5 rounded-lamina border-[1.5px] border-branco/35 px-4 font-display text-[1.35rem] font-semibold uppercase leading-none tracking-[0.06em] transition duration-200 hover:border-s2 hover:bg-s2 hover:text-white md:px-5"
          >
            {/* O verde sai de cena quando o botão fica vermelho: as duas cores
                juntas vibram e o glifo some. */}
            <Zap className="size-6 text-zap transition-colors group-hover/zap:text-white" />
            WhatsApp
          </a>
          <IconButton
            label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
            className="xl:hidden"
          >
            {open ? <Close /> : <Burger />}
          </IconButton>
        </div>
      </nav>

      {/* Painel do menu. `absolute` a partir da barra, e altura fechada em
          calc: a barra tem backdrop-filter, o que a torna bloco de contenção
          para descendentes fixos — um `fixed inset-0` aqui dentro resolveria
          contra a caixa dela, não contra a tela, e o painel nasceria com
          altura zero (o fundo sumia e os links caíam sobre o hero). */}
      {open && (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full h-[calc(100svh-var(--spacing-nav))] overflow-y-auto border-t border-grade bg-noite px-6 py-10 xl:hidden"
        >
          <ul className="flex flex-col divide-y divide-grade border-y border-grade">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-[1.75rem] font-semibold uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

const icon = "size-6 stroke-current";

function Burger() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.8}
      aria-hidden="true"
      className={icon}
    >
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

function Close() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.8}
      aria-hidden="true"
      className={icon}
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
