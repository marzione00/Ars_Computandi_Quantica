# Guida di stile

Le lezioni compongono un libro online di livello universitario, accompagnato da un laboratorio. Questa guida fissa il registro, l’impianto e le convenzioni; il formato dei file è descritto in [Scrivere le lezioni](scrivere-le-lezioni.md). Il modulo 4 ne è il campione.

## Registro

- La prosa è accademica e impersonale, con periodi articolati in subordinate e connettivi che rendono esplicito il rapporto di causa, condizione, concessione o conseguenza fra le proposizioni.
- Ogni affermazione è dimostrata, calcolata in un caso esplicito oppure attribuita a una fonte. Quando una dimostrazione viene omessa, il testo lo dichiara e rinvia al luogo in cui si trova.
- Un termine tecnico è definito prima di essere usato e conserva lo stesso nome in tutto il sito.
- Sono escluse le figure retoriche prive di funzione argomentativa: personificazioni, chiuse sentenziose, domande retoriche, serie ternarie a effetto, analogie che non vengano sviluppate e delimitate.
- Sono escluse le formule stereotipate, in particolare l’antitesi del tipo «non A, ma B» usata come ornamento, le frasi nominali, i periodi di poche parole posti in chiusura e i puntini di sospensione.
- Una lezione dei moduli comprende di norma da 700 a 1400 parole, esclusi formule, programmi ed esercizi; nelle parti Origini, Algebra e Meccanica da 1500 a 2000. La media attesa è di circa trenta parole per periodo; la misura serve come segnale e la decisione spetta alla rilettura.

## Titoli e continuità del discorso

Il titolo identifica il concetto, il risultato o l’esperimento che il lettore troverà nella sezione. Deve essere comprensibile anche nell’indice, dove manca il contesto del paragrafo precedente. Per esempio, «Controlli di parità nei codici di Hamming» indica il contenuto del confronto con l’informatica classica. Nelle consegne il titolo identifica l’argomento e il testo precisa quale calcolo, dimostrazione o discussione si richiede.

L’introduzione presenta il problema che motiva la trattazione. Una data o una notizia biografica è pertinente quando chiarisce quali dati fossero disponibili, da quali ipotesi muovesse l’autore o perché fossero possibili interpretazioni diverse.

Nella rilettura di un periodo si controlla a quale nome rimandi ciascun pronome e quale passaggio logico giustifichi il connettivo. Quando due frasi descrivono una condizione e la sua conseguenza, conviene esprimerne il legame nella sintassi. Se fra le due cambia l’ipotesi o interviene un nuovo risultato, il punto può rendere più evidente la distinzione. Per valutare la scorrevolezza di una dimostrazione si legge la frase per intero, includendo la formula che ne completa il senso.

## Impianto di una lezione

1. Il problema, la sua origine storica e il legame con le lezioni precedenti.
2. Le definizioni e la notazione.
3. Il costo o il limite dei procedimenti classici, con dimostrazione.
4. La derivazione del procedimento quantistico, con equazioni numerate.
5. Un caso calcolato per esteso e verificato con un programma.
6. Il corrispettivo nell’informatica teorica classica.
7. Il significato e i limiti del risultato, gli sviluppi successivi, gli esercizi.

Le formule isolate sono numerate automaticamente, nell’ordine in cui compaiono; il testo le richiama con il numero fra parentesi.

## Storia

- La storia espone la successione dei problemi e delle idee: quale questione fosse aperta, quale strumento la rese trattabile, quali conseguenze ne derivarono. Le notizie biografiche compaiono quando spiegano un passaggio.
- Date, titoli e attribuzioni provengono dalla fonte primaria o da una testimonianza diretta, indicata fra le fonti della lezione. Le ricostruzioni posteriori sono presentate come tali.
- Dove gli studiosi sono in disaccordo il testo espone le posizioni con i loro autori, e non ne adotta una senza dichiararlo.
- Si distingue l’anno di presentazione da quello di pubblicazione, quando la differenza è rilevante per la priorità.

## Confronto con la teoria classica

- Ogni procedimento quantistico è accompagnato dal miglior procedimento classico conosciuto e, quando esiste, dal limite inferiore dimostrato. I due termini del confronto usano lo stesso modello di costo.
- Si dichiara sempre la natura del vantaggio: dimostrato in un modello a interrogazioni, fondato su un’ipotesi di complessità, oppure osservato in un caso particolare.
- I concetti classici richiamati (macchina di Turing, circuito booleano, classe di complessità, riduzione, entropia di Shannon) rinviano alle lezioni che li definiscono.

## Figure

- Una figura mostra un meccanismo o una struttura che il testo ha già introdotto, e segue il punto in cui serve. La didascalia precisa come leggere le grandezze raffigurate e quali convenzioni regolano assi, colori e scale. Se l’animazione confronta più casi, indica quale parametro varia.
- Ogni momento ha una frase compiuta, che si comprende anche senza guardare il disegno.
- I valori mostrati sono calcolati, e le proporzioni sono quelle vere; quando sono convenzionali la didascalia lo dichiara.
- Un colore ha lo stesso significato in tutta la figura, e nessuna informazione è affidata al solo colore.

## Notazione

| Oggetto | Scrittura |
|---|---|
| Stringa di bit | $x = x_{n-1} \ldots x_0$, con la cifra più significativa a sinistra |
| XOR e prodotto scalare modulo 2 | $x \oplus y$ e $x \cdot y$ |
| Oracolo | $U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$ |
| Registro d’ingresso e bersaglio | `a` e `b`, come i registri A e B delle slide |
| Classi di complessità | carattere tondo: P, BPP, BQP, PSPACE |

## Commenti ai programmi

Un commento è una frase compiuta, con verbo e punto finale, che dice quale effetto ha l’istruzione nel procedimento. Un commento non continua in quello seguente.
