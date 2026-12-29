# Redazione delle lezioni

Ogni lezione occupa un file Markdown nella cartella `site/content/it/lessons/`. Le sottocartelle da `0/` a `8/` corrispondono ai moduli numerati. Le parti Origini, Algebra e Meccanica si trovano rispettivamente in `fisica/`, `algebra/` e `meccanica/`. L’indice ordina le lezioni secondo il nome del file, che comincia con un numero di due cifre.

La [guida di stile](stile.md) descrive il registro della prosa, la struttura dell’argomentazione e le convenzioni matematiche. Qui si esamina come il laboratorio interpreta i file e quali elementi devono coincidere nelle due edizioni.

## Corrispondenza fra le edizioni

Alla lezione italiana corrisponde un file con lo stesso nome e la stessa posizione in `site/content/en/lessons/`. La stessa convenzione vale per le raccolte di esempi. Si traducono i titoli, il testo, i commenti ai programmi e i messaggi rivolti al lettore. I nomi dei blocchi e degli attributi rimangono in italiano. Gli identificatori, per esempio `{#costante}`, collegano le due edizioni e rimangono invariati anche quando il titolo cambia.

Le [prove di corrispondenza](../tests/unit/i18n.test.mjs) confrontano il tipo e l’ordine dei blocchi, le istruzioni dei programmi, le probabilità dichiarate e i vincoli degli esercizi. Se si traduce il nome di una porta definita nel programma, occorre registrare la corrispondenza nella tabella `PAIRS` della prova.

## Intestazione

L’intestazione è delimitata da due righe di tre trattini. Ogni campo occupa una riga. L’esempio riprende in forma abbreviata la [lezione 3.3](../site/content/it/lessons/3/03-deutsch.md).

```
---
titolo: Gli algoritmi di Deutsch e di Deutsch–Jozsa
obiettivo: Ricavare dalle ampiezze finali il criterio che distingue una funzione costante da una bilanciata e confrontare il numero di interrogazioni nei modelli classico e quantistico.
simbolo: oracolo
slide: 94
fonti: D. Deutsch, R. Jozsa, Rapid Solution of Problems by Quantum Computation, 1992 | Mermin, §2.2
---
```

Il campo `simbolo` identifica un disegno in `site/assets/images/symbols.svg`. Il campo `slide` indica la prima pagina del PDF del modulo in cui si tratta l’argomento. Quando il corso non lo affronta, si omette l’intera riga. Nel campo `fonti` una barra verticale fra due spazi separa i riferimenti. Le raccolte di esempi richiedono soltanto `titolo` e `obiettivo`.

## Testo

Un titolo di sezione ha la forma `## Titolo {#identificatore}`. Il testo può contenere grassetto, corsivo, elenchi, tabelle con un’intestazione per ogni colonna, citazioni e codice. Il lettore Markdown tratta come testo l’HTML e le indicazioni di collegamenti e immagini. Per inserire una figura interattiva si usa l’apposito blocco.

Le formule in linea si racchiudono fra due delimitatori `$`. Le formule isolate si dispongono su righe proprie fra delimitatori `$$`. Fra i comandi riconosciuti dal [lettore di formule](../site/assets/common/math.mjs) figurano `\ket{0}`, `\bra{0}`, `\braket{a}{b}` e `\pmatrix{a & b \\ c & d}`.

Tre accenti gravi aprono e chiudono un blocco. Sulla prima riga, subito dopo gli accenti, si scrivono il nome del blocco e gli eventuali attributi. La riga di chiusura contiene soltanto i tre accenti.

| Blocco | Funzione |
|---|---|
| `esempio` | Mostra il programma, il circuito e i comandi **Esegui** e **Al rallentatore**. |
| `esempio vista=nome` | Seleziona la scheda iniziale per l’esecuzione al rallentatore. I nomi ammessi sono `results`, `amplitudes`, `interference`, `spheres`, `matrix` e `bonds`. |
| `uscita` | Associa all’esempio precedente gli esiti e le rispettive probabilità. Su ciascuna riga si scrivono l’etichetta e una frazione o un numero decimale, per esempio `00 1/2` oppure `1 0.0625`. |
| `figura nome=macchina` | Carica la figura indicata nell’[elenco delle figure](../site/assets/figures/index.mjs) e usa il testo del blocco come didascalia. |
| `esperimento nome=pendoli` | Mostra il comando **Apri l’esperimento** per l’attività indicata nell’[elenco degli esperimenti](../site/assets/lab/experiments/index.mjs). |

