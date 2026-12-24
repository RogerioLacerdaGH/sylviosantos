"use client";

import { useState } from "react";
import SSMark from "./ss-mark";
import { IconButton } from "./button";
import Zap from "./zap";
import { LINKS } from "../lib/links";
import { WHATSAPP_URL, external } from "../lib/contact";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    /* Barra reta colada no topo, não pílula flutuante: ela é a borda superior
       do topo, reta como o resto do site.

       `fixed` e não `sticky`: sticky reserva a própria altura no fluxo, e o
       feed do hero (100svh) começava empurrado para baixo dela — o rodapé de
       telemetria caía fora da tela. Fixa, ela flutua sobre o feed, que é
       exatamente a leitura pretendida. Quem entra por âncora fica coberto?
       Não: `scroll-padding-top` no html já desconta a barra. */
    <header className="fixed inset-x-0 top-0 z-40 border-b border-grade bg-noite">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-nav max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10"
      >
        <a
          href="#top"
          data-marca-barra
          className="group flex min-h-11 items-center gap-3 transition-opacity duration-200"
          aria-label="Sylvio Santos Segurança, página inicial"
        >
          <SSMark className="text-[34px] transition duration-300 group-hover:scale-110 [--ss-stroke:0.1em]" />
          <span className="font-display text-[1.3rem] leading-none font-semibold uppercase tracking-[0.02em] sm:text-[1.6rem]">
            Sylvio Santos
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex min-h-11 items-center text-[1.12rem] font-medium text-branco/80 transition-colors hover:text-branco"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            {...external}
            className="group/zap inline-flex min-h-12 items-center gap-2.5 rounded-lamina border-[1.5px] border-branco/35 px-3 font-display text-[1.35rem] font-semibold uppercase leading-none tracking-[0.06em] transition duration-200 hover:border-s2 hover:bg-s2 hover:text-white md:px-5"
          >
            {/* O verde sai de cena quando o botão fica vermelho: as duas cores
                juntas vibram e o glifo some. */}
            <Zap className="size-6 text-zap transition-colors group-hover/zap:text-white" />
            <span className="max-sm:sr-only">WhatsApp</span>
          </a>
          <IconButton
            label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
            className="lg:hidden"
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
          className="absolute inset-x-0 top-full h-[calc(100svh-var(--spacing-nav))] overflow-y-auto border-t border-grade bg-noite px-6 py-10 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-grade border-y border-grade">
            {LINKS.map((link) => (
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
