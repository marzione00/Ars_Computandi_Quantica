# Guida di stile

Le lezioni di *Ars Computandi Quantica* hanno il registro di un manuale universitario. Alla trattazione teorica si affiancano esempi che il lettore può riprodurre nel laboratorio per esaminare come il risultato dipenda dalle ipotesi adottate. Il modulo 4 illustra l’impianto adottato per le lezioni sugli algoritmi. Le [istruzioni di redazione](scrivere-le-lezioni.md) descrivono il formato dei file.

## Registro

Per esporre una derivazione si ricorre di preferenza alla forma impersonale. Nella ricostruzione storica conviene invece nominare chi ha formulato un’ipotesi o proposto un’interpretazione, soprattutto quando il significato attribuito a un risultato è mutato nel tempo.

Un termine tecnico si definisce alla prima occorrenza o si accompagna con un rinvio alla lezione che ne dà la definizione. La distinzione fra termini affini si conserva anche a distanza di più capitoli. Se, per esempio, in cento misure l’esito 1 compare 47 volte, il numero di occorrenze è 47 e la frequenza relativa è il 47%. Per stabilire la probabilità che la teoria assegna a quell’esito occorre conoscere lo stato preparato e la misura eseguita.

Di un risultato generale si dà la dimostrazione o si indica dove reperirla. Nel passaggio all’esempio numerico si esplicitano le ipotesi che permettono di applicare il risultato al caso particolare. Quando la conclusione dipende dai dati di un esperimento, si citano la fonte e le condizioni in cui si sono raccolti i dati.

Se due procedimenti differiscono nel costo, il confronto specifica quale risorsa si misuri e come il suo consumo vari al crescere della dimensione dell’ingresso. Quando si ricorre a un’analogia, si precisano le corrispondenze fra i due modelli e le condizioni entro cui valgono. In entrambi i casi si elimina la domanda retorica o l’antitesi che lascia al lettore il compito di ricostruire il nesso fra le affermazioni. Si evitano le personificazioni, le enumerazioni costruite per il solo effetto ritmico, le frasi nominali isolate, i puntini di sospensione e le chiuse sentenziose.

Escludendo dal computo le formule, i programmi e gli esercizi, l’estensione indicativa di una lezione è di 700–1.400 parole nei moduli numerati e di 1.500–2.000 nelle parti Origini, Algebra e Meccanica. La media indicativa di trenta parole per periodo serve in fase di rilettura a individuare i passi in cui la frammentazione o l’accumulo di subordinate potrebbero ostacolare la comprensione.

## Titoli e continuità del discorso

Il titolo identifica il concetto, il risultato o l’esperimento trattato. Per valutarne la precisione lo si legge nell’indice, dove manca il contesto dei capoversi precedenti. «Controlli di parità nei codici di Hamming» permette di ritrovare sia il procedimento sia la famiglia di codici alla quale si applica. Anche il titolo di un esercizio ne indica l’argomento, mentre la consegna specifica quale calcolo, dimostrazione o discussione si richieda.

In apertura si richiama il risultato sul quale si fonda la nuova argomentazione. All’interno del capoverso, l’ordine delle proposizioni e la scelta dei connettivi rendono esplicito il passaggio dalle premesse alla conclusione. Nell’esempio seguente il lettore deve poter riconoscere perché l’effetto della porta Z dipenda dalla base in cui si misura il qubit.

> La porta Z cambia il segno dell’ampiezza associata a $\ket{1}$. Poiché il modulo di ciascuna ampiezza rimane invariato, una misura nella base di calcolo dà le stesse probabilità di prima. Se però si applica H prima di misurare, le due componenti interferiscono e la variazione della fase relativa può modificare la distribuzione degli esiti.

Nella rilettura si accostano le proposizioni che esprimono una condizione e la sua conseguenza, anche quando nella prima stesura occupano due periodi distinti. Un cambiamento d’ipotesi o il passaggio dalla derivazione di un risultato alla sua interpretazione possono invece richiedere un nuovo periodo. Si verifica che il referente di ciascun pronome sia univoco. Le formule si leggono insieme alle parole che le precedono e le seguono, controllando la reggenza dei verbi e la punteggiatura della frase intera.

## Impianto di una lezione

Nelle lezioni dedicate a un procedimento quantistico, l’esposizione segue di norma questo ordine.

