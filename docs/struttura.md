# Struttura del progetto

```
README.md               presentazione
LICENSE, LICENSES/      testi delle licenze; REUSE.toml dice quale vale per ogni file
CITATION.cff            dati per la citazione
.github/                controlli automatici, pubblicazione, segnalazioni di sicurezza
site/                   il sito: tutto ciò che viene pubblicato, e soltanto questo
docs/                   documentazione
tests/                  prove automatiche
tools/                  comandi per controllare e aggiornare
package.json, *.toml    strumenti di chi modifica il codice: il sito non ne dipende
```

`site/` è una cartella di file statici: si può copiare su qualunque server senza costruire niente. Il codice che si legge nella repository è quello che arriva al browser, con gli stessi nomi e gli stessi commenti. L’impianto è quello di [Ars Programmandi](https://github.com/marzione00/Ars_Programmandi).

Come si modifica il progetto è spiegato in [Sviluppo](sviluppo.md).

## Il sito

```
site/*.html             le pagine: scelta del modulo (index), laboratorio (lab), glossario, bibliografia, licenza e crediti
site/en/                le stesse pagine in inglese, scritte da uno strumento
site/content/it/, en/   lessons/, una cartella per modulo; examples/, un file per modulo; la guida e il glossario
site/assets/            il codice delle pagine
site/sw.js              uso senza rete e impronte dei file conservati
site/SHA256SUMS         impronte di tutti i file pubblicati
```

Il codice è diviso in sei parti. Ognuna conosce soltanto quelle elencate dopo di lei, e una prova lo controlla (`tests/unit/modules.test.mjs`).

| Cartella di `site/assets/` | Contenuto | Può usare |
|---|---|---|
| `lab/` | il laboratorio | `figures/`, `circuit/`, `common/` |
| `glossary/` | glossario e indici | `figures/`, `circuit/`, `common/` |
| `home/` | pagina di ingresso, stile delle pagine di solo testo | `figures/`, `circuit/`, `common/` |
| `figures/` | le figure animate delle lezioni e del glossario | `common/` |
| `circuit/` | linguaggio, simulatore, disegno del circuito | `common/` |
| `common/` | ciò che serve a tutte le pagine | nient’altro |

### `common/`

Lingue (`i18n.mjs`, `texts-en.mjs`), elementi della pagina (`dom.mjs`), numeri scritti nella lingua della pagina (`numbers.mjs`), testi delle lezioni (`markdown.mjs`, `math.mjs`), uso senza rete (`offline.mjs`), regola sui testi pericolosi (`guard.js`), regola sulle pagine che possono mostrare il laboratorio (`portal.mjs`), colori e caratteri (`theme.css`, `fonts.css`).

### `circuit/`

| File | Contenuto |
|---|---|
| `lexer.mjs` | dal testo alle parole; le stesse parole danno i colori all’editor |
| `compile.mjs` | dalle parole all’elenco delle operazioni, con cicli, porte definite e modificatori già svolti |
| `gates.mjs` | le porte: matrice, controlli, disegno, frase che le descrive |
| `state.mjs` | lo stato: 2ⁿ ampiezze complesse, applicazione di una porta, proiezione |
| `run.mjs` | risultati esatti, campione di misure, esecuzione registrata passo per passo |
| `parts.mjs` | stato di una parte dei qubit, vettore di Bloch, entropia |
| `drawing.mjs` | il disegno del circuito |

### `figures/`

| Cartella o file | Contenuto |
|---|---|
| `engine/space.mjs` | la proiezione isometrica, i cammini, i movimenti; nessun legame con la pagina |
| `engine/scene.mjs` | la scena: solidi, linee, testi, targhette, cubi che trasportano un valore |
| `engine/player.mjs` | la cornice: frase del momento, comandi, movimento |
| `index.mjs` | i nomi con cui le lezioni richiamano le figure, ciascuna caricata quando serve |
| `foundations/`, `phenomena/`, `mathematics/`, `circuits/`, `hidden/` | le figure dei moduli da 0 a 4, una per file |
| `periods/`, `search/`, `protocols/`, `lattices/` | le figure dei moduli da 5 a 8 |
| `transition/` | le figure della parte storica, raccolte per lezione |
| `algebra/`, `mechanics/` | le figure delle parti Algebra e Meccanica, raccolte per argomento |
| `concepts/` | le figure che compaiono soltanto nel glossario, raccolte per argomento |

### `glossary/`

| File | Contenuto |
|---|---|
| `read.mjs` | dal testo del glossario alle voci; ordine alfabetico, ricerca senza accenti |
| `entry.mjs` | una voce: definizione, rinvii, figura o circuito, preparati quando chi legge si avvicina |
| `glossary.mjs` | la pagina: tre elenchi, ricerca, moduli, lettere, indirizzi |

### `lab/`

```
page/          la pagina: main.mjs collega editor, esecuzione, passi, schede, condivisione, guida
lessons/       lettura delle lezioni, percorso, raccolta di esempi, commenti riga per riga, verifica degli esercizi
views/         una vista per file: risultati, ampiezze, interferenza, sfere, matrice, legami
experiments/   un esperimento per file, caricato quando si apre
modules.mjs    i nove moduli e le tre parti introduttive, con le sezioni del menu: identificatori, nomi, simboli, slide
```

## Che cosa succede quando si esegue un programma

1. `lab/page/run.mjs` passa il testo a `compile()`, che restituisce qubit, bit e operazioni oppure un errore con la riga e un suggerimento.
2. `drawCircuit()` disegna le operazioni; premendone una si salta a quel punto.
3. `outcomes()` calcola la probabilità esatta di ogni risultato. Una misura a metà programma divide il calcolo in due casi, ciascuno con il proprio stato.
4. `record()` prepara una sola esecuzione, con lo stato prima e dopo ogni operazione. Quando i vettori richiederebbero più di 16 MiB, il motore conserva stati a intervalli regolari e ricostruisce il tratto richiesto con gli esiti e le decisioni già registrati. Le viste leggono gli stessi dati.
5. `lab/page/story.mjs` scrive la frase del passo, confrontando i due stati.

## Le due lingue

La struttura di una pagina e il codice esistono una volta sola; in inglese cambiano i testi.

| Che cosa | Italiano | Inglese |
|---|---|---|
| Pagine | `site/*.html` | `site/en/*.html`, scritte da `tools/english_pages.mjs` con le traduzioni di `tools/english_pages.json` |
| Testi del codice | nel codice, segnati con `` it`…` `` | `site/assets/common/texts-en.mjs` |
| Lezioni, esempi, guida, glossario | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |

La scelta della lingua porta alla pagina corrispondente, con la stessa lezione. I parametri degli indirizzi si leggono in entrambe le lingue: `modulo` o `module`, `lezione` o `lesson`, `sezione` o `section`, `esperimento` o `experiment`.
