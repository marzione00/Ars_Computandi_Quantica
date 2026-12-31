---
titolo: La ricerca senza struttura
obiettivo: Calcolare le ampiezze dopo l’oracolo e il diffusore e spiegare perché una sola interrogazione basta a individuare una soluzione fra quattro elementi.
simbolo: ago
slide: 61
fonti: L. K. Grover, A Fast Quantum Mechanical Algorithm for Database Search, 1996 | L. K. Grover, Quantum Mechanics Helps in Searching for a Needle in a Haystack, 1997 | Mermin, §§4.2, 4.5
---
Si cerchi, fra quattro elementi, l’unico che soddisfa una condizione assegnata. Se la verifica fallisce per i primi due, la terza prova è decisiva, poiché un ulteriore esito negativo identifica per esclusione il quarto elemento. In questo caso un circuito quantistico permette di individuare con certezza la soluzione con una sola interrogazione, qualunque sia la sua posizione.

Nella **ricerca senza struttura** un esito negativo esclude l’elemento esaminato senza fornire indicazioni sull’ordine in cui convenga esaminare gli altri. Nel 1996 Lov Grover, allora ai Bell Laboratories, mostrò che, se la soluzione è unica, la si può trovare con alta probabilità impiegando un numero di interrogazioni proporzionale alla radice quadrata della cardinalità dell’insieme.

## Costo medio e probabilità di successo nella ricerca classica {#problema}

Come nella lezione 4.1, si accede a una funzione $f$ mediante un oracolo che restituisce un bit per ciascuno degli $N$ elementi dell’insieme. Si chiamano **soluzioni** gli elementi per i quali il bit vale uno. Si consideri dapprima il caso di un’unica soluzione, con uguale probabilità per ciascuna posizione.

La probabilità di trovare la soluzione fra i primi $k$ elementi esaminati è $k/N$, qualunque sia l’ordine delle prove, perché a ogni esito negativo le posizioni ancora da esaminare restano equiprobabili. Se si prosegue fino alla prima risposta positiva, il numero medio di interrogazioni è la media $(N+1)/2$ degli indici di posizione.

Per le quattro possibili posizioni della soluzione nell’esempio iniziale occorrono rispettivamente 1, 2, 3 e 4 interrogazioni per ottenere una risposta positiva, in media 5/2. Se basta indicare la soluzione, dopo tre risposte negative si può omettere la quarta prova. I costi diventano allora 1, 2, 3 e 3, con una media di 9/4 interrogazioni.

Il conteggio esclude il lavoro necessario per costruire l’oracolo. Nella ricerca in un archivio, a cui si riferisce il titolo del lavoro di Grover, tale costo dipende da come sono rappresentati i dati. Da una formula booleana si può ricavare direttamente il circuito di verifica, come nella lezione 6.3. Se si dispone soltanto di una tabella di $N$ valori da incorporare nel circuito, la sola lettura dei dati richiede un lavoro proporzionale alla lunghezza della tabella.

## Oracolo di fase e riflessione rispetto alla media {#operazioni}

Nella sovrapposizione uniforme ciascun elemento ha ampiezza $1/\sqrt{N}$. Cambiando il segno dell’ampiezza della soluzione se ne conserva il modulo, per cui una misura nella base di calcolo darebbe ancora tutti gli esiti con la stessa probabilità.

Per sfruttare la differenza di segno si fanno interferire le ampiezze prima della misura. Il primo passo consiste nel preparare il bersaglio dell’oracolo nello stato $\ket{-}$, così che, per il ritorno di fase descritto nella lezione 3.1, l’interrogazione agisca sul registro d’ingresso secondo la regola

$$\ket{x} \mapsto (-1)^{f(x)} \ket{x}.$$

La seconda operazione, detta **diffusore**, è la stessa per ogni funzione $f$. Indicata con $\bar{a}$ la media aritmetica delle ampiezze dopo l’interrogazione, il diffusore riflette ciascuna ampiezza rispetto alla media secondo la legge

$$a_x \mapsto 2\bar{a} - a_x.$$

La (2) inverte il segno dello scarto di ciascuna ampiezza dalla media. La somma degli scarti rimane quindi nulla e la media si conserva.

