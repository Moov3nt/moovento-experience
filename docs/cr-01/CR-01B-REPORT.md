# REVEALUE — CR-01B · Copy & Metadata (fase 1)

**Stato:** modifiche applicate al sito **locale**, non committate, non pubblicate. In attesa di valutazione.
**Data:** 2026-12-10

## 1. Fonti recuperate (piattaforma, sola lettura)
Repository `moovento-platform`, commit `27ee16a` ("feat(ux-05f): interaction identity…") verificato presente.

| Fonte | Cosa ne ho tratto |
|---|---|
| `docs/ux/UX-05F/UX-05F-REPORT.md` | Intelligence Lens: mappa dell'elemento al centro con filtro per tipo di relazione, pannello della relazione (condizioni, verifiche, incertezze, evidenze); solo relazioni dichiarate nel caso, nessuna dedotta; alternativa testuale sempre disponibile; tastiera. Titolo di schermata "Il valore nelle connessioni." |
| `docs/ux/UX-05E/UX-05E-REPORT.md` | Tre dimensioni (Intelligence, Governance, Ecosistema); percorso Decisione → Mission pianificata; Ecosistema: ricezione verificata nell'app HELEKH su emulatore, ciclo completo non operativo; "non dimostra risultati economici, operativi o commerciali"; uso esterno dei materiali RWQ non chiarito |
| `artifacts/rv-03-client-demo/claim-register.md`, `client-story.md` | Formulazioni approvate e sovraffermazioni vietate (coerenti con il caso RV-03 del sito, che non ho toccato) |
| Schermate UX-05F (`p01`, `p02`) | Viste per capire Lens e Panoramica. **Contengono RWQ (San Siro): non copiate né pubblicate.** |

Non ho letto in dettaglio `frontend/` né gli zip. Documentazione WEB-02/02B/03: non trovata nemmeno qui; non è stato un blocco.
Il repository della piattaforma non è stato modificato da me (ha file modificati preesistenti: `operational.css` e due file di `evolution-lab`).

## 2. Modifiche applicate (10 file, solo testo)

| File | Modifica |
|---|---|
| `app/layout.tsx` | title default/OG/Twitter → "REVEALUE \| Intelligence & Value Governance"; description e descrizioni OG/Twitter riscritte; alt immagine social |
| `components/Hero.tsx` | nuovo H1, testo approvato, riferimenti agli ambiti, link "Scopri come funziona"; dimensione H1 ridotta e larghezza estesa per la frase più lunga |
| `components/SiteHeader.tsx` | tag "INTELLIGENCE & VALUE GOVERNANCE" (header e menu mobile); voce "Contatti" → "Collaborazioni" (stessa ancora `/#contatti`) |
| `components/CTASection.tsx` | CTA riposizionata sui progetti pilota |
| `app/visione/page.tsx`, `VisionEssay.tsx` | description/OG; "sistema di event intelligence" → "piattaforma di intelligence e governo delle decisioni" |
| `app/perche-esistiamo/page.tsx` | description/OG |
| `app/ambiti/page.tsx`, `AmbitiPropagation.tsx` | description/OG; paragrafo "prima profondità" con i tre ambiti; CTA "Cerchiamo organizzazioni per un pilot" |
| `app/laboratorio/rv-03/page.tsx` | solo alt delle immagini social; **nessun contenuto del caso modificato** |

Non toccati: Privacy HELEKH e RESECUTE (`git diff` vuoto), `public/` e asset grafici, Visual Engine, Scene, `CentralSequence`, `PostActionSequence`, `OperationalProof`, dati RV-03, `sitemap.ts`, dipendenze.

## 3. Confronto prima / dopo

