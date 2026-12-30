# Sviluppo

La [struttura del progetto](struttura.md) descrive i compiti dei singoli moduli e le loro dipendenze. Per ciascun tipo di modifica questa guida indica da quali sorgenti partire, quali risorse rigenerare e come verificare il risultato.

## Preparazione

Per consultare il sito in locale è sufficiente avviare un server HTTP dalla cartella principale del progetto e aprire <http://127.0.0.1:8000/>.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Per modificare il progetto occorrono Node.js 22.22.2 o successivo e Python 3.12 o successivo. Dalla cartella principale installare le dipendenze JavaScript con `npm ci` e gli strumenti Python con `pip`. Il terzo comando installa la versione di Chromium prevista da Playwright e si può omettere se si dispone già di un eseguibile adatto.

```sh
npm ci
python3 -m pip install -r tests/requirements.txt
python3 -m playwright install chromium
```

Per usare una copia di Chromium già installata, assegnare alla variabile d’ambiente `CHROMIUM` il percorso dell’eseguibile. Le prove nel browser richiedono anche OpenSSL, che il server locale usa per preparare il certificato temporaneo della prova senza rete.

## Comandi

| Comando | Operazioni |
|---|---|
| `npm run format` | Applica le correzioni automatiche di ESLint, Prettier e Ruff. |
| `npm run refresh` | Aggiorna il dizionario inglese, gli indici, la cronologia della bibliografia, le pagine inglesi e le impronte dei file. |
| `npm test` | Esegue le prove unitarie e verifica l’integrità dei file. |
| `npm run check` | Aggiunge a `npm test` i controlli di stile previsti anche per le pull request. |
| `python3 tools/check.py --browser` | Esegue le prove unitarie, verifica l’integrità e avvia tutte le prove in Chromium. |
| `python3 tools/check.py --browser laboratory offline` | Dopo le prove unitarie e il controllo dell’integrità, limita il collaudo in Chromium al laboratorio e all’uso senza rete. |

### Aggiornamento dei file generati

Dopo una modifica a `site/`, eseguire `npm run format` prima di `npm run refresh`. Anche una variazione degli spazi o delle interruzioni di riga modifica l’impronta di un file. Se quella di uno script o di un foglio di stile differisce dal valore registrato nell’attributo `integrity`, il browser ne rifiuta il caricamento.

Il comando `npm run refresh` esegue nell’ordine i sei strumenti indicati nella tabella. Ciascuno si può avviare anche separatamente.

| Strumento | Operazioni |
|---|---|
| `node tools/translations.mjs` | Riordina `texts-en.mjs`, elimina le voci inutilizzate e segnala le traduzioni mancanti. |
| `node tools/lesson_index.mjs` | Genera gli indici delle lezioni nelle due lingue a partire dalle intestazioni. |
| `node tools/glossary_index.mjs` | Ricava dalle lezioni l’indice analitico e l’indice dei nomi. |
| `node tools/bibliography.mjs` | Aggiorna il grafico iniziale di `bibliografia.html` con gli anni di pubblicazione delle opere elencate. |
| `node tools/english_pages.mjs` | Genera le pagine inglesi e si interrompe se manca una traduzione. |
| `python3 tools/verify_release.py --refresh` | Aggiorna `site/SHA256SUMS`, gli attributi `integrity` e la tabella delle impronte in `site/sw.js`. |

Per rigenerare anche i simboli delle lezioni si usa separatamente `python3 tools/symbols.py`.

## Modifiche frequenti

### Testi e pagine

Nel codice JavaScript le frasi italiane dell’interfaccia sono contrassegnate da `` it`…` ``. La chiave nel dizionario `site/assets/common/texts-en.mjs` si ricava dalla frase sostituendo le espressioni `${…}`, nell’ordine in cui compaiono, con i segnaposto `{0}`, `{1}` e così via. Se la sintassi inglese richiede un ordine diverso, si spostano i segnaposto conservandone gli indici.

Le pagine HTML inglesi si generano dai sorgenti italiani e dalle traduzioni in `tools/english_pages.json`. Per aggiornare entrambe le edizioni si interviene quindi sul file italiano e sul dizionario. La politica di sicurezza delle pagine richiede che gli script e i fogli di stile siano caricati da file separati.

