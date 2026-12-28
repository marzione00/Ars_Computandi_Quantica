---
titolo: Autovalori e osservabili
obiettivo: Determinare gli esiti possibili di una misura proiettiva, le rispettive probabilità e lo stato successivo alla misura.
simbolo: magnete
fonti: W. Gerlach, O. Stern, Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld, 1922 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Haroche, Raimond, §2.1
---
Nel 1922 Otto Stern e Walther Gerlach osservarono che un fascio di atomi d’argento, attraversando un campo magnetico disomogeneo, si divideva in due fasci distinti. La deviazione dipendeva dalla componente del momento magnetico lungo la direzione del gradiente del campo. Se i momenti magnetici degli atomi avessero potuto assumere con uguale probabilità tutte le orientazioni, come nel modello classico, sullo schermo si sarebbe osservata una distribuzione continua delle deviazioni.

L’interpretazione odierna delle due tracce si deve alla teoria dello spin dell’elettrone, introdotto nel 1925 e descritto da Wolfgang Pauli nel 1927 mediante matrici a due righe e due colonne. Per ciascuna direzione di misura, la matrice corrispondente permette di individuare i due valori possibili della componente dello spin e gli stati in cui ciascun valore si ottiene con certezza. La lezione M.10 tratta l’evoluzione dello spin in un campo magnetico.

## Autovettori e autovalori {#autovalori}

Un vettore non nullo $\ket{a}$ si dice **autovettore** di un operatore $A$ se esiste un numero $a$, detto **autovalore**, per il quale vale l’uguaglianza

$$A\ket{a} = a\ket{a}.$$

Affinché la (1) ammetta una soluzione non nulla occorre e basta che $\det(A - aI) = 0$. Per la matrice X l’equazione caratteristica diventa $a^2 - 1 = 0$, da cui $a = \pm 1$. Sostituendo i due valori nella (1) si ottengono, a meno di una fase globale, gli autovettori normalizzati $\ket{+}$ per $+1$ e $\ket{-}$ per $-1$. Alla stessa coppia di autovalori corrispondono per Z gli autovettori $\ket{0}$ e $\ket{1}$, rispettivamente.

## Operatori hermitiani e scomposizione spettrale {#hermitiani}

In dimensione finita una grandezza fisica misurabile, detta **osservabile**, si rappresenta mediante un operatore hermitiano, ossia uguale alla propria aggiunta. Dalla condizione $A^\dagger = A$ discendono le proprietà che consentono di interpretare gli autovalori come risultati di una misura.

Se $A\ket{a} = a\ket{a}$ con $\ket{a}$ normalizzato, moltiplicando a sinistra per il bra corrispondente si ottiene $a = \bra{a}A\ket{a}$. Poiché il coniugato di questo numero è $\bra{a}A^\dagger\ket{a} = \bra{a}A\ket{a} = a$, l’autovalore è reale.

Siano ora dati due autovettori dello stesso operatore. Per calcolare $\bra{b}A\ket{a}$ si può applicare $A$ al ket di destra oppure la sua aggiunta al ket associato al bra di sinistra. Uguagliando i risultati e tenendo conto che gli autovalori sono reali si trova $a\braket{b}{a} = b\braket{b}{a}$. Se $a \neq b$, il prodotto scalare è dunque nullo.

Il teorema spettrale, dimostrato nella lezione A.7, garantisce che si possa scegliere una base ortonormale di autovettori. In tale base l’operatore è diagonale e si può scrivere come somma dei proiettori sui singoli autovettori, ciascuno moltiplicato per il rispettivo autovalore. Si ottiene così la scomposizione spettrale

$$A = \sum_k a_k \ket{a_k}\bra{a_k}.$$

Se tutti gli autovalori di $A$ sono distinti, una misura proiettiva ideale sullo stato $\ket{\psi}$ dà il valore $a_k$ con probabilità $|\braket{a_k}{\psi}|^2$ e lascia il sistema nel corrispondente autostato.

Quando uno stesso autovalore compare più volte nella (2), si dice che è degenere. La probabilità di osservarlo si ottiene sommando i quadrati dei moduli delle ampiezze relative a tutti i vettori della base con quell’autovalore. Secondo la regola di Lüders, discussa nella lezione M.9, lo stato che segue la misura si ottiene proiettando il vettore iniziale sull’intero autospazio dell’esito osservato e normalizzando la proiezione.

Per un qubit, ogni matrice hermitiana ha due elementi diagonali reali e due elementi fuori diagonale complessi coniugati. Confrontando gli elementi si vede che ogni osservabile è una combinazione lineare a coefficienti reali dell’identità e delle tre **matrici di Pauli**

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