Il blocco `uscita` riporta le probabilità calcolate nell’ordine della tabella dei risultati. Le frequenze osservate in una singola simulazione possono variare da un campione all’altro. Quando gli esiti sono troppo numerosi per una tabella leggibile, si può omettere il blocco. In questo caso la prova automatica esegue il programma senza confrontarne i risultati con valori dichiarati.

## Commenti ai programmi

Negli esempi delle lezioni, nelle raccolte e nei circuiti del glossario, il primo commento descrive lo scopo del programma. Una riga vuota lo separa dalle annotazioni delle singole istruzioni. Il commento di ciascuna istruzione la precede immediatamente e ne spiega l’effetto nello stato raggiunto dal circuito. Una riga che contiene soltanto la chiusura di un blocco può rimanere senza commento.

Nel programma seguente il registro è composto da due qubit distinti. Dopo H, il qubit `a` è in sovrapposizione e `b` è ancora nello stato zero. Nell’ordine delle cifre `ab`, la CNOT trasforma la componente 10 in 11 e lascia invariata la componente 00. Il blocco `uscita` indica le probabilità che si otterrebbero misurando entrambi i qubit nella base di calcolo.

````
```esempio vista=bonds
// Il circuito prepara una coppia di Bell.

// Il qubit a, inizialmente nello stato zero, funge da controllo.
qubit a;
// Il qubit b, anch’esso nello stato zero, è il bersaglio della CNOT.
qubit b;
// H prepara a in una sovrapposizione con due ampiezze uguali.
h a;
// La CNOT inverte b nella sola componente in cui a vale 1.
cx a, b;
```
```uscita
00 1/2
11 1/2
```
````

La pagina della lezione affianca i commenti al codice. Nell’editor le righe di commento si adattano alla larghezza disponibile. La [prova sulle annotazioni](../tests/unit/notes.test.mjs) controlla che ciascun commento, anche quando occupa più righe, non superi i 320 caratteri.

## Esercizi

Un esercizio di programmazione si apre con `## Esercizio: Titolo {#nome}`, in inglese `## Exercise: Title {#nome}`. Per gli identificatori di esercizi, domande e problemi si usano lettere minuscole da `a` a `z`, cifre e trattini bassi. Dopo la consegna si specificano il programma iniziale, la soluzione, almeno una risposta errata e almeno un suggerimento.

| Blocco | Funzione |
|---|---|
| `inizio` | Contiene il programma che **Comincia** apre nell’editor. Il correttore deve respingerlo. |
| `soluzione` | Contiene un programma che soddisfa la consegna e che il lettore può consultare con **Mostra la soluzione**. |
| `sbagliata` | Fornisce alle prove automatiche una risposta che il correttore deve respingere. Si può ripetere il blocco per rappresentare errori diversi. |
| `suggerimento` | Contiene un aiuto. A ogni pressione di **Suggerimento** ne compare uno, nell’ordine dei blocchi. |

### Criterio di confronto

L’attributo `confronta` di `soluzione` stabilisce in quale senso il programma proposto debba equivalere alla soluzione. La scelta dipende dal risultato richiesto nella consegna. Per esempio, due stati possono dare le stesse probabilità nella base di calcolo e differire per le fasi relative delle componenti.

| Valore | Proprietà verificata |
|---|---|
| `stato` | Lo stato finale coincide con quello della soluzione a meno di una fase globale. È il criterio predefinito. |
| `uscita` | Per ogni esito classico, la probabilità coincide con quella prevista dalla soluzione. |
| `trasformazione` | L’operazione coincide con quella della soluzione su ogni ingresso, a meno di una fase globale comune a tutti gli ingressi. |

### Vincoli sul procedimento

Quando la consegna specifica anche il procedimento, ciascun blocco `regola` descrive un vincolo. Il testo del blocco è il messaggio che si legge se il programma lo viola. Conviene indicare quale parte del procedimento va riesaminata.

| Regola | Verifica |
|---|---|
| `regola vieta="espressione"` | Dopo la rimozione dei commenti, il codice deve essere privo di corrispondenze con l’espressione regolare. |
| `regola richiede="espressione"` | L’espressione regolare deve trovare almeno una corrispondenza nel codice privo dei commenti. |
| `regola porte="h x"` | Dopo l’espansione si ammettono soltanto H e X. Per prescrivere una CNOT si usa `cx`, che comprende le scritture `cx`, `CX` e `ctrl @ x`. |
| `regola numero=2` | Il circuito deve contenere due porte. Il conteggio segue l’espansione delle istruzioni sui registri, dei cicli e delle porte definite nel programma. Le barriere sono escluse dal conteggio. |
| `regola porte="h cx" numero=4 profondita=3` | Il circuito deve contenere quattro porte H o CNOT distribuite in tre strati logici. Ogni controllo o bersaglio occupa il proprio filo. Una barriera separa gli strati. |

