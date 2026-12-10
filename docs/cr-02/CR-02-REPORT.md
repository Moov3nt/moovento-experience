# REVEALUE — CR-02 · Capacità & Ecosistema

**Stato:** sito locale aggiornato, modifiche CR-02 **non committate**. Nessun push né deploy.
**Data:** 2026-12-10

## 1. Consolidamento
Commit locale isolato `8be75f9` — "feat(web): reposition REVEALUE copy and metadata (CR-01, CR-01B)". Contiene copy, metadati, rapporti CR-01 e CR-01B e le schermate. Non include modifiche estranee. Non pushato.

## 2. Che cosa è stato fatto (CR-02, non committato)

| Area | File | Esito |
|---|---|---|
| Pagina Capacità | `app/capacita/page.tsx` | Sette dimensioni in tre aree (Intelligence: Discovery, Strategy Composition, Value Intelligence · Governance: Governance, Decision Memory, Learning · Ecosistema: Connected Ecosystem). Ogni capacità è presentata come attività e beneficio ("Esplorare le opportunità", "Governare le scelte"…) con una riga di stato e un limite dichiarato. Tre stati: *Disponibile in consultazione*, *Dimostrata in laboratorio*, *Direzione evolutiva*. |
| Valore multidimensionale | `components/capabilities/ValueDimensions.tsx` | Sei dimensioni (Economica, Operativa, Ambientale, Esperienziale, Reputazionale, Strategica) e tre modi in cui gli effetti si incontrano (complementari, contrastanti, interdipendenti). Diagramma SVG originale, con tratti diversi oltre al colore. Nessun punteggio, percentuale o somma. |
| Intelligence Lens | `components/capabilities/LensIllustration.tsx` + sezione `#lens` | Illustrazione concettuale con sei elementi generici (A–F): filtro per tipo di relazione, selezione dell'elemento, elenco testuale equivalente, tastiera, `aria-pressed`. Dichiarata come «non un output del motore, né un caso reale». Nessun dato, testo, schermata o relazione RWQ. |
| Richiamo Lens dalla Home | `components/LensCallout.tsx`, `app/page.tsx` | Sezione tra il blocco Effetto/Esperienza e RV-03, con link a `/capacita#lens`, `/capacita`, `/ecosistema`. |
| Pagina Ecosistema | `app/ecosistema/page.tsx` | REVEALUE — Intelligence & Value Governance; RUNVALUE — Connect & Coordinate; HELEKH — Event Journey Companion. Per ciascuno: per chi, a che cosa serve, stato. Diagramma concettuale (linea continua = unico collegamento verificato; tratteggiate = sviluppo). Colonne "Verificato" / "Non ancora operativo". Link all'informativa privacy HELEKH esistente. |
| Navigazione | `components/SiteHeader.tsx` | Visione · Capacità · Ecosistema · Ambiti · Perché esistiamo · Collaborazioni (ancora `/#contatti`). Con sei voci il menu a barra passa dal breakpoint `lg` (1024) a `xl` (1280). Tag esteso nascosto sotto 640 px e presente nel menu mobile. |
| RV-03 | `OperationalProof.tsx`, link da `/capacita` | Link qualificato come «caso di laboratorio». Evidenze e risultati non modificati. |
| Collaborazioni | `components/CTASection.tsx` | «Cerchiamo partner per i primi pilot.» Invito a esplorare opportunità concrete e verificarne il potenziale; tre elementi definiti insieme (caso e fonti, responsabilità, criteri e limiti); qualificazione applicativa dichiarata in una riga; nessun risultato, cliente o partnership. |
| Immagine social | `public/revealue-social.png` (1200×630) | Lens ufficiale (`brand-source/revealue-favicon-master.png`), palette esistente, «Making the invisible valuable.», «Intelligence & Value Governance», «revealue.it». Font Geist (OFL, già usato dal sito). Sorgente riproducibile in `brand-source/social/`; la versione precedente è conservata in `brand-source/revealue-social-previous.png`. |
| Metadati | tutte le pagine, `sitemap.ts` | Alt coerente con il nuovo asset; nuove pagine con title, description, canonical, OG, Twitter e voce in sitemap. |
| Documentazione | `docs/architecture/PLATFORM_NARRATIVE_ALIGNMENT.md` | Aggiunto un «Decision record» prima di *Purpose*: Hero precedente e nuova (con il motivo), posizionamento, CTA, cosa non cambia. Il testo originale è intatto. |

