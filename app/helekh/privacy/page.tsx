import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy  HELEKH",
  description: "Informativa sulla privacy dell'app HELEKH.",
  alternates: {
    canonical: "/helekh/privacy",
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

export default function HelekhPrivacyPage() {
  return (
    <div className="bg-revealue-deep/95 text-revealue-ivory">
      <article className="mx-auto max-w-4xl px-6 pb-24 pt-36 sm:px-10 sm:pb-32 sm:pt-44 lg:px-12 lg:pb-40 lg:pt-52">
        <header className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-revealue-copper">
            HELEKH
          </p>
          <h1 className="mt-7 text-[clamp(3.25rem,8vw,6.75rem)] font-light leading-[0.94] tracking-[-0.055em]">
            Privacy Policy
          </h1>

          <div className="mt-10 space-y-5 text-base leading-8 text-revealue-mineral sm:mt-12 sm:text-lg">
            <p className="text-sm font-medium text-revealue-ivory">
              {"Ultimo aggiornamento: 14 dicembre 2026"}
            </p>
              <p>{"Questa informativa descrive, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 («GDPR»), come l'applicazione HELEKH per Android tratta i dati personali, a partire dalla versione 0.1.3."}</p>
              <p>{"HELEKH è un'applicazione dedicata alla pianificazione e alla gestione del viaggio da e verso gli eventi. La maggior parte dei dati resta sul dispositivo. Per cercare luoghi e percorsi l'app comunica con un servizio di viaggio, come descritto di seguito."}</p>
          </div>
        </header>

        <div className="mt-20 space-y-14 sm:mt-24 sm:space-y-16">
          <section className={sectionClass} aria-labelledby="sezione-1">
            <h2 id="sezione-1" className={headingClass}>
              {"Titolare del trattamento e contatti"}
            </h2>
            <div className={copyClass}>
              <p>{"Titolare del trattamento è "}<strong className="text-revealue-ivory">{"Giacinto Decataldo"}</strong>{", persona fisica."}</p>
              <p>{"«HELEKH» e «REVEALUE» sono denominazioni di progetti: non sono società costituite."}</p>
              <p>{"Email per ogni richiesta relativa alla privacy: "}<a className={linkClass} href="mailto:giacinto@moovento.it">{"giacinto@moovento.it"}</a></p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-2">
            <h2 id="sezione-2" className={headingClass}>
              {"Dati che restano sul dispositivo"}
            </h2>
            <div className={copyClass}>
              <p>{"A seconda delle funzioni utilizzate, l'app conserva nella propria area privata:"}</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-revealue-copper"><li>{"eventi salvati e luoghi associati;"}</li><li>{"origine, destinazione, piani e preferenze di viaggio;"}</li><li>{"luoghi salvati, come casa o lavoro;"}</li><li>{"informazioni sull'accesso agli eventi, biglietti e documenti scelti dall'utente;"}</li><li>{"riferimenti, collegamenti, note e promemoria;"}</li><li>{"posizione del veicolo parcheggiato;"}</li><li>{"informazioni e cronologia sulle scelte di mobilità e sulla memoria dell'evento."}</li></ul>
              <p>{"Questi dati non vengono inviati al titolare, salvo quanto indicato nella sezione 4. Il backup automatico di Android è disattivato per l'app."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"Posizione del dispositivo"}</h3>
              <p>{"L'app può chiedere la posizione solo per funzioni attivate dall'utente:"}</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-revealue-copper"><li><strong className="text-revealue-ivory">{"posizione approssimativa"}</strong>{", rilevata in un singolo momento, per valutare la vicinanza al luogo di un evento. La posizione grezza non viene conservata; possono essere conservati valori derivati, come distanza, accuratezza e momento della rilevazione;"}</li><li><strong className="text-revealue-ivory">{"posizione precisa"}</strong>{", quando l'utente sceglie di salvare dove ha parcheggiato. Le coordinate sono conservate sul dispositivo."}</li></ul>
              <p>{"La posizione rilevata dal dispositivo non viene inviata al servizio di viaggio. L'app non monitora gli spostamenti e non chiede l'accesso alla posizione in background. La rilevazione utilizza i servizi di localizzazione del dispositivo, compresi i servizi Google Play sui dispositivi compatibili, soggetti alle relative informative."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"Health Connect"}</h3>
              <p>{"Con l'autorizzazione dell'utente, l'app può leggere da Health Connect i dati aggregati sui passi necessari alla funzione richiesta. La lettura e l'elaborazione avvengono sul dispositivo. L'app non conserva i record sanitari grezzi e non trasmette i dati di Health Connect al servizio di viaggio né ad altri destinatari. L'autorizzazione può essere revocata in qualsiasi momento dalle impostazioni."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"Biglietti, documenti, calendari e contenuti condivisi"}</h3>
              <p>{"L'utente può scegliere o condividere con l'app biglietti, documenti, file di calendario o testi relativi a un evento. Vengono letti sul dispositivo; i file salvati restano nell'area privata dell'app. L'app non accede agli altri file."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-3">
            <h2 id="sezione-3" className={headingClass}>
              {"Applicazioni di mappe e collegamenti esterni"}
            </h2>
            <div className={copyClass}>
              <p>{"Su azione esplicita dell'utente, l'app può aprire un'applicazione di mappe, come Google Maps, trasferendole le informazioni necessarie (nome o indirizzo, coordinate, anche del veicolo parcheggiato, modalità di viaggio), oppure aprire un collegamento web nel browser. Il trattamento successivo è regolato dall'informativa del servizio scelto."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-4">
            <h2 id="sezione-4" className={headingClass}>
              {"Dati trasmessi per i servizi di rete"}
            </h2>
            <div className={copyClass}>
              <p>{"Il servizio di viaggio risponde all'indirizzo "}<code>{"api.revealue.it"}</code>{", è gestito dal titolare ed è ospitato su Oracle Cloud Infrastructure nella regione "}<strong className="text-revealue-ivory">{"Italy Northwest (Milano), "}<code>{"eu-milan-1"}</code></strong>{". Le comunicazioni avvengono su connessione cifrata (HTTPS)."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"4.1 Cosa viene trasmesso, e quando"}</h3>
              <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm leading-7"><thead><tr><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Funzione"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Dati trasmessi"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Quando"}</th></tr></thead><tbody><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Ricerca di un luogo"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"il testo digitato"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"su richiesta dell'utente"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Percorsi di andata e ritorno"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"testo e, se confermato, indirizzo e coordinate di partenza o destinazione; nome ed eventualmente coordinate del luogo dell'evento; date e orari di arrivo o partenza"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"su richiesta dell'utente"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Proposte con parcheggio"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"partenza, parcheggio e destinazione indicati dall'utente, con l'orario di riferimento"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"su richiesta dell'utente"}</td></tr></tbody></table></div>
              <p>{"Con ogni comunicazione il server riceve inoltre l'indirizzo IP del dispositivo e informazioni tecniche sul programma che effettua la richiesta."}</p>
              <p>{"Il nome dell'evento, i biglietti, i documenti, le note, i promemoria, la posizione rilevata dal dispositivo e i dati di Health Connect non vengono inviati. I limiti scelti su cammino e cambi sono applicati dall'app."}</p>
              <p>{"Un indirizzo o delle coordinate possono riferirsi alla casa o ad altri luoghi della persona: l'utente decide cosa inserire."}</p>
              <p>{"Questa versione non richiede previsioni meteo."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"4.2 Sessione senza account"}</h3>
              <p>{"HELEKH non richiede un account. Per usare la ricerca di luoghi e percorsi, l'app genera un identificativo casuale dell'installazione, lo conserva nella propria area privata e lo invia al servizio, che rilascia una sessione temporanea. Il bearer della sessione resta solo nella memoria dell'app. L'identificativo non è un identificatore pubblicitario e non è associato a nome, email o numero di telefono; resta tuttavia un dato che distingue un'installazione. Non viene scritto nei registri applicativi."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"4.3 Firebase App Check"}</h3>
              <p>{"L'app include Google Firebase App Check con il fornitore Play Integrity. In questa versione il componente viene soltanto predisposto all'avvio: l'app non richiede attestazioni, non allega token alle richieste e il servizio di viaggio non li verifica. "}<strong className="text-revealue-ivory">{"Non offre quindi, al momento, alcuna protezione"}</strong>{", e l'app non invia a Google dati per attestare il dispositivo. Se App Check verrà attivato, questa informativa sarà aggiornata prima."}</p>
              <h3 className="pt-4 text-lg font-medium text-revealue-ivory">{"4.4 Registri tecnici e conservazione"}</h3>
              <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm leading-7"><thead><tr><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Dato"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Contenuto"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Conservazione"}</th></tr></thead><tbody><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Registro del server web"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"indirizzo IP, data e ora, indirizzo della richiesta, esito, dimensione della risposta, provenienza e programma dichiarati; non il corpo delle richieste"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"rotazione giornaliera con dieci archivi: circa undici giorni"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Registro degli errori del server web"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"indirizzo IP, indirizzo richiesto e contesto tecnico dell'errore"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"come sopra"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Registro del servizio di viaggio"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"data e ora, identificativo casuale della richiesta, tipo di operazione, esito, durata; non testo cercato, coordinate o indirizzo IP"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"al massimo 14 giorni (rotazione giornaliera)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Registro del motore dei percorsi"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"messaggi tecnici di funzionamento; gli avvisi che riportavano le coordinate di un punto richiesto sono disattivati"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"al massimo 14 giorni (rotazione giornaliera)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Testo e coordinate inviati per ricerche e percorsi"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"usati per rispondere alla richiesta"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"non vengono archiviati né scritti nei registri del servizio di viaggio e del motore dei percorsi"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Contatori di utilizzo e limiti di frequenza"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"conteggi per periodo, senza il contenuto delle richieste"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"i limiti ordinari restano in memoria; i contatori di quota restano sul server"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Identificativo dell'installazione"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"sul dispositivo"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"fino alla cancellazione dei dati dell'app o alla disinstallazione"}</td></tr></tbody></table></div>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-5">
            <h2 id="sezione-5" className={headingClass}>
              {"Finalità, basi giuridiche e natura del conferimento"}
            </h2>
            <div className={copyClass}>
              <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm leading-7"><thead><tr><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Finalità"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Dati"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Base giuridica"}</th></tr></thead><tbody><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Fornire le funzioni dell'app sul dispositivo"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"dati della sezione 2"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"esecuzione del servizio richiesto dall'utente (art. 6.1.b)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Leggere i passi da Health Connect"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"passi"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"consenso esplicito (artt. 6.1.a e 9.2.a), revocabile"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Cercare luoghi e percorsi, rilasciare la sessione senza account, mostrare mappe"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"dati dei punti 4.1, 4.2 e sezione 6"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"esecuzione del servizio richiesto dall'utente (art. 6.1.b)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Sicurezza: limiti di frequenza, prevenzione degli abusi, protezione dell'infrastruttura"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"indirizzo IP, identificativo dell'installazione, registri"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"legittimo interesse del titolare a proteggere il servizio (art. 6.1.f)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Diagnostica: individuare e correggere guasti"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"registri tecnici"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"legittimo interesse del titolare a mantenere funzionante il servizio (art. 6.1.f)"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Rispondere a richieste e diritti"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"dati inviati per email"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"obbligo di legge (art. 6.1.c) per l'esercizio dei diritti; legittimo interesse a rispondere per le altre richieste"}</td></tr></tbody></table></div>
              <p>{"Fornire i dati è facoltativo. Senza i dati di una ricerca, la ricerca non può essere eseguita; il viaggio può comunque essere pianificato manualmente. Il titolare non utilizza i dati per pubblicità, profilazione o decisioni automatizzate che producano effetti sull'utente."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-6">
            <h2 id="sezione-6" className={headingClass}>
              {"Destinatari e fornitori"}
            </h2>
            <div className={copyClass}>
              <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm leading-7"><thead><tr><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Soggetto"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Cosa riceve"}</th><th className="border-b border-revealue-mineral/30 py-2 pr-4 align-top text-revealue-ivory">{"Dove, e note"}</th></tr></thead><tbody><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Oracle Cloud Infrastructure (hosting)"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"i dati trattati sul server"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"regione di Milano, Italia"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Geoapify (KEPTAGO LTD, Cipro), ricerca dei luoghi"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"dal server del titolare, il testo cercato; vede l'indirizzo IP del server, non quello del dispositivo"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"server nell'Unione europea (Germania e Finlandia); le richieste transitano da Cloudflare, Inc. (Stati Uniti). Geoapify dichiara di conservare i dati delle richieste riuscite per non oltre 24 ore, e fino a 2 mesi in casi di sospetta attività fraudolenta. Risultati basati anche su dati OpenStreetMap"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"OpenFreeMap (Hyperknot Software Kft., Ungheria), mappe"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"direttamente dal dispositivo, quando si apre il dettaglio di un percorso con la mappa: indirizzo IP e porzioni di mappa richieste"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"consegna tramite la rete Cloudflare. OpenFreeMap dichiara che i registri ordinari non contengono l'indirizzo IP; i registri di errore, che possono contenerlo, sono cancellati dopo 7 giorni, e fino a 30 giorni in caso di incidenti di sicurezza"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"IONOS, posta elettronica"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"i messaggi inviati a giacinto@moovento.it"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"fornitore della casella"}</td></tr><tr><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"Google (distribuzione tramite Google Play, servizi di localizzazione, eventuale Google Maps)"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"quanto previsto dai rispettivi servizi"}</td><td className="border-b border-revealue-mineral/15 py-2 pr-4 align-top">{"titolare autonomo secondo le proprie informative"}</td></tr></tbody></table></div>
              <p>{"Informative dei fornitori: "}<a className={linkClass} href="https://www.geoapify.com/privacy-policy">{"Geoapify"}</a>{", "}<a className={linkClass} href="https://openfreemap.org/privacy/">{"OpenFreeMap"}</a>{", "}<a className={linkClass} href="https://policies.google.com/privacy">{"Google"}</a>{"."}</p>
              <p>{"I dati possono inoltre essere comunicati alle autorità quando la legge lo richiede. Non vengono venduti."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-7">
            <h2 id="sezione-7" className={headingClass}>
              {"Trasferimenti fuori dallo Spazio economico europeo"}
            </h2>
            <div className={copyClass}>
              <p>{"Il server del servizio di viaggio si trova in Italia. Alcuni fornitori possono però trattare dati fuori dallo Spazio economico europeo:"}</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-revealue-copper"><li><strong className="text-revealue-ivory">{"Cloudflare"}</strong>{", usata da Geoapify e da OpenFreeMap, ha sede negli Stati Uniti. Cloudflare dichiara di basare i trasferimenti verso gli Stati Uniti sul Data Privacy Framework UE-USA e, in subordine, sulle clausole contrattuali tipo;"}</li><li><strong className="text-revealue-ivory">{"Oracle"}</strong>{" conserva i dati nella regione scelta (Milano). Può accedervi anche da altri paesi quando è necessario per erogare il servizio, per esempio assistenza, gestione degli incidenti o recupero; in tal caso i trasferimenti sono soggetti alle garanzie dell'allegato sui trasferimenti del suo accordo sul trattamento dei dati (versione 14 agosto 2025, punto 6);"}</li><li><strong className="text-revealue-ivory">{"Google"}</strong>{", per i servizi indicati sopra, secondo le proprie informative."}</li></ul>
              <p>{"Per informazioni sulle garanzie applicabili o per averne copia si può scrivere a giacinto@moovento.it."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-8">
            <h2 id="sezione-8" className={headingClass}>
              {"Fonti dei dati e licenze"}
            </h2>
            <div className={copyClass}>
              <ul className="list-disc space-y-2 pl-6 marker:text-revealue-copper"><li>{"Strade: © OpenStreetMap contributors, licenza "}<a className={linkClass} href="https://opendatacommons.org/licenses/odbl/1-0/">{"ODbL 1.0"}</a>{"."}</li><li>{"Orari del trasporto pubblico: Comune di Milano / AMAT, licenza "}<a className={linkClass} href="https://creativecommons.org/licenses/by/4.0/deed.it">{"CC BY 4.0"}</a>{", elaborati per il calcolo dei percorsi; "}<a className={linkClass} href="https://dati.comune.milano.it/dataset/ds929-orari-del-trasporto-pubblico-locale-nel-comune-di-milano-in-formato-gtfs">{"insieme di dati"}</a>{"."}</li><li>{"Database usato per i percorsi e metodo per ricostruirlo: "}<a className={linkClass} href="https://github.com/Moov3nt/helekh-otp-graph-build">{"helekh-otp-graph-build"}</a>{"."}</li><li>{"Ricerca dei luoghi: "}<a className={linkClass} href="https://www.geoapify.com/">{"Geoapify"}</a>{". Mappa: "}<a className={linkClass} href="https://openfreemap.org/">{"OpenFreeMap"}</a>{" © OpenMapTiles."}</li></ul>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-9">
            <h2 id="sezione-9" className={headingClass}>
              {"Conservazione e cancellazione dei dati sul dispositivo"}
            </h2>
            <div className={copyClass}>
              <p>{"I dati nell'app restano finché l'utente li elimina con le funzioni disponibili, oppure cancella i dati dell'app o la disinstalla. Non tutte le informazioni hanno un comando di cancellazione autonomo. Alcune seguono regole di conservazione legate alla funzione che le utilizza. La cancellazione dei dati dell'app elimina anche l'identificativo dell'installazione. Su alcuni dispositivi il sistema operativo o il produttore possono consentire il trasferimento dei dati tra dispositivi."}</p>
              <p>{"Le comunicazioni relative a una richiesta sono conservate per 12 mesi dalla chiusura della richiesta, salvo che obblighi di legge o necessità documentate di tutela dei diritti ne richiedano una conservazione più lunga."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-10">
            <h2 id="sezione-10" className={headingClass}>
              {"Diritti dell'interessato"}
            </h2>
            <div className={copyClass}>
              <p>{"Nei casi previsti dal GDPR, l'interessato può chiedere:"}</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-revealue-copper"><li>{"l'accesso ai propri dati (art. 15);"}</li><li>{"la rettifica (art. 16);"}</li><li>{"la cancellazione (art. 17);"}</li><li>{"la limitazione del trattamento (art. 18);"}</li><li>{"la portabilità dei dati (art. 20);"}</li><li>{"di "}<strong className="text-revealue-ivory">{"opporsi"}</strong>{", per motivi legati alla propria situazione particolare, ai trattamenti basati sul legittimo interesse (art. 21);"}</li><li>{"di revocare il consenso, senza effetto sui trattamenti già svolti (art. 7.3)."}</li></ul>
              <p>{"Le richieste vanno inviate a giacinto@moovento.it. Il titolare risponde entro un mese, prorogabile nei casi previsti dall'art. 12. Poiché non esistono account, i dati sul server non sono collegati all'identità: per individuarli possono servire informazioni aggiuntive, come l'indirizzo IP utilizzato e il periodo (art. 11). I dati conservati solo sul dispositivo sono sotto il controllo diretto dell'utente."}</p>
              <p>{"L'interessato ha inoltre il diritto di proporre reclamo al "}<strong className="text-revealue-ivory">{"Garante per la protezione dei dati personali"}</strong>{" (Piazza Venezia 11, 00187 Roma), secondo le modalità indicate su "}<a className={linkClass} href="https://www.garanteprivacy.it/i-miei-diritti">{"garanteprivacy.it"}</a>{", oppure all'autorità di controllo del proprio Stato di residenza, e di ricorrere all'autorità giudiziaria."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-11">
            <h2 id="sezione-11" className={headingClass}>
              {"Sicurezza"}
            </h2>
            <div className={copyClass}>
              <p>{"I dati sul dispositivo si trovano nell'area privata dell'app, protetta dal sistema operativo. Le comunicazioni con il servizio di viaggio sono cifrate; il motore di calcolo dei percorsi non è esposto direttamente su Internet. Nessun sistema può garantire una sicurezza assoluta."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-12">
            <h2 id="sezione-12" className={headingClass}>
              {"Account, analisi e pubblicità"}
            </h2>
            <div className={copyClass}>
              <p>{"L'app non richiede account né credenziali personali. Non integra pubblicità, strumenti di analisi dell'utilizzo o di segnalazione dei crash, e non usa identificatori pubblicitari."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-13">
            <h2 id="sezione-13" className={headingClass}>
              {"Minori"}
            </h2>
            <div className={copyClass}>
              <p>{"HELEKH non è progettata specificamente per bambini."}</p>
            </div>
          </section>

          <section className={sectionClass} aria-labelledby="sezione-14">
            <h2 id="sezione-14" className={headingClass}>
              {"Modifiche"}
            </h2>
            <div className={copyClass}>
              <p>{"Questa informativa può essere aggiornata quando cambiano le funzioni, i fornitori o i trattamenti. La data iniziale identifica la versione corrente. Un nuovo servizio di rete viene descritto qui prima di essere utilizzato."}</p>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
