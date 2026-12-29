# Scrivere le lezioni

Questa pagina descrive il formato dei file. Registro, impianto e notazione sono nella [Guida di stile](stile.md).

Ogni lezione è un file Markdown nella cartella del suo modulo, `site/content/it/lessons/0/` fino a `8/`, oppure `fisica/`, `algebra/` o `meccanica/` per le parti introduttive. Il numero all’inizio del nome dà l’ordine. Per aggiungerne una si crea il file, si traduce la copia inglese, si esegue `npm run refresh`, che riscrive `indice.json`, e si controlla con `npm test`: la verifica esegue ogni esempio, confronta il risultato con quello scritto nel testo, prova la soluzione di ogni esercizio e controlla che le risposte sbagliate vengano respinte.

## In due lingue

Ogni lezione e ogni raccolta di esempi ha una copia in `site/content/en/`, con lo stesso nome di file. Le due copie hanno gli stessi blocchi nello stesso ordine; i nomi dei blocchi e degli attributi restano in italiano. Nella copia inglese si traducono testo, commenti e nomi delle porte definite nel programma. I nomi degli esercizi, come `{#costante}`, non cambiano.

`tests/unit/i18n.test.mjs` confronta la struttura delle due copie, i programmi e i risultati, e cerca testo italiano rimasto in quella inglese.

## Intestazione

```
---
titolo: Deutsch e Deutsch–Jozsa
obiettivo: Trasformare il valore di una funzione in un segno.
simbolo: oracolo
slide: 94
fonti: Mermin, §2.2 | Wilde, §6.2
---
```

`simbolo` è un disegno di `site/assets/images/symbols.svg`. `slide` è la pagina del PDF del modulo da cui comincia l’argomento, e manca se il corso non lo tratta. Le fonti sono separate da una barra verticale; i libri sono descritti nella pagina dei crediti.

Le raccolte di esempi hanno soltanto `titolo` e `obiettivo`.

## Testo

Sono ammessi titoli, grassetto, corsivo, elenchi, tabelle, citazioni, codice e formule fra `$`, o fra `$$` su una riga propria. Collegamenti, immagini e HTML restano testo. Ogni colonna di una tabella ha un nome.

Oltre alla notazione comune di LaTeX le formule comprendono `\ket{0}`, `\bra{0}`, `\braket{a}{b}` e `\pmatrix{a & b \\ c & d}`.

I blocchi delimitati da tre accenti gravi hanno un nome che ne indica il ruolo:

| Blocco | Effetto |
|---|---|
| `esempio` | programma completo, con il circuito disegnato e i pulsanti che lo aprono nel laboratorio |
| `esempio vista=nome` | al rallentatore si apre nella vista indicata: `results`, `amplitudes`, `interference`, `spheres`, `matrix`, `bonds` |
| `uscita` | i risultati dell’esempio che precede, uno per riga: etichetta e probabilità, come `00 1/2` o `1 0.0625` |
| `figura nome=macchina` | figura animata; il contenuto è la didascalia. I nomi sono in `site/assets/figures/index.mjs` |
| `esperimento nome=bb84` | pulsante che apre l’esperimento |

I risultati si scrivono sempre, tranne quando sono troppi per essere letti.

## Commenti ai programmi

Ogni programma comincia con un commento che ne descrive la funzione, seguito da una riga vuota; poi ogni istruzione ha sopra di sé un commento che la spiega a chi non conosce il linguaggio. Restano senza commento le righe che chiudono soltanto un blocco. Un commento ha al massimo 320 caratteri. `tests/unit/notes.test.mjs` lo controlla in lezioni ed esempi, nelle due lingue. Nella pagina i commenti diventano testo accanto al codice; nell’editor si adattano alla larghezza dello schermo.

````
```esempio vista=bonds
// Una coppia di Bell.

// Il primo qubit.
qubit a;
// Il secondo qubit.
qubit b;
// a in una sovrapposizione: per ora i due qubit sono indipendenti.
h a;
// In ciascun termine b prende il valore di a: nasce il legame.
cx a, b;
```
```uscita
00 1/2
11 1/2
```
````

## Esercizi

Un esercizio comincia con `## Esercizio: Titolo {#nome}`. Il nome contiene lettere minuscole, cifre e trattini bassi. Dopo il testo seguono i blocchi:

