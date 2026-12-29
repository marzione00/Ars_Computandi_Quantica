---
titolo: Calcolabilità ed efficienza nella tesi di Church–Turing
obiettivo: Confrontare le due formulazioni della tesi di Church–Turing e distinguere un limite sul numero di interrogazioni da una stima del tempo di esecuzione.
simbolo: nastro
fonti: A. M. Turing, On Computable Numbers, 1936 | R. P. Feynman, Simulating Physics with Computers, 1982 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | F. Arute e altri, Quantum Supremacy Using a Programmable Superconducting Processor, 2019 | R. Raz, A. Tal, Oracle Separation of BQP and PH, 2019
---
La macchina universale di Turing della lezione 0.1 esegue le istruzioni di un’altra macchina a partire dalla descrizione che ne riceve sul nastro. In modo analogo, il simulatore del laboratorio legge la descrizione di un circuito quantistico e calcola le probabilità dei suoi esiti.

Per rappresentare lo stato dei quattro qubit del circuito che conclude la lezione bastano sedici ampiezze complesse. Con quaranta qubit lo stesso metodo richiederebbe oltre mille miliardi di ampiezze. La distinzione fra la possibilità di simulare un calcolo e le risorse necessarie per eseguirlo è alla base del confronto fra la tesi di Church–Turing della lezione 0.1 e la sua formulazione estesa, discussa nella lezione 4.1.

```figura nome=storia
Fra le sette date della cronologia, il 1936 e il 1985 corrispondono alle due nozioni di macchina universale discusse nel testo. La prima esegue le istruzioni di una macchina di Turing qualsiasi, la seconda estende la simulazione ai sistemi quantistici.
```

## Calcolabilità di una funzione e costo della simulazione {#tesi}

Secondo la **tesi di Church–Turing**, ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Per stabilire se un nuovo modello sia compatibile con la tesi occorre precisare come si ottengono le istruzioni del calcolo a partire dall’ingresso.

Nei modelli quantistici considerati in 4.1, un algoritmo classico genera la descrizione del circuito per ogni lunghezza dell’ingresso e gli elementi delle matrici delle porte si possono calcolare con precisione arbitraria. Per un registro di $n$ qubit, una macchina di Turing può quindi aggiornare, porta dopo porta, le $2^n$ ampiezze dello stato e approssimare la probabilità di accettazione.

Per i problemi di decisione in BQP, la probabilità di accettazione è al più 1/3 quando la risposta corretta è negativa e almeno 2/3 quando è positiva. Basta allora calcolarla con errore inferiore a 1/6 e confrontare il risultato con 1/2. Se una famiglia di circuiti generata in questo modo decidesse il problema dell’arresto, la simulazione fornirebbe il procedimento che la dimostrazione di 0.1 esclude.

Nella simulazione appena descritta, a parità di precisione, ogni qubit aggiunto raddoppia la memoria occupata dalle ampiezze. Il costo di questa particolare rappresentazione lascia aperta la possibilità di una simulazione più economica.

La **tesi di Church–Turing estesa**, nella formulazione di 4.1, richiede che una macchina di Turing probabilistica possa simulare ogni calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione. Se tutte le famiglie di circuiti che definiscono BQP fossero fisicamente realizzabili con un costo polinomiale, la tesi estesa implicherebbe l’inclusione di BQP in BPP. Per l’inclusione inversa, dimostrata in 4.1, le due classi coinciderebbero.

Nel 1982 Richard Feynman esaminò il costo della simulazione dei sistemi quantistici e propose di affidarla a un sistema soggetto alle stesse leggi fisiche. Tre anni dopo David Deutsch descrisse una macchina quantistica universale e propose di assumere come principio fisico la possibilità di simulare ogni sistema realizzabile con mezzi finiti. Per valutare l’efficienza di una simulazione occorre inoltre stabilire come cresca il tempo di calcolo al variare delle dimensioni del sistema e della precisione richiesta.

## Numero di interrogazioni, tempo di calcolo e probabilità di successo {#vantaggi}

