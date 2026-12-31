---
titolo: Geometria e limiti della ricerca quantistica
obiettivo: Ricavare la probabilità di successo dall’angolo di rotazione e dimostrare un limite inferiore al numero di interrogazioni per la ricerca senza struttura.
simbolo: rotazione
slide: 123
fonti: M. Boyer, G. Brassard, P. Høyer, A. Tapp, Tight Bounds on Quantum Searching, 1998 | C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, Strengths and Weaknesses of Quantum Computing, 1997 | C. Zalka, Grover’s Quantum Searching Algorithm Is Optimal, 1999 | Mermin, §§4.2, 4.4
---
Nella ricerca della stringa 101 fra le otto della lezione 6.1, la probabilità di successo sale dal 78,1% dopo la prima iterazione al 94,5% dopo la seconda, per poi scendere al 33,0% dopo la terza. Rappresentando ciascuna iterazione come una rotazione in un piano si può determinare quando convenga arrestare la ricerca, qualunque sia il numero di qubit del registro.

La relazione fra la probabilità di successo e il numero di iterazioni fu ricavata nel 1996 da Michel Boyer, Gilles Brassard, Peter Høyer e Alain Tapp. Nel lavoro pubblicato nel 1998 gli autori trattano anche il caso in cui si ignori il numero delle soluzioni.

## Composizione delle due riflessioni nel piano della ricerca {#piano}

Sia $M$ il numero delle soluzioni fra gli $N$ elementi dell’insieme. Se almeno un elemento soddisfa la condizione e almeno uno ne è escluso, si possono formare la sovrapposizione uniforme $\ket{B}$ delle soluzioni e quella $\ket{A}$ degli elementi rimanenti. I due vettori normalizzati sono ortogonali, poiché nessuna stringa compare in entrambe le sovrapposizioni.

Nel piano che ha per versori A sull’asse orizzontale e B su quello verticale, il quadrato della componente verticale dello stato dà la probabilità di leggere una soluzione. Per lo stato uniforme questa probabilità coincide con la frazione di soluzioni nell’insieme. Poiché entrambe le componenti sono positive, misurando l’angolo dal semiasse orizzontale positivo si ha

$$\ket{u} = \cos\theta \ket{A} + \sin\theta \ket{B}, \quad \sin\theta = \sqrt{\frac{M}{N}}.$$

L’oracolo inverte il segno della componente lungo $\ket{B}$, riflettendo il vettore rispetto alla retta generata da $\ket{A}$. Il diffusore lo riflette poi rispetto alla retta generata da $\ket{u}$. Entrambe le riflessioni lasciano invariato il piano e la loro composizione equivale a una rotazione di $2\theta$ in senso antiorario.

Per ricavare l’angolo di rotazione si consideri l’inclinazione del vettore all’inizio di una qualunque iterazione. L’oracolo ne cambia il segno e il diffusore sottrae il valore così ottenuto al doppio dell’inclinazione del proprio asse. A ogni iterazione l’angolo cresce dunque della stessa quantità, anche quando il vettore ha oltrepassato la direzione di $\ket{B}$. Dopo $k$ iterazioni l’angolo misurato da $\ket{A}$ vale $(2k+1)\theta$ e il quadrato della componente verticale dà la probabilità di successo

$$P_k = \sin^2\left((2k+1)\,\theta\right).$$

```figura nome=rotazione
Gli assi orizzontale e verticale corrispondono rispettivamente ad A e B. Per una soluzione fra otto elementi, l’oracolo porta la freccia da 20,7° a −20,7° e il diffusore la riflette rispetto alla retta azzurra, portandola a 62,1°. Alla seconda iterazione la freccia passa per −62,1° e raggiunge 103,5°. Lo scarto dalla verticale si riduce così da 27,9° a 13,5°.
```

## Numero di iterazioni in prossimità del primo massimo {#iterazioni}