Poiché sono hermitiane e unitarie, le matrici di Pauli rappresentano sia osservabili sia porte. Sulla sfera di Bloch, gli autostati delle tre osservabili si trovano alle estremità dei rispettivi assi. La lettura nella base di calcolo equivale a una misura di Z, nella quale il bit zero designa l’autovalore $+1$ e il bit uno l’autovalore $-1$.

## Misure successive di Z e di X {#successione}

Si consideri una successione ideale di apparati di Stern e Gerlach, ciascuno dei quali trasmette soltanto il fascio associato all’autovalore positivo. Se nel fascio incidente gli spin non hanno un’orientazione privilegiata, il primo apparato, orientato lungo z, trasmette metà degli atomi e li prepara tutti nello stesso autostato di Z.

```figura nome=magneti
La lettera su ciascun magnete indica la componente misurata. Per calcolare le percentuali si prendono come riferimento gli atomi che raggiungono il singolo magnete. Solo il ramo superiore prosegue fino al magnete successivo.
```

Un secondo apparato orientato lungo z trasmette tutti gli atomi che lo raggiungono. Se invece si misura X, lo stato $\ket{0}$ dà esiti equiprobabili e, a seconda del risultato, si ottiene $\ket{+}$ oppure $\ket{-}$. In entrambi i casi una successiva misura di Z dà di nuovo i due valori con uguale probabilità. Nella figura, dopo le tre selezioni lungo z, x e z, prosegue pertanto un ottavo del fascio incidente.

Nel circuito il qubit parte dallo stato zero e la prova prosegue qualunque sia l’esito della misura di X. La porta H che precede la lettura permette di distinguere i due autostati, mentre quella successiva prepara l’autostato di X corrispondente al bit ottenuto. Il primo bit del registro vale sempre zero e ciascuna delle quattro coppie di bit successivi ha probabilità 1/4.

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

## Osservabili compatibili {#compatibili}

Due osservabili si dicono **compatibili** se ammettono una base comune di autovettori. Poiché due matrici diagonali nella stessa base commutano, la compatibilità implica la commutazione.

Viceversa, se $AB = BA$, l’operatore $B$ lascia invariato ciascun autospazio di $A$. Si applichi B a un autovettore di A. Per calcolare l’azione di A sul vettore ottenuto si può, in virtù della commutazione, applicare prima A e poi B. Poiché la prima operazione moltiplica il vettore per il suo autovalore e la seconda è lineare, anche l’immagine risulta moltiplicata per lo stesso autovalore. La restrizione di B a ciascun autospazio di A è dunque ben definita ed è a sua volta hermitiana. Le basi ortonormali che si ottengono diagonalizzando queste restrizioni formano insieme la base comune cercata.

Per X e Z, dalla (3) si ricava

$$XZ - ZX = -2iY,$$

per cui le due componenti dello spin sono incompatibili. Su due qubit si considerino invece l’osservabile che applica X a entrambi e quella che applica Z a entrambi. Invertendo l’ordine dei fattori si introduce un segno meno per ciascun qubit. I due segni si compensano e le osservabili commutano. Il modulo 7 impiega questa proprietà nei codici di correzione degli errori.

## Distribuzioni stazionarie e spettro di una matrice stocastica {#classico}

Per una catena di Markov con matrice di transizione S stocastica per colonne, una distribuzione $p$ è stazionaria se $Sp = p$, ossia se è un autovettore di autovalore uno. Per il teorema di convergenza delle catene di Markov finite, se da ogni stato si può raggiungere ogni altro stato, la distribuzione stazionaria è unica. Se inoltre la catena è aperiodica, le distribuzioni successive convergono a quella stazionaria qualunque sia la distribuzione iniziale.

Sotto queste ipotesi, se la matrice è diagonalizzabile, lo sviluppo nella base degli autovettori permette di determinare la rapidità della convergenza. A ogni passo ciascuna componente non stazionaria viene moltiplicata per il corrispondente autovalore, di modulo minore di uno. Per il bit della lezione A.7 gli autovalori sono 1 e 0,7. La distribuzione stazionaria assegna probabilità 2/3 allo zero e 1/3 all’uno, e a ogni passo lo scarto da queste probabilità si riduce del 30%.

Per una matrice unitaria, applicando la conservazione della norma a ciascun autovettore, si trova che tutti gli autovalori hanno modulo uno. La ripetizione della stessa porta conserva pertanto il modulo di ogni ampiezza nella base degli autovettori, mentre ne modifica in generale la fase. Su questa proprietà si basa l’algoritmo di stima della fase del modulo 5.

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
Si cerchi dapprima una soluzione della forma $v = (1, b)$. Dalla prima componente dell’equazione $Yv = -v$ si ricava $-ib = -1$. Dopo aver verificato la seconda componente, si normalizzi il vettore.
```