| Elemento | Prima | Dopo |
|---|---|---|
| Title | REVEALUE \| Event intelligence | REVEALUE \| Intelligence & Value Governance |
| Tag header | EVENT INTELLIGENCE | INTELLIGENCE & VALUE GOVERNANCE |
| H1 | Comprendere l'insieme. / Far emergere ciò che conta. | Il valore non è sempre dove lo cerchiamo. / Emerge dalle relazioni. |
| Testo hero | «Nella mobilità dei grandi eventi, REVEALUE collega evidenze, interpretazione, decisioni governate, interventi ed effetti osservati per migliorare le decisioni e valutare il valore generato.» | Testo approvato: «REVEALUE nasce per aiutare le organizzazioni a comprendere sistemi complessi, esplorare nuove opportunità e governare le proprie scelte. Un approccio che mette in relazione conoscenza, persone, risorse e decisioni, andando oltre l'ottimizzazione delle singole attività.» |
| Ambiti nell'hero | «Arrivi, parcheggi… sono il primo contesto concreto.» | «Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti applicativi: arrivi, parcheggi, traffico, accessibilità e accessi alla venue. Il metodo resta estensibile ad altri sistemi, da qualificare caso per caso.» |
| Link hero | Scopri il metodo | Scopri come funziona |
| Voce nav | Contatti | Collaborazioni |
| CTA home | UN EVENTO REALE · «Ora possiamo osservare il tuo.» · «Discutiamo un caso reale o un pilot» | PROGETTI PILOTA · «Cerchiamo partner per i primi pilot.» · testo con ricerca di organizzazioni, nessun risultato anticipato, «REVEALUE non è ancora qualificato per operazioni reali.» · «Discutiamo un progetto pilota» |
| Ambiti, chiusura | «La mobilità è il primo contesto concreto.» / «Parliamo del tuo prossimo evento» | tre ambiti nominati; mobilità = contesto del caso RV-03 / «Cerchiamo organizzazioni per un pilot» |
| Visione (essay) | «sistema di event intelligence» | «piattaforma di intelligence e governo delle decisioni» |
| Description sito | «…per migliorare le decisioni nella mobilità dei grandi eventi e valutare il valore generato.» | «…comprendere sistemi complessi, esplorare opportunità e governare le proprie scelte. Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti applicativi; cerchiamo organizzazioni con cui sviluppare progetti pilota.» |

**Patrimonio conservato** (testi ancora coerenti, non sostituiti): sequenza Sistema / Rilevanza / Azione / Effetto / Esperienza, prova operativa RV-03, intero saggio di Visione, le cinque scene di Perché esistiamo, hero e matrice di maturità di Ambiti.

## 4. Verifiche
| Verifica | Esito |
|---|---|
| `tsc --noEmit` | pulito |
| `eslint app components` | pulito |
| `next build` | riuscito, 14 pagine statiche, stesse route |
| Browser (Edge headless su `next start`), desktop 1440 e mobile 390, 5 pagine, dopo scroll completo per far comparire le sezioni | layout integro; il nuovo H1 più lungo regge su 4 righe in mobile; campo visivo presente nell'hero |
| Privacy HELEKH/RESECUTE | nessuna modifica (`git diff` vuoto) |
| Metadati | title, description, OG, Twitter aggiornati su layout e pagine; alt coerenti con l'immagine |
| Identità | palette, tipografia, Visual Engine, logo e asset invariati |

**Non verificato / limiti:**
- Il funzionamento del Visual Engine è stato valutato solo a vista (campo presente nello screenshot e build senza errori); non ho eseguito i test `.mjs` esistenti né interazioni a mano.
- Non ho aperto il menu mobile né testato focus e tastiera dopo la nuova etichetta; la logica del componente non è cambiata.
- Le schermate sono headless, non una navigazione umana.