### Completamento di un programma

Con `dopo` si indica il punto di inserimento contando le operazioni del programma iniziale dopo l’espansione, escluse le barriere. Il correttore confronta le operazioni che precedono e seguono l’inserimento con le corrispondenti operazioni di `inizio`. Se la stessa regola indica anche le porte ammesse, il numero di porte o la profondità, questi vincoli si applicano alla sola parte inserita.

| Regola | Verifica della parte inserita |
|---|---|
| `regola dopo=3` | Dopo le prime tre operazioni si richiede la trasformazione della soluzione su tutti gli ingressi, a meno di una fase globale. |
| `regola dopo=1 ingresso="q[2]"` | Gli altri qubit partono da zero. Il blocco deve riprodurre la soluzione per ogni stato di `q[2]`. |
| `regola dopo=14 confronta=stato` | La preparazione rimane invariata. Si ammettono le sequenze di porte che producono lo stato finale richiesto su quell’ingresso. Anche `soluzione` deve specificare `confronta=stato`. |
| `regola dopo=5 bersaglio=b controlli="m a"` | Le porte possono agire soltanto sul bersaglio `b`, con eventuali controlli scelti fra `m` e `a`. Omettendo `controlli` si ammettono solo porte sul bersaglio senza controlli. |
| `regola dopo=6 bersaglio=b controlli="a[2] a[1]" porte="cx"` | Ogni porta inserita deve essere una CNOT con bersaglio `b` e controllo su uno dei due qubit indicati. |
| `regola dopo=2 complemento=b` | Per un oracolo a un bit si accetta anche la trasformazione ottenuta applicando una X finale a `b` dopo la soluzione. Il confronto riguarda l’intero blocco, a meno di una fase globale. |

Per un ingresso libero di un qubit, il [correttore](../site/assets/lab/lessons/check.mjs) prova i due stati della base di calcolo e la loro sovrapposizione con ampiezze uguali. La terza prova consente di rilevare una differenza di fase relativa che le prime due lascerebbero inosservata. Quando si specifica `bersaglio`, il confronto si ripete per ciascuna configurazione dei controlli. La fase ammessa deve essere comune ai due stati del bersaglio, ma può dipendere dalla configurazione.

## Domande

Il titolo comincia con `Domanda:` in italiano e con `Question:` in inglese. La risposta, contenuta in un solo blocco `risposta`, esplicita le premesse dell’argomento e, se sono possibili interpretazioni diverse, indica da quali ipotesi dipenda la conclusione. L’esempio riprende la distinzione discussa nella domanda sul determinismo di Laplace della [lezione O.1](../site/content/it/lessons/fisica/01-stato.md).

````
## Domanda: Il determinismo di Laplace {#laplace}

Si distingua la possibilità di ricavare lo stato futuro di un sistema isolato da quella di prevedere l’esito di una singola misura.

```risposta
Assegnati lo stato iniziale e l’hamiltoniana, l’equazione di Schrödinger determina l’evoluzione dello stato di un sistema isolato. Per prevedere gli esiti di una misura occorre specificare anche l’osservabile. Se lo stato immediatamente prima della misura è un autostato dell’osservabile, il corrispondente autovalore ha probabilità uno. Se invece lo stato ha componenti in autospazi corrispondenti ad autovalori diversi, la teoria assegna probabilità positive a più esiti.
```
````

Il lettore può aprire la risposta dalla pagina della lezione. Il testo della domanda e la risposta restano esclusi dal conteggio delle occorrenze per gli indici.

## Esercizi teorici

Il titolo comincia con `Problema:` in italiano e con `Problem:` in inglese. Un unico blocco `svolgimento` contiene la soluzione completa. Le formule isolate al suo interno restano prive di numero. Se si richiama una formula numerata nel testo principale, si può scrivere «la (3) della lezione».

L’esempio sviluppa il caso dell’oscillatore armonico trattato nella [lezione M.1](../site/content/it/lessons/meccanica/01-stato.md).

````
## Problema: Il periodo e l’area dell’orbita armonica {#periodo}

Per un oscillatore armonico di massa $m$, frequenza angolare $\omega$ ed energia $E > 0$, si calcoli l’area $\mathcal{A}(E)$ racchiusa dall’orbita nel piano delle fasi e si verifichi che $T = d\mathcal{A}/dE$.