Nella figura, le otto ampiezze iniziali valgono circa 0,354. Quando l’oracolo inverte il segno di quella di 101, la media scende a circa 0,265. La riflessione porta l’ampiezza di 101 da −0,354 a circa 0,884 e riduce ciascuna delle altre sette a circa 0,177. Elevando al quadrato il valore esatto dell’ampiezza di 101 si ottiene una probabilità di successo di 25/32.

```figura nome=media
Ogni colonna rappresenta l’ampiezza della stringa indicata alla base. La linea rossa segue la media delle otto ampiezze e si sposta soltanto quando interviene l’oracolo. Dopo la seconda iterazione le sette colonne rivolte verso il basso corrispondono alle ampiezze negative delle stringhe diverse da 101.
```

## Annullamento di tre ampiezze su quattro {#quattro}

Per $N = 4$ la riflessione annulla tutte le ampiezze tranne quella della soluzione. Le quattro ampiezze iniziali valgono 1/2 e l’oracolo porta a $-1/2$ la sola ampiezza della soluzione, per cui la media diventa

$$\bar{a} = \frac{1}{4}\left(3 \cdot \frac{1}{2} - \frac{1}{2}\right) = \frac{1}{4}.$$

Sostituendo la (3) nella (2) si ottiene $2 \cdot 1/4 - 1/2 = 0$ per ciascuno dei tre elementi esclusi e $2 \cdot 1/4 + 1/2 = 1$ per la soluzione. Nel primo circuito si cerca la stringa 11, che la porta CZ distingue dalle altre invertendo il segno dell’ampiezza quando entrambi i qubit valgono uno.

Nella scheda **Ampiezze**, al passo 12, subito prima della misura, la freccia di 11 ha lunghezza unitaria e punta verso sinistra. La differenza fra l’ampiezza −1 del simulatore e il valore +1 ricavato dalla (2) dipende dalle porte con cui si realizza il diffusore.

```esempio vista=amplitudes
// L’oracolo riconosce 11 fra le quattro stringhe di due bit.

// I due qubit di q rappresentano le cifre della stringa.
qubit[2] q;
// I bit di c conservano il risultato della misura.
bit[2] c;
// Le due H assegnano ampiezza 1/2 a ciascuna stringa.
h q;
// La prima CZ cambia il segno della sola ampiezza di 11.
cz q[1], q[0];
// Le due H portano la componente lungo lo stato uniforme nella direzione di 00.
h q;
// Le due X scambiano 00 con 11 e 01 con 10.
x q;
// La seconda CZ cambia il segno della componente che prima delle X corrispondeva a 00.
cz q[1], q[0];
// Le due X ripristinano l’ordine delle componenti.
x q;
// Tornando alla base di calcolo si ottiene ampiezza −1 per 11.
h q;
// La misura delle due cifre dà 11 con certezza.
c = measure q;
```
```uscita
11 1
```

## Riflessione rispetto allo stato uniforme e fase globale {#diffusore}

La proiezione dello stato sulla retta generata dal vettore uniforme $\ket{u}$ si ottiene moltiplicando questo vettore per il prodotto scalare $\braket{u}{\psi} = \sqrt{N}\,\bar{a}$. Nel prodotto scalare la media delle ampiezze è moltiplicata per la radice quadrata della cardinalità dell’insieme. Poiché ogni componente del vettore uniforme è il reciproco di questa radice, tutte le componenti della proiezione coincidono con la media. Raddoppiando la proiezione e sottraendo lo stato di partenza si ritrova la (2), a cui corrisponde l’operatore

$$D = 2\ket{u}\bra{u} - I,$$

che conserva la componente lungo $\ket{u}$ e inverte quella ortogonale. Una porta H su ciascun qubit scambia $\ket{u}$ con $\ket{0 \ldots 0}$. In questa base la riflessione deve quindi lasciare invariata l’ampiezza di $\ket{0 \ldots 0}$ e cambiare il segno di tutte le altre.