**Non toccati:** Visual Engine, SceneProvider, BackgroundField, Privacy HELEKH e RESECUTE, componenti orfani (nessuna rimozione), dati RV-03, `package.json` (nessuna dipendenza), piattaforma REVEALUE.

## 3. Verifiche

| Verifica | Esito |
|---|---|
| `tsc --noEmit`, `eslint app components` | puliti |
| `next build` | riuscito, 16 route statiche (incluse `/capacita` e `/ecosistema`) |
| Link interni dalla Home | tutti 200 |
| Menu mobile | si apre (6 voci, tag esteso nel menu, focus sulla prima voce), si chiude con Esc con ritorno del focus al pulsante, si chiude scegliendo una voce |
| Tastiera | ordine di tabulazione corretto (skip link → logo → sei voci → contenuto); outline di focus visibile (2 px) |
| Lens | click e tastiera (Invio) selezionano/deselezionano un elemento, il filtro aggiorna vista e testo, la sintesi testuale si aggiorna |
| Larghezze 390, 768, 1024, 1280, 1440 su 7 pagine | nessun overflow orizzontale; barra desktop da 1280, nessuna sovrapposizione logo/nav |
| Reduced motion | emulato: la home carica e il testo è presente; il sito non ha animazioni aggiunte da CR-02 (le transizioni nuove hanno `motion-reduce`) |
| Errori console | nessuno in tutto il percorso |
| Visual Engine | campo visivo presente nelle schermate della home; nessun file del motore modificato |
| Sezioni dopo lo scroll | schermate a pagina intera dopo scroll progressivo, tutte visibili |
| Metadati | title, canonical, `og:image:alt` e sitemap verificati sulle risposte HTTP |
| Privacy | `git diff` vuoto su `app/helekh` e `app/resecute` |
| Immagine social | 1200×630, controllata a vista |

**Non verificato:** schermate di Safari/Firefox/dispositivi reali; uso con screen reader; rendering dell'immagine social da parte di LinkedIn/WhatsApp/ecc. (le piattaforme tengono in cache l'immagine precedente: potrebbe servire forzare il refresh dopo la pubblicazione).

## 4. Schermate
`docs/cr-02/screenshots/`: per Home, Visione, Perché esistiamo, Ambiti, RV-03, **Capacità** ed **Ecosistema**, desktop (1440) e mobile (390), `-top` e `-full` (dopo scroll); più `menu-mobile-open.png`. Nessun materiale RWQ.

## 5. Limiti e punti da tenere presenti
- **Classificazioni di stato:** «Disponibile in consultazione» per Discovery, Strategy Composition e Value Intelligence deriva da UX-05E/F (viste di consultazione su studi di caso). Se preferisci un termine meno forte, è una sola stringa in `app/capacita/page.tsx`.
- **Tre ambiti nominati ma non dimostrati:** eventi sportivi, grandi eventi e mobilità urbana sono dichiarati come *primi ambiti*; l'unica evidenza pubblica resta RV-03 (mobilità, sintetico).
- **RUNVALUE:** i destinatari ("organizzatori, operatori e fornitori…") sono una sintesi del tuo testo; non ho documentazione dedicata. Va confermata.
- **Pagina Ambiti e Visione** non contengono rimandi a Capacità/Ecosistema: la connessione passa da nav e Home.
- **Larghezza della barra:** le sei voci spostano il menu a hamburger fino a 1279 px (prima 1023).
- La piattaforma ha file modificati/non tracciati non prodotti da questo lavoro; non li ho toccati.

## 6. Giudizio GO / NO-GO per la pubblicazione

**Aspetti tecnici: GO.** Build, TypeScript ed ESLint passano; navigazione, menu mobile, tastiera e focus funzionano; nessun overflow né errore in console; metadati e sitemap corretti; Privacy Policy, Visual Engine e dipendenze invariati; nessun contenuto RWQ.

