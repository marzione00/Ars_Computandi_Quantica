---
titolo: Autovalori e osservabili
obiettivo: Determinare gli esiti possibili di una misura proiettiva, le rispettive probabilità e lo stato successivo alla misura.
simbolo: magnete
fonti: W. Gerlach, O. Stern, Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld, 1922 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Haroche, Raimond, §2.1
---
Nel 1922 Otto Stern e Walther Gerlach fecero passare un fascio di atomi d’argento attraverso un campo magnetico disomogeneo. La deviazione di ciascun atomo dipendeva dalla componente del suo momento magnetico lungo la direzione del gradiente del campo. Nell’ipotesi classica di orientazioni equiprobabili, le deviazioni avrebbero coperto un intervallo continuo, mentre sullo schermo si osservarono due tracce distinte.

L’interpretazione odierna del risultato si fonda sulla teoria dello spin dell’elettrone. Lo spin fu introdotto nel 1925 e descritto nel 1927 da Wolfgang Pauli mediante matrici a due righe e due colonne. In M.10 si è studiata l’evoluzione dello spin in un campo magnetico. Per prevedere gli esiti di una misura lungo una direzione assegnata occorre ora ricavare dalla matrice corrispondente i due valori possibili della componente dello spin e gli stati in cui ciascun valore si osserva con certezza.

## Autovettori e autovalori {#autovalori}

Un vettore non nullo $\ket{a}$ si dice **autovettore** di un operatore $A$ se esiste un numero $a$, detto **autovalore**, per il quale vale l’uguaglianza

$$A\ket{a} = a\ket{a}.$$

Portando al primo membro il termine di destra si ottiene un sistema omogeneo che ammette soluzioni non nulle se e solo se $\det(A - aI) = 0$. Per la matrice X l’equazione caratteristica è $a^2 - 1 = 0$, da cui $a = \pm 1$. Sostituendo ciascuna radice nella (1) e normalizzando le soluzioni si trovano, a meno di una fase globale, gli autovettori $\ket{+}$ per $+1$ e $\ket{-}$ per $-1$. La matrice Z ha gli stessi autovalori, ai quali corrispondono rispettivamente $\ket{0}$ e $\ket{1}$.

## Operatori hermitiani e scomposizione spettrale {#hermitiani}

In dimensione finita una grandezza fisica misurabile, detta **osservabile**, si rappresenta mediante un operatore hermitiano, ossia uguale alla propria aggiunta. Dalla condizione $A^\dagger = A$ seguono la realtà degli autovalori e l’ortogonalità degli autovettori relativi ad autovalori distinti.

Se $A\ket{a} = a\ket{a}$ con $\ket{a}$ normalizzato, moltiplicando a sinistra per il bra corrispondente si ottiene $a = \bra{a}A\ket{a}$. Poiché il coniugato di questo numero è $\bra{a}A^\dagger\ket{a} = \bra{a}A\ket{a} = a$, l’autovalore è reale.

Per dimostrare l’ortogonalità si calcoli $\bra{b}A\ket{a}$ facendo agire $A$ sul ket di destra oppure la sua aggiunta sul vettore di sinistra. Nel primo caso si raccoglie l’autovalore a, nel secondo il coniugato di b, che coincide con b perché gli autovalori sono reali. Dall’uguaglianza dei risultati segue $a\braket{b}{a} = b\braket{b}{a}$, per cui se $a \neq b$ il prodotto scalare è nullo.

Per il teorema spettrale dimostrato in A.7 si può scegliere una base ortonormale di autovettori. Per applicare l’operatore a un vettore qualsiasi basta allora proiettarlo su ciascun asse della base e sommare le proiezioni moltiplicate per i rispettivi autovalori. In termini di proiettori si ottiene la scomposizione spettrale

$$A = \sum_k a_k \ket{a_k}\bra{a_k}.$$

Se tutti gli autovalori di $A$ sono distinti, una misura proiettiva ideale sullo stato $\ket{\psi}$ dà il valore $a_k$ con probabilità $|\braket{a_k}{\psi}|^2$ e lascia il sistema nel corrispondente autostato.

