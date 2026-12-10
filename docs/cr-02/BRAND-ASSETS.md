# Registro asset del marchio (aggiornato dopo il recupero ufficiale)

Riferimento ufficiale: `brand-source/REVEALUE-Brand-Originali-Recuperati.zip`, estratto in `brand-source/official/`, con il documento *REVEALUE Identity and Visual Language System 1.1*.

## Scelte approvate (documento 1.1)
Master Mark **M2** · Institutional Lockup **A2** (M2 +6%) · Micro Mark **O2** (16–23 px; M2 da 24 px) · Color System **C** · Söhne (wordmark su Söhne Buch).
M2: due interruzioni asimmetriche intenzionali (campo a sinistra 40 unità, traiettoria a destra 56 unità), traiettoria +12°, rapporto tratti 18:7, punto di rilevanza 18 unità, nessun effetto. Spazio libero: 3x attorno al simbolo, 4x attorno ai lockup (x = diametro del punto rame).

## Asset ufficiali (`brand-source/official/`)
| File | Natura | Uso consentito |
|---|---|---|
| `REVEALUE-M2-master-mark-original.png` | M2 positivo, 1200×1200, raster RGB su fondo #F4EFE5 uniforme (verificato) | Sul suo fondo originale, rispettando proporzioni e margini. Non SVG, non trasparente |
| `REVEALUE-O2-micro-mark-study.png` | tavola comparativa O1/O2/O3 | riferimento, non file finale |
| `REVEALUE-lockup-study-01.png` | studio Institutional A / Compact B / Signature C, con descriptor storico "Event Intelligence" | riferimento, **non** l'export A2 |
| `REVEALUE-palette-C-study.png` | tavola cromatica | riferimento |
| `REVEALUE_Identity_and_Visual_Language_System_1.1.docx` | documento di riferimento | — |
| `LEGGIMI.txt` | note di recupero | — |

Non disponibili: master vettoriali, varianti positiva/negativa autonome, lockup A2 esecutivo, file Söhne.

## Colori del sistema C
Deep Green `#0B2723` · Mineral Green `#496D62` · Burnished Copper `#A45E3F` · Warm Ivory `#F4EFE5`.

## Non-asset da non confondere
| Elemento | Percorso | Ruolo |
|---|---|---|
| Favicon master | `brand-source/revealue-favicon-master.png` | solo favicon, **non** logo |
| Favicon in uso | `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | favicon |
| Simbolo SVG della piattaforma | `moovento-platform/frontend/src/experience/app.ts` (`BRAND`) | **non verificato** rispetto a M2: non usato |
| Immagine OG precedente (conservata) | `brand-source/revealue-social-previous-published.png` | versione prima di CR-02, sostituita |
| **Immagine OG in uso (approvata)** | `public/revealue-social.png` | identica byte per byte a `brand-source/social/revealue-social-candidate.png` |

## Immagine Open Graph (approvata visivamente, applicata)
- 1200×630. M2 originale usato intero (nessun ritaglio né ricolorazione) sul suo fondo #F4EFE5, ridotto uniformemente ×0,525 (630 px); proporzioni e margini preservati.
- «REVEALUE» è testo vivo in Geist (tipografia del sito), piccolo e distinto: **non** è il wordmark e **non** è il lockup A2.
- Testi: «Making the invisible valuable.», «Intelligence & Value Governance», «revealue.it».
- Colori solo dal sistema C: Deep Green per titolo e nome, Mineral Green per descriptor e URL. Il rame compare solo nel punto di rilevanza del simbolo.
- Spazio libero: la colonna testo termina a circa 76 px dal simbolo; il minimo 3x (diametro punto 37 px × 0,525 ≈ 19,4 px → ~58 px) è rispettato.
- Limite noto: il bordo del cerchio nel PNG originale mostra piccole irregolarità di rasterizzazione (presenti nel file recuperato). Non le ho corrette per non alterare il marchio.
- Sorgente: `brand-source/social/revealue-social-candidate.html` (si rigenera con Edge headless).
- Approvata dall'utente senza modifiche; applicata a `public/revealue-social.png`; `alt` e metadati riallineati: «REVEALUE — Making the invisible valuable. Intelligence & Value Governance».
- Le irregolarità del raster M2 sono accettate temporaneamente; il master vettoriale è rinviato a una futura attività di brand kit.

## Utilizzo nel sito (invariato su richiesta)
Header e menu mobile: wordmark testuale provvisorio. Nessun footer. Nessun uso del favicon come logo.
