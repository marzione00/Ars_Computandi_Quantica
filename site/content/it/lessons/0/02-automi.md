---
titolo: Automi, linguaggi e modelli di calcolo
obiettivo: Confrontare le classi di linguaggi che un automa riconosce al variare della memoria disponibile.
simbolo: automa
fonti: S. C. Kleene, Representation of Events in Nerve Nets and Finite Automata, 1956 | N. Chomsky, Three Models for the Description of Language, 1956 | M. O. Rabin, D. Scott, Finite Automata and Their Decision Problems, 1959
---
La memoria necessaria per risolvere un problema dipende anche da quante volte si può leggere l’ingresso. Per riconoscere i multipli di 3 scritti in notazione binaria basta scorrere le cifre da sinistra a destra e conservare, a ogni passo, il resto della divisione per 3 del numero letto fino a quel punto. I resti possibili sono soltanto tre. Per stabilire in una sola lettura se a una successione di zeri seguano altrettanti uni occorre invece tenere un conteggio che può crescere senza limite.

Il rapporto fra la memoria disponibile e i linguaggi che una macchina può riconoscere fu oggetto, negli anni Cinquanta, di due ricerche indipendenti. Noam Chomsky studiò le proprietà matematiche delle grammatiche, mentre Stephen Kleene sviluppò la teoria degli automi a partire dal modello di neurone proposto nel 1943 da Warren McCulloch e Walter Pitts.

## Problemi e linguaggi {#linguaggi}

Fissato un alfabeto $\Sigma$, si chiama parola ogni sequenza finita di simboli dell’alfabeto e si indica con $\Sigma^*$ l’insieme di tutte le parole, compresa quella vuota. Se si codificano come parole gli ingressi di un problema di decisione, quelli per cui la risposta è affermativa formano un **linguaggio** $L \subseteq \Sigma^*$. Decidere il problema equivale a stabilire, per ogni parola, se appartenga al linguaggio.

Sono linguaggi in questo senso l’insieme delle scritture binarie dei multipli di 3, quello delle espressioni con parentesi bilanciate e quello delle codifiche di coppie formate da un programma e da un ingresso su cui il programma termina.

## Gli automi finiti {#automi}

Un **automa finito** legge una parola da sinistra a destra e conserva nello stato corrente tutta l’informazione di cui dispone sui simboli già letti. Per descrivere un automa deterministico si assegnano un insieme finito $Q$ di stati e una funzione di transizione $\delta : Q \times \Sigma \to Q$, che determina lo stato successivo in base a quello corrente e al simbolo letto. Si specificano inoltre lo stato iniziale e gli stati accettanti, nei quali deve concludersi la lettura perché l’automa accetti la parola.

Aggiungendo una cifra $b$ a destra della scrittura binaria di un numero $m$ si ottiene il numero $2m + b$. Il resto della divisione per 3 si aggiorna quindi secondo la regola

$$r' = (2r + b) \bmod 3,$$

che dipende soltanto dal resto precedente e dalla cifra appena letta. Qualunque sia la lunghezza del numero, bastano dunque tre stati, uno per ciascun resto possibile. Lo stato 0, da cui ha inizio la lettura, è anche l’unico stato accettante.

```figura nome=automa
Durante la lettura di 10010 l’automa segue a ogni passo la freccia che reca la cifra letta. Il ritorno finale allo stato 0 indica che il numero rappresentato, 18, è divisibile per 3.
```

Si consideri ora il linguaggio delle parole formate da $k$ zeri seguiti da $k$ uni. Se un automa con $N$ stati legge $N + 1$ zeri consecutivi, almeno uno stato deve ripresentarsi, per esempio dopo la lettura di $i$ zeri e dopo quella di $j$ zeri, con $i \neq j$. Da quello stato la lettura del medesimo suffisso ha necessariamente lo stesso esito.

Si scelga come suffisso una sequenza di $i$ uni. Se l’automa accetta la parola formata da $i$ zeri seguiti da questo suffisso, deve accettare anche quella formata da $j$ zeri e $i$ uni. Poiché soltanto la prima appartiene al linguaggio, nessun automa finito può riconoscerlo.

## La gerarchia di Chomsky {#gerarchia}

Per riconoscere il linguaggio appena descritto basta dotare l’automa di una pila, una memoria dalla quale si può estrarre soltanto l’ultimo simbolo inserito. L’automa deposita un simbolo per ogni zero e, quando comincia a leggere gli uni, ne estrae uno per ogni cifra letta. Purché da quel momento non incontri altri zeri e riesca a compiere tutte le estrazioni, l’automa accetta la parola se e soltanto se alla fine della lettura la pila è vuota.

Nella gerarchia di Chomsky i linguaggi riconosciuti dagli automi finiti si chiamano regolari. Se si ammettono più transizioni possibili da una stessa configurazione, gli automi a pila riconoscono i linguaggi liberi dal contesto, fra i quali rientra quello delle parentesi bilanciate. Sotto la stessa ipotesi, le macchine che dispongono di un nastro di lunghezza proporzionale a quella dell’ingresso riconoscono i linguaggi dipendenti dal contesto. A un nastro illimitato corrisponde la classe dei linguaggi ricorsivamente enumerabili, riconosciuti dalle macchine di Turing.

```figura nome=linguaggi
Ciascun livello della figura comprende tutti i linguaggi del livello immediatamente superiore e ne contiene altri, come mostra il passaggio dall’automa finito all’automa a pila.
```

