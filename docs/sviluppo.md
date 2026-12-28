# Sviluppo

Guida per chi modifica il codice. Dove si trova ogni cosa è in [Struttura del progetto](struttura.md).

## Preparazione

Servono Node.js 22.22.2 o successivo e Python 3.12 o successivo.

```sh
npm ci
python3 -m pip install -r tests/requirements.txt
python3 -m playwright install chromium
```

Le ultime due righe servono per le prove nel browser e per controllare il codice Python. Il sito si apre senza installare niente:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Comandi

| Comando | Effetto |
|---|---|
| `npm run format` | mette in ordine JavaScript, CSS e Python |
| `npm run refresh` | riscrive ciò che si ricava da altro: traduzioni in ordine, indici delle lezioni e del glossario, pagine inglesi, impronte |
| `npm run check` | controlla forma, regole, prove unitarie e impronte: è ciò che fa GitHub a ogni proposta |
| `npm test` | soltanto prove unitarie e impronte |
| `python3 tools/check.py --browser` | anche le prove in Chromium, pochi minuti |
| `python3 tools/check.py --browser laboratory offline` | soltanto le prove indicate |

`npm run refresh` chiama sei strumenti, che si possono usare anche da soli.

| Strumento | Effetto |
|---|---|
| `node tools/translations.mjs` | mette in ordine `texts-en.mjs`, toglie le traduzioni inutili, elenca quelle che mancano |
| `node tools/lesson_index.mjs` | ricava dalle intestazioni gli indici delle lezioni, nelle due lingue |
| `node tools/glossary_index.mjs` | ricava dalle lezioni l’indice analitico e l’indice dei nomi |
| `node tools/bibliography.mjs` | ridisegna gli anni delle opere in testa a `bibliografia.html`, letti dall’elenco |
| `node tools/english_pages.mjs` | riscrive le pagine in inglese; si ferma se una frase non ha traduzione |
| `python3 tools/verify_release.py --refresh` | riscrive `site/SHA256SUMS`, gli attributi `integrity` e la tabella in fondo a `site/sw.js` |

L’ultimo passaggio serve dopo **ogni** modifica a `site/`: senza, il browser rifiuta i file cambiati. `python3 tools/symbols.py` ridisegna i simboli delle lezioni.

## Modifiche frequenti

**Una frase del codice.** Si scrive in italiano, segnata con `` it`…` ``; `${…}` indica un valore. In `texts-en.mjs` la chiave è il testo italiano, con `{0}`, `{1}` al posto dei valori. `npm run refresh` dice quali traduzioni mancano.

**Una pagina.** Si corregge quella italiana, poi la traduzione in `tools/english_pages.json`, poi `npm run refresh`. Le pagine non contengono né script né stili nel testo: la politica di sicurezza li rifiuta.

**Una lezione o un esempio.** Si corregge in `site/content/it/` e nella copia inglese: [Scrivere le lezioni](scrivere-le-lezioni.md).

**Un’opera della bibliografia.** Si aggiunge a `site/bibliografia.html`, con anno e genere (`fonte`, `studio`, `manuale`) negli attributi `data-year` e `data-kind`, e si traduce in `tools/english_pages.json`. Una prova controlla che l’opera sia fra le fonti delle lezioni a cui rinvia, e che il numero scritto nella pagina di ingresso sia giusto.

