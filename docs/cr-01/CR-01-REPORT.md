# REVEALUE — CR-01 · Website Repositioning

**Stato:** analisi e proposta, in attesa di approvazione.
**Data:** 2026-12-10
**Vincoli rispettati:** nessuna modifica al codice, nessun commit, push o deploy, nessuna spesa. Privacy Policy HELEKH e RESECUTE non toccate. Nessun materiale RWQ utilizzato.
**Unico artefatto creato:** questa cartella `docs/cr-01/` (non tracciata da git).

---

## 1. Stato effettivo del sito

### 1.1 Repository
| Elemento | Valore |
|---|---|
| Branch / HEAD | `main` @ `e891773` (feat: add RESECUTE privacy policy, 2026-11-24), allineato a `origin/main` |
| Working tree | pulito prima dell'analisi |
| Altri branch | `feature/home-realignment`, `visual-engine-rebuild` (entrambi senza commit non presenti in `main`) |
| Stack | Next.js 16.2.9 (Turbopack), React 19.2, Tailwind 4, framer-motion, `@vercel/analytics`, Node 24 |
| Baseline `27ee16a` | **Non presente** in questo repository: appartiene evidentemente al repo della piattaforma. Il sito non è legato a quel commit. |
| Deploy | Vercel / `revealue.it`: non verificato da qui (nessun accesso a Vercel; non richiesto) |

### 1.2 Pagine pubblicate
| Route | Contenuto | In nav | In sitemap |
|---|---|---|---|
| `/` | Hero → Sequenza centrale (Sistema, Rilevanza, Azione) → Effetto/Esperienza → Prova operativa RV-03 → CTA pilot | — | sì |
| `/visione` | Saggio relazionale (Relazione, Dipendenza, Tempo) | sì | sì |
| `/perche-esistiamo` | Narrazione in 5 scene | sì | sì |
| `/ambiti` | Propagazione multidimensionale su RV-03 + matrice di maturità | sì | sì |
| `/laboratorio/rv-03` | Case study sintetico (7 sezioni A–G) | **no** (solo link da home) | sì |
| `/helekh/privacy`, `/resecute/privacy` | Privacy Policy delle app | no | no (indicizzabili) |
| `/#contatti` | Ancora CTA, `mailto:` | sì | — |

Navigazione: 4 voci (Visione, Perché esistiamo, Ambiti, Contatti), logo con sottotitolo **"EVENT INTELLIGENCE"**.

### 1.3 Identità visiva (da preservare)
- Palette: `revealue-deep #07110e`, `ivory #f0eadf`, `mineral #8f9c8b`, `copper #b8754f`; fondo quasi nero.
- Tipografia: Geist Sans leggera, titoli grandi con tracking negativo; etichette maiuscole spaziate; Geist Mono per riferimenti di evidenza.
- Motion e campo: `SceneRuntime` → `SceneProvider` + `BackgroundField` → `VisualEngine` (rete di nodi, impulsi, stelle) con 4 stati visivi (`field`, `system`, `relevance`, `action`) pilotati da `useSceneObserver` per sezione; supporto `prefers-reduced-motion`.
- Metadati social e favicon Revealue già completi (`revealue-social.png`, "REVEALUE — Event Intelligence").
- **Tutti ancora presenti e funzionanti**; SceneProvider, BackgroundField e VisualEngine sono attivi nel layout.

### 1.4 Debito tecnico/narrativo rilevante
- **Componenti orfani** (non importati da nessuna route): `Manifesto`, `PlatformSection`, `DecisionEngineSection`, `InsightSection`, `ImpactSection`, `MethodSection`, `Constellation`, `RelationsSection`, `ApplicationGrid/Card`, `OperationalJourney/*`. Alcuni (`Manifesto`, `PlatformSection`, `DecisionEngineSection`, `OperationalJourneySection`) contengono ancora la dicitura "Moovento". Non sono visibili al pubblico ma vanno ripuliti o archiviati prima di riusarli.
- `ambiti/AmbitiHero.tsx` e `AmbitiCTA.tsx` (copy "Ogni sistema complesso può essere compreso", "Ogni sistema racconta una storia diversa") sono orfani: la pagina attuale usa `AmbitiPropagation`.
- `README.md` è ancora quello di `create-next-app`.
- `docs/architecture/PLATFORM_NARRATIVE_ALIGNMENT.md` usa ancora il nome "Moovento".
- Nessuna menzione nel sito di **RUNVALUE**; **HELEKH** e **RESECUTE** compaiono solo nelle rispettive privacy policy. L'ecosistema non è comunicato.
- Titolo `<title>` della Privacy HELEKH contiene un doppio spazio (`"Privacy Policy  HELEKH"`): refuso preesistente, **non toccato** per vincolo.