Un autovalore che compare più volte nella (2) si dice degenere. In questo caso l’esito della misura individua un autospazio di dimensione maggiore di uno. La probabilità dell’esito è la somma dei quadrati dei moduli delle ampiezze relative ai vettori di base che generano tale autospazio. Per l’ortogonalità dei vettori di base, tale somma coincide con il quadrato della norma della proiezione dello stato sull’autospazio. Secondo la regola di Lüders discussa in M.9, dividendo il vettore proiettato per la sua norma si ottiene lo stato successivo alla misura.

Per un qubit, i due elementi diagonali di una matrice hermitiana sono reali e i due elementi fuori diagonale sono complessi coniugati. Alla semisomma e alla semidifferenza degli elementi diagonali corrispondono i coefficienti dell’identità e di Z, mentre le parti reale e immaginaria dell’elemento in basso a sinistra danno rispettivamente i coefficienti di X e di Y. Ogni osservabile del qubit è dunque una combinazione lineare a coefficienti reali dell’identità e delle tre **matrici di Pauli**

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

Le matrici di Pauli rappresentano osservabili in quanto hermitiane e porte in quanto unitarie. Gli autostati di ciascuna osservabile occupano sulla sfera di Bloch i due estremi dell’asse corrispondente. Una misura nella base di calcolo equivale perciò a una misura di Z, in cui il bit zero indica l’autovalore $+1$ e il bit uno l’autovalore $-1$.

## Selezione del fascio e misure successive di Z e X {#successione}

Si consideri una successione ideale di apparati di Stern e Gerlach, ciascuno dei quali trasmette soltanto il fascio associato all’autovalore positivo. Se nel fascio incidente gli spin non hanno un’orientazione privilegiata, il primo apparato, orientato lungo z, trasmette metà degli atomi e li prepara tutti nello stesso autostato di Z.

```figura nome=magneti
La lettera su ciascun magnete indica la componente misurata e le percentuali si riferiscono agli atomi che lo raggiungono. Verso il magnete successivo si lascia proseguire soltanto il fascio superiore.
```

Se anche il secondo apparato è orientato lungo z, trasmette tutti gli atomi provenienti dal primo. Orientandolo lungo x, invece, si ottengono per lo stato $\ket{0}$ due esiti equiprobabili, ai quali corrispondono gli stati $\ket{+}$ e $\ket{-}$. Qualunque dei due fasci si scelga, una successiva misura di Z dà di nuovo i due valori con uguale probabilità. Nella sequenza di tre magneti orientati lungo z, x e z, a ogni selezione l’intensità del fascio si dimezza, riducendosi alla fine a un ottavo di quella iniziale.

Poiché il qubit parte dallo stato zero, che nella figura si ottiene dopo la prima selezione, la prima lettura registra sempre il bit zero, corrispondente all’autovalore +1 di Z. Per misurare X si applica H prima della seconda lettura e si ripete H subito dopo, in modo da lasciare il qubit nell’autostato di X corrispondente all’esito.

Il programma prosegue per entrambi i valori del bit centrale, ciascuno di probabilità 1/2. Poiché in entrambi i casi la misura finale di Z dà due esiti equiprobabili, le quattro terne della tabella hanno probabilità 1/4 ciascuna.

```esempio vista=results
// Il circuito misura sullo stesso qubit prima Z, poi X e infine Z.

// Il qubit si trova nello stato 0, autovettore di Z.
qubit q;
// I tre bit conservano gli esiti, da sinistra a destra nell’ordine delle misure.
bit[3] c;
// La prima lettura dà il bit 0, che corrisponde all’autovalore +1 di Z.
c[2] = measure q;
// La porta H trasforma gli autostati di X nei vettori della base di calcolo.
h q;
// Il bit centrale distingue i due esiti equiprobabili di X.
c[1] = measure q;
// La seconda porta H prepara lo stato più se il bit vale 0 e lo stato meno se vale 1.
h q;
// La lettura finale dà 0 e 1 con uguale probabilità per entrambi i valori del bit centrale.
c[0] = measure q;
```
```uscita
000 1/4
001 1/4
010 1/4
011 1/4
```