```svolgimento
L’equazione $p^2/(2m) + m\omega^2 x^2/2 = E$ descrive un’ellisse. Ponendo prima $p = 0$ e poi $x = 0$ si trovano i semiassi $\sqrt{2E/(m\omega^2)}$ e $\sqrt{2mE}$. L’area è quindi

$$\mathcal{A}(E) = \pi \sqrt{2E/(m\omega^2)}\sqrt{2mE} = 2\pi E/\omega.$$

Derivando rispetto a $E$ a frequenza angolare fissata si ottiene $2\pi/\omega$, che coincide con il periodo dell’oscillatore.
```
````

## Raccolte di esempi

Le raccolte si trovano in `site/content/it/examples/` e `site/content/en/examples/`, con un file per modulo in ciascuna lingua. Ogni esempio si apre con un titolo e un identificatore. Una breve introduzione indica quale risultato si intende riprodurre. Per il programma e le probabilità si applicano le convenzioni dei blocchi `esempio` e `uscita`.

## Simboli delle lezioni

Lo script [symbols.py](../tools/symbols.py) genera i simboli delle lezioni in proiezione isometrica. Per aggiungerne uno, definire una funzione che ne restituisca le facce, inserirne il nome nell’elenco in fondo allo script ed eseguire `python3 tools/symbols.py` prima di aggiornare le impronte del sito.

## Glossario e indici

Le voci dei due file `glossario.md`, in `site/content/it/` e `site/content/en/`, si succedono nello stesso ordine. Il sito le ordina alfabeticamente nella lingua scelta. Il campo `rinvii` identifica i paragrafi delle lezioni in cui si definisce il termine, mentre `vedi` contiene gli identificatori delle voci correlate. A differenza degli identificatori degli esercizi, quelli del glossario ammettono il trattino e non il trattino basso.

Il testo di una voce comprende da 45 a 125 parole, escludendo i rinvii e la didascalia. Lo accompagna un solo blocco, che può contenere una figura o un circuito. Nell’esempio seguente il terzo fotogramma mostra un caso in cui le ampiezze sono reali e positive.

````
## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Un qubit è un sistema quantistico a due livelli. Nella base di calcolo, uno stato puro del qubit si scrive $\alpha\ket{0} + \beta\ket{1}$, dove le ampiezze complesse soddisfano la condizione $|\alpha|^2 + |\beta|^2 = 1$. Una misura in questa base restituisce 0 con probabilità $|\alpha|^2$ e 1 con probabilità $|\beta|^2$. Per ricavare informazioni sulla fase relativa fra le due componenti occorrono misure in altre basi.

```figura nome=bit momento=3
Le due componenti della freccia valgono 3/5 e 4/5. Elevandole al quadrato si ottengono le probabilità di leggere 0 e 1, rispettivamente del 36% e del 64%.
```
````

L’attributo `momento` seleziona il fotogramma iniziale contando da 1. Se si sceglie un blocco `circuito`, al programma commentato seguono una riga di tre trattini e la didascalia.

Il comando `node tools/glossary_index.mjs` genera l’indice analitico e l’indice dei nomi a partire dalle lezioni italiane e dalle forme registrate in [glossary_terms.json](../tools/glossary_terms.json). Per aggiungere un termine all’indice si specificano il nome nelle due lingue e le forme da cercare nel testo italiano.

Per ciascuna voce l’indice conserva al massimo otto lezioni, con un solo riferimento per lezione. I rinvii espliciti del glossario hanno la precedenza. Per i posti rimanenti si scelgono le lezioni con il maggior numero di occorrenze e, all’interno di ciascuna, la sezione in cui il termine compare più spesso. L’elenco risultante segue l’ordine delle lezioni nel volume.

## Verifica delle modifiche

Dalla cartella principale eseguire `npm run refresh` per aggiornare gli indici e le impronte dei file. Il comando `npm test` controlla poi la corrispondenza fra le edizioni, esegue i programmi, confronta i risultati dichiarati e verifica che il correttore accetti le soluzioni e respinga i programmi iniziali e le risposte errate. Le [prove sul glossario](../tests/unit/glossary.test.mjs) controllano anche la lunghezza delle voci, i rinvii, i circuiti e gli indici.

Prima della pubblicazione, aprire la lezione nelle due lingue e leggere nell’ordine in cui compaiono anche i commenti, le risposte e gli svolgimenti. Per il collaudo completo si rimanda alla [guida allo sviluppo](sviluppo.md#prove).