Nell’algoritmo di Deutsch–Jozsa la scelta del criterio di successo modifica il confronto con i procedimenti classici. Se si esige la certezza della risposta, nel caso peggiore occorre leggere oltre metà della tabella della funzione per riconoscerla come costante. Se si ammette una probabilità di errore prefissata, basta estrarre un numero di ingressi indipendente dalla lunghezza della tabella, scegliendoli in modo uniforme e con reinserimento. Quando la funzione è bilanciata, dopo la prima lettura ogni nuova interrogazione dimezza la probabilità che tutti i valori osservati coincidano.

La tabella indica per ciascun confronto la grandezza a cui si riferisce il vantaggio. Nel gioco di Bell di 2.5, per esempio, il vincolo imposto ai giocatori riguarda la possibilità di comunicare dopo aver ricevuto gli ingressi.

| Caso | Vantaggio quantistico | Portata del risultato |
|---|---|---|
| Deutsch–Jozsa | esponenziale | numero di interrogazioni con risposta esatta |
| Bernstein–Vazirani | da $n$ a una | interrogazioni per determinare i coefficienti di una funzione lineare |
| Simon | esponenziale | numero di interrogazioni a errore limitato |
| Grover | quadratico e ottimale | interrogazioni per la ricerca senza struttura |
| Shor | superiore a ogni polinomio rispetto al miglior algoritmo classico conosciuto | congetturato |
| gioco di Bell (CHSH) | probabilità di vittoria da 3/4 a circa 0,854 | ingressi uniformi e indipendenti, senza comunicazione |

Contare le interrogazioni equivale ad assegnare costo unitario a ogni chiamata dell’oracolo, qualunque sia il circuito necessario a realizzarlo. Per passare al tempo di esecuzione occorre includere anche quel circuito e le operazioni che l’algoritmo compie fra due chiamate.

Un altro uso degli oracoli, introdotto in 4.1, consiste nel mettere la stessa operazione a disposizione di due modelli di calcolo e confrontare le classi di problemi che ne risultano. Nel lavoro diffuso nel 2018 e pubblicato nel 2019, Ran Raz e Avishay Tal costruirono un oracolo rispetto al quale BQP contiene problemi estranei alla gerarchia polinomiale, una successione di classi che comprende P e NP. La separazione ottenuta dipende dall’accesso a quell’oracolo.

Nella ricerca senza struttura il teorema di Bennett, Bernstein, Brassard e Vazirani fornisce un limite inferiore al numero di interrogazioni di qualunque algoritmo quantistico a errore limitato. Nel problema della soddisfacibilità di 0.4, invece, l’algoritmo ha accesso all’intera formula booleana e può sfruttarne la struttura. Il limite sulla ricerca lascia quindi aperta la questione dell’appartenenza dei problemi NP-completi a BQP.

## Campionamento di un circuito e confronto dei tempi di esecuzione {#esperimento}

Nell’esperimento del 2019 descritto da Frank Arute e collaboratori, i ricercatori di Google impiegarono circa 200 secondi per raccogliere un milione di esiti di uno stesso circuito generato casualmente sui 53 qubit attivi del processore Sycamore. Per ottenere un campione di qualità comparabile su un supercalcolatore classico, gli autori stimavano allora un tempo di circa diecimila anni.

Mentre i 200 secondi misurano la durata delle esecuzioni sul dispositivo, la stima dei diecimila anni dipende dagli algoritmi di simulazione presi in esame e può cambiare anche se il circuito e la precisione richiesta rimangono gli stessi. La tesi estesa riguarda invece l’andamento del costo lungo un’intera famiglia di circuiti di dimensioni crescenti.

Nel programma seguente il primo strato di porte H assegna la stessa probabilità, 1/16, a ciascuno dei sedici esiti di un registro di quattro qubit. Le porte intermedie modificano soltanto le fasi delle ampiezze. Le differenze di fase incidono sulle probabilità di lettura quando l’ultimo strato di H combina le ampiezze con segni diversi per ciascun esito.

