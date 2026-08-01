import Button from "./components/button";
import Canal from "./components/canal";
import Cantoneiras from "./components/cantoneiras";
import Eyebrow from "./components/eyebrow";
import Hero from "./components/hero";
import Zap from "./components/zap";
import { asset } from "./lib/asset";
import { WHATSAPP_URL, WHATSAPP_DISPLAY, external } from "./lib/contact";

/* Copy construída só com o que a empresa informou: segurança eletrônica
   (CFTV, alarme, cerca elétrica, motor de portão), venda e instalação, em
   Caruaru-PE. Nenhum número, prazo, certificação ou garantia foi inventado —
   esses precisam vir da empresa. */
export default function Home() {
  return (
    <>
      <Hero />

      {/* Tudo depois do hero sobe num plano próprio e opaco: o feed é sticky e
          continua atrás: sem `z-10` e sem fundo, a cena apareceria por baixo do
          texto das seções. */}
      <div className="relative z-10 bg-noite">
        {/* ---------- Manifesto ---------- */}
        <section
          id="metodo"
          className="border-t border-grade px-5 py-24 md:px-10 lg:py-32"
        >
          <div className="reveal mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
            <div>
              <Eyebrow>Como trabalhamos</Eyebrow>
              <h2 className="mt-7 max-w-[16ch] text-section">
                Projeto feito no local, de acordo com seu gosto.
              </h2>
            </div>
            <div>
              <p className="text-lead text-nevoa">
                Cada ponto de câmera é definido depois de andar pela área desejada com
                você: onde o muro é mais baixo, por onde o carro entra, qual
                janela fica fora da vista.
              </p>
              <ul className="mt-10 divide-y divide-grade border-t border-grade">
                {/* Grade e não flex: em tela estreita título e descrição não
                    cabem lado a lado, e em flex os dois quebravam em duas
                    linhas cada um, intercalados. Aqui a descrição desce para a
                    linha de baixo, alinhada com o título; a partir de `sm` ela
                    volta para a direita, na mesma linha. */}
                {etapas.map((etapa, i) => (
                  <li
                    key={etapa.title}
                    className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-4 gap-y-1.5 py-4 sm:grid-cols-[2.25rem_auto_1fr] sm:gap-x-5"
                  >
                    <span className="font-mono text-hud text-s2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.02em]">
                      {etapa.title}
                    </span>
                    <span className="col-start-2 text-mini text-fumaca sm:col-start-3 sm:text-right">
                      {etapa.copy}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Serviços: quatro canais ---------- */}
        <section
          id="servicos"
          className="relative isolate overflow-hidden border-t border-grade px-5 py-24 md:px-10 lg:py-32"
        >
          {/* Headline fantasma: azul sobre noite, sangrando pela borda. Fica na
              altura dos cards, não no topo — lá em cima ela brigava com o
              cabeçalho da seção. */}
          <p
            aria-hidden="true"
            className="pointer-events-none absolute top-[32%] -right-8 -z-10 font-display text-[clamp(5rem,15vw,11rem)] leading-none font-bold tracking-tight text-aco/35 uppercase"
          >
            perímetro
          </p>

          <div className="mx-auto max-w-[1440px]">
            <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Serviços · 4 canais</Eyebrow>
                <h2 className="mt-7 max-w-[22ch] text-section">
                  Quatro frentes que trabalham como um sistema só
                </h2>
              </div>
              <p className="max-w-[38ch] text-mini text-nevoa">
                A câmera mostra, o alarme avisa, a
                cerca previne e o portão tranca! O projeto decide quanto de cada.
              </p>
            </div>

            <div className="reveal mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {canais.map((canal) => (
                <Canal key={canal.canal} {...canal} href="#contato" />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Instalação e venda ---------- */}
        <section
          id="instalacao"
          className="border-t border-grade px-5 py-24 md:px-10 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="reveal">
              <Eyebrow>Instalação e venda</Eyebrow>
              <h2 className="mt-7 max-w-[24ch] text-section">
                Compra e instalação na mesma conversa
              </h2>
            </div>

            <div className="reveal mt-14 grid gap-6 lg:grid-cols-2">
              {frentes.map((frente) => (
                <article
                  key={frente.title}
                  className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-lamina border border-grade p-8 transition-colors duration-300 hover:border-grade-forte md:p-10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={frente.foto.src}
                    alt={frente.foto.alt}
                    loading="lazy"
                    className="absolute inset-0 -z-10 size-full object-cover brightness-[0.5] contrast-[1.1] saturate-[0.35] transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-noite via-noite/80 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="scanline pointer-events-none absolute inset-0"
                  />
                  <Cantoneiras
                    tamanho="size-6"
                    className="inset-4 group-hover:text-s2"
                  />

                  <span className="w-fit rounded-lamina border border-branco/30 px-3 py-1.5 font-mono text-hud uppercase text-branco">
                    {frente.chip}
                  </span>
                  <h3 className="mt-5 max-w-[18ch] text-card">
                    {frente.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-mini text-nevoa">
                    {frente.copy}
                  </p>
                  <Button
                    href={WHATSAPP_URL}
                    variant={frente.ctaVariant}
                    className="mt-8 w-fit"
                    {...external}
                  >
                    {/* Verde só quando o botão não é vermelho — sobre o
                        vermelho sólido o glifo herda o branco. */}
                    <Zap
                      className={
                        frente.ctaVariant === "primary"
                          ? "size-5"
                          : "size-5 text-zap"
                      }
                    />
                    {frente.cta}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Equipamentos: folha de especificação ---------- */}
        <section
          id="equipamentos"
          className="border-t border-grade px-5 py-24 md:px-10 lg:py-32"
        >
          <div className="reveal mx-auto max-w-[1440px] rounded-lamina border border-grade bg-azul p-8 md:p-14">
            <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-20">
              <div>
                <Eyebrow>Equipamentos</Eyebrow>
                <h2 className="mt-7 max-w-[14ch] text-section">
                  O que a gente vende, a gente instala
                </h2>
              </div>

              <div className="lg:max-w-[64ch] lg:flex-1">
                <dl className="divide-y divide-grade border-y border-grade">
                  {linhas.map((linha) => (
                    <div
                      key={linha.title}
                      className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
                    >
                      <dt className="font-mono text-hud uppercase text-ambar">
                        {linha.title}
                      </dt>
                      <dd className="text-mini text-nevoa">{linha.copy}</dd>
                    </div>
                  ))}
                </dl>

                {/* `flex-wrap` é obrigatório aqui: sem ele os três blocos
                    ficam numa linha só e o terceiro empurra o documento para
                    além da tela — o site inteiro passa a rolar de lado no
                    celular, e isso não aparece no print, só na barra de
                    rolagem. O `max-w` em cada valor é o que segura a medida
                    de leitura quando o texto é uma frase, não um rótulo. */}
                <div className="mt-10 flex flex-wrap gap-x-12 gap-y-8">
                  {marcadores.map((marcador) => (
                    <div key={marcador.rotulo} className="max-w-[26ch]">
                      <p className="font-mono text-fine uppercase text-fumaca">
                        {marcador.rotulo}
                      </p>
                      <p className="mt-2 font-display text-[1.15rem] font-semibold uppercase">
                        {marcador.valor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contato ---------- */}
        <section
          id="contato"
          className="border-t border-grade px-5 py-24 md:px-10 lg:py-32"
        >
          <div className="reveal mx-auto flex max-w-[1440px] flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="s2">Contato</Eyebrow>
              <h2 className="mt-7 max-w-[20ch] text-section">
                Diga o que precisa proteger. A gente vai até o local.
              </h2>
              {/* O ponto separador só existe quando as duas informações
                  dividem a linha: quebrando, ele ficava pendurado no fim. */}
              <p className="mt-6 font-mono text-hud uppercase text-nevoa">
                WhatsApp {WHATSAPP_DISPLAY}
                <span aria-hidden="true" className="hidden sm:inline">
                  {" · "}
                </span>
                <span className="block sm:inline">Caruaru e região</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button href={WHATSAPP_URL} size="lg" {...external}>
                <Zap className="size-6" />
                Falar no WhatsApp
              </Button>
              <Button href="#equipamentos" variant="outline" size="lg">
                Ver equipamentos
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

const marcadores = [
  { rotulo: "Atendimento", valor: "Caruaru e região" },
  { rotulo: "Serviços", valor: "Venda e instalação" },
  { rotulo: "Marca", valor: "Toda linha Intelbras, com garantia de 1 ano." },
];

const etapas = [
  { title: "Visita ao local", copy: "Antes de qualquer orçamento" },
  { title: "Planejamento dos pontos", copy: "Onde entra cada equipamento" },
  { title: "Instalação e ajuste", copy: "Cabo, fixação e configuração" },
  { title: "Manutenção", copy: "Manutenção preventiva e corretiva especializada" },
];

/* Fotos: as duas de kit vêm de scripts/prep_recortes.py, que derruba o fundo
   chapado do fabricante — sobre o noturno, o retângulo branco ou verde da arte
   original acende no meio do card. A cerca e o alarme entram pelas fotos de
   campo do parallax, que já vêm com alfa.

   O `alt` descreve item por item: é o que o leitor de tela anuncia e é também
   o texto que o Google indexa para busca por equipamento. */
const canais = [
  {
    canal: "CH 01",
    title: "CFTV e câmeras",
    copy: "Câmeras, DVR e cabeamento, com acesso às imagens pelo celular.",
    foto: {
      src: asset("/images/web/kit_cameras_drv.webp"),
      alt: "Kit de CFTV com quatro câmeras bullet e DVR",
      padding: "p-6",
    },
  },
  {
    canal: "CH 02",
    title: "Alarme",
    copy: "Central, sensores de presença e abertura, sirene e controle remoto.",
    foto: {
      src: asset("/images/web/kit_alarme.webp"),
      alt: "Kit de alarme Intelbras: central AMT 8000, teclado, sensor infravermelho com câmera, sensor de abertura, sirene e controle remoto",
      padding: "p-0",
      ajuste: "object-cover brightness-[0.62] contrast-[1.18] saturate-[0.25]",
    },
  },
  {
    canal: "CH 03",
    title: "Cerca elétrica",
    copy: "Eletrificador, hastes e isoladores instalados no muro do imóvel.",
    foto: {
      src: asset("/images/web/cerca.webp"),
      alt: "Cerca elétrica com hastes e isoladores sobre alambrado",
      padding: "p-0",
    },
  },
  {
    canal: "CH 04",
    title: "Motor de portão",
    copy: "Automatizador para portão deslizante ou basculante, com controles.",
    foto: {
      src: asset("/images/web/kit_motor.webp"),
      alt: "Kit de automação de portão deslizante com motor, central, dois controles e cremalheiras",
      padding: "p-8",
    },
  },
];

/* O CTA vermelho é um por tela: no par de painéis ele fica no primeiro, e o
   segundo responde em contorno. */
const frentes = [
  {
    chip: "Venda",
    title: "Equipamento certo para o seu imóvel",
    copy: "Câmeras, centrais de alarme, eletrificadores e motores de portão — dimensionados antes de vender.",
    cta: "Pedir orçamento",
    ctaVariant: "primary" as const,
    foto: {
      src: asset("/images/web/alarme_grande.webp"),
      alt: "Central de alarme instalada, operada pelo aplicativo no celular",
    },
  },
  {
    chip: "Instalação",
    title: "Instalação, configuração e manutenção",
    copy: "Passagem de cabo, fixação, ajuste de sensor e configuração de acesso — feito no local.",
    cta: "Agendar visita",
    ctaVariant: "outline" as const,
    foto: {
      src: asset("/images/web/camera_install.webp"),
      alt: "Instalador fixando uma câmera bullet na parede",
    },
  },
];

const linhas = [
  {
    title: "CFTV",
    copy: "Câmeras, DVR e cabeamento, com acesso às imagens pelo celular.",
  },
  {
    title: "Alarme",
    copy: "Central, sensores de presença e abertura, sirene e controle remoto.",
  },
  {
    title: "Cerca elétrica",
    copy: "Eletrificador, hastes e isoladores instalados no muro do imóvel.",
  },
  {
    title: "Motor de portão",
    copy: "Automatizador para portão deslizante ou basculante, com controles.",
  },
];
