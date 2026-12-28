---
titolo: Operatori unitari
obiettivo: Rappresentare le porte con matrici, dimostrare che sono unitarie e comporle.
simbolo: matrice
slide: 354
fonti: A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. H. Stone, Linear Transformations in Hilbert Space, 1930 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, §§1.3, 1.6
---
La successione di due porte quantistiche corrisponde al prodotto delle matrici che ne rappresentano l’azione sugli stati. Questa regola di composizione, studiata da Arthur Cayley nel 1858, fu riconosciuta da Max Born nelle relazioni che Heisenberg introdusse nel 1925. Per caratterizzare le matrici che rappresentano porte quantistiche occorre imporre che l’evoluzione conservi la norma di ogni vettore di stato.

## La linearità {#linearita}

L’evoluzione di uno stato quantistico è **lineare**: se una trasformazione $U$ porta $\ket{\psi_1}$ in $U\ket{\psi_1}$ e $\ket{\psi_2}$ in $U\ket{\psi_2}$, essa porta ogni combinazione dei due nella stessa combinazione dei risultati. È quindi sufficiente conoscerne l’effetto sui vettori della base: disponendo $U\ket{0}$ e $U\ket{1}$ come colonne si ottiene la matrice della trasformazione, e l’azione su uno stato qualsiasi è il prodotto della matrice per il vettore. Per la porta H, che trasforma $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$, risulta

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

```figura nome=prodotto
Per ciascuno dei quattro stati, l’azione della porta H si ottiene moltiplicando le colonne della matrice per le rispettive ampiezze e sommando i contributi di ogni riga.
```

## L’unitarietà {#unitarieta}

Una trasformazione ammissibile deve conservare la normalizzazione di tutti gli stati. Per esprimere il requisito si indichi con $U^\dagger$ la matrice **aggiunta**, ottenuta trasponendo e coniugando $U$; il bra di $U\ket{\psi}$ è allora $\bra{\psi}U^\dagger$, e la condizione diventa

$$\bra{\psi} U^\dagger U \ket{\psi} = 1 \quad \text{per ogni}\; \ket{\psi}.$$

Essa equivale a $U^\dagger U = I$. Che questa uguaglianza sia sufficiente è evidente; per dimostrare che è necessaria si ponga $M = U^\dagger U$: applicando la (2) a $\ket{0}$ e a $\ket{1}$ si trova che gli elementi diagonali di $M$ valgono 1; applicandola a $(\ket{0} + \ket{1})/\sqrt{2}$ e a $(\ket{0} + i\ket{1})/\sqrt{2}$ si trova che la somma dei due elementi fuori diagonale e la loro differenza sono nulle, e quindi che $M$ è la matrice identica. Il ragionamento si estende a dimensioni superiori, considerando le coppie di vettori della base.

Le matrici che soddisfano $U^\dagger U = I$ si dicono **unitarie**, e godono di tre proprietà equivalenti: le loro colonne sono vettori ortonormali, i prodotti scalari fra gli stati si conservano, e l’inversa è l’aggiunta, sicché ogni porta si può annullare. La formulazione originaria della teoria giunge allo stesso risultato per un’altra via, poiché le soluzioni dell’equazione di Schrödinger per un sistema con energia $W$ costante si scrivono

$$\ket{\psi(t)} = e^{-i W t / \hbar}\ket{\psi(0)},$$

e l’esponenziale è un operatore unitario. Un teorema che Marshall Stone formulò nel 1930 e dimostrò per esteso nel 1932 assicura che ogni evoluzione unitaria continua nel tempo possiede questa forma; la lezione 8 di Algebra ne dà la dimostrazione in dimensione finita. Costruire una porta significa quindi disporre di un’energia adatta e farla agire per la durata corretta, come accade con gli impulsi descritti nel modulo 1.

## La composizione {#comporre}

Applicando a uno stato prima $U$ e poi $V$ si ottiene $V(U\ket{\psi}) = (VU)\ket{\psi}$. Nel prodotto agisce per primo il fattore più a destra, mentre in un circuito il tempo scorre da sinistra a destra: i due ordini di scrittura sono opposti.