### 1.5 Documentazione WEB-02 / WEB-02B / WEB-03 / UX-05F
**Non trovata** nel repository né nella cronologia dei commit (nessuna corrispondenza per `WEB-0x`, `UX-05`, `27ee16a`). Sono state recuperate solo:
- `docs/architecture/PLATFORM_NARRATIVE_ALIGNMENT.md` (620 righe): spina narrativa osservare → comprendere → riconoscere opportunità → governare → agire con missioni → registrare esiti → comprendere meglio; sezioni "protette" (Hero, CTA "le decisioni restano umane", Scene 2/3/5, Ambiti Hero).
- `docs/experience/OPERATIONAL_JOURNEY_ACCEPTANCE.md`: l'interattività va resa scopribile; la natura illustrativa resta esplicita; nessuna capacità sovrastimata.
- Cronologia git: hero REVEALUE (`c12a986`), sequenza centrale SYSTEM/RELEVANCE/ACTION, prova operativa, migrazione identità a Revealue (`8b6dc96`), narrativa Ambiti multidimensionale, release hardening, caso RV-03 (`c0c0ddb`).

**Richiesta:** fornire (o indicare dove si trovano) i documenti WEB-02/02B/03 e UX-05F, in particolare la direzione editoriale e interattiva approvata e il significato di "Intelligence Lens". Questa proposta la deduce dal brief e va confermata contro UX-05F.

### 1.6 Schermate
In `docs/cr-01/screenshots/` (Edge headless, dev server locale, porta 3111, poi fermato):
`home`, `visione`, `perche-esistiamo`, `ambiti`, `rv-03`, ciascuna `-desktop.png` (1440×900) e `-mobile.png` (390×844).
Limiti: sono viste **above-the-fold**. Le catture a pagina intera erano inutilizzabili (le sezioni appaiono al passaggio dello scroll) e sono state scartate. Il badge "N" in basso a sinistra è l'indicatore del dev server di Next, non del sito. Per le sezioni inferiori servono scroll interattivi; posso farli in fase successiva.

---

## 2. Valutazione della comunicazione attuale

Posizionamento attuale: **"Event intelligence"**, applicata alla **mobilità dei grandi eventi**.
Nuova direzione: **"Intelligence & Value Governance — Making the invisible valuable."**

### Distanza
| Aspetto | Oggi | Nuova direzione | Distanza |
|---|---|---|---|
| Categoria | Event intelligence (logo, title, OG, mobile menu) | Intelligence & Value Governance | **Alta**: la categoria è un sottoinsieme dell'applicazione |
| Promessa | "Comprendere l'insieme. Far emergere ciò che conta." | "Making the invisible valuable" | **Media**: tema affine (emergere, invisibile → valore), ma manca il passaggio a *valore* e *governance* |
| Ambito | Mobilità dei grandi eventi come contesto unico, "estensibile" in una frase | Eventi e mobilità come *primi* ambiti | **Media**: già dichiarato come "primo contesto", ma il resto del sito parla solo di eventi |
| Dimensioni | Implicite: evidenze, interpretazione, decisione governata, missione, effetti | Discovery, Strategy Composition, Value Intelligence, Governance, Decision Memory, Connected Ecosystem, Learning | **Media/alta**: Governance, Decision Memory e Learning compaiono; Discovery, Strategy Composition, Connected Ecosystem **mai** |
| Ecosistema | Assente | REVEALUE + RUNVALUE + HELEKH | **Totale** |
| Destinatari | Organizzatori di eventi, "pilot" | Partner per pilot | **Bassa**: CTA pilot già presente |

### Punti di forza da non perdere
1. **Onestà epistemica**: MODELLED / DERIVED / UNKNOWN, "non dimostra efficacia sul campo", "senza presumere un beneficio". È il tratto più distintivo e difende dal rischio claim.
2. Hero editoriale, ritmo lento, campo visivo a nodi: lontano dall'estetica SaaS/AI.
3. Il caso RV-03 come prova concreta e perimetrata.
4. CTA a pilot verificabile "senza anticiparne i risultati".