**Una voce del glossario.** Si scrive in `glossario.md`, nelle due lingue, e si aggiungono le forme da cercare in `tools/glossary_terms.json`: [Scrivere le lezioni](scrivere-le-lezioni.md#glossario-e-indici).

**Una porta.** È una riga di `GATES` in `circuit/gates.mjs`: etichetta, numero di angoli e di controlli, matrice, frase. Le prove la controllano da sole, perché percorrono tutto l’elenco; va aggiunta anche a [Il linguaggio](laboratorio/linguaggio.md).

**Una vista.** Un file in `lab/views/` con una funzione che riceve il passo e il programma e restituisce `{ node, update }`: `update(quota)` disegna il movimento, da 0 a 1. Va collegata in `VIEWS` di `lab/page/steps.mjs`, nell’elenco di `lab/page/layout.mjs` e nelle schede di `lab.html`.

**Un esperimento.** Un file in `lab/experiments/` che esporta `title` e `mount(posto)`, e una riga in `index.mjs`. I calcoli stanno in funzioni esportate, così una prova li confronta con la teoria. Nella lezione lo richiama il blocco `esperimento`.

**Una figura.** Un file nella cartella del suo modulo, in `figures/`, con una funzione che restituisce `{ scene, steps, show }`: la scena disegnata, una frase per ogni momento, e `show(k, t)`, che dispone la scena nel momento `k` mentre `t` va da 0 a 1. `show()` dipende soltanto dai suoi argomenti, così ogni momento si raggiunge da qualunque altro. Ciò che la figura mostra viene calcolato da una funzione esportata, che `tests/unit/figures.test.mjs` confronta con la teoria. Una riga in `figures/index.mjs` le dà il nome; nella lezione la richiama il blocco `figura`.

**Un modulo.** Una voce in `lab/modules.mjs`, con l’identificatore che compare negli indirizzi e un numero (`null` per una parte che ne è priva), una cartella di lezioni, un file di esempi, un blocco nella pagina di ingresso.

## Convenzioni

- Nomi e commenti sono in inglese; le frasi per chi usa il sito, i documenti e i messaggi degli strumenti in italiano.
- Ogni file comincia con un commento che ne descrive la funzione. Gli altri commenti spiegano un motivo e non ripetono il codice.
- Nessun modulo aspetta con `await` al primo livello, tranne `i18n.mjs`, che carica le traduzioni, e `main.mjs`: importare un modulo non avvia niente.
- Un modulo della pagina che ha dei comandi esporta `connect()`, che li collega; `main.mjs` chiama tutte le `connect()` una volta, nell’ordine scritto lì.
- Lo stato condiviso sta in un solo oggetto, `state` in `lab/page/state.mjs`, accanto a `lab`, che contiene le parti della pagina. Un valore che un solo modulo modifica resta in quel modulo.
- Un testo entra nella pagina come testo, con `el()` di `common/dom.mjs`. `innerHTML` ed `eval` non si usano, e il browser li rifiuta.
- La forma del codice la decidono Prettier, ESLint e Ruff: la configurazione è nella radice. Le pagine HTML si scrivono a mano, con un elemento per riga.

### Parole italiane nel codice

Alcuni valori interni sono in italiano perché stanno nei file delle lezioni o negli indirizzi.

| Dove | Valori |
|---|---|
| Intestazioni e `indice.json` | `titolo`, `obiettivo`, `simbolo`, `slide`, `fonti` |
| Blocchi delle lezioni | `esempio`, `uscita`, `figura`, `esperimento`, `inizio`, `soluzione`, `sbagliata`, `suggerimento`, `regola`, `risposta`, `svolgimento`: vedi [Scrivere le lezioni](scrivere-le-lezioni.md) |
| Figure | i nomi di `figures/index.mjs` |
| Esperimenti | i nomi di `lab/experiments/index.mjs` |
| Confronti di un esercizio | `stato`, `uscita`, `trasformazione` |

## Prove

```
tests/unit/       funzioni, contenuti e pagine, in Node: pochi secondi
tests/browser/    le pagine pubblicate, in Chromium
tests/support/    parti comuni
```

| Prova | Oggetto della verifica |
|---|---|
| `language`, `circuit` | errori con la riga, porte unitarie, identità note, risultati esatti, teletrasporto |
| `experiments` | i numeri degli esperimenti confrontati con la teoria |
| `figures` | i calcoli mostrati dalle figure confrontati con la teoria |
| `glossary` | voci corrispondenti nelle due lingue, rinvii esistenti, circuiti eseguiti, indici ricavati dalle lezioni |
| `lessons`, `notes` | tutti i programmi eseguiti, tutti gli esercizi verificati, un commento per ogni istruzione |
| `i18n`, `pages`, `modules` | traduzioni, politica delle pagine, quantità dichiarate, dipendenze fra le parti |
| `robustness` | testi casuali e testi costruiti per bloccare il compilatore |
| `browser/laboratory` | il laboratorio usato come fa chi studia, anche sul telefono |
| `browser/figures` | ogni figura percorsa per intero nelle due lingue, dentro la propria cornice |
| `browser/glossary` | figure e circuiti di ogni voce, ricerca, indici, rinvii alle lezioni e ritorno |
| `browser/english` | nessuna parola italiana nelle pagine inglesi |
| `browser/accessibility` | regole di axe-core nei due temi e a due larghezze, uso con la tastiera |
| `browser/attacks` | testi ostili, cornici, file modificati |
| `browser/offline` | uso senza rete, copie alterate, passaggio a una versione nuova |

Prima di proporre una versione si eseguono tutte e si aggiorna il [rapporto di collaudo](collaudo/rapporto.md): i passi sono in [Pubblicazione e controlli](pubblicazione.md).