Una successione che ricorre spesso è H, Z, H, il cui effetto si ricava moltiplicando le matrici:

$$H Z H = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & -1}\pmatrix{1 & 0 \\ 0 & -1}\pmatrix{1 & 1 \\ 1 & -1} = \pmatrix{0 & 1 \\ 1 & 0} = X.$$

La porta Z modifica soltanto un segno, le due porte H trasformano quel segno in uno scambio fra 0 e 1. Il programma ne dà la verifica sullo stato $\ket{0}$, e la scheda **Matrice** mostra a ogni passo la matrice della porta applicata.

```esempio vista=matrix
// Verifica che le porte H, Z, H equivalgono alla porta X.

// Il qubit si trova nello stato 0.
qubit q;
// La prima porta H rende uguali le due ampiezze.
h q;
// La porta Z cambia il segno della seconda.
z q;
// La seconda porta H traduce la differenza di segno nel valore 1.
h q;
```
```uscita
1 1
```

Il prodotto di matrici non è commutativo, e il risultato dipende in generale dall’ordine delle porte. Nel programma seguente due qubit ricevono le stesse due porte in ordine opposto, e una lettura finale nella base di $\ket{+}$ e $\ket{-}$ permette di riconoscere che gli stati ottenuti sono ortogonali.

```esempio vista=spheres
// Applica le stesse due porte in ordine opposto a due qubit.

// Il primo qubit riceve prima H e poi Z.
qubit a;
// Il secondo qubit riceve prima Z e poi H.
qubit b;
// Il bit c[1] riceve l’esito di a, il bit c[0] quello di b.
bit[2] c;
// Porta il primo qubit nello stato più.
h a;
// Lo trasforma nello stato meno.
z a;
// Lascia invariato il secondo qubit, che si trova nello stato 0.
z b;
// Lo porta nello stato più.
h b;
// Riconduce il primo qubit alla base della lettura: lo stato meno diventa 1.
h a;
// Riconduce il secondo qubit alla base della lettura: lo stato più diventa 0.
h b;
// Legge il primo qubit.
c[1] = measure a;
// Legge il secondo qubit.
c[0] = measure b;
```
```uscita
10 1
```

## Matrici stocastiche e matrici unitarie {#classico}

La trasformazione elementare di una macchina probabilistica è una matrice stocastica, con elementi non negativi e colonne di somma 1. Il confronto con le matrici unitarie si può condurre sotto due aspetti.

Il primo riguarda l’invertibilità: una matrice stocastica che descriva una scelta casuale non possiede un’inversa stocastica, perché nessun procedimento può restituire la certezza a un bit reso casuale, e le sole matrici appartenenti a entrambe le famiglie sono le permutazioni, cioè i calcoli deterministici reversibili. Il secondo riguarda la radice di una trasformazione. L’inversione di un bit, rappresentata dalla matrice X, non è il quadrato di alcuna matrice stocastica, sicché nessun procedimento classico che operi su quel solo bit, applicato due volte, la produce, mentre è il quadrato della matrice unitaria

$$\sqrt{X} = \frac{1}{2}\pmatrix{1 + i & 1 - i \\ 1 - i & 1 + i},$$

come si controlla moltiplicandola per sé stessa. Applicata una volta sola a $\ket{0}$, tale porta produce uno stato che dà 0 e 1 con uguale probabilità, e che un’applicazione ulteriore trasforma con certezza in $\ket{1}$.

## Esercizio: La porta Z da H e X {#z_senza_z}

Si costruisca una successione equivalente alla porta Z impiegando soltanto `h` e `x`. La verifica controlla l’effetto su tutti gli ingressi.

```inizio
qubit q;
// Le porte che equivalgono a Z.

```
```soluzione confronta=trasformazione
qubit q;
// Moltiplicando la (4) per H da entrambi i lati, e ricordando che il quadrato di H è l’identità, si ottiene HXH = Z.
h q;
x q;
h q;
```
```sbagliata
qubit q;
x q;
h q;
x q;
```
```sbagliata
qubit q;
sdg q;
sdg q;
```
```regola porte="h x"
Sono ammesse soltanto le porte h e x.
```
```suggerimento
Il quadrato della matrice H è la matrice identica.
```