## 5. Punti che richiedono la tua decisione
1. **Tag in header su mobile:** la stringa più lunga non entra a 390 px accanto al pulsante Menu, quindi sotto i 640 px è **nascosta** (prima compariva "EVENT INTELLIGENCE" fino a 360 px). Alternativa: due righe, o il tag nel menu aperto (c'è già).
2. **Immagine social:** `revealue-social.png` dice "Rendere visibile il valore che un evento genera." ed è quindi in parte non allineata al nuovo posizionamento. Non l'ho alterata; ho scritto l'alt in modo che la descriva fedelmente. Serve una nuova versione, in una fase successiva.
3. **Intelligence Lens** non è citato in questa fase sul sito: appare solo nel copy proposto (§6.2). Va deciso con te dove.
4. **Le sette dimensioni** non sono ancora sulle pagine (nessun badge per capacità in home, come richiesto): sono nella proposta §6.1.
5. **Frase hero:** "Il valore non è sempre dove lo cerchiamo" cambia un'ancora narrativa protetta nel documento di allineamento (che indicava Hero come immutabile). L'ho fatto perché il messaggio è stato approvato; il documento va aggiornato.

## 6. Proposta testuale per le fasi successive (non inserita nel sito)

### 6.1 Capacità
**Titolo:** Sette dimensioni, una sola direzione.
**Introduzione:** REVEALUE tiene insieme ciò che di solito resta separato. Non tutte le dimensioni hanno lo stesso grado di qualificazione: lo diciamo.

- **Discovery.** Esplorare le opportunità che emergono da un sistema. La Discovery automatizzata non è ancora qualificata: oggi l'esplorazione parte da ipotesi dichiarate e da fonti indicate.
- **Strategy Composition.** Combinare azioni e interdipendenze in strategie confrontabili. La composizione ha livelli di qualificazione diversi a seconda del contesto.
- **Value Intelligence.** Valutare le possibilità su più dimensioni, senza ridurle a un punteggio unico. Il valore empirico non è ancora dimostrato.
- **Governance.** Responsabilità e percorso strutturato delle scelte. Dimostrata in laboratorio fino alla Mission pianificata.
- **Decision Memory.** Provenienza e memoria delle decisioni: ogni scelta conserva la propria origine e può essere ricostruita nel tempo.
- **Connected Ecosystem.** Integrazione progressiva di informazioni, risorse e servizi tra prodotti autonomi.
- **Learning.** Conservare la conoscenza e imparare dai risultati. Un apprendimento operativo non è ancora stabilito.

**Nota di chiusura:** I risultati qui descritti sono dimostrazioni in ambienti controllati. Non sono benefici verificati sul campo.

### 6.2 Intelligence Lens
**Titolo:** Il valore nelle connessioni.
**Testo:** Intelligence Lens è una modalità di esplorazione delle opportunità e delle relazioni che uno studio ha effettivamente dichiarato. Si parte da un'opportunità, si vedono le connessioni che la rafforzano, la ostacolano o la condizionano, e si apre ogni relazione per leggerne condizioni, verifiche, incertezze ed evidenze. Le linee sono solo quelle dichiarate: nessuna è dedotta. Una vista testuale equivalente è sempre disponibile.
**Nota:** È una modalità di lettura. Non produce decisioni né dimostra effetti.
*(Nessuna schermata finché i materiali RWQ non sono autorizzati; usare uno studio sintetico dedicato.)*

### 6.3 Ecosistema
**Titolo:** Prodotti autonomi, valore che cresce insieme.
**Principio:** Ogni prodotto funziona da solo. L'integrazione aggiunge valore in modo incrementale, non è un prerequisito.

- **REVEALUE** — piattaforma di intelligence e governo delle decisioni per le organizzazioni.
- **RUNVALUE** — prodotto e livello di coordinamento in evoluzione, progettato per mettere in relazione esigenze, organizzatori, operatori, risorse e servizi.
- **HELEKH** — applicazione autonoma, Event Journey Companion per gli spettatori.

**Stato dell'integrazione:** HELEKH ha ricevuto, in una verifica su emulatore Android, l'identità condivisa dell'evento e le informazioni di mobilità pubblicate da REVEALUE. Il ciclo bidirezionale completo, la domanda aggregata, le offerte e i servizi confermati non sono ancora operativi.
*(Nota: RUNVALUE non coincide automaticamente con `revealue-spectator`; non nominare quel repository.)*

### 6.4 Collaborazioni
**Titolo:** Cerchiamo organizzazioni con cui costruire i primi pilot.
**Testo:** Un progetto pilota definisce insieme fonti, responsabilità, criteri di osservazione e limiti, a partire da un caso reale. Non anticipa risultati. Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti, ma siamo aperti a contesti che sappiano indicare dati e responsabilità.
**Cosa non diciamo:** nessun cliente, nessuna partnership, nessun risultato commerciale; REVEALUE non è ancora qualificato per operazioni reali.
**Azione:** «Discutiamo un progetto pilota».

## 7. Registro componenti orfani (nessuna rimozione eseguita)
Non importati da nessuna route: `Manifesto`, `PlatformSection`, `DecisionEngineSection`, `InsightSection`, `ImpactSection`, `MethodSection`, `Constellation`, `RelationsSection`, `RelationGraph` (solo da `ApplicationCard`), `ApplicationGrid`, `ApplicationCard`, `AmbitiHero`, `AmbitiCTA`, `OperationalJourney/*` (inclusi test). Quattro contengono ancora "Moovento" (`Manifesto`, `PlatformSection`, `DecisionEngineSection`, `OperationalJourneySection`). Inoltre: `README.md` di default, `docs/architecture/PLATFORM_NARRATIVE_ALIGNMENT.md` con nome "Moovento", doppio spazio nel title della Privacy HELEKH (non toccato per vincolo).

## 8. Schermate
- `docs/cr-01/screenshots/` — **prima** (CR-01, above-the-fold, dev server: il badge "N" non è del sito).
- `docs/cr-01/screenshots-after/` — **dopo**: per ognuna delle 5 pagine, desktop e mobile, `-top` (prima schermata) e `-full` (pagina intera dopo lo scroll).
Non contengono materiali RWQ.

**Stop alla consegna del sito locale per la valutazione.**