1. Si introduce il problema, se ne ricostruisce l’origine storica e si richiamano i risultati delle lezioni precedenti necessari per affrontarlo.
2. Si definiscono gli oggetti del problema e si fissa la notazione.
3. Si stabilisce il costo del procedimento classico e si dimostrano gli eventuali limiti inferiori.
4. Si ricava il procedimento quantistico, rendendo esplicite le ipotesi di ogni passaggio.
5. Si svolge per esteso un caso e si confrontano i valori ottenuti con i risultati del programma.
6. Si riconduce il procedimento ai concetti dell’informatica teorica classica che consentono di interpretarlo.
7. Si precisano la portata del risultato, i limiti e gli sviluppi successivi. Gli esercizi riprendono i passaggi sui quali si fonda la conclusione.

Le formule isolate nel corpo della lezione ricevono automaticamente un numero progressivo, che si richiama nel testo fra parentesi. Le formule interne allo svolgimento di un esercizio teorico restano prive di numero.

## Storia

La ricostruzione storica prende avvio dalla questione che i contemporanei ritenevano aperta. Per comprendere il significato di una proposta occorre stabilire quali dati fossero allora disponibili, quali strumenti consentissero di interpretarli e quali difficoltà rimanessero irrisolte. Una notizia biografica è pertinente quando spiega, per esempio, come un autore sia venuto a conoscenza di un risultato.

Per le date, i titoli e le attribuzioni si rinvia alla fonte primaria o a una testimonianza diretta, distinguendo l’anno di presentazione da quello di pubblicazione quando la differenza incide sulla priorità. Le interpretazioni posteriori si attribuiscono ai rispettivi autori. Se gli studiosi dissentono, si espongono le ragioni delle diverse letture e si motiva l’eventuale preferenza per una di esse.

## Confronto con la teoria classica

Il confronto fra un procedimento quantistico e il miglior procedimento classico conosciuto richiede che si risolva lo stesso problema, con le medesime condizioni di accesso ai dati e lo stesso criterio di riuscita. Il costo dei due procedimenti si esprime nella stessa unità. Per esempio, se si contano le interrogazioni a un oracolo, il tempo necessario alla sua realizzazione richiede una valutazione distinta.

Il costo di un algoritmo fornisce un limite superiore al costo del problema. Un limite inferiore, quando è noto, riguarda tutti i procedimenti ammessi dal modello. La distinzione permette di precisare se il vantaggio sia dimostrato nel modello adottato, dipenda da un’ipotesi di complessità o sia stato osservato soltanto nei casi esaminati.

Per i concetti classici richiamati nella discussione, fra cui la macchina di Turing, i circuiti booleani, le classi di complessità, le riduzioni e l’entropia di Shannon, si rinvia alle lezioni che li definiscono.

## Figure

La figura si colloca subito dopo il passo che introduce la struttura o il fenomeno rappresentato. Oltre a identificare le grandezze e le unità di misura, la didascalia specifica le convenzioni adottate per gli assi, i colori e le scale. Se l’animazione confronta più casi, occorre indicare quale parametro varia e quali condizioni rimangono fisse.

Il testo di ciascun fotogramma deve permettere di ricostruire l’osservazione anche senza il disegno. I valori riportati derivano dal calcolo e il disegno ne rispetta le proporzioni, salvo le dimensioni convenzionali che la didascalia dichiara espressamente. Una differenza di colore si accompagna sempre a un altro elemento riconoscibile, come un’etichetta o un diverso tratteggio. Il significato di ciascun colore si conserva da un fotogramma all’altro.

## Notazione

| Oggetto | Scrittura |
|---|---|
| Stringa di bit | $x = x_{n-1} \ldots x_0$, con la cifra più significativa a sinistra |
| XOR e prodotto scalare modulo 2 | $x \oplus y$ e $x \cdot y$ |
| Oracolo | $U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$ |
| Registro d’ingresso e bersaglio | `a` e `b`, come i registri A e B delle slide |
| Classi di complessità | P, BPP, BQP e PSPACE in carattere tondo |

## Commenti ai programmi

Il commento iniziale indica lo scopo del programma. Sopra ogni istruzione si descrive con una frase compiuta l’effetto che essa produce in quel punto del calcolo. Nel [circuito che prepara una coppia di Bell](scrivere-le-lezioni.md#commenti-ai-programmi), per esempio, il commento della CNOT precisa in quale componente della sovrapposizione si inverte il bersaglio. Ogni commento termina con un punto e deve risultare comprensibile anche se letto isolatamente.
