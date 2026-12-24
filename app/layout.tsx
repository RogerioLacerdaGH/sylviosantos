import type { Metadata } from "next";
import { Inter, Saira_Condensed, Share_Tech_Mono } from "next/font/google";
import Intro from "./intro";
import Nav from "./components/nav";
import Footer from "./components/footer";
import "./globals.css";

/* Três famílias com papéis fechados — ver DESIGN.md §2.

   Saira Condensed desenha os títulos: condensada e pesada, ela é o que dá o
   tom de placa de equipamento. Só 600 e 800 são carregados; qualquer peso
   intermediário seria sintetizado pelo navegador e sai borrado. */
const saira = Saira_Condensed({
  weight: ["600", "800"],
  subsets: ["latin"],
  variable: "--font-saira",
});

/* Inter é a leitura. Variável, então o corpo inteiro sai de um arquivo só. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/* Share Tech Mono é a telemetria: HUD, eyebrow, rótulo de canal, timecode.
   Nunca em parágrafo — ela não tem itálico nem peso alternativo. */
const tech = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tech",
});

/* Endereço público: a imagem de compartilhamento só funciona com URL absoluta. */
const SITE = "https://rogeriolacerdagh.github.io/sylviosantos/";
const TITULO = "Sylvio Santos: câmera, alarme, cerca elétrica e portão em Caruaru";
const DESCRICAO =
  "Vendemos e instalamos câmeras, alarme, cerca elétrica e motor de portão em Caruaru e região. Agende uma visita pelo WhatsApp.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: SITE },
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: SITE,
    siteName: "Sylvio Santos Segurança Eletrônica",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: `${SITE}images/og.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Casa à noite com câmera e cerca elétrica instaladas",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${saira.variable} ${inter.variable} ${tech.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col" id="top">
        <Intro />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