Se si tratta il numero di iterazioni come una variabile continua, la (2) raggiunge il primo massimo quando $(2k+1)\theta$ vale 90°. Per scegliere il numero di iterazioni si arrotonda all’intero più vicino la soluzione di questa equazione, riportata a sinistra nella (3). Quando le soluzioni sono rare, l’angolo in radianti è piccolo e si può porre $\theta \approx \sqrt{M/N}$. Se si trascura anche la correzione di mezza iterazione si ottiene la stima a destra

$$\frac{\pi}{4\theta} - \frac{1}{2} \approx \frac{\pi}{4}\sqrt{\frac{N}{M}}.$$

L’arrotondamento introduce un errore al più pari a mezza iterazione, ossia uno scarto angolare da 90° non superiore a $\theta$. La probabilità di errore, pari al quadrato del seno di tale scarto, è quindi al più $\sin^2\theta = M/N$. Se metà degli elementi sono soluzioni, gli angoli prima e dopo la prima iterazione sono 45° e 135°. In entrambi i casi lo scarto è di 45° e la probabilità di errore raggiunge il limite di un mezzo.

Nella ricerca di 101 fra otto stringhe si ha $\sin\theta = 1/\sqrt{8}$, da cui $\theta \approx 20{,}7°$. Il primo massimo corrisponde a circa 1,67 iterazioni e l’intero più vicino è due. Per confrontare i valori della (2) riportati nella tabella con le probabilità del simulatore, si esegua il programma variando da 1 a 3 l’estremo superiore dell’intervallo `[1:2]`.

```esempio vista=results
// Il circuito esegue due iterazioni per cercare 101 fra otto stringhe.

// I tre qubit di q rappresentano le cifre della stringa.
qubit[3] q;
// Il registro c conserva la stringa misurata.
bit[3] c;
// L’oracolo cambia il segno della sola ampiezza di 101.
gate oracolo a, b, d {
  // Invertendo la cifra centrale si porta 101 in 111.
  x b;
  // La Z con due controlli cambia il segno dell’ampiezza di 111.
  ctrl(2) @ z a, b, d;
  // La seconda X ripristina la cifra centrale.
  x b;
}
// Come in 6.1, il circuito realizza il diffusore a meno di un segno globale.
gate diffusore a, b, d {
  // Le tre H portano la direzione dello stato uniforme in quella di 000.
  h a; h b; h d;
  // Le tre X scambiano ciascuna stringa con il suo complemento.
  x a; x b; x d;
  // La Z con due controlli cambia il segno della componente che proveniva da 000.
  ctrl(2) @ z a, b, d;
  // Le tre X annullano lo scambio delle stringhe.
  x a; x b; x d;
  // Le tre H riportano il registro nella base di partenza.
  h a; h b; h d;
}
// Le tre H iniziali assegnano la stessa ampiezza alle otto stringhe.
h q;
// Il limite superiore del ciclo indica il numero di interrogazioni.
for int k in [1:2] {
  // L’oracolo riflette il vettore rispetto all’asse orizzontale della figura.
  oracolo q[2], q[1], q[0];
  // Il diffusore completa la rotazione a meno di una fase globale.
  diffusore q[2], q[1], q[0];
}
// Dopo due iterazioni si legge 101 con probabilità 121/128.
c = measure q;
```
```uscita
000 1/128
001 1/128
010 1/128
011 1/128
100 1/128
101 121/128
110 1/128
111 1/128
```

| Iterazioni | Angolo | Probabilità di successo |
|---|---|---|
| 0 | 20,7° | 12,5% |
| 1 | 62,1° | 78,1% |
| 2 | 103,5° | 94,5% |
| 3 | 144,9° | 33,0% |

Se il numero $M$ delle soluzioni è ignoto, dalla (1) non si può ricavare l’angolo iniziale. Boyer e i suoi collaboratori proposero di scegliere a caso il numero di iterazioni entro un intervallo assegnato e di verificare la stringa ottenuta con la misura. Dopo ogni insuccesso si riparte dallo stato uniforme e si amplia gradualmente l’intervallo di scelta. In presenza di almeno una soluzione, il numero atteso di interrogazioni è dell’ordine di $\sqrt{N/M}$.

