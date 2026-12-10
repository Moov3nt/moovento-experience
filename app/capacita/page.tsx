import type { Metadata } from "next";
import Link from "next/link";

import LensIllustration from "../../components/capabilities/LensIllustration";
import ValueDimensions, {
  valueTieLegend,
} from "../../components/capabilities/ValueDimensions";

const description =
  "Sette dimensioni in tre aree — Intelligence, Governance, Ecosistema — per esplorare opportunità, valutarne gli effetti e governare le scelte. Cosa è disponibile, cosa è dimostrato in laboratorio, cosa è ancora in evoluzione.";
const socialAlt = "REVEALUE — Making the invisible valuable. Intelligence & Value Governance";

export const metadata: Metadata = {
  title: "Capacità",
  description,
  alternates: { canonical: "/capacita" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/capacita",
    siteName: "REVEALUE",
    title: "Capacità",
    description,
    images: [
      { url: "/revealue-social.png", width: 1200, height: 630, alt: socialAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capacità",
    description,
    images: { url: "/revealue-social.png", alt: socialAlt },
  },
};

type Capability = Readonly<{
  name: string;
  activity: string;
  benefit: string;
  stage: string;
  limit: string;
}>;

type Area = Readonly<{
  id: string;
  number: string;
  title: string;
  intro: string;
  capabilities: readonly Capability[];
}>;

const areas: readonly Area[] = [
  {
    id: "intelligence",
    number: "01",
    title: "Intelligence",
    intro: "Per vedere ciò che resta nascosto e capire che cosa conviene esplorare.",
    capabilities: [
      {
        name: "Discovery",
        activity: "Esplorare le opportunità",
        benefit:
          "Parti da un contesto e arrivi alle opportunità che meritano attenzione, con le condizioni in cui potrebbero nascere e le informazioni che le sostengono.",
        stage: "Esplorazione di opportunità attraverso studi applicativi.",
        limit: "La Discovery automatizzata non è qualificata.",
      },
      {
        name: "Strategy Composition",
        activity: "Comporre le azioni",
        benefit:
          "Metti insieme azioni e interdipendenze in strategie candidate e le affianchi, per vedere che cosa hanno in comune e in che cosa differiscono.",
        stage: "Analisi e confronto di strategie candidate.",
        limit:
          "Restano strategie candidate, non interventi autorizzati; non è dichiarata alcuna composizione autonoma.",
      },
      {
        name: "Value Intelligence",
        activity: "Valutare le possibilità",
        benefit:
          "Leggi gli effetti ipotizzati su più dimensioni del valore, senza ridurli a un unico punteggio e senza nascondere ciò che si ostacola.",
        stage: "Valutazione multidimensionale del valore potenziale.",
        limit: "Il valore empirico non è ancora dimostrato.",
      },
    ],
  },
  {
    id: "governance",
    number: "02",
    title: "Governance",
    intro: "Per trasformare una scelta in un percorso con responsabilità e memoria.",
    capabilities: [
      {
        name: "Governance",
        activity: "Governare le scelte",
        benefit:
          "Una strategia diventa una decisione con responsabilità, revisione e approvazione, fino a una Mission pianificata.",
        stage: "Percorso decisionale dimostrato in laboratorio, fino alla Mission pianificata.",
        limit: "Non indica operatività reale.",
      },
      {
        name: "Decision Memory",
        activity: "Ricostruire una decisione",
        benefit:
          "Di ogni decisione resta l’origine: quali alternative esistevano, quali ipotesi erano dichiarate, chi ha deciso. Si può ricostruire la storia anche dopo.",
        stage: "Consultazione e ricostruzione delle decisioni.",
        limit: "Provenienza strutturata, in un ambiente di laboratorio.",
      },
      {
        name: "Learning",
        activity: "Imparare dai risultati",
        benefit:
          "Conservare la conoscenza e confrontare le ipotesi dichiarate con ciò che viene osservato, per scegliere meglio la volta successiva.",
        stage: "Meccanismi dimostrati in laboratorio.",
        limit:
          "Un apprendimento operativo richiede osservazioni reali e non è ancora stabilito.",
      },
    ],
  },
  {
    id: "ecosistema",
    number: "03",
    title: "Ecosistema",
    intro: "Per far lavorare insieme prodotti, informazioni e persone.",
    capabilities: [
      {
        name: "Connected Ecosystem",
        activity: "Collegare informazioni, risorse e servizi",
        benefit:
          "Prodotti autonomi che si scambiano progressivamente informazioni, così che ciò che si decide possa raggiungere chi partecipa.",
        stage: "Integrazione progressiva.",
        limit:
          "Una prima ricezione è stata verificata su emulatore; il ciclo completo non è operativo.",
      },
    ],
  },
];

const dimensionsCopy = [
  ["Economica", "costi, ricavi, risorse impiegate"],
  ["Operativa", "capacità, flussi, coordinamento"],
  ["Ambientale", "consumi, emissioni, impatto sul territorio"],
  ["Esperienziale", "come le persone vivono ciò che accade"],
  ["Reputazionale", "fiducia, immagine, attrattività"],
  ["Strategica", "direzione, opzioni future, coerenza"],
] as const;

const sectionLabelClass =
  "text-xs font-medium uppercase tracking-[0.24em] text-revealue-copper";
const sectionClass =
  "grid gap-10 border-t border-revealue-mineral/20 py-20 sm:py-24 lg:grid-cols-12";
const linkClass =
  "inline-flex min-h-11 items-center gap-4 border-b border-revealue-copper/70 py-2 text-xs font-medium uppercase tracking-[0.22em] text-revealue-ivory transition-colors hover:border-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper motion-reduce:transition-none";
const quietLinkClass =
  "inline-flex min-h-11 items-center text-sm text-revealue-mineral underline decoration-revealue-mineral/50 underline-offset-4 hover:text-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper";

export default function CapacitaPage() {
  return (
    <div className="relative overflow-hidden bg-[#080a0b]/90 font-sans text-revealue-ivory">
      <article
        className="mx-auto max-w-[90rem] px-6 pb-28 pt-40 sm:px-10 sm:pb-36 sm:pt-48 lg:px-16 lg:pb-44 lg:pt-52"
        aria-labelledby="capacita-title"
      >
        <header className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <p className={sectionLabelClass}>Capacità</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-4">
            <h1
              id="capacita-title"
              className="max-w-[16ch] text-[clamp(2.75rem,6vw,6rem)] font-light leading-[0.97] tracking-[-0.055em] text-balance"
            >
              Ciò che REVEALUE ti aiuta a fare.
            </h1>
            <p className="mt-12 max-w-[42rem] text-[clamp(1.15rem,1.9vw,1.5rem)] font-light leading-[1.6] text-revealue-mineral">
              Sette dimensioni, in tre aree: esplorare opportunità, valutarne gli
              effetti, governare le scelte e collegare ciò che resta separato.
              Alcune si consultano su studi applicativi, altre sono dimostrate in laboratorio, altre sono direzioni di sviluppo: ogni voce lo indica.
            </p>
          </div>
        </header>

        {areas.map((area) => (
          <section
            key={area.id}
            id={area.id}
            className={`${sectionClass} mt-24 sm:mt-32`}
            aria-labelledby={`${area.id}-title`}
          >
            <div className="lg:col-span-3">
              <p className={sectionLabelClass}>{area.number}</p>
              <h2
                id={`${area.id}-title`}
                className="mt-4 text-[clamp(2.25rem,4vw,4rem)] font-light leading-none tracking-[-0.045em]"
              >
                {area.title}
              </h2>
              <p className="mt-6 max-w-xs text-base leading-relaxed text-revealue-mineral">
                {area.intro}
              </p>
            </div>

            <ol className="space-y-14 lg:col-span-8 lg:col-start-5">
              {area.capabilities.map((capability) => (
                <li
                  key={capability.name}
                  className="border-t border-revealue-copper/55 pt-6"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-revealue-mineral">
                    {capability.name}
                  </p>
                  <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.5rem)] font-light leading-tight tracking-[-0.035em]">
                    {capability.activity}
                  </h3>
                  <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-revealue-ivory/80">
                    {capability.benefit}
                  </p>
                  <p className="mt-6 max-w-[40rem] text-sm leading-relaxed text-revealue-mineral">
                    <span className="text-revealue-ivory/75">{capability.stage}</span>{" "}
                    {capability.limit}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="valore" className={sectionClass} aria-labelledby="valore-title">
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Valore multidimensionale</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-4">
            <h2
              id="valore-title"
              className="max-w-[18ch] text-[clamp(2.25rem,4.5vw,4.75rem)] font-light leading-[1.03] tracking-[-0.045em]"
            >
              Il valore non ha una sola faccia.
            </h2>
            <p className="mt-10 max-w-[42rem] text-lg leading-relaxed text-revealue-mineral sm:text-xl">
              Una scelta può migliorare una dimensione e metterne sotto pressione
              un’altra. REVEALUE permette di esplorare insieme sei dimensioni del
              valore e i modi in cui gli effetti si rapportano.
            </p>

            <div className="mt-14 grid gap-12 xl:grid-cols-2">
              <ValueDimensions />
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-revealue-copper">
                  Sei dimensioni
                </h3>
                <dl className="mt-5 border-t border-revealue-mineral/25">
                  {dimensionsCopy.map(([name, text]) => (
                    <div
                      key={name}
                      className="flex flex-col gap-1 border-b border-revealue-mineral/15 py-3 sm:flex-row sm:gap-6"
                    >
                      <dt className="w-36 shrink-0 text-base text-revealue-ivory">
                        {name}
                      </dt>
                      <dd className="text-sm leading-relaxed text-revealue-mineral">
                        {text}
                      </dd>
                    </div>
                  ))}
                </dl>

                <h3 className="mt-10 text-xs font-medium uppercase tracking-[0.22em] text-revealue-copper">
                  Tre modi in cui gli effetti si incontrano
                </h3>
                <dl className="mt-5 space-y-4">
                  {valueTieLegend.map((tie) => (
                    <div key={tie.kind}>
                      <dt className="text-base text-revealue-ivory">{tie.label}</dt>
                      <dd className="text-sm leading-relaxed text-revealue-mineral">
                        {tie.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <p className="mt-12 max-w-[42rem] border-t border-revealue-mineral/20 pt-6 text-sm leading-relaxed text-revealue-mineral">
              Nessun punteggio, nessuna percentuale, nessuna somma: le dimensioni
              sono ambiti di lettura, non risultati. Quanto valore si generi
              davvero va verificato con dati reali.
            </p>
          </div>
        </section>

        <section id="lens" className={sectionClass} aria-labelledby="lens-title">
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Intelligence Lens</p>
          </div>
          <div className="lg:col-span-9 lg:col-start-4">
            <h2
              id="lens-title"
              className="max-w-[18ch] text-[clamp(2.25rem,4.5vw,4.75rem)] font-light leading-[1.03] tracking-[-0.045em]"
            >
              Esplorare le connessioni, una alla volta.
            </h2>
            <p className="mt-10 max-w-[42rem] text-lg leading-relaxed text-revealue-mineral sm:text-xl">
              Intelligence Lens è una modalità di esplorazione delle
              opportunità, delle informazioni e delle relazioni. Si sceglie un
              elemento, si vedono le connessioni dichiarate, si possono filtrare
              per tipo e aprire una per una per leggerne condizioni, verifiche,
              incertezze ed evidenze.
            </p>
            <ul className="mt-8 max-w-[42rem] space-y-3 text-base leading-relaxed text-revealue-ivory/80">
              <li className="border-t border-revealue-mineral/20 pt-3">
                Le linee sono solo le relazioni dichiarate: nessuna è dedotta.
              </li>
              <li className="border-t border-revealue-mineral/20 pt-3">
                Ogni vista ha un’alternativa testuale ed è esplorabile da tastiera.
              </li>
              <li className="border-t border-revealue-mineral/20 pt-3">
                È una modalità di lettura: non produce decisioni e non dimostra effetti.
              </li>
            </ul>

            <div className="mt-16">
              <LensIllustration />
            </div>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="capacita-lab-title">
          <div className="lg:col-span-3">
            <p className={sectionLabelClass}>Caso di laboratorio</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-5">
            <h2
              id="capacita-lab-title"
              className="text-3xl font-light tracking-[-0.035em] sm:text-4xl"
            >
              Un percorso dimostrato su dati sintetici.
            </h2>
            <p className="mt-8 max-w-[42rem] text-lg leading-relaxed text-revealue-mineral">
              RV-03 mostra, su uno scenario sintetico di mobilità, come due
              azioni candidate conducano a una decisione governata, a una
              Mission e a output derivati. Ogni informazione è letta per il suo
              stato: MODELLED, DERIVED o UNKNOWN. Non è un caso cliente né una
              prova di efficacia sul campo.
            </p>
            <div className="mt-10">
              <Link href="/laboratorio/rv-03" className={linkClass}>
                Leggi il caso di laboratorio RV-03
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section
          className="border-t border-white/10 pt-20 sm:pt-24"
          aria-labelledby="capacita-next-title"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:col-start-4">
              <p className={sectionLabelClass}>Il passo successivo</p>
              <h2
                id="capacita-next-title"
                className="mt-8 max-w-[16ch] text-[clamp(2.5rem,5vw,5rem)] font-light leading-[0.98] tracking-[-0.05em]"
              >
                Mettiamole alla prova su un caso concreto.
              </h2>
              <p className="mt-10 max-w-[38rem] text-lg leading-relaxed text-revealue-mineral">
                Cerchiamo organizzazioni interessate a esplorare opportunità
                reali e a verificarne il potenziale in un progetto pilota.
              </p>
              <div className="mt-12 flex flex-col items-start gap-7 sm:flex-row sm:items-center">
                <Link href="/#contatti" className={linkClass}>
                  Collaboriamo a un pilot
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/ecosistema" className={quietLinkClass}>
                  Scopri l’ecosistema
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