Una macchina di Turing che riconosce un linguaggio può proseguire il calcolo indefinitamente sulle parole che non vi appartengono, mentre per decidere il linguaggio deve arrestarsi su ogni parola. L’impiego di più nastri, di un nastro bidimensionale o di una memoria ad accesso diretto lascia invariate sia la classe dei linguaggi riconoscibili sia quella dei linguaggi decidibili. Nei modelli usuali una macchina con un solo nastro può simulare queste varianti con un aumento al più polinomiale del tempo di calcolo.

## Nondeterminismo e calcolo probabilistico {#nondeterminismo}

Nel 1959 Michael Rabin e Dana Scott studiarono gli automi finiti **non deterministici**, nei quali, a parità di stato e di simbolo letto, possono essere ammesse più transizioni. Anche in una macchina di Turing non deterministica il calcolo può seguire cammini diversi a partire da una data configurazione. La macchina accetta la parola se almeno un cammino conduce a uno stato accettante.

Una macchina deterministica può simulare il calcolo esplorando prima tutti i cammini di un passo, poi quelli di due passi e così via. In questo modo un cammino infinito non impedisce di trovarne uno che conduca all’accettazione. Il numero di cammini da esaminare può tuttavia crescere esponenzialmente con il numero di passi.

In una macchina **probabilistica** ogni transizione ha una probabilità assegnata. Se più cammini conducono alla stessa configurazione in un dato numero di passi, la probabilità di raggiungerla è la somma delle probabilità dei singoli cammini. La distribuzione sulle configurazioni si rappresenta con un vettore colonna $p$ di componenti non negative la cui somma è 1. Un passo del calcolo è descritto dalla matrice stocastica $S$, in cui ciascuna colonna riporta le probabilità di transizione a partire da una data configurazione. Il nuovo vettore è quindi dato da

$$p' = S\,p, \quad \sum_i S_{ij} = 1.$$

Nel calcolo quantistico a ogni cammino è associato un numero complesso, detto ampiezza. Per determinare la probabilità di osservare una configurazione si sommano dapprima le ampiezze dei cammini che vi conducono e si calcola poi il quadrato del modulo della somma. Due ampiezze opposte possono dunque annullarsi per interferenza. Fra una misura e l’altra il vettore delle ampiezze evolve per effetto di una matrice unitaria, che conserva la somma dei quadrati dei moduli.

Nel circuito seguente entrambi i qubit, inizialmente nello stato 0, sono sottoposti due volte alla porta H. Su `q[1]` le due applicazioni si susseguono senza misure intermedie e le ampiezze dei due cammini che conducono all’esito 1 si annullano. Su `q[0]` la misura fra le due applicazioni elimina la coerenza fra i cammini. Qualunque sia il primo esito, dopo la seconda porta H si ottiene 0 oppure 1 con uguale probabilità. Le due misure sono dunque indipendenti, come due lanci di una moneta equa.

```esempio vista=results
// Su uno dei due qubit si esegue una misura fra le due porte H.

// Entrambi i qubit partono dallo stato 0.
qubit[2] q;
// Il registro c conserva i due esiti finali.
bit[2] c;
// La prima porta H prepara una sovrapposizione.
h q[1];
// La seconda porta H riporta q[1] nello stato iniziale.
h q[1];
// Anche su q[0] la prima porta H prepara una sovrapposizione.
h q[0];
// La misura intermedia registra in c[0] il primo esito.
c[0] = measure q[0];
// Con la seconda porta H i due esiti tornano equiprobabili.
h q[0];
// La misura di q[1] dà sempre 0.
c[1] = measure q[1];
// Il risultato della misura finale sostituisce in c[0] quello della misura intermedia.
c[0] = measure q[0];
```
```uscita
00 1/2
01 1/2
```

Nella tabella compaiono soltanto gli esiti 00 e 01, ciascuno con probabilità 1/2. A destra si legge il risultato dell’ultima misura, che nel registro ha preso il posto di quello intermedio. A sinistra si legge sempre 0, poiché per ciascuno degli esiti 10 e 11 le ampiezze dei cammini si annullano a vicenda. L’esistenza di un cammino, sufficiente per l’accettazione in un automa non deterministico, non garantisce quindi che il corrispondente esito quantistico abbia probabilità positiva.

## Esercizio: Un automa per la parità {#parita}

Un automa a due stati riconosce le parole che contengono un numero dispari di cifre 1. Partendo dallo stato 0, cambia stato ogni volta che legge 1, lo conserva quando legge 0 e accetta la parola se termina nello stato 1. Si completi il circuito in cui il qubit `m` rappresenta lo stato dell’automa e le cifre del registro `a` si leggono da `a[2]` a `a[0]`.

```inizio
qubit[3] a;
qubit m;
// La prima porta aggiorna lo stato in base alla cifra più significativa.
cx a[2], m;
// Si aggiungano le porte per le due cifre rimanenti.

```
```soluzione confronta=trasformazione
qubit[3] a;
qubit m;
cx a[2], m;
// La seconda cifra cambia lo stato quando vale 1.
cx a[1], m;
// La terza cifra agisce nello stesso modo.
cx a[0], m;
```
```sbagliata
qubit[3] a;
qubit m;
cx a[2], m;
ccx a[1], a[0], m;
```
```suggerimento
La funzione di transizione $\delta(s, b) = s \oplus b$ si applica a ciascuna delle tre cifre, con lo stato aggiornato al passo precedente.
```
