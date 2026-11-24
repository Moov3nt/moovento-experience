import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Informativa sulla privacy – RESECUTE",
  description: "Informativa sulla privacy dell’app RESECUTE.",
  alternates: {
    canonical: "/resecute/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sectionClass = "border-t border-revealue-mineral/20 pt-10 sm:pt-12";
const headingClass =
  "text-sm font-medium uppercase tracking-[0.18em] text-revealue-copper sm:text-base";
const copyClass = "mt-5 space-y-5 text-base leading-8 text-revealue-mineral sm:text-lg";
const linkClass =
  "rounded-sm text-revealue-ivory underline decoration-revealue-copper/70 underline-offset-4 transition-colors hover:text-revealue-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-revealue-copper focus-visible:ring-offset-4 focus-visible:ring-offset-revealue-deep motion-reduce:transition-none";
const listClass = "list-disc space-y-2 pl-6 marker:text-revealue-copper";

function MailLink() {
  return (
    <a className={linkClass} href="mailto:privacy@revealue.it">
      privacy@revealue.it
    </a>
  );
}

export default function ResecutePrivacyPage() {
  return (
    <div className="bg-revealue-deep/95 text-revealue-ivory">
      <article className="mx-auto max-w-4xl px-6 pb-24 pt-36 sm:px-10 sm:pb-32 sm:pt-44 lg:px-12 lg:pb-40 lg:pt-52">
        <header className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-revealue-copper">
            RESECUTE
          </p>
          <h1 className="mt-7 text-[clamp(2.5rem,6vw,5rem)] font-light leading-[0.98] tracking-[-0.045em]">
            Informativa sulla privacy
          </h1>

          <div className="mt-10 space-y-5 text-base leading-8 text-revealue-mineral sm:mt-12 sm:text-lg">
            <p className="text-sm font-medium text-revealue-ivory">
              Ultimo aggiornamento: 24 novembre 2026
            </p>
            <p>Versione di riferimento dell’applicazione: 1.0.0</p>
          </div>
        </header>

        <div className="mt-20 space-y-14 sm:mt-24 sm:space-y-16">
          <section className={sectionClass} aria-labelledby="titolare-contatti">
            <h2 id="titolare-contatti" className={headingClass}>
              1. Identità dello sviluppatore e del titolare
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE è un’applicazione sviluppata da Giacinto Decataldo e
                distribuita con il nome commerciale REVEALUE.
              </p>
              <p>
                Il titolare del trattamento dei dati personali eventualmente
                comunicati direttamente allo sviluppatore è Giacinto Decataldo.
              </p>
              <p>
                Per informazioni relative alla privacy e alla protezione dei
                dati personali è possibile contattare:
              </p>
              <p>
                <MailLink />
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="privacy-by-design">
            <h2 id="privacy-by-design" className={headingClass}>
              2. Privacy by design
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE è progettata secondo un’architettura local-first, con
                l’obiettivo di consentire all’utente di mantenere il controllo
                delle informazioni relative al proprio progetto di
                ristrutturazione.
              </p>
              <p>
                L’applicazione elabora e conserva le informazioni direttamente
                sul dispositivo dell’utente, senza richiedere la registrazione
                di un account o la connessione a server remoti per il
                funzionamento delle proprie funzionalità.
              </p>
              <p>
                Lo sviluppatore non riceve né può consultare attraverso
                l’applicazione i dati dei progetti conservati sul dispositivo.
              </p>
            </div>
          </section>

          <section
            className={sectionClass}
            aria-labelledby="informazioni-sul-dispositivo"
          >
            <h2 id="informazioni-sul-dispositivo" className={headingClass}>
              3. Informazioni elaborate sul dispositivo
            </h2>
            <div className={copyClass}>
              <p>
                Per consentire la gestione del progetto di ristrutturazione,
                RESECUTE può elaborare informazioni inserite volontariamente
                dall’utente, tra cui:
              </p>
              <ul className={listClass}>
                <li>
                  Informazioni relative all’immobile, agli ambienti e agli
                  interventi.
                </li>
                <li>Dimensioni, caratteristiche e configurazioni progettuali.</li>
                <li>Budget, preventivi, ordini e informazioni economiche.</li>
                <li>
                  Programmazione delle attività, annotazioni e avanzamento dei
                  lavori.
                </li>
                <li>
                  Nominativi, recapiti e riferimenti di fornitori, imprese e
                  professionisti.
                </li>
                <li>
                  Fotografie, immagini e documenti PDF selezionati dall’utente.
                </li>
              </ul>
              <p>
                Queste informazioni sono elaborate per fornire le funzionalità
                richieste dall’utente e conservate nella memoria locale
                dell’applicazione, salvo esportazioni e copie esterne effettuate
                volontariamente.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="raccolta-tracciamento">
            <h2 id="raccolta-tracciamento" className={headingClass}>
              4. Raccolta, tracciamento e condivisione dei dati
            </h2>
            <div className={copyClass}>
              <p>RESECUTE 1.0.0 non utilizza:</p>
              <ul className={listClass}>
                <li>Account utente online.</li>
                <li>Sistemi pubblicitari.</li>
                <li>Strumenti di profilazione o tracciamento.</li>
                <li>Servizi di analytics.</li>
                <li>Servizi di telemetria o diagnostica remota.</li>
                <li>Servizi di intelligenza artificiale remoti.</li>
              </ul>
              <p>
                L’applicazione non raccoglie automaticamente dati personali
                attraverso server esterni, non vende dati personali e non
                trasmette automaticamente a terzi le informazioni contenute nei
                progetti.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="permessi-rete">
            <h2 id="permessi-rete" className={headingClass}>
              5. Permessi e comunicazioni di rete
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE utilizza il permesso Android INTERNET per consentire la
                comunicazione tra la propria interfaccia e il motore di
                elaborazione integrato nell’applicazione.
              </p>
              <p>
                Tale comunicazione avviene localmente sul dispositivo attraverso
                l’interfaccia di loopback.
              </p>
              <p>
                Il permesso non viene utilizzato, nella versione indicata, per
                trasmettere i dati del progetto a server esterni.
              </p>
              <p>
                L’accesso ai documenti e alle immagini avviene attraverso gli
                strumenti di selezione messi a disposizione dal sistema
                operativo, sulla base delle scelte dell’utente.
              </p>
            </div>
          </section>

          <section
            className={sectionClass}
            aria-labelledby="allegati-esportazioni-backup"
          >
            <h2 id="allegati-esportazioni-backup" className={headingClass}>
              6. Allegati, esportazioni e copie di sicurezza
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE consente di importare immagini e documenti selezionati
                dall’utente.
              </p>
              <p>
                Per favorire la conservazione dei dati, l’applicazione mantiene
                copie di sicurezza interne attraverso un meccanismo di rotazione
                che conserva fino a 20 copie valide.
              </p>
              <p>
                L’utente può inoltre esportare informazioni e creare copie di
                sicurezza esterne, scegliendo autonomamente la destinazione di
                salvataggio.
              </p>
              <p>
                Qualora venga selezionato un servizio cloud, una memoria
                condivisa o un’altra destinazione esterna, le informazioni
                saranno gestite anche secondo le condizioni e le politiche di
                privacy del servizio scelto.
              </p>
              <p>
                Le copie di sicurezza e i documenti esportati possono contenere
                informazioni personali o riservate. Si raccomanda di conservarli
                in luoghi sicuri e di limitarne l’accesso a persone autorizzate.
              </p>
            </div>
          </section>

          <section
            className={sectionClass}
            aria-labelledby="conservazione-cancellazione"
          >
            <h2 id="conservazione-cancellazione" className={headingClass}>
              7. Conservazione e cancellazione dei dati locali
            </h2>
            <div className={copyClass}>
              <p>
                Le informazioni del progetto sono conservate sul dispositivo per
                consentire la continuità di utilizzo dell’applicazione.
              </p>
              <p>
                L’utente può modificare o eliminare le informazioni attraverso
                le funzionalità disponibili.
              </p>
              <p>
                Alcune informazioni modificate o eliminate possono rimanere
                nelle copie di sicurezza interne fino alla relativa rotazione.
              </p>
              <p>
                Per eliminare completamente i dati presenti nella memoria
                privata dell’applicazione, comprese le copie di sicurezza
                interne, l’utente può utilizzare la funzione di cancellazione
                dei dati dell’app nelle impostazioni Android oppure disinstallare
                RESECUTE.
              </p>
              <p>
                Le esportazioni e le copie di sicurezza salvate esternamente
                devono essere eliminate separatamente dall’utente.
              </p>
              <p>
                RESECUTE non dispone di un account online da cancellare né di un
                archivio remoto dei progetti gestito dallo sviluppatore.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sicurezza">
            <h2 id="sicurezza" className={headingClass}>
              8. Sicurezza delle informazioni
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE utilizza la memoria privata dell’applicazione Android e
                meccanismi di protezione delle comunicazioni interne.
              </p>
              <p>
                La sicurezza delle informazioni dipende anche dalla protezione
                del dispositivo, dalle impostazioni del sistema operativo e
                dalle modalità di conservazione delle copie di sicurezza
                esterne.
              </p>
              <p>
                Si raccomanda di utilizzare un sistema di blocco del dispositivo
                e destinazioni protette per il salvataggio dei documenti e dei
                backup.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="terze-persone">
            <h2 id="terze-persone" className={headingClass}>
              9. Informazioni relative a terze persone
            </h2>
            <div className={copyClass}>
              <p>
                RESECUTE consente di inserire informazioni relative a imprese,
                fornitori, professionisti e altri soggetti coinvolti nella
                ristrutturazione.
              </p>
              <p>
                L’utente è tenuto a utilizzare tali informazioni nel rispetto
                dei diritti delle persone interessate e della normativa
                applicabile.
              </p>
              <p>
                Lo sviluppatore non riceve attraverso l’applicazione le
                informazioni relative a tali soggetti.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="assistenza">
            <h2 id="assistenza" className={headingClass}>
              10. Richieste di assistenza e comunicazioni dirette
            </h2>
            <div className={copyClass}>
              <p>
                Qualora l’utente contatti volontariamente lo sviluppatore tramite
                email, possono essere trattati l’indirizzo email, il contenuto
                della comunicazione e gli eventuali allegati trasmessi.
              </p>
              <p>
                Questi dati sono utilizzati per rispondere alle richieste,
                fornire assistenza e gestire eventuali segnalazioni.
              </p>
              <p>
                Il trattamento si fonda, a seconda della natura della richiesta,
                sulla necessità di fornire il servizio o l’assistenza richiesta,
                sul legittimo interesse alla gestione delle comunicazioni
                oppure sull’adempimento di obblighi di legge.
              </p>
              <p>
                Le informazioni sono conservate per il tempo necessario alla
                gestione della richiesta e, ove applicabile, per il periodo
                richiesto dagli obblighi di legge o dalla tutela dei diritti.
              </p>
              <p>
                I dati possono essere trattati attraverso i fornitori dei
                servizi di posta elettronica utilizzati per gestire le
                comunicazioni e comunicati alle autorità competenti quando
                previsto dalla legge.
              </p>
              <p>
                Si raccomanda di non trasmettere documenti o informazioni
                personali non necessari alla gestione della richiesta.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="diritti">
            <h2 id="diritti" className={headingClass}>
              11. Diritti degli interessati
            </h2>
            <div className={copyClass}>
              <p>
                Con riferimento ai dati personali eventualmente trattati
                direttamente dallo sviluppatore, gli interessati possono
                esercitare, nei casi previsti dalla normativa applicabile, i
                diritti di:
              </p>
              <ul className={listClass}>
                <li>Accesso ai dati personali.</li>
                <li>Rettifica.</li>
                <li>Cancellazione.</li>
                <li>Limitazione del trattamento.</li>
                <li>Opposizione al trattamento.</li>
                <li>Portabilità dei dati.</li>
              </ul>
              <p>
                Le richieste possono essere inviate a <MailLink />.
              </p>
              <p>
                Gli interessati hanno inoltre diritto di presentare un reclamo
                all’autorità di controllo competente. In Italia, il Garante per
                la protezione dei dati personali è raggiungibile all’indirizzo{" "}
                <a
                  className={linkClass}
                  href="https://www.garanteprivacy.it"
                  rel="noopener noreferrer"
                >
                  https://www.garanteprivacy.it
                </a>
                .
              </p>
              <p>
                Per le informazioni conservate esclusivamente sul dispositivo,
                lo sviluppatore non dispone di accesso remoto. La gestione e la
                cancellazione di tali informazioni avvengono attraverso il
                dispositivo dell’utente.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="aggiornamenti">
            <h2 id="aggiornamenti" className={headingClass}>
              12. Aggiornamenti dell’informativa
            </h2>
            <div className={copyClass}>
              <p>
                La presente informativa descrive il funzionamento di RESECUTE
                nella versione indicata.
              </p>
              <p>
                Eventuali modifiche future alle modalità di trattamento dei dati
                saranno accompagnate da un aggiornamento dell’informativa.
              </p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="contatti">
            <h2 id="contatti" className={headingClass}>
              13. Contatti
            </h2>
            <div className={copyClass}>
              <address className="not-italic text-revealue-ivory">
                <p>Giacinto Decataldo — REVEALUE</p>
                <p>
                  Email: <MailLink />
                </p>
              </address>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
