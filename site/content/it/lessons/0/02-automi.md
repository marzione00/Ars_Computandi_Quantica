---
titolo: Automi, linguaggi e modelli di calcolo
obiettivo: Ordinare le macchine secondo la memoria di cui dispongono e confrontarne la potenza.
simbolo: automa
fonti: S. C. Kleene, Representation of Events in Nerve Nets and Finite Automata, 1956 | N. Chomsky, Three Models for the Description of Language, 1956 | M. O. Rabin, D. Scott, Finite Automata and Their Decision Problems, 1959
---
La macchina di Turing descrive tutto ciò che è calcolabile, e per questa ragione è uno strumento poco adatto a distinguere i problemi semplici da quelli complessi. Negli anni Cinquanta, mentre i calcolatori elettronici entravano in uso, l’attenzione si rivolse a macchine più deboli, nate da interessi lontani fra loro: il modello dei neuroni proposto da Warren McCulloch e Walter Pitts nel 1943, che Stephen Kleene tradusse nella teoria degli automi, e lo studio matematico delle lingue intrapreso da Noam Chomsky. Le due linee di ricerca condussero a una classificazione comune, nella quale a ogni tipo di grammatica corrisponde un tipo di macchina, caratterizzato dalla memoria di cui dispone.

## Problemi e linguaggi {#linguaggi}

Il confronto fra macchine diverse si svolge su problemi la cui risposta sia affermativa o negativa. Fissato un alfabeto $\Sigma$, si indica con $\Sigma^*$ l’insieme delle parole finite che se ne possono formare; un problema di decisione si identifica allora con il **linguaggio** $L \subseteq \Sigma^*$ delle parole per le quali la risposta è affermativa, e risolverlo significa riconoscere se una parola assegnata vi appartenga. I multipli di 3 scritti in base due, le espressioni con parentesi bilanciate e i programmi che terminano sono, in questo senso, tre linguaggi.

## Gli automi finiti {#automi}

La macchina più semplice è priva di nastro ausiliario: legge la parola da sinistra a destra, un simbolo alla volta, e conserva come unica memoria lo stato in cui si trova. Un **automa finito** è determinato da un insieme finito $Q$ di stati, da una funzione di transizione $\delta : Q \times \Sigma \to Q$, da uno stato iniziale e da un insieme di stati accettanti; la parola appartiene al linguaggio se la lettura si conclude in uno di questi ultimi.

Ne è un esempio il riconoscimento dei multipli di 3, che si fonda su una proprietà della scrittura binaria: aggiungere una cifra $b$ in fondo a un numero $m$ lo trasforma in $2m + b$, e il resto della divisione per 3 si aggiorna secondo la regola

$$r' = (2r + b) \bmod 3,$$

che dipende soltanto dal resto precedente e dalla cifra letta. Tre stati, uno per ogni resto, sono dunque sufficienti per numeri di lunghezza qualsiasi.

```figura nome=automa
L’automa che calcola il resto della divisione per 3. La freccia percorsa a ogni passo è determinata dallo stato e dalla cifra letta.
```

Dalla limitatezza della memoria segue che alcuni linguaggi, anche di struttura elementare, sono inaccessibili a ogni automa finito. Ne fornisce la dimostrazione il linguaggio delle parole formate da $k$ zeri seguiti da $k$ uni. Un automa con $N$ stati che legga $N + 1$ zeri attraversa due volte lo stesso stato, dopo averne letti $i$ e dopo averne letti $j$, con $i \neq j$; da quel momento si comporta nello stesso modo nei due casi, e se accetta la parola con $i$ zeri e $i$ uni accetta necessariamente anche quella con $j$ zeri e $i$ uni, che non appartiene al linguaggio. Nessun automa finito può quindi riconoscerlo, perché per farlo dovrebbe contare senza limite.

## La gerarchia di Chomsky {#gerarchia}

L’aggiunta di memoria amplia progressivamente la classe dei linguaggi riconosciuti. Una pila, dalla quale si può leggere soltanto l’ultimo simbolo depositato, consente di trattare i linguaggi liberi dal contesto, che descrivono la struttura annidata delle espressioni aritmetiche e dei programmi; un nastro di lunghezza proporzionale all’ingresso conduce ai linguaggi dipendenti dal contesto, e un nastro illimitato alla macchina di Turing. Le inclusioni fra i quattro livelli sono tutte proprie.

