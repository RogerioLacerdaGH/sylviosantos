const NUMERO = "5581998994246";

/** Link do WhatsApp com a mensagem já escrita: quem atende sabe do que se trata. */
export function whatsapp(
  mensagem = "Olá! Vi o site e quero agendar uma visita técnica.",
) {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export const WHATSAPP_URL = whatsapp();

/** Mesmo número do link, formatado para exibição. */
export const WHATSAPP_DISPLAY = "(81) 99899-4246";

/** Link que sai do site: sempre em nova aba, sempre sem vazar o referrer. */
export const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