```esempio vista=results
// Il circuito viene eseguito più volte con le stesse porte.

// I quattro qubit partono dallo stato 0000.
qubit[4] q;
// Il registro classico conserva le quattro cifre di ogni esito.
bit[4] c;
// Dopo le quattro H ciascuna delle sedici ampiezze vale 1/4.
h q;
// La fase della componente 11 della prima coppia aumenta di un quarto di giro.
cp(pi/2) q[3], q[2];
// La stessa rotazione di fase riguarda la seconda coppia.
cp(pi/2) q[1], q[0];
// Ogni T aggiunge un ottavo di giro quando il qubit corrispondente vale uno.
t q[{3, 1}];
// CZ cambia il segno delle ampiezze per cui entrambi i bit centrali valgono uno.
cz q[2], q[1];
// Le H trasformano le differenze di fase in differenze di probabilità.
h q;
// Ogni misura del registro restituisce una sola delle sedici stringhe.
c = measure q;
```

Nella scheda **Risultati** gli esiti 0000 e 1000 hanno la stessa probabilità, circa il 15,36%, anche quando nell’ultima colonna compaiono conteggi diversi. Selezionando cento ripetizioni e premendo più volte **Ripeti il campione**, si osserva come variano le frequenze da un campione all’altro. Se invece si elimina soltanto l’ultima istruzione `h q;` e si esegue di nuovo il programma, la probabilità di ciascun esito torna a 1/16, pari al 6,25%.

## Dalla simulazione di un circuito alla stima di una grandezza fisica {#aperto}

Le inclusioni fra P, BPP, BQP e PSPACE dimostrate in 4.1 lasciano aperta la possibilità che esista un problema di decisione appartenente a BQP ed estraneo a BPP. Dimostrarne l’esistenza comporterebbe anche la separazione fra P e PSPACE, poiché l’uguaglianza fra le due classi estreme della catena implicherebbe quella di tutte le classi intermedie.

Per valutare il beneficio di una simulazione quantistica in un caso concreto si può riprendere il problema da cui muoveva Feynman. Se, per esempio, interessa l’energia di una molecola, il confronto fra i metodi di calcolo ha senso una volta fissato l’errore che si è disposti ad accettare sulla stima dell’energia. Nel costo del procedimento quantistico rientrano allora, oltre alle porte che simulano l’evoluzione, la preparazione dello stato e le misure necessarie per raggiungere la precisione richiesta.

Il tempo di esecuzione dipende infine dal dispositivo su cui si realizza il circuito. Come si è visto in 7.5, la protezione di un qubit logico richiede un numero di qubit fisici che cresce con la distanza del codice. Già nel caso ideale, senza errori, due circuiti che preparano lo stesso stato con lo stesso numero di porte possono richiedere tempi diversi, a seconda di quante porte si possono eseguire in parallelo.

## Esercizio: Profondità minima per preparare uno stato GHZ su quattro qubit {#ghz}

A partire da quattro qubit nello stato zero, si prepari lo stato $(\ket{0000} + \ket{1111})/\sqrt{2}$ con una porta H e tre CNOT. Si supponga che le porte abbiano tutte la stessa durata e che si possa collegare direttamente qualunque coppia di qubit. Si dispongano le quattro porte in tre strati, assegnando a ciascun qubit al più un’operazione per strato, e si giustifichi perché due strati sarebbero insufficienti.

```inizio
qubit[4] q;
// Si scelga il qubit su cui agisce la porta H.

```
```soluzione confronta=stato
qubit[4] q;
// La H prepara la sovrapposizione sul qubit q[3].
h q[3];
// Dopo la prima CNOT le cifre q[3] e q[1] coincidono in entrambi i termini.
cx q[3], q[1];
// Le due CNOT agiscono in parallelo perché le coppie sono disgiunte.
cx q[3], q[2];
cx q[1], q[0];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[3], q[1];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[2], q[1];
cx q[1], q[0];
```
```regola porte="h cx" numero=4 profondita=3
Si usino una H e tre CNOT in tre strati. Due porte che agiscono sullo stesso qubit richiedono strati distinti.
```
```suggerimento
La prima H produce due termini che differiscono in una sola cifra. Una CNOT può estendere la differenza a un’altra cifra se il controllo assume valori diversi nei due termini. Dopo il secondo strato le cifre diverse sono quindi al più due. Si scelgano entrambe come controlli nello strato successivo.
```