Nel confronto con la ricerca classica si assegna ai due procedimenti lo stesso numero di interrogazioni e si chiede a entrambi di indicare una soluzione. Se la soluzione è unica fra 64 elementi, tre prove classiche distinte la individuano con probabilità 3/64. Con probabilità 61/64 le tre prove falliscono e la scelta fra gli elementi rimasti ha probabilità di successo 1/61. Il contributo di quest’ultimo caso è dunque 1/64 e porta il totale a 4/64, ossia al 6,25%. Con tre interrogazioni la (2) dà circa il 59,1%.

```figura nome=tentativi
Le colonne azzurre sul fondo rappresentano la probabilità di successo di Grover per una soluzione fra 64 elementi. Dopo sei interrogazioni si raggiunge il primo massimo, circa il 99,7%. Le colonne color ambra in primo piano includono la scelta finale della ricerca classica. Alla sesta interrogazione la probabilità è 7/64 e alla dodicesima raggiunge 13/64, quando per Grover è ormai prossima a zero.
```

## Limite inferiore al costo della ricerca di un’unica soluzione {#limite}

Per la ricerca di un’unica soluzione, l’algoritmo di Grover è ottimale nell’ordine di grandezza del numero di interrogazioni richieste nel modello della lezione 4.1. La dimostrazione di Charles Bennett, Ethan Bernstein, Gilles Brassard e Umesh Vazirani confronta due esecuzioni dello stesso circuito e stima la distanza fra gli stati finali al variare dell’oracolo.

Nell’esecuzione di riferimento l’oracolo risponde sempre zero e il circuito compie $T$ interrogazioni. Subito prima della $t$-esima interrogazione, si proietti lo stato sul sottospazio in cui il registro d’ingresso contiene $y$. La norma $\alpha_{y,t}$ della proiezione tiene conto di tutti i possibili valori dei registri di lavoro.

Nella seconda esecuzione l’oracolo riconosce come unica soluzione $y$. Fra due interrogazioni il circuito applica a entrambi gli stati le stesse operazioni unitarie, che ne conservano la distanza. Per stimare di quanto possa aumentare la distanza a ogni interrogazione si consideri lo stato intermedio che si otterrebbe applicando il secondo oracolo allo stato di riferimento.

La distanza fra questo stato intermedio e quello della seconda esecuzione è uguale alla distanza prima dell’interrogazione. Per la disuguaglianza triangolare, l’incremento è quindi al più la distanza fra i risultati dei due oracoli applicati allo stesso stato di riferimento. Sommando sulle interrogazioni si ottiene per la distanza finale il limite superiore

$$2 \sum_{t=1}^{T} \alpha_{y,t},$$

poiché i due oracoli coincidono fuori dal sottospazio di ingresso $y$ e, su tale sottospazio, ciascuno conserva la norma della proiezione. La distanza fra le due immagini è quindi al più il doppio di questa norma.

Se il circuito distingue i due casi con probabilità di successo almeno pari a 2/3 in ciascuno, la probabilità che segnali l’esistenza di una soluzione è al più 1/3 nell’esecuzione di riferimento e almeno 2/3 nella seconda. La differenza fra le probabilità di uno stesso evento non supera la distanza in norma fra i vettori di stato. Per ogni scelta di $y$ la distanza fra i due stati finali è quindi almeno 1/3.

Un circuito che individua l’unica soluzione con probabilità almeno 2/3 permette anche di decidere se una soluzione esista. Basta verificare con un’ulteriore interrogazione il candidato proposto, poiché in assenza di soluzioni la verifica dà sempre esito negativo.

Poiché il quadrato della distanza è almeno 1/9, si può assumere questo valore come costante nella (5). Per ottenere il limite superiore si eleva al quadrato la (4) e si applica la disuguaglianza di Cauchy–Schwarz alla somma sulle interrogazioni. Sommando su tutti gli ingressi e usando a ogni passo la condizione di normalizzazione $\sum_y \alpha_{y,t}^2 = 1$ si ricava