## Compatibilità delle osservabili e commutazione {#compatibili}

Due osservabili si dicono **compatibili** se ammettono una base comune di autovettori. Poiché due matrici diagonali nella stessa base commutano, la compatibilità implica la commutazione.

Viceversa, se $AB = BA$, l’operatore $B$ manda ogni autospazio di $A$ in se stesso. Per dimostrarlo si consideri l’immagine di un autovettore di A mediante B. Applicare A a questa immagine equivale, per la commutazione, ad applicare prima A e poi B. La prima operazione moltiplica il vettore per il suo autovalore e, per linearità di B, lo stesso fattore moltiplica l’immagine, che appartiene dunque allo stesso autospazio.

Poiché la restrizione di B a ciascun autospazio di A è hermitiana, il teorema spettrale fornisce in ciascuno di essi una base ortonormale di autovettori di B. Riunendo queste basi si ottiene una base ortonormale comune ad A e B, dato che gli autospazi di A relativi ad autovalori distinti sono ortogonali.

Per X e Z, dalla (3) si ricava

$$XZ - ZX = -2iY,$$

per cui le due componenti dello spin sono incompatibili. Su una coppia di qubit si considerino invece l’osservabile che agisce con X su entrambi e quella che agisce con Z su entrambi. Scambiando X con Z si introduce un segno meno per ciascun qubit, sicché nel prodotto tensoriale i due segni si compensano e le osservabili commutano. Il modulo 7 impiega questa proprietà nei codici di correzione degli errori.

## Distribuzioni stazionarie e spettro di una matrice stocastica {#classico}

Per una catena di Markov finita con matrice di transizione S stocastica per colonne, una distribuzione $p$ è stazionaria se $Sp = p$, ossia se è un autovettore di autovalore uno. Se da ogni stato si può raggiungere ogni altro stato, la distribuzione stazionaria è unica, ma da questa sola ipotesi non segue che la catena converga a tale distribuzione. Per esempio, un bit che inverte il proprio valore a ogni passo ha come unica distribuzione stazionaria quella uniforme, benché partendo da zero si ottengano alternativamente uno e zero con certezza.

Se, oltre a soddisfare l’ipotesi di raggiungibilità, la catena è aperiodica, si ha convergenza per ogni distribuzione iniziale. Quando la matrice è diagonalizzabile, la rapidità di convergenza si ricava dallo sviluppo di questa distribuzione nella base degli autovettori. A ogni passo la componente stazionaria rimane invariata e ciascuna delle altre viene moltiplicata per un autovalore di modulo minore di uno. Per il bit di A.7, all’autovalore 1 corrisponde la distribuzione stazionaria che assegna probabilità 2/3 allo zero e 1/3 all’uno. Poiché l’altro autovalore è 0,7, a ogni passo lo scarto da questa distribuzione si riduce del 30%.

Applicando una porta unitaria a un suo autovettore si moltiplica il vettore per il corrispondente autovalore senza alterarne la norma. Ne segue che ogni autovalore ha modulo uno e che, nella base degli autovettori, ogni applicazione della porta può modificare soltanto la fase delle ampiezze. Su questa proprietà si basa l’algoritmo di stima della fase del modulo 5.

## Esercizio: Autostato di Y con autovalore negativo {#autovettore_y}

Si prepari a partire dallo stato zero un autovettore normalizzato della matrice Y relativo all’autovalore $-1$.

```inizio
qubit q;
// Si inseriscano le porte che preparano l’autostato richiesto.

```
```soluzione confronta=stato
qubit q;
// La porta H rende uguali le due ampiezze.
h q;
// L’inversa di S moltiplica per −i l’ampiezza di 1 e produce il vettore (1, −i)/√2.
sdg q;
```
```sbagliata
qubit q;
h q;
s q;
```
```suggerimento
Nella base di calcolo si cerchi un autovettore della forma $v = (1, b)$. La prima riga del sistema $Yv = -v$ dà $-ib = -1$. Si verifichi che il valore trovato soddisfi anche la seconda equazione e si divida il vettore per la sua norma.
```