**Aspetti editoriali: decisione tua, con questi punti da guardare prima di pubblicare:**
1. Il tono e la scelta di tre stati per le capacità (Capacità).
2. Il testo su RUNVALUE (destinatari e finalità).
3. Il nuovo H1 e la nuova composizione grafica dell'immagine social.
4. L'illustrazione Lens: è concettuale e dichiarata tale, ma conviene valutare se comunica abbastanza la funzione.
5. Le modifiche non sono ancora committate: il commit va fatto dopo la tua valutazione.

**Raccomandazione:** GO tecnico, in attesa della tua valutazione editoriale. Nessun push o deploy eseguito.

---

# CR-02 CLOSE — Editorial & Brand Acceptance (aggiornamento)

**Stato:** correzioni applicate in locale, non committate. Nessun push né deploy.

## 1. Brand identity — correzione e richiesta
- Il favicon master (`brand-source/revealue-favicon-master.png`) era stato usato come logo nell'immagine Open Graph di CR-02: **uso improprio**.
- **Corretto:** `public/revealue-social.png` è tornata alla versione già pubblicata (nessuna differenza dal commit `8be75f9`); gli `alt` sono tornati coerenti con essa («Rendere visibile il valore che un evento genera»). La bozza è marcata come non approvata in `brand-source/social/DRAFT-pending-official-logo.html`.
- **Asset ufficiali non trovati:** né un file di logo ufficiale, né il simbolo Lens come file, in nessuno dei due repository né nelle cartelle del progetto. Il simbolo Lens dell'interfaccia della piattaforma esiste solo come SVG nel codice (`frontend/src/experience/app.ts`, `BRAND`) e non l'ho riutilizzato.
- **Quindi la nuova immagine Open Graph non è stata prodotta.** Servono i file indicati in `BRAND-ASSETS.md` (§ "Che cosa serve dall'utente").
- Registro dei percorsi e dell'uso effettivo (header, menu mobile, footer assente, favicon): `docs/cr-02/BRAND-ASSETS.md`.
- Conseguenza da decidere: finché non arriva il nuovo asset, i social mostrano ancora il vecchio messaggio «evento».

## 2. Comunicazione delle capacità
Eliminata la dicitura «Disponibile in consultazione» e le etichette colorate in maiuscolo. Ogni capacità ha ora una sola riga discreta, con la formulazione richiesta, seguita dal limite:

| Capacità | Riga |
|---|---|
| Discovery | Esplorazione di opportunità attraverso studi applicativi. La Discovery automatizzata non è qualificata. |
| Strategy Composition | Analisi e confronto di strategie candidate. Restano candidate, non interventi autorizzati; nessuna composizione autonoma è dichiarata. |
| Value Intelligence | Valutazione multidimensionale del valore potenziale. Il valore empirico non è ancora dimostrato. |
| Governance | Percorso decisionale dimostrato in laboratorio, fino alla Mission pianificata. Non indica operatività reale. |
| Decision Memory | Consultazione e ricostruzione delle decisioni. Provenienza strutturata, in un ambiente di laboratorio. |
| Learning | Meccanismi dimostrati in laboratorio. Un apprendimento operativo richiede osservazioni reali e non è ancora stabilito. |
| Connected Ecosystem | Integrazione progressiva. Una prima ricezione è stata verificata su emulatore; il ciclo completo non è operativo. |

L'introduzione della pagina dice in una frase che alcune capacità si consultano su studi applicativi, altre sono dimostrate in laboratorio, altre sono direzioni di sviluppo. Rimossa la legenda a tre colonne in testa alla pagina. Il passaggio da *Learning "non stabilito"* a *"meccanismi dimostrati in laboratorio"* segue la tua formulazione; la riga di limite resta per non suggerire apprendimento su dati reali.