Le lezioni e gli esempi hanno invece un sorgente per lingua. Modificare i file corrispondenti in `site/content/it/` e `site/content/en/` secondo le [istruzioni di redazione](scrivere-le-lezioni.md). Quando si aggiunge una voce del glossario, aggiornare i due file `glossario.md` e inserire in `tools/glossary_terms.json` le [forme da cercare nelle lezioni](scrivere-le-lezioni.md#glossario-e-indici).

Per aggiungere un’opera alla bibliografia, inserire la scheda in `site/bibliografia.html` e la traduzione in `tools/english_pages.json`. L’attributo `data-year` contiene l’anno e `data-kind` specifica il genere dell’opera (`fonte`, `studio` o `manuale`). Le prove confrontano ogni riferimento con le fonti delle lezioni collegate e il totale delle opere con il numero dichiarato nella pagina iniziale.

### Laboratorio e figure

I percorsi di questa sezione sono relativi a `site/assets/`, salvo dove è indicata la cartella principale.

#### Porte

La definizione di una porta in `GATES`, nel file `circuit/gates.mjs`, comprende l’etichetta, i parametri angolari, i controlli, la matrice e la descrizione dell’operazione. Le prove sulle porte esaminano tutte le definizioni dell’elenco. Quando si aggiunge una porta occorre aggiornare anche la [guida al linguaggio](laboratorio/linguaggio.md).

#### Viste di un passo

Ogni vista in `lab/views/` riceve il passo e il programma e restituisce `{ node, update }`. La pagina inserisce `node` nel pannello e, durante l’animazione, chiama `update(quota)` con valori da 0 a 1. Per aggiungere una vista, associarne il nome alla funzione in `VIEWS` di `lab/page/steps.mjs` e inserire lo stesso nome nell’elenco `VIEWS` di `lab/page/layout.mjs`. La scheda e il pannello corrispondenti si definiscono in `site/lab.html`.

#### Esperimenti

Il modulo di ciascun esperimento in `lab/experiments/` esporta il titolo `title` e la funzione `mount(host)`. Quest’ultima costruisce l’interfaccia all’interno di `host` e può restituire una funzione da eseguire alla chiusura, per esempio per arrestare un’animazione. Le funzioni di calcolo si esportano separatamente per consentire il confronto con le previsioni teoriche. Il nome registrato in `lab/experiments/index.mjs` è quello da richiamare nella lezione con il blocco `esperimento`.

#### Figure

Nella sottocartella di `figures/` dedicata al modulo, la funzione che costruisce la figura restituisce `{ scene, steps, show }`. Il primo elemento contiene il disegno e il secondo raccoglie i testi dei fotogrammi. La funzione `show(k, t)` determina la configurazione del fotogramma `k` per valori di `t` da 0 a 1. A parità di argomenti, il disegno deve essere lo stesso sia che si arrivi al fotogramma avanzando, sia che vi si torni indietro.

Esportare le funzioni di calcolo per le prove unitarie e registrare il nome della figura in `figures/index.mjs`. Per inserirla nella lezione usare il blocco `figura`.

#### Moduli

Aggiungere una voce in `lab/modules.mjs` con l’identificatore usato negli indirizzi e il numero del modulo (`null` per le parti senza numero). Preparare la cartella delle lezioni e la raccolta degli esempi in entrambe le lingue, quindi inserire la presentazione del modulo nella pagina iniziale.

## Convenzioni

Gli identificatori e i commenti del codice sono di norma in inglese. I messaggi degli strumenti, la documentazione e i testi di partenza dell’interfaccia sono in italiano. Ogni file si apre con un commento sulla sua funzione. I commenti successivi spiegano le ragioni delle scelte che il codice da solo non rende evidenti.

L’avvio del laboratorio è affidato a `main.mjs`, che invoca una volta la funzione `connect()` di ciascun modulo responsabile dei comandi. L’uso di `await` al livello principale è riservato ai moduli di avvio e a `i18n.mjs` per il caricamento delle traduzioni.

Per inserire un testo nella pagina usare `el()` di `common/dom.mjs`. Il progetto esclude l’uso di `innerHTML` e `eval`. Le configurazioni di Prettier, ESLint e Ruff si trovano nella cartella principale. Nei sorgenti HTML scritti a mano si dispone un elemento per riga.

### Parole italiane nel codice

Gli identificatori condivisi con i testi delle lezioni e con gli indirizzi mantengono la forma italiana.

| Contesto | Identificatori |
|---|---|
| Intestazioni e `indice.json` | `titolo`, `obiettivo`, `simbolo`, `slide`, `fonti` |
| [Blocchi delle lezioni](scrivere-le-lezioni.md) | `esempio`, `uscita`, `figura`, `esperimento`, `inizio`, `soluzione`, `sbagliata`, `suggerimento`, `regola`, `risposta`, `svolgimento` |
| Figure | Nomi registrati in `figures/index.mjs` |
| Esperimenti | Nomi registrati in `lab/experiments/index.mjs` |
| Criteri di confronto degli esercizi | `stato`, `uscita`, `trasformazione` |

## Prove

Node.js esegue le prove unitarie raccolte in `tests/unit/`, mentre le prove in `tests/browser/` avviano un server locale e aprono il sito in Chromium. Le funzioni comuni alle prove unitarie si trovano in `tests/support/`.

| Prove | Oggetto della verifica |
|---|---|
| `language`, `circuit` | Riga e descrizione degli errori, unitarietà delle porte, identità fra circuiti, probabilità esatte e teletrasporto |
| `experiments`, `figures`, `algebra-mechanics`, `transition` | Confronto fra i calcoli delle figure e degli esperimenti e i risultati teorici |
| `glossary`, `bibliography` | Corrispondenza delle voci nelle due lingue, circuiti, indici, rinvii e fonti delle lezioni |
| `lessons`, `notes` | Esecuzione dei programmi, soluzioni e risposte errate, commenti alle istruzioni |
| `i18n`, `pages`, `modules`, `portal` | Traduzioni, vincoli delle pagine, dati dichiarati, dipendenze e integrazione del laboratorio nel sito dell’autore |
| `robustness` | Comportamento del compilatore con testi casuali e casi limite |
| `browser/laboratory` | Lezioni, editor, esecuzione per passi, esercizi e comandi sul telefono |
| `browser/figures` | Testi e dimensioni delle figure a ogni fotogramma nelle due lingue |
| `browser/glossary` | Figure, circuiti, ricerca, indici e collegamenti fra glossario e lezioni |
| `browser/english` | Ricerca di parole italiane rimaste nelle pagine inglesi |
| `browser/accessibility` | Verifiche con axe-core nei due temi e a due larghezze, navigazione da tastiera |
| `browser/attacks` | Gestione di testi ostili, pagine incorporate e file alterati |
| `browser/offline` | Consultazione senza rete, ripristino delle copie alterate e aggiornamento della versione |

Prima di proporre una versione eseguire l’intero collaudo secondo la [procedura di pubblicazione](pubblicazione.md) e aggiornare il [rapporto](collaudo/rapporto.md).
