# Struttura del progetto

Il sito è costituito dai file statici di `site/`. Una volta aggiornati gli indici e le impronte delle risorse, la cartella può essere pubblicata direttamente su un server HTTP. Il browser riceve i moduli JavaScript con gli stessi nomi e commenti che hanno nel repository. L’organizzazione riprende quella di [Ars Programmandi](https://github.com/marzione00/Ars_Programmandi).

| File o cartella | Funzione |
|---|---|
| `README.md` | Presentazione del volume e del laboratorio |
| `LICENSE`, `LICENSES/`, `REUSE.toml` | Testi delle licenze e associazione fra file e licenze |
| `CITATION.cff` | Dati bibliografici per la citazione |
| `.github/` | Configurazione delle verifiche e della pubblicazione, istruzioni per le segnalazioni di sicurezza |
| `site/` | File distribuiti da GitHub Pages |
| `docs/` | Documentazione del progetto |
| `tests/` | Prove automatiche |
| `tools/` | Generazione degli indici, aggiornamento e verifica dei file |
| `package.json`, `package-lock.json` | Comandi di sviluppo, dipendenze JavaScript e relative versioni |

La [guida allo sviluppo](sviluppo.md) descrive i comandi da eseguire dopo una modifica.

## Il sito

Le cinque pagine HTML nella cartella `site/` corrispondono alla pagina iniziale, al laboratorio, al glossario, alla bibliografia e ai crediti. Le pagine inglesi si trovano in `site/en/`. I testi delle lezioni, degli esempi, della guida e del glossario sono distribuiti fra `site/content/it/` e `site/content/en/`. In ciascuna lingua `lessons/` contiene una cartella per modulo ed `examples/` un file per modulo.

Il file `site/SHA256SUMS` elenca le impronte delle risorse pubblicate. Il *service worker* `site/sw.js` gestisce la copia per la consultazione senza rete e contiene la tabella delle impronte da verificare prima di conservare i file.

Il codice di `site/assets/` è ripartito in sei gruppi. La terza colonna elenca le altre cartelle dalle quali ciascun gruppo può importare moduli. Una [prova automatica](../tests/unit/modules.test.mjs) controlla queste dipendenze.

| Cartella | Responsabilità | Importazioni da altre cartelle |
|---|---|---|
| `lab/` | Laboratorio e lezioni | `figures/`, `circuit/`, `common/` |
| `glossary/` | Glossario e indici | `figures/`, `circuit/`, `common/` |
| `home/` | Pagina iniziale e stile delle pagine di testo | `figures/`, `circuit/`, `common/` |
| `figures/` | Figure animate delle lezioni e del glossario | `common/` |
| `circuit/` | Compilatore, simulatore e rappresentazione del circuito | `common/` |
| `common/` | Funzioni condivise dalle pagine | Nessuna |

### `common/`

I moduli `i18n.mjs` e `texts-en.mjs` gestiscono la lingua dell’interfaccia, mentre `numbers.mjs` adegua la rappresentazione dei numeri alle convenzioni della lingua scelta. La costruzione della pagina si avvale di `dom.mjs` per gli elementi, di `markdown.mjs` per i testi e di `math.mjs` per le formule. I fogli `theme.css` e `fonts.css` definiscono i colori e i caratteri.

Il modulo `offline.mjs` registra il *service worker* e segnala lo stato della copia locale. Il file `guard.js` configura la politica Trusted Types nei browser che la supportano. Il modulo `portal.mjs` verifica in quali pagine sia ammessa l’apertura del laboratorio in una cornice.

### `circuit/`

| File | Funzione |
|---|---|
| `lexer.mjs` | Analisi lessicale del programma e riconoscimento degli elementi da evidenziare nell’editor |
| `compile.mjs` | Analisi sintattica ed espansione di cicli, porte definite nel programma e modificatori |
| `gates.mjs` | Definizione delle porte, delle matrici, dei controlli, delle etichette e delle descrizioni |
| `state.mjs` | Rappresentazione dello stato di n qubit con 2ⁿ ampiezze complesse, applicazione delle porte e proiezioni |
| `run.mjs` | Calcolo delle probabilità, campionamento e registrazione di un’esecuzione |
| `parts.mjs` | Calcolo degli stati ridotti, del vettore di Bloch e dell’entropia |
| `drawing.mjs` | Disegno del circuito e descrizione testuale delle operazioni |

### `figures/`

| Cartella o file | Funzione |
|---|---|
| `engine/space.mjs` | Calcolo delle proiezioni, delle traiettorie e dei movimenti |
| `engine/scene.mjs` | Composizione della scena con solidi, linee, testi ed etichette |
| `engine/player.mjs` | Comandi di riproduzione, animazione e testo di ciascun fotogramma |
| `index.mjs` | Associazione fra i nomi usati nelle lezioni e le figure caricate al momento dell’apertura |
| `foundations/`, `phenomena/`, `mathematics/`, `circuits/`, `hidden/` | Figure dei moduli da 0 a 4 |
| `periods/`, `search/`, `protocols/`, `lattices/` | Figure dei moduli da 5 a 8 |
| `transition/` | Figure della parte storica, raggruppate per lezione |
| `algebra/`, `mechanics/` | Figure di Algebra e Meccanica, raggruppate per argomento |
| `concepts/` | Figure proprie del glossario, raggruppate per argomento |

### `glossary/`

Il modulo `read.mjs` ricava le voci dal testo del glossario e gestisce l’ordinamento alfabetico e la ricerca indipendente dagli accenti. Il modulo `entry.mjs` compone ciascuna voce con la definizione e i rinvii, caricando la figura o il circuito quando la voce si avvicina alla parte visibile della pagina. Il modulo `glossary.mjs` coordina il glossario, l’indice analitico e l’indice dei nomi, applica i filtri e aggiorna l’indirizzo.

### `lab/`

| Cartella o file | Funzione |
|---|---|
| `page/` | Avvio del laboratorio con `main.mjs`, editor, esecuzione dei programmi, selezione delle schede, condivisione e guida |
| `lessons/` | Lettura delle lezioni, percorso, esempi, commenti alle istruzioni e correzione degli esercizi |
| `views/` | Scheda dei risultati e cinque viste del singolo passo |
| `experiments/` | Esperimenti interattivi, caricati all’apertura |
| `modules.mjs` | Identificatori, titoli, simboli e riferimenti alle slide dei nove moduli e delle tre parti introduttive |

## Esecuzione di un programma

Il modulo `lab/page/run.mjs` passa il testo dell’editor a `compile()`. Se il programma contiene un errore, il compilatore indica la riga e, quando disponibile, suggerisce una correzione. Altrimenti restituisce i registri e le operazioni. A partire da questi dati il laboratorio prepara due descrizioni complementari dell’esecuzione.

- **Singolo passo.** La funzione `record()` segue una sola sequenza di esiti. Quando conservare tutti i vettori di stato richiederebbe più di circa 16 MiB, il simulatore salva gli stati a intervalli regolari e ricostruisce i passi intermedi usando gli esiti e le decisioni già registrati. Le cinque viste e il commento di `lab/page/story.mjs` si riferiscono agli stessi stati prima e dopo l’operazione.
- **Distribuzione dei risultati.** La funzione `outcomes()` calcola le probabilità degli esiti. Se una misura intermedia ammette due esiti, il calcolo prosegue su due rami, ciascuno con il proprio stato e la propria probabilità. La scheda **Risultati** confronta la distribuzione calcolata con le frequenze di un campione simulato.

La funzione `drawCircuit()` rappresenta le operazioni del programma. Selezionando una porta nel circuito si raggiunge il passo corrispondente della sequenza registrata.

## Le due lingue

Le edizioni italiana e inglese condividono il codice. Il trattamento delle traduzioni dipende dal tipo di risorsa.

| Risorsa | Italiano | Inglese |
|---|---|---|
| Pagine | `site/*.html` | `site/en/*.html`, generate da `tools/english_pages.mjs` con le traduzioni di `tools/english_pages.json` |
| Testi dell’interfaccia | Modelli contrassegnati da `` it`…` `` nel codice | `site/assets/common/texts-en.mjs` |
| Lezioni, esempi, guida e glossario | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |

Il selettore della lingua apre la pagina corrispondente e conserva la lezione scelta. Il laboratorio accetta in entrambe le lingue i parametri dell’indirizzo.

| Destinazione | Italiano | Inglese |
|---|---|---|
| Modulo | `modulo` | `module` |
| Lezione | `lezione` | `lesson` |
| Paragrafo | `paragrafo` | `part` |
| Sezione | `sezione` | `section` |
| Esperimento | `esperimento` | `experiment` |