| Blocco | Effetto |
|---|---|
| `inizio` | codice da cui parte lo studente; la verifica deve respingerlo |
| `soluzione` | programma corretto, mostrato su richiesta |
| `sbagliata` | programma che la verifica deve respingere; serve soltanto al controllo |
| `suggerimento` | aiuto mostrato su richiesta, uno alla volta |
| `regola vieta="espressione"` | respinge il programma se il codice, tolti i commenti, contiene l’espressione regolare; il contenuto è il messaggio |
| `regola richiede="espressione"` | respinge il programma se l’espressione manca |
| `regola porte="h x"` | controlla le porte dopo l’espansione. Per CNOT sono equivalenti `cx`, `CX` e `ctrl @ x`. |
| `regola numero=2` | richiede due porte senza limitarne il tipo. Il conteggio avviene dopo l’espansione delle istruzioni sui registri, dei cicli e delle porte definite nel programma. Una barriera non conta come porta. |
| `regola porte="h cx" numero=4 profondita=3` | richiede quattro porte in tre strati logici. Ogni controllo o bersaglio impegna il suo filo. Una barriera separa gli strati. |
| `regola dopo=3` | si inseriscono le porte dopo le prime tre operazioni di `inizio`, contate dopo l’espansione e senza le barriere. Le operazioni già presenti devono rimanere invariate. Il blocco inserito deve realizzare la trasformazione della soluzione su tutti gli ingressi, a meno di una fase globale. |
| `regola dopo=1 ingresso="q[2]"` | il blocco deve agire come quello della soluzione per ogni stato di q[2] quando gli altri qubit partono da zero. Si confrontano i due stati della base di calcolo e la loro sovrapposizione a coefficienti uguali, che permette di controllare la fase relativa. |
| `regola dopo=14 confronta=stato` | si conserva la preparazione e si ammettono porte aggiuntive che producano lo stato finale richiesto su quell’ingresso. La soluzione deve specificare `confronta=stato`. |
| `regola dopo=5 bersaglio=b controlli="m a"` | dopo le prime cinque operazioni la parte inserita può agire soltanto sul bersaglio, con i controlli indicati. Il confronto si esegue per ogni valore dei controlli, ammettendo una fase comune ai due stati del bersaglio per quel valore. Senza `controlli` sono ammesse soltanto porte sul bersaglio. |
| `regola dopo=6 bersaglio=b controlli="a[2] a[1]" porte="cx"` | quando si specifica `dopo`, i vincoli sulle porte si applicano alla sola parte inserita. Nell’esempio si accettano le tre scritture della CNOT con uno dei controlli indicati e bersaglio b. |
| `regola dopo=2 complemento=b` | per un oracolo a un bit si accettano la trasformazione della soluzione e quella che se ne ottiene aggiungendo una X finale su b. Il confronto riguarda l’intero blocco, a meno di una fase globale. |

Il messaggio del blocco `regola` spiega il vincolo quando la prova fallisce. Per i completamenti si confrontano le operazioni iniziali e finali con quelle di `inizio`. Quando si specifica `bersaglio`, per ogni configurazione dei controlli la parte inserita deve avere lo stesso effetto della soluzione sugli stati zero, uno e più del bersaglio. L’ultima prova rileva gli errori di fase relativa.

La verifica accetta le soluzioni equivalenti che rispettano i vincoli dichiarati. L’attributo `confronta` della soluzione sceglie il confronto:

| Valore | Criterio di equivalenza |
|---|---|
| `stato` | lo stato finale, a meno di una fase comune; è il valore predefinito |
| `uscita` | la probabilità di ogni risultato classico |
| `trasformazione` | l’effetto su ogni ingresso, a meno di una fase comune |

## Domande

Una domanda chiede una risposta in parole. Il titolo comincia con `Domanda:`, in inglese `Question:`; dopo il testo un solo blocco contiene la risposta, che la pagina mostra a richiesta.

````
## Domanda: L’intelligenza di Laplace {#laplace}

Si dica se la meccanica quantistica confuti la tesi di Laplace.

```risposta
La tesi contiene più affermazioni, che conviene separare.

Per la prima la risposta dipende dall’interpretazione.
```
````

La risposta discute la questione e indica dove un’altra posizione sia difendibile. I termini del glossario non vengono cercati nelle domande.

## Esercizi teorici

Un esercizio teorico si risolve con carta e penna. Il titolo comincia con `Problema:`, in inglese `Problem:`; dopo il testo un blocco `svolgimento` contiene la soluzione completa, che la pagina mostra a richiesta. Nello svolgimento le formule isolate non sono numerate, e quelle della lezione si richiamano come «la (3) della lezione».

````
## Problema: Il periodo e l’area {#periodo}

Si dimostri che il periodo è $T = d\mathcal{A}/dE$.

```svolgimento
L’area è l’integrale di $p$ lungo la traiettoria.
```
````

# Aggiungere esempi

Le raccolte stanno in `site/content/it/examples/`, un file per modulo. Ogni esempio ha un titolo con un nome, una o due frasi, il programma e i risultati, con le stesse regole delle lezioni.

# Aggiungere un simbolo

I simboli sono disegnati da `tools/symbols.py` in proiezione isometrica. Un simbolo nuovo è una funzione che restituisce le sue facce, con il nome aggiunto all’elenco in fondo al file.

## Glossario e indici

Le voci sono in `site/content/it/glossario.md` e nella copia inglese, nello stesso ordine; la pagina le dispone in ordine alfabetico. Ogni voce ha un titolo con il proprio nome, i paragrafi che definiscono il termine, le voci vicine, un testo di 45–125 parole e un solo blocco, una figura oppure un circuito:

````
## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Sistema quantistico con due stati distinguibili…

```figura nome=bit momento=3
Un bit possiede due posizioni, un qubit una direzione qualsiasi.
```
````

`momento` è il punto da cui la figura parte. Il blocco `circuito` contiene il programma, con un commento per ogni istruzione, poi una riga con tre trattini e la didascalia.

L’indice analitico e quello dei nomi si ricavano dalle lezioni italiane con `node tools/glossary_index.mjs`, che cerca le forme elencate in `tools/glossary_terms.json`. Un termine nuovo dell’indice è una voce di quel file: nome nelle due lingue e forme da cercare. Per ogni lezione l’indice conserva un solo paragrafo, e una parola molto frequente rinvia alle otto lezioni che la nominano di più. `tests/unit/glossary.test.mjs` controlla rinvii, circuiti e indici.
