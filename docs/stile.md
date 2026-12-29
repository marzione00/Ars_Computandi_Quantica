# Guida di stile

Le lezioni di *Ars Computandi Quantica* formano un manuale universitario. Il laboratorio consente di riprodurre i calcoli e di esaminare le ipotesi da cui dipendono i risultati. Il modulo 4 offre un esempio dell’impianto adottato per le lezioni sugli algoritmi. Le [istruzioni di redazione](scrivere-le-lezioni.md) descrivono il formato dei file.

## Registro

Nella prosa accademica del volume si privilegia la forma impersonale. Quando si attribuiscono a un autore un risultato o un’interpretazione, il nome di chi li ha proposti permette di distinguere il contributo originale dalle ricostruzioni successive.

Alla prima occorrenza di un termine tecnico si dà la definizione o si rinvia alla lezione che la contiene. Nelle lezioni successive si conserva il significato stabilito, anche a distanza di più capitoli. In particolare, la probabilità assegnata a un esito, la frequenza relativa osservata in un campione e il numero di occorrenze dell’esito designano tre grandezze distinte.

Per ogni affermazione si precisa su quale argomento si fondi. Di un risultato generale si dà la dimostrazione oppure, se la si omette, si indica dove reperirla. Un esempio numerico illustra le conseguenze del risultato entro le ipotesi del caso esaminato. Quando la conclusione dipende dai dati di un esperimento, si riportano le condizioni in cui sono stati ottenuti e la fonte.

Si evitano le domande retoriche, le personificazioni e le antitesi di maniera che lasciano implicito il nesso fra due affermazioni. Se due procedimenti differiscono nel costo, il confronto specifica quale risorsa si misura e come varia al crescere della dimensione dell’ingresso. Quando si ricorre a un’analogia, si esplicitano le corrispondenze fra i due modelli e il limite entro cui valgono. Si rinuncia alle enumerazioni costruite per il solo effetto ritmico, alle frasi nominali isolate, ai puntini di sospensione e alle chiuse sentenziose.

Di norma una lezione dei moduli comprende da 700 a 1400 parole, escluse le formule, i programmi e gli esercizi. Nelle parti Origini, Algebra e Meccanica l’estensione indicativa è di 1500–2000 parole. Una media di circa trenta parole per periodo è un riferimento per la rilettura. La lunghezza del singolo periodo dipende dall’articolazione dell’argomento.

## Titoli e continuità del discorso

Il titolo identifica il concetto, il risultato o l’esperimento trattato. Per valutarne la precisione lo si legge nell’indice, dove manca il contesto dei capoversi precedenti. «Controlli di parità nei codici di Hamming» permette di ritrovare sia il procedimento sia la famiglia di codici alla quale si applica. Anche il titolo di un esercizio ne indica l’argomento, mentre la consegna specifica quale calcolo, dimostrazione o discussione si richieda.

All’inizio della lezione si richiama il risultato precedente da cui prende avvio il nuovo argomento. Nello sviluppo di ciascun capoverso conviene esplicitare il rapporto fra le premesse e la conclusione. Nel caso della porta Z, per esempio, la possibilità di osservarne l’effetto dipende dalla scelta della base di misura.

> La porta Z cambia il segno dell’ampiezza associata a $\ket{1}$. Poiché il modulo di ciascuna ampiezza rimane invariato, una misura nella base di calcolo dà le stesse probabilità di prima. Se però si applica H prima di misurare, le due componenti interferiscono e la variazione della fase relativa può modificare la distribuzione degli esiti.

Quando cambia un’ipotesi o si passa dalla derivazione di un risultato alla sua interpretazione, un nuovo periodo aiuta a distinguere i due passaggi. Nella rilettura si controllano gli antecedenti dei pronomi e si verifica che ciascun connettivo esprima il rapporto logico effettivo fra le proposizioni. Una formula va letta insieme alle parole che la precedono e la seguono, così da controllare la reggenza del verbo e la punteggiatura dell’intera frase.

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

La figura segue il passo in cui si introduce la struttura o il fenomeno che rappresenta. La didascalia identifica le grandezze, specifica le unità di misura e spiega le convenzioni adottate per gli assi, i colori e le scale. Se l’animazione confronta più casi, occorre indicare quale parametro varia e quali condizioni rimangono fisse.

Il testo di ciascun fotogramma formula un’osservazione comprensibile anche senza il disegno. I valori riportati derivano dal calcolo e il disegno ne rispetta le proporzioni. Se per ragioni di leggibilità una dimensione è convenzionale, la didascalia lo dichiara. Il significato dei colori rimane costante nell’intera figura e si accompagna a un altro elemento riconoscibile, come un’etichetta o un diverso tratteggio.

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
