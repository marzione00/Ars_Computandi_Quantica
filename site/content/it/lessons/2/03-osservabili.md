---
titolo: Autovalori e osservabili
obiettivo: Associare a una grandezza fisica un operatore hermitiano e ricavarne i valori possibili.
simbolo: magnete
fonti: W. Gerlach, O. Stern, Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld, 1922 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Haroche, Raimond, §2.1
---
Nel 1922 Otto Stern e Walther Gerlach inviarono un fascio di atomi d’argento attraverso un campo magnetico disomogeneo, che deviava ciascun atomo in proporzione alla componente verticale del suo momento magnetico. Per un insieme di momenti orientati casualmente, la teoria classica prevedeva una distribuzione continua delle deviazioni. Le due strisce distinte osservate sullo schermo richiedevano una teoria capace di spiegare sia i valori discreti della grandezza misurata sia la dipendenza delle rispettive probabilità dallo stato. Fra il 1925 e il 1927 l’introduzione dello spin dell’elettrone e la sua formulazione matematica a opera di Wolfgang Pauli fornirono tale interpretazione. La lezione 10 di Meccanica studia la dinamica dello spin in un campo magnetico.

## Autovettori e autovalori {#autovalori}

Un vettore non nullo $\ket{a}$ è un **autovettore** di un operatore $A$ quando l’operatore si limita a moltiplicarlo per un numero $a$, il corrispondente **autovalore**:

$$A\ket{a} = a\ket{a}.$$

Gli autovalori si trovano risolvendo l’equazione $\det(A - aI) = 0$. Per la matrice X essa diventa $a^2 - 1 = 0$, da cui $a = \pm 1$, e sostituendo nella (1) si riconosce che gli autovettori sono $\ket{+}$ per l’autovalore $+1$ e $\ket{-}$ per l’autovalore $-1$. La matrice Z ha gli stessi autovalori, con autovettori $\ket{0}$ e $\ket{1}$.

## Gli operatori hermitiani {#hermitiani}

Alle grandezze fisiche, dette **osservabili**, corrispondono gli operatori uguali alla propria aggiunta, $A^\dagger = A$, che prendono il nome di hermitiani e il cui impiego è giustificato da due proprietà.

La prima è che i loro autovalori sono reali, come deve essere il risultato di una misura. Se $A\ket{a} = a\ket{a}$ con $\ket{a}$ normalizzato, si ha infatti $a = \bra{a}A\ket{a}$, e il coniugato di questo numero è $\bra{a}A^\dagger\ket{a} = \bra{a}A\ket{a} = a$. La seconda è che autovettori relativi ad autovalori diversi sono ortogonali: calcolando $\bra{b}A\ket{a}$ facendo agire $A$ verso destra e poi verso sinistra si ottiene $a\braket{b}{a} = b\braket{b}{a}$, e se $a \neq b$ il prodotto scalare deve annullarsi. Il teorema spettrale, dimostrato nella lezione 7 di Algebra, assicura inoltre che gli autovettori di un operatore hermitiano formano una base ortonormale e che l’operatore si può scrivere

$$A = \sum_k a_k \ket{a_k}\bra{a_k}.$$

La regola di Born si formula allora nel modo seguente: la misura dell’osservabile $A$ su uno stato $\ket{\psi}$ fornisce uno degli autovalori $a_k$, con probabilità $|\braket{a_k}{\psi}|^2$, e lascia il sistema nell’autovettore corrispondente.

Per un qubit ogni osservabile è combinazione della matrice identica e delle tre **matrici di Pauli**

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

Esse sono allo stesso tempo hermitiane e unitarie, e rappresentano quindi sia osservabili sia porte. I loro autovettori occupano sulla sfera di Bloch le estremità dei tre assi, e la lettura di un qubit è una misura di Z, nella quale all’esito 0 corrisponde l’autovalore $+1$ e all’esito 1 l’autovalore $-1$.

## Misure in successione {#successione}

L’esperimento di Stern e Gerlach può essere ripetuto con più magneti disposti uno dopo l’altro, ciascuno dei quali lascia proseguire il fascio superiore.

