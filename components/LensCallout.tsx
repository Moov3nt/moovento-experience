import Link from "next/link";

const headingId = "lens-callout-title";
const linkClass =
  "inline-flex min-h-11 items-center gap-5 border-b border-revealue-mineral/50 py-3 text-xs font-medium uppercase leading-snug tracking-[0.22em] text-revealue-ivory transition-colors duration-300 hover:border-revealue-copper focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper motion-reduce:transition-none";

export default function LensCallout() {
  return (
    <section
      aria-labelledby={headingId}
      className="relative flex min-h-[72svh] items-center overflow-hidden font-sans text-revealue-ivory"
    >
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-10 px-6 py-24 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-32">
        <div className="lg:col-span-2 lg:col-start-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-revealue-mineral sm:text-[11px]">
            INTELLIGENCE LENS
          </p>
          <div
            aria-hidden="true"
            className="mt-8 h-px w-14 bg-revealue-copper/60"
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-5">
          <h2
            id={headingId}
            className="max-w-[16ch] text-[clamp(2.5rem,4.8vw,4.75rem)] font-light leading-[0.98] tracking-[-0.05em] text-balance"
          >
            Esplorare le connessioni, una alla volta.
          </h2>

          <p className="mt-10 max-w-[34rem] text-[clamp(1.0625rem,1.6vw,1.375rem)] font-light leading-relaxed text-revealue-mineral">
            Lens è una modalità per esplorare opportunità, informazioni e
            relazioni dichiarate: si parte da un elemento, si seguono i suoi
            legami e si legge che cosa li sostiene.
          </p>

          <div className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <Link href="/capacita#lens" className={linkClass}>
              Scopri Intelligence Lens
              <span
                aria-hidden="true"
                className="h-px w-10 shrink-0 bg-revealue-copper"
              />
            </Link>
            <Link
              href="/capacita"
              className="inline-flex min-h-11 items-center text-sm text-revealue-mineral underline decoration-revealue-mineral/50 underline-offset-4 hover:text-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper"
            >
              Tutte le capacità
            </Link>
            <Link
              href="/ecosistema"
              className="inline-flex min-h-11 items-center text-sm text-revealue-mineral underline decoration-revealue-mineral/50 underline-offset-4 hover:text-revealue-ivory focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-revealue-copper"
            >
              L’ecosistema
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