```figura nome=linguaggi
I quattro livelli della gerarchia di Chomsky, con il tipo di memoria che ciascuno richiede.
```

Al di sopra della macchina di Turing la gerarchia si arresta, perché gli arricchimenti proposti non estendono la classe delle funzioni calcolabili: più nastri, un nastro bidimensionale o una memoria ad accesso diretto, come quella dei calcolatori reali, definiscono modelli che si simulano a vicenda con un aumento polinomiale del tempo.

## Scelta e caso {#nondeterminismo}

Due estensioni della macchina di Turing preparano il confronto con il calcolo quantistico. La prima ha origine in un lavoro del 1959, nel quale Michael Rabin e Dana Scott definirono gli automi finiti **non deterministici**; trasferita alla macchina di Turing, essa ammette che una stessa configurazione abbia più successori, e stabilisce che una parola è accettata quando almeno uno dei cammini possibili conduce all’accettazione. Una macchina deterministica può simulare quella così estesa esaminando i cammini uno dopo l’altro, ma il loro numero cresce in generale in modo esponenziale con la lunghezza del calcolo.

Una macchina **probabilistica** ammette anch’essa più successori, a ciascuno dei quali è però assegnata una probabilità. La distribuzione delle configurazioni è un vettore $p$ di numeri non negativi con somma 1, e un passo del calcolo lo trasforma mediante una matrice $S$ le cui colonne hanno somma 1:

$$p' = S\,p, \quad \sum_i S_{ij} = 1.$$

Una macchina quantistica sostituisce al vettore delle probabilità un vettore di numeri complessi e alla matrice stocastica una matrice unitaria, che conserva la somma dei quadrati dei moduli. Le tre nozioni differiscono quindi nel modo in cui si combinano i contributi dei cammini che conducono alla stessa configurazione: nella macchina non deterministica è sufficiente che ne esista uno, in quella probabilistica i contributi si sommano senza potersi elidere, in quella quantistica possono interferire.

Il programma seguente mette a confronto le ultime due. La porta H applicata a `q[1]` due volte di seguito riporta il qubit allo stato iniziale, perché i due cammini che conducono a 1 hanno segni opposti; la misura inserita fra le due applicazioni su `q[0]` trasforma le ampiezze in probabilità, e il risultato è quello di una moneta lanciata due volte.

```esempio vista=results
// Confronta due porte H consecutive con due lanci di una moneta.

// q[1] segue le regole quantistiche, q[0] viene letto a metà del calcolo.
qubit[2] q;
// I due bit conservano i risultati.
bit[2] c;
// Esegue il primo passo della macchina quantistica.
h q[1];
// Esegue il secondo passo, nel quale i cammini interferiscono.
h q[1];
// Esegue il primo lancio della moneta.
h q[0];
// La lettura del primo lancio elimina la sovrapposizione.
c[0] = measure q[0];
// Esegue il secondo lancio.
h q[0];
// Legge il risultato della macchina quantistica, che è sempre 0.
c[1] = measure q[1];
// Legge il secondo lancio, che dà 0 e 1 con uguale probabilità.
c[0] = measure q[0];
```
```uscita
00 1/2
01 1/2
```

L’opinione diffusa secondo la quale un calcolatore quantistico esaminerebbe tutte le possibilità e sceglierebbe quella giusta confonde la terza nozione con la prima.

## Esercizio: Un automa per la parità {#parita}

Un automa con due stati accetta le parole che contengono un numero dispari di 1: lo stato cambia quando la cifra letta è 1 e rimane invariato quando è 0. Si completi il circuito, nel quale il qubit `m` rappresenta lo stato e il registro `a` la parola, letta da `a[2]` ad `a[0]`.

```inizio
qubit[3] a;
qubit m;
// La lettura della prima cifra.
cx a[2], m;
// La lettura delle altre due.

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
La funzione di transizione è $\delta(s, b) = s \oplus b$, e la stessa regola vale a ogni lettura.
```