Nel circuito a due qubit le porte X che precedono e seguono la seconda CZ scambiano 00 con 11 e poi ripristinano l’ordine iniziale. La CZ cambia così il segno della sola componente che proveniva da $\ket{00}$. Tornando alla base di calcolo si ottiene $-D$, poiché per ogni componente il segno è opposto a quello prescritto dalla riflessione. Il fattore −1 comune a tutte le ampiezze costituisce una fase globale e lascia invariate le probabilità di misura.

Per cercare 01 si conserva il diffusore e si modifica l’oracolo inserendo una X su `q[1]` prima e dopo la prima CZ. La prima X inverte la cifra di sinistra e porta 01 in 11, la sola stringa su cui agisce la CZ. La seconda X ripristina la cifra, lasciando invertito il segno dell’ampiezza di 01.

```esempio vista=interference
// Il secondo circuito conserva il diffusore del primo e cerca la stringa 01.

// Il qubit q[1] rappresenta la cifra di sinistra e q[0] quella di destra.
qubit[2] q;
// Il registro c conserva le due cifre misurate.
bit[2] c;
// Le due H preparano la sovrapposizione uniforme.
h q;
// La prima X porta la stringa 01 in 11.
x q[1];
// La CZ cambia il segno della sola ampiezza di 11.
cz q[1], q[0];
// La seconda X riporta in 01 la componente che ha cambiato segno.
x q[1];
// Le due H trasformano lo stato uniforme in 00.
h q;
// Le due X portano in 11 la componente di 00.
x q;
// La CZ cambia il segno di questa componente.
cz q[1], q[0];
// Le due X annullano la permutazione delle stringhe.
x q;
// Le due H finali danno ampiezza −1 per 01 e zero per le altre stringhe.
h q;
// La misura dà 01 con certezza.
c = measure q;
```
```uscita
01 1
```

## Crescita iniziale della probabilità di successo {#classico}

Nella ricerca classica senza ripetizioni, ciascuna nuova prova accresce di $1/N$ la probabilità di ottenere almeno una risposta positiva. Dopo $k$ interrogazioni questa probabilità vale $k/N$. Se si ammette una scelta finale fra gli elementi rimasti, si ottiene la stessa probabilità di successo che si avrebbe con una prova in più, come nel confronto su 64 elementi della lezione 6.2.

Nella (2) il diffusore sottrae al doppio della media l’**ampiezza** della soluzione con il segno invertito dall’oracolo. Il risultato è quindi la somma dell’ampiezza prima dell’interrogazione e del doppio della media subito dopo l’interrogazione.

Finché la media rimane prossima al valore iniziale, gli incrementi sono pressoché costanti. Dopo $k$ iterazioni, se il loro contributo complessivo prevale sull’ampiezza iniziale, l’ampiezza della soluzione è circa $2k/\sqrt{N}$ e, per la regola di Born, la probabilità di successo è circa $4k^2/N$. Questa approssimazione vale per un numero di iterazioni ancora piccolo rispetto alla radice quadrata della cardinalità dell’insieme. La descrizione geometrica della lezione 6.2 consente di calcolare la probabilità anche oltre il primo massimo.

## Esercizio: Oracolo di fase per la stringa 10 {#casella_10}

Fra la preparazione e il diffusore si inserisca un oracolo di fase che inverta il segno della sola ampiezza di 10. Lasciando invariate le altre istruzioni, si verifichi che la misura dia 10 con certezza.

```inizio
qubit[2] q;
bit[2] c;
h q;
// Si inserisca qui l’oracolo per 10.

// Le cinque istruzioni successive realizzano il diffusore a meno di una fase globale.
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit[2] q;
bit[2] c;
h q;
// Le due X sulla cifra di destra fanno agire la CZ sulla componente di 10.
x q[0];
cz q[1], q[0];
x q[0];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[2] q;
bit[2] c;
h q;
z q[1];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```regola dopo=2
Si verifichi l’azione dell’oracolo su tutte e quattro le stringhe. Solo l’ampiezza di 10 deve cambiare segno, a parità di preparazione, diffusore e misura.
```
```suggerimento
La cifra che distingue 10 da 11 è quella di destra, rappresentata da `q[0]`. Si esamini l’effetto di due inversioni di questa cifra, una prima e una dopo la CZ.
```
