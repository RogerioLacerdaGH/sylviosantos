import SSMark from "./ss-mark";
import Zap from "./zap";
import { whatsapp, WHATSAPP_DISPLAY, external } from "../lib/contact";
import { LINKS } from "../lib/links";

/* Só o que existe: rede social e página legal entram quando houver endereço. */
export default function Footer() {
  return (
    <footer className="bg-noite px-5 py-12 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <SSMark className="text-[40px] [--ss-stroke:0.1em]" label="Sylvio Santos" />
          <p className="text-mini text-nevoa">
            <strong className="block font-semibold text-branco">
              Sylvio Santos Segurança Eletrônica
            </strong>
            Caruaru-PE
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 text-body text-nevoa">
          {LINKS.filter((l) => l.href !== "#contato").map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-flex min-h-11 items-center hover:text-branco">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsapp()}
          {...external}
          className="inline-flex min-h-11 items-center gap-2 text-body hover:underline"
        >
          <Zap className="size-5 text-zap" />
          {WHATSAPP_DISPLAY}
        </a>
      </div>
    </footer>
  );
}
