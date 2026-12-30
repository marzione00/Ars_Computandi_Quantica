# Struttura del progetto

La cartella `site/` contiene l’intero sito. Una volta rigenerati gli indici e calcolate le impronte delle risorse, la si può pubblicare direttamente su un server HTTP. Poiché il browser carica i moduli JavaScript con i nomi e i commenti dei sorgenti, a ciascun modulo aperto negli strumenti di sviluppo corrisponde il file omonimo nel repository. L’organizzazione delle cartelle riprende quella di [Ars Programmandi](https://github.com/marzione00/Ars_Programmandi).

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

In `site/` si trovano le cinque pagine italiane del volume, dedicate rispettivamente alla presentazione, al laboratorio, al glossario, alla bibliografia e ai crediti. A ciascuna corrisponde una pagina inglese in `site/en/`. I testi delle lezioni, degli esempi, della guida e del glossario seguono la stessa struttura in `site/content/it/` e in `site/content/en/`. Per ciascun modulo si trovano una cartella in `lessons/` e una raccolta di esempi in `examples/`.

Il file `site/SHA256SUMS` elenca le impronte delle risorse pubblicate. Per la consultazione senza rete, il *service worker* `site/sw.js` confronta l’impronta di ciascuna risorsa con il valore riportato nella propria tabella prima di salvarla nel browser.

Il codice di `site/assets/` si articola in sei gruppi di moduli. Per ciascun gruppo la terza colonna indica da quali altre cartelle sono ammesse le importazioni. Una [prova automatica](../tests/unit/modules.test.mjs) verifica il rispetto di questi vincoli.

| Cartella | Responsabilità | Importazioni da altre cartelle |
|---|---|---|
| `lab/` | Laboratorio e lezioni | `figures/`, `circuit/`, `common/` |
| `glossary/` | Glossario e indici | `figures/`, `circuit/`, `common/` |
| `home/` | Pagina iniziale e stile delle pagine di testo | `figures/`, `circuit/`, `common/` |
| `figures/` | Figure animate delle lezioni e del glossario | `common/` |
| `circuit/` | Compilatore, simulatore e rappresentazione del circuito | `common/` |
| `common/` | Funzioni condivise dalle pagine | Nessuna |

### `common/`

Il modulo `i18n.mjs` seleziona la lingua dell’interfaccia e, per l’edizione inglese, carica il dizionario `texts-en.mjs`. Il modulo `numbers.mjs` adegua la rappresentazione dei numeri alle convenzioni della lingua scelta. Alla composizione della pagina concorrono `dom.mjs` per gli elementi HTML, `markdown.mjs` per i testi e `math.mjs` per le formule. I fogli `theme.css` e `fonts.css` definiscono i colori e i caratteri.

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

Alla lettura del glossario, `read.mjs` ricava dal testo le singole voci e fornisce le funzioni per ordinarle alfabeticamente e cercarle anche senza digitare gli accenti. Per ciascuna voce `entry.mjs` compone la definizione e i rinvii. Il caricamento della figura o del circuito inizia quando la voce si avvicina alla parte visibile della pagina. Il modulo `glossary.mjs` coordina il glossario e i due indici, applica i filtri e aggiorna l’indirizzo.

### `lab/`

| Cartella o file | Funzione |
|---|---|
| `page/` | Avvio del laboratorio con `main.mjs`, editor, esecuzione dei programmi, selezione delle schede, condivisione e guida |
| `lessons/` | Lettura delle lezioni, percorso, esempi, commenti alle istruzioni e correzione degli esercizi |
| `views/` | Scheda dei risultati e cinque viste del singolo passo |
| `experiments/` | Esperimenti interattivi, caricati all’apertura |
| `modules.mjs` | Identificatori, titoli, simboli e riferimenti alle slide dei nove moduli e delle tre parti introduttive |

## Esecuzione di un programma

Il modulo `lab/page/run.mjs` passa il testo dell’editor a `compile()`. In presenza di un errore il laboratorio indica la riga e, quando dispone di un suggerimento, lo affianca alla diagnosi. Se la compilazione riesce, il programma restituito da `compile()` descrive i registri e la sequenza delle operazioni. Da questa descrizione `drawCircuit()` ricava il disegno del circuito.

Per consentire al lettore di seguire una singola esecuzione, `record()` registra gli esiti delle misure e le decisioni prese all’ingresso nei blocchi condizionali. Quando la memoria necessaria per tutti i vettori di stato supera circa 16 MiB, il simulatore conserva i vettori a intervalli regolari. Per ricostruire gli stati intermedi riapplica le operazioni a partire dall’ultimo stato salvato, rispettando le decisioni e gli esiti registrati. Se si seleziona una porta nel disegno, le cinque viste e il commento di `lab/page/story.mjs` si riferiscono al medesimo passo.

Per la scheda **Risultati**, `outcomes()` calcola la distribuzione degli esiti dell’intero programma. A una misura intermedia con due esiti possibili corrispondono due rami, ciascuno con il proprio stato e la propria probabilità. La scheda confronta la distribuzione ottenuta sommando i contributi dei rami con le frequenze relative di un campione simulato. La [guida ai calcoli](laboratorio/calcoli.md#soglie-numeriche-e-arrotondamenti) precisa quali soglie si applichino al calcolo e alla visualizzazione delle probabilità.

## Le due lingue

Le edizioni italiana e inglese condividono il codice. Il trattamento delle traduzioni dipende dal tipo di risorsa.

| Risorsa | Italiano | Inglese |
|---|---|---|
| Pagine | `site/*.html` | `site/en/*.html`, generate da `tools/english_pages.mjs` con le traduzioni di `tools/english_pages.json` |
| Testi dell’interfaccia | Modelli contrassegnati da `` it`…` `` nel codice | `site/assets/common/texts-en.mjs` |
| Lezioni, esempi, guida e glossario | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |

Al cambio di lingua si apre la pagina corrispondente dell’altra edizione, conservando la lezione scelta. In entrambe le edizioni il laboratorio riconosce sia i nomi italiani sia quelli inglesi dei parametri dell’indirizzo.

| Destinazione | Italiano | Inglese |
|---|---|---|
| Modulo | `modulo` | `module` |
| Lezione | `lezione` | `lesson` |
| Paragrafo | `paragrafo` | `part` |
| Sezione | `sezione` | `section` |
| Esperimento | `esperimento` | `experiment` |