$$N \cdot \text{costante} \leq \sum_y 4\, T \sum_{t=1}^{T} \alpha_{y,t}^2 = 4\, T^2,$$

da cui segue che $T$ è almeno dell’ordine di $\sqrt{N}$. L’interrogazione aggiunta per verificare il candidato lascia invariato quest’ordine di grandezza.

Nel 1999 Christof Zalka determinò la costante ottimale per la ricerca con un’unica soluzione ed esaminò il caso di $K$ interrogazioni simultanee. Dividendo l’insieme in parti uguali e svolgendo una ricerca per parte si riduce il numero di turni di un fattore dell’ordine di $\sqrt{K}$. Zalka dimostrò che questa riduzione è ottimale in ordine di grandezza. Nella ricerca classica la stessa suddivisione riduce il numero di turni di un fattore dell’ordine di $K$.

## Ricerca di un certificato e accesso alla formula {#classico}

Per la definizione di NP della lezione 0.4, un certificato permette di verificare in tempo polinomiale una risposta affermativa. Se il certificato ha lunghezza n in bit, una ricerca esaustiva esamina nel caso peggiore $2^n$ stringhe. Se si ha accesso soltanto all’oracolo di verifica e si ammette una probabilità di errore limitata, la ricerca quantistica richiede nel caso peggiore un numero di interrogazioni dell’ordine di $2^{n/2}$, ancora esponenziale nella lunghezza del certificato.

Bennett e i suoi collaboratori dimostrarono inoltre che esiste un oracolo rispetto al quale NP non è contenuta in BQP. La portata di questo risultato dipende, come nella lezione 4.1, dalle informazioni accessibili all’algoritmo. Un algoritmo che riceva una formula booleana può esaminare la disposizione delle variabili e dei connettivi, mentre l’oracolo di verifica restituisce soltanto il valore di verità della formula sull’assegnazione proposta.

La struttura della formula permette talvolta a un algoritmo classico di escludere intere famiglie di assegnazioni. Per valutare il vantaggio della ricerca quantistica occorre tenere conto della conseguente riduzione del costo della ricerca classica. Anche il circuito quantistico può sfruttare la struttura della formula, assegnando alle soluzioni una probabilità iniziale più alta di quella uniforme. La lezione 6.3 estende a questo caso il procedimento di amplificazione.

## Esercizio: Diffusore a tre qubit per due soluzioni fra otto {#due_su_otto}

L’oracolo riconosce 001 e 101, due stringhe su otto. Poiché $\sin\theta = 1/2$, l’angolo iniziale è di 30° e una sola iterazione porta il vettore sull’asse delle soluzioni. Si completi il circuito inserendo il diffusore a tre qubit fra l’oracolo e la misura, in modo che ciascuna delle due stringhe abbia probabilità 1/2.

```inizio
qubit[3] q;
bit[3] c;
h q;
// La cifra di sinistra può valere 0 o 1, le altre due devono formare 01.
x q[1];
cz q[1], q[0];
x q[1];
// Si inserisca qui la riflessione rispetto allo stato uniforme dei tre qubit.

c = measure q;
```
```soluzione confronta=uscita
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
// Fra le due serie di porte H cambia segno la sola componente di 000.
h q;
x q;
ctrl(2) @ z q[2], q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
h q;
ctrl(2) @ z q[2], q[1], q[0];
h q;
c = measure q;
```
```regola dopo=6
Si lascino invariate la preparazione, l’interrogazione e la misura. Il blocco inserito deve realizzare su ogni ingresso la riflessione rispetto allo stato uniforme, a meno di una fase globale.
```
```suggerimento
Invertendo i tre qubit prima e dopo una porta Z con due controlli si cambia il segno della sola componente di 000. Per ricavare il diffusore si individui il cambiamento di base che scambia 000 con lo stato uniforme.
```