### Criticità
1. "Event intelligence" è ovunque (logo, nav mobile, title, OG, alt immagine social): rinchiude il brand.
2. Il testo della hero è denso e astratto: "evidenze, interpretazione, decisioni governate, interventi ed effetti osservati" è un elenco di parole del dominio, non una promessa.
3. **"Value" è nominato ma non governato**: "valutare il valore generato" compare, ma il sito non spiega cosa sia *Value Governance*.
4. Ecosistema invisibile: un partner non sa che esistono HELEKH e RUNVALUE né come si collegano.
5. L'unica prova pubblica (RV-03) è sintetica e in un solo ambito; è corretta, ma non va presentata come panoramica delle capacità.
6. `/laboratorio/rv-03` non è in navigazione.
7. Pagine `Visione` e `Perché esistiamo` in prima persona/filosofiche: coerenti, ma non dicono cosa REVEALUE *fa* oggi.
8. Nessuna distinzione esplicita tra capacità disponibili e in evoluzione, tranne la matrice in `/ambiti`.
9. Hygiene: orfani, "Moovento" residuo, README di default.

---

## 3. Proposta di aggiornamento

### 3.1 Principi
- Evoluzione, non rottura: stessa palette, tipografia, campo visivo, ritmo.
- Ogni capacità porta uno stato di maturità visibile, estendendo il vocabolario già in `ambitiModel.ts`:
  **Dimostrato (scenario controllato)** · **Supportato dall'architettura** · **In evoluzione** · **Da verificare con dati reali**.
- Nessun beneficio economico, operativo o ESG dichiarato; nessuna cifra non dimostrata; RV-03 resta etichettato come sintetico.
- Nessun nome o claim su RUNVALUE/HELEKH oltre ciò che sia confermato (vedi domande aperte).

### 3.2 Messaggio principale
Proposta (da validare con UX-05F):

- **Tag brand:** `INTELLIGENCE & VALUE GOVERNANCE` al posto di "EVENT INTELLIGENCE".
- **H1 (mantenere la forma a due tempi):**
  *Comprendere l'insieme.*
  *Rendere il valore governabile.*
  *(alternativa che conserva più eredità: "Far emergere ciò che conta. Governarne il valore.")*
- **Sub-claim in inglese, discreto, come firma:** *Making the invisible valuable.*
- **Paragrafo:** «REVEALUE aiuta organizzazioni e sistemi complessi a scoprire ciò che non si vede, comporre strategie, governare le decisioni e conservarne la memoria. Eventi e mobilità sono i primi ambiti applicativi.»
- Nota: "Comprendere l'insieme." è già protetta dal documento di allineamento (Hero). Si mantiene il primo verso e si cambia il secondo.

### 3.3 Struttura di navigazione
| Voce | Azione |
|---|---|
| Visione | Mantieni |
| **Capacità** | **Nuova** (7 dimensioni + stato di maturità) |
| **Ecosistema** | **Nuova** (REVEALUE · RUNVALUE · HELEKH) |
| Ambiti | Mantieni, riposizionata: eventi e mobilità come primi ambiti |
| **Laboratorio** | Promuovi `/laboratorio/rv-03` a voce (hub di casi, oggi uno) |
| Perché esistiamo | Mantieni, ma sposta nel footer o come sezione di Visione se la nav supera 5 voci |
| **Pilot** (ex Contatti) | Rinomina: l'intento è cercare partner per pilot |

Il menu mobile numerato (01–05) regge già cinque voci.

### 3.4 Home: mantieni / modifica / introduci
| Sezione | Decisione | Note |
|---|---|---|
| Hero | **Modifica** | Nuovo secondo verso, nuovo tag, un solo paragrafo; la frase "arrivi, parcheggi, traffico…" passa al blocco Ambiti |
| Sistema / Rilevanza / Azione | **Mantieni** | Struttura e ritmo approvati; ritocco lessicale per generalizzare oltre l'evento |
| **Le sette dimensioni** | **Introduci** | Sequenza editoriale, non griglia di card; stesso linguaggio a "scene" con stato di maturità per ciascuna |
| **Intelligence Lens** | **Introduci** (vedi 3.5) | Elemento interattivo |
| Effetto / Esperienza | **Mantieni** | Già coerenti col vincolo "nessun beneficio presunto" |
| Prova operativa RV-03 | **Mantieni** | Aggiungere la didascalia che sia solo un caso |
| **Ecosistema** | **Introduci** | Breve, vedi 3.6 |
| **Ambiti applicativi** | **Introduci** (sintesi) | Eventi, mobilità come primi; altri ambiti non nominati come promesse |
| CTA | **Modifica** | Da "Ora possiamo osservare il tuo" a ricerca di partner pilota (3.8) |

### 3.5 Presentazione delle capacità e Intelligence Lens
Le sette dimensioni, con proposta di stato **da confermare con chi conosce la piattaforma**:

| Dimensione | Cosa può dire il sito | Stato proposto |
|---|---|---|
| Discovery | Far emergere segnali e relazioni nascoste | Da confermare |
| Strategy Composition | Comporre alternative d'intervento confrontabili | Dimostrato in RV-03 (2 azioni candidate) |
| Value Intelligence | Leggere effetti e valore, con evidenza dichiarata | Output derivati dimostrati; valore reale **da verificare** |
| Governance | Decisione governata e Missione tracciate | Dimostrato in RV-03 |
| Decision Memory | Conservare decisione, motivazione, esito | Supportato dall'architettura; ricevute durevoli non dimostrate |
| Connected Ecosystem | Dati e responsabilità da più strumenti | In evoluzione |
| Learning | Apprendere dagli esiti | **Non stabilito** (RV-03 lo esclude esplicitamente) |

**Intelligence Lens** (ipotesi, non avendo UX-05F): un'interazione che fa "attraversare" lo stesso scenario attraverso lenti diverse. Il visitatore passa il cursore o tocca per cambiare lente (Discovery, Governance, Value, Memory…) e il campo di nodi evidenzia ciò che quella lente rende leggibile, usando i 4 stati del `VisualEngine` già esistenti. Ogni lente mostra: cosa rende visibile, stato di evidenza, cosa non sa dire. Riusa `useSceneObserver` e la tassonomia MODELLED/DERIVED/UNKNOWN. Deve funzionare con tastiera e `reduced-motion`.

### 3.6 Ecosistema REVEALUE · RUNVALUE · HELEKH
- Una sezione sobria con tre ruoli, mai tre card promozionali.
- Dai materiali del repo si sa solo che HELEKH è «un'applicazione dedicata alla pianificazione e alla gestione dell'esperienza di viaggio verso e da eventi» (privacy policy). **RUNVALUE: nessuna informazione nel repository.** Ruoli, nomi esatti e stato di rilascio vanno forniti prima di scrivere il testo.
- Link a `/helekh/privacy` e `/resecute/privacy` solo se confermato (RESECUTE non rientra nel trio del brief: chiarire il rapporto).

### 3.7 Ambiti applicativi
Eventi e mobilità come primi ambiti, con RV-03 come unica prova. La matrice di maturità già in `/ambiti` è l'asset da mantenere e da generalizzare. Gli altri sistemi restano "da qualificare con fonti, responsabilità e criteri propri" (formula già in `ambitiModel.ts`).

### 3.8 Partner per pilot
- Pagina o sezione **Pilot**: cosa si definisce insieme (fonti, responsabilità, criteri di osservazione, limiti), cosa non si promette (risultati), a chi si rivolge.
- CTA unica, mailto già in uso; valutare un modulo solo dopo scelta privacy (oggi nessun form).
- Non pubblicare numeri o promesse di ROI.

### 3.9 Metadati e SEO
Aggiornare `title`, `description`, OG/Twitter, alt `revealue-social.png` ("Event Intelligence"), sitemap e `canonical` per le nuove route. L'immagine social contiene il testo del posizionamento: servirà una nuova versione **senza nuova identità**.

### 3.10 Aspetti di cui tenere conto
- Nessuna nuova identità: niente nuovi colori, font o logotipo.
- Non usare icone generiche, gradienti viola, "AI-powered", chatbot, mockup di dashboard SaaS.
- Rispettare accessibilità già curata (focus, menu modale, skip link).
- Non mostrare materiali RWQ, né citarli, finché non autorizzati.

---

## 4. Domande aperte per l'approvazione
1. Documenti WEB-02/02B/03 e UX-05F: dove sono? In particolare definizione di *Intelligence Lens*.
2. RUNVALUE e HELEKH: ruolo, nome, stato (pubblico, beta, privato) e cosa si può dire. RESECUTE: relazione con l'ecosistema?
3. Stato reale delle sette dimensioni nella piattaforma (baseline `27ee16a`): quali sono davvero disponibili?
4. Mantenere "Event intelligence" come descrittore secondario di un ambito o eliminarlo del tutto?
5. Il secondo verso dell'H1 va deciso con voi: proposta "Rendere il valore governabile".
6. "Perché esistiamo" va in nav o in footer?

## 5. Fasi suggerite dopo l'approvazione (non avviate)
1. Copy e metadati (hero, nav, CTA, title/OG), senza nuove sezioni.
2. Sezioni Capacità ed Ecosistema.
3. Intelligence Lens, con test accessibilità e mobile.
4. Pulizia componenti orfani e documentazione; nuova immagine social.

**Stop alla consegna, in attesa di approvazione.**
