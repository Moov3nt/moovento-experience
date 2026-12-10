import type { Metadata } from "next";
import Link from "next/link";

const description =
  "REVEALUE, RUNVALUE e HELEKH: prodotti autonomi pensati per aumentare il proprio valore quando collegati. Che cosa è verificato oggi e che cosa è ancora in evoluzione.";
const socialAlt = "REVEALUE — Making the invisible valuable. Intelligence & Value Governance";

export const metadata: Metadata = {
  title: "Ecosistema",
  description,
  alternates: { canonical: "/ecosistema" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/ecosistema",
    siteName: "REVEALUE",
    title: "Ecosistema",
    description,
    images: [
      { url: "/revealue-social.png", width: 1200, height: 630, alt: socialAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecosistema",
    description,
    images: { url: "/revealue-social.png", alt: socialAlt },
  },
};

const products = [
  {
    name: "REVEALUE",
    tagline: "Intelligence & Value Governance",
    audience:
      "Organizzazioni che devono comprendere un sistema complesso e governare le proprie scelte.",
    purpose:
      "Esplorare opportunità, valutarne gli effetti su più dimensioni e conservare la storia delle decisioni.",
    state:
      "In fase di qualificazione applicativa: strumenti di consultazione e dimostrazioni di laboratorio.",
    privacy: null,
  },
  {
    name: "RUNVALUE",
    tagline: "Connect & Coordinate",
    audience:
      "Organizzatori, operatori della mobilità e fornitori di servizi.",
    purpose:
      "Mettere in relazione esigenze, domanda, risorse e opportunità di servizio.",
    state:
      "Prodotto e livello di coordinamento dell’ecosistema, in evoluzione. Non è una piattaforma commerciale in esercizio.",
    privacy: null,
  },
  {
    name: "HELEKH",
    tagline: "Event Journey Companion",
    audience: "Le persone che partecipano a un evento, come spettatori.",
    purpose:
      "Accompagnare l’esperienza di viaggio verso e da un evento, in un’app autonoma.",
    state:
      "Applicazione autonoma. Il suo funzionamento non dipende dagli altri prodotti.",
    privacy: { href: "/helekh/privacy", label: "Informativa privacy di HELEKH" },
  },
] as const;

const sectionLabelClass =
  "text-xs font-medium uppercase tracking-[0.24em] text-revealue-copper";
const sectionClass =
  "grid gap-10 border-t border-revealue-mineral/20 py-20 sm:py-24 lg:grid-cols-12";
const linkClass =
  "inline-flex min-h-11 items-center gap-4 border-b border-revealue-copper/70 py-2 text-xs font-medium uppercase tracking-[0.22em] text-revealue-ivory transition-colors hover:border-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper motion-reduce:transition-none";
const quietLinkClass =
  "inline-flex min-h-11 items-center text-sm text-revealue-mineral underline decoration-revealue-mineral/50 underline-offset-4 hover:text-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper";

const diagramNodes = [
  { id: "REVEALUE", x: 80, y: 60 },
  { id: "RUNVALUE", x: 260, y: 190 },
  { id: "HELEKH", x: 440, y: 60 },
] as const;

function ConnectionDiagram() {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 520 290"
        role="img"
        aria-label="Illustrazione concettuale: tre prodotti autonomi, REVEALUE, RUNVALUE e HELEKH, ciascuno con il proprio perimetro. Una linea continua indica l’unico collegamento verificato; le linee tratteggiate sono direzioni di sviluppo."
        className="h-auto w-full max-w-[36rem] font-sans"
      >
        <line
          x1={diagramNodes[0].x}
          y1={diagramNodes[0].y}
          x2={diagramNodes[2].x}
          y2={diagramNodes[2].y}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="text-revealue-ivory"
        />
        <line
          x1={diagramNodes[0].x}
          y1={diagramNodes[0].y}
          x2={diagramNodes[1].x}
          y2={diagramNodes[1].y}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="7 6"
          strokeLinecap="round"
          className="text-revealue-mineral"
        />
        <line
          x1={diagramNodes[1].x}
          y1={diagramNodes[1].y}
          x2={diagramNodes[2].x}
          y2={diagramNodes[2].y}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="7 6"
          strokeLinecap="round"
          className="text-revealue-mineral"
        />
        {diagramNodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="40"
              className="fill-[#080a0b] stroke-revealue-mineral/50"
              strokeWidth="1"
            />
            <circle cx={n.x} cy={n.y} r="5" className="fill-revealue-copper" />
            <text
              x={n.x}
              y={n.y + 64}
              textAnchor="middle"
              className="fill-revealue-ivory text-[15px] tracking-[0.12em]"
            >
              {n.id}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-4 max-w-[36rem] text-sm leading-relaxed text-revealue-mineral">
        Illustrazione concettuale. Ogni prodotto ha il proprio perimetro. La
        linea continua indica l’unico collegamento verificato (la ricezione
        in HELEKH, su emulatore); le linee tratteggiate sono direzioni di
        sviluppo.
      </figcaption>
    </figure>
  );
}

export default function EcosistemaPage() {
  return (
    <div className="relative overflow-hidden bg-[#080a0b]/90 font-sans text-revealue-ivory">
      <article
        className="mx-auto max-w-[90rem] px-6 pb-28 pt-40 sm:px-10 sm:pb-36 sm:pt-48 lg:px-16 lg:pb-44 lg:pt-52"
        aria-labelledby="ecosistema-title"
      >
        <header className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <p className={sectionLabelClass}>Ecosistema</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-4">
            <h1
              id="ecosistema-title"
              className="max-w-[16ch] text-[clamp(2.75rem,6vw,6rem)] font-light leading-[0.97] tracking-[-0.055em] text-balance"
            >
              Prodotti autonomi. Valore che cresce collegandoli.
            </h1>
            <p className="mt-12 max-w-[42rem] text-[clamp(1.15rem,1.9vw,1.5rem)] font-light leading-[1.6] text-revealue-mineral">
              Ogni prodotto serve da solo un pubblico e una finalità. Collegarli
              può aggiungere valore in modo incrementale, un passo alla volta,
              senza che uno diventi prerequisito dell’altro.
            </p>
          </div>
        </header>

        <section
          className={`${sectionClass} mt-24 sm:mt-32`}
          aria-labelledby="eco-products-title"
        >
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Tre prodotti</p>
            <h2 id="eco-products-title" className="sr-only">
              I tre prodotti dell’ecosistema
            </h2>
          </div>
          <ol className="space-y-16 lg:col-span-8 lg:col-start-4">
            {products.map((product) => (
              <li
                key={product.name}
                className="border-t border-revealue-copper/55 pt-6"
              >
                <h3 className="text-[clamp(2rem,3.6vw,3.5rem)] font-light leading-none tracking-[-0.045em]">
                  {product.name}
                </h3>
                <p className="mt-4 text-sm uppercase tracking-[0.2em] text-revealue-mineral">
                  {product.tagline}
                </p>
                <dl className="mt-10 grid gap-8 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-revealue-copper">
                      Per chi
                    </dt>
                    <dd className="mt-3 text-base leading-relaxed text-revealue-ivory/80">
                      {product.audience}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-revealue-copper">
                      A che cosa serve
                    </dt>
                    <dd className="mt-3 text-base leading-relaxed text-revealue-ivory/80">
                      {product.purpose}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-revealue-copper">
                      Stato
                    </dt>
                    <dd className="mt-3 text-base leading-relaxed text-revealue-mineral">
                      {product.state}
                    </dd>
                  </div>
                </dl>
                {product.privacy && (
                  <p className="mt-6">
                    <Link href={product.privacy.href} className={quietLinkClass}>
                      {product.privacy.label}
                    </Link>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className={sectionClass} aria-labelledby="eco-increment-title">
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Valore incrementale</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-4">
            <h2
              id="eco-increment-title"
              className="max-w-[18ch] text-[clamp(2.25rem,4.5vw,4.75rem)] font-light leading-[1.03] tracking-[-0.045em]"
            >
              Ciò che si decide può raggiungere chi partecipa.
            </h2>
            <p className="mt-10 max-w-[42rem] text-lg leading-relaxed text-revealue-mineral sm:text-xl">
              Un’organizzazione che governa le proprie scelte con REVEALUE può
              rendere disponibili informazioni utili a chi vive l’evento; a chi
              partecipa possono tornare segnali utili a capire meglio ciò che
              accade. È una direzione di sviluppo: ogni passo si dichiara quando
              è verificato.
            </p>
            <div className="mt-14">
              <ConnectionDiagram />
            </div>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="eco-state-title">
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Lo stato di oggi</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-4">
            <h2 id="eco-state-title" className="sr-only">
              Che cosa è verificato e che cosa non è ancora operativo
            </h2>
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-light">Verificato</h3>
                <ul className="mt-8 space-y-5 text-base leading-relaxed text-revealue-mineral">
                  <li className="border-t border-revealue-copper/35 pt-4">
                    HELEKH riceve l’identità condivisa dell’evento e le
                    informazioni di mobilità pubblicate da REVEALUE.
                  </li>
                  <li className="border-t border-revealue-copper/35 pt-4">
                    La verifica è stata eseguita nell’app Android su emulatore,
                    non in esercizio reale.
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-light">Non ancora operativo</h3>
                <ul className="mt-8 space-y-5 text-base leading-relaxed text-revealue-mineral">
                  <li className="border-t border-revealue-mineral/25 pt-4">
                    Il ciclo bidirezionale completo.
                  </li>
                  <li className="border-t border-revealue-mineral/25 pt-4">
                    La domanda qualificata.
                  </li>
                  <li className="border-t border-revealue-mineral/25 pt-4">
                    L’attivazione coordinata delle offerte e i servizi confermati.
                  </li>
                  <li className="border-t border-revealue-mineral/25 pt-4">
                    RUNVALUE come piattaforma in esercizio.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-t border-white/10 pt-20 sm:pt-24"
          aria-labelledby="eco-next-title"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:col-start-4">
              <p className={sectionLabelClass}>Collaborazioni</p>
              <h2
                id="eco-next-title"
                className="mt-8 max-w-[16ch] text-[clamp(2.5rem,5vw,5rem)] font-light leading-[0.98] tracking-[-0.05em]"
              >
                Costruiamo i primi collegamenti insieme.
              </h2>
              <p className="mt-10 max-w-[38rem] text-lg leading-relaxed text-revealue-mineral">
                Se la tua organizzazione vuole esplorare come questi prodotti
                possano lavorare insieme su un caso concreto, il primo passo è
                un progetto pilota.
              </p>
              <div className="mt-12 flex flex-col items-start gap-7 sm:flex-row sm:items-center">
                <Link href="/#contatti" className={linkClass}>
                  Collaboriamo a un pilot
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/capacita" className={quietLinkClass}>
                  Vedi le capacità
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