## 3. RUNVALUE
- Destinatari: organizzatori, operatori della mobilità, fornitori di servizi.
- Finalità: mettere in relazione esigenze, domanda, risorse e opportunità di servizio.
- Stato: prodotto e livello di coordinamento dell'ecosistema, in evoluzione; non è una piattaforma commerciale in esercizio.
- «Non ancora operativo» ora cita: ciclo bidirezionale completo, domanda qualificata, attivazione coordinata delle offerte e servizi confermati, RUNVALUE come piattaforma in esercizio. Il principio di autonomia e di valore incrementale è invariato.

## 4. Verifiche (limitate alle modifiche)
| Verifica | Esito |
|---|---|
| `tsc`, `eslint`, `next build` | puliti / riuscito |
| Coerenza asset | `public/revealue-social.png` identico al commit; alt coerenti; nessun uso del favicon come logo nel sito |
| Leggibilità del copy | schermate di `/capacita` ed `/ecosistema`, desktop e mobile, riviste |
| Metadati | invariati rispetto a CR-02, alt riallineati |
| Navigazione | non modificata in questo passo |
| Privacy HELEKH/RESECUTE, Visual Engine, `package.json` | nessuna modifica |

## 5. Consegna visiva
`docs/cr-02/REVEALUE-CR-02-SCHERMATE.zip`: sette pagine istituzionali desktop e mobile, menu desktop e mobile, immagine Open Graph in uso, asset del marchio identificati, indice, questo report. Le schermate di Home, Visione, Perché esistiamo, Ambiti e RV-03 sono quelle di CR-02 (pagine invariate dopo); Capacità ed Ecosistema sono ricatturate.

## 6. Stato per l'approvazione
Tecnicamente invariato (GO). **Bloccato sul marchio:** servono i file ufficiali per l'immagine Open Graph. Nessun commit eseguito, come richiesto.

---

# CR-02 CLOSE — Recupero Brand Identity (aggiornamento)

- Archivio estratto in `brand-source/official/`; letto il documento *Identity and Visual Language System 1.1*. Asset, scelte approvate e limiti registrati in `docs/cr-02/BRAND-ASSETS.md`.
- **Immagine Open Graph candidata:** `docs/cr-02/revealue-social-APPROVED.png` (1200×630; sorgente `brand-source/social/revealue-social-candidate.html`). Contiene il PNG M2 originale sul suo fondo (#F4EFE5), «REVEALUE» come testo editoriale in Geist (non wordmark, non lockup A2), i tre testi richiesti e solo colori del sistema C.
- **Non modificati:** `public/revealue-social.png` (resta la versione pubblicata), header testuale, palette del sito, favicon, metadati. La bozza basata sul favicon è stata eliminata.
- **Limite:** il PNG M2 originale ha piccole irregolarità sul bordo del cerchio (raster recuperato); non corrette.
- **In attesa di:** approvazione visiva. Dopo di essa: copia su `public/` e aggiornamento degli `alt`. Nessun commit, push o deploy.

---

# CR-02 CLOSE — Approvazione e consolidamento

- Immagine Open Graph **approvata visivamente senza modifiche** e applicata: `public/revealue-social.png` è identica byte per byte a `brand-source/social/revealue-social-candidate.png` (1200×630). Copia di consultazione: `docs/cr-02/revealue-social-APPROVED.png`.
- Immagine precedente conservata in `brand-source/revealue-social-previous-published.png` (già nella storia git, commit `8be75f9`).
- `alt` e metadati social aggiornati in tutte le pagine (layout, Visione, Perché esistiamo, Ambiti, Capacità, Ecosistema, RV-03): «REVEALUE — Making the invisible valuable. Intelligence & Value Governance». Verificato nell'HTML servito (`og:image:alt`) e `GET /revealue-social.png` → 200.
- Verifiche limitate: `tsc` e `eslint` puliti, `next build` riuscito; Privacy HELEKH/RESECUTE, Visual Engine e `package.json` invariati.
- Brand: le irregolarità del raster M2 sono accettate temporaneamente; il master vettoriale è rinviato a una futura attività di brand kit.
- Le piattaforme social tengono in cache la vecchia anteprima: dopo la pubblicazione potrebbe servire forzarne l'aggiornamento.
- Commit locale CR-02 eseguito, non pushato. Nessun deploy.