```figura nome=magneti
Nella successione degli apparati di Stern e Gerlach, la lettera indica la componente misurata da ciascun apparato e il fascio inferiore viene arrestato.
```

Due misure consecutive di Z concordano sempre, poiché la prima ha lasciato il sistema in un autovettore. Una misura di X eseguita sullo stato $\ket{0}$ dà i due esiti con probabilità 1/2, e lascia il sistema in $\ket{+}$ o in $\ket{-}$; una nuova misura di Z trova perciò entrambi i valori con uguale frequenza, e il risultato della prima è perduto. Il programma esegue le tre misure sullo stesso qubit, racchiudendo la seconda fra due porte H, che convertono una misura di Z in una misura di X.

```esempio vista=results
// Misura in successione le osservabili Z, X e di nuovo Z sullo stesso qubit.

// Il qubit si trova nello stato 0, autovettore di Z.
qubit q;
// I tre bit conservano gli esiti, da sinistra a destra nell’ordine delle misure.
bit[3] c;
// La prima misura di Z dà con certezza 0.
c[2] = measure q;
// La porta H trasforma la base di X in quella della lettura.
h q;
// La misura di X dà 0 e 1 con uguale probabilità.
c[1] = measure q;
// La seconda porta H ripristina la base iniziale.
h q;
// La nuova misura di Z dà un esito casuale, benché la prima fosse certa.
c[0] = measure q;
```
```uscita
000 1/4
001 1/4
010 1/4
011 1/4
```

## Osservabili compatibili {#compatibili}

Due osservabili possono avere simultaneamente un valore definito in ogni stato di una base quando possiedono una base comune di autovettori, e ciò accade se e soltanto se i loro operatori commutano. L’implicazione diretta è immediata, perché operatori diagonali nella stessa base commutano; quella inversa si dimostra osservando che, se $AB = BA$, l’operatore $B$ trasforma ogni autovettore di $A$ in un vettore relativo allo stesso autovalore. Per le matrici di Pauli si calcola

$$XZ - ZX = -2iY,$$

e le componenti dello spin sono pertanto incompatibili. Vi sono invece osservabili di due qubit che commutano pur essendo composte da matrici che non commutano, come il prodotto di due X e il prodotto di due Z; i codici di correzione del modulo 7 si servono di questa circostanza per rilevare gli errori senza leggere il dato protetto.

## Distribuzioni stazionarie e autovettori {#classico}

Autovalori e autovettori intervengono anche nella teoria delle macchine probabilistiche. Una distribuzione $p$ che resti invariata sotto l’azione di una matrice stocastica, $Sp = p$, è un autovettore con autovalore 1, e per le catene di Markov i cui stati comunicano fra loro senza periodicità essa è unica e viene raggiunta qualunque sia la distribuzione iniziale, con una rapidità stabilita dal secondo autovalore in ordine di grandezza. Su questi fatti si fondano gli algoritmi che esplorano insiemi molto grandi mediante cammini casuali e l’ordinamento delle pagine web introdotto da Google.

Le matrici unitarie hanno autovalori di modulo 1, nessuna componente si smorza, e un sistema quantistico isolato non converge verso un equilibrio. I suoi autovalori sono fasi, e la loro determinazione è lo scopo dell’algoritmo di stima della fase, dal quale dipenderà, nel modulo 5, la fattorizzazione.

## Esercizio: Un autovettore di Y {#autovettore_y}

Si prepari l’autovettore della matrice Y relativo all’autovalore $-1$.

```inizio
qubit q;
// Le porte che preparano l’autovettore.

```
```soluzione confronta=stato
qubit q;
// Rende uguali i moduli delle due ampiezze.
h q;
// Moltiplica per −i l’ampiezza di 1: l’equazione Yv = −v è soddisfatta da v = (1, −i)/√2.
sdg q;
```
```sbagliata
qubit q;
h q;
s q;
```
```suggerimento
Posto $v = (1, b)$, l’equazione $Yv = -v$ diventa $-ib = -1$.
```
