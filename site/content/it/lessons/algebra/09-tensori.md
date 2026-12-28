---
titolo: Prodotto tensoriale
obiettivo: Costruire il prodotto tensoriale di due spazi di stati e applicare la decomposizione di Schmidt allo studio dell’entanglement.
simbolo: legami
fonti: G. Zehfuss, Über eine gewisse Determinante, 1858 | E. Beltrami, Sulle funzioni bilineari, 1873 | C. Jordan, Mémoire sur les formes bilinéaires, 1874 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | C. Eckart, G. Young, The Approximation of One Matrix by Another of Lower Rank, 1936 | H. V. Henderson, F. Pukelsheim, S. R. Searle, On the History of the Kronecker Product, 1983 | G. W. Stewart, On the Early History of the Singular Value Decomposition, 1993 | D. Loss, D. P. DiVincenzo, Quantum Computation with Quantum Dots, 1998 | R. Jozsa, N. Linden, On the Role of Entanglement in Quantum Computational Speed-Up, 2003 | G. Vidal, Efficient Classical Simulation of Slightly Entangled Quantum Computations, 2003 | J. R. Petta e altri, Coherent Manipulation of Coupled Electron Spins in Semiconductor Quantum Dots, 2005 | Lay, §§2.4, 7.4 | Zee, pp. 29, 98–99 | Wilde, §§3.5–3.8
---
In meccanica classica lo stato di un sistema di $n$ particelle si specifica assegnando gli stati delle $n$ particelle. Nella teoria quantistica lo spazio degli stati di un sistema composto ha dimensione pari al prodotto delle dimensioni dei singoli spazi e contiene vettori che non si possono ottenere assegnando uno stato puro a ciascuna parte. Una prima applicazione della costruzione algebrica corrispondente risale al 1858, quando Georg Zehfuss studiò i determinanti delle matrici oggi dette prodotti di Kronecker. La denominazione si diffuse più tardi attraverso le lezioni berlinesi di Leopold Kronecker.

Eugenio Beltrami nel 1873 e Camille Jordan nel 1874 dimostrarono che ogni matrice si riduce a una forma diagonale scegliendo separatamente una base per le righe e una per le colonne, ed Erhard Schmidt estese il teorema alle funzioni nel 1907. John von Neumann lo applicò ai sistemi composti nel 1932, e su di esso Erwin Schrödinger fondò nel 1935 l’analisi del fenomeno al quale diede il nome di **entanglement**.

## Definizione del prodotto tensoriale {#costruzione}

Siano $\ket{j}$ gli elementi di una base ortonormale del primo spazio, di dimensione $m$, e $\ket{k}$ quelli del secondo, di dimensione $n$. Il **prodotto tensoriale** dei due spazi ha per base le $mn$ coppie, scritte $\ket{jk}$ o $\ket{j}\ket{k}$, e il prodotto di due vettori è

$$\ket{\phi} \otimes \ket{\psi} = \sum_{j,k} \phi_j\psi_k\,\ket{jk}.$$

L’operazione è lineare in ciascun fattore, e un numero si può spostare dall’uno all’altro senza che il risultato cambi. Il prodotto scalare si definisce richiedendo che le coppie della base siano ortonormali, e per i prodotti si calcola separatamente nelle due parti:

$$\left(\bra{\phi} \otimes \bra{\psi}\right)\left(\ket{\phi'} \otimes \ket{\psi'}\right) = \braket{\phi}{\phi'}\,\braket{\psi}{\psi'}.$$

La costruzione non dipende dalle basi scelte: con altre due basi ortonormali si ottengono altri $mn$ vettori ortonormali dello stesso spazio. Le probabilità di due misure indipendenti, che sono quadrati di prodotti scalari, risultano perciò i prodotti delle singole probabilità, come deve accadere per eventi indipendenti.

La stessa regola vale per le distribuzioni di probabilità, e due dadi truccati in modo diverso sono descritti dal prodotto delle rispettive tabelle. La crescita esponenziale della dimensione è quindi comune ai due casi. La differenza sta nei coefficienti, che per le distribuzioni sono positivi e per gli stati possono cancellarsi.

## Operatori locali sui sottosistemi {#operatori}

Se $A$ agisce sul primo sistema e $B$ sul secondo, il loro prodotto agisce su entrambi, e la composizione si esegue separatamente nelle due parti:

$$(A \otimes B)\ket{jk} = A\ket{j} \otimes B\ket{k}, \quad (A \otimes B)(C \otimes D) = AC \otimes BD.$$

Ordinando le coppie come numeri di due cifre, la matrice di $A \otimes B$ si compone di blocchi: al posto di ogni elemento $a_{ij}$ si scrive la matrice $B$ moltiplicata per $a_{ij}$.

```figura nome=blocchi
Nella matrice che descrive l’azione di H sul primo qubit e di una rotazione sul secondo, le altezze indicano il valore assoluto degli elementi e i colori ne distinguono il segno.
```

Un’operazione sul solo primo sistema è $A \otimes I$, una sul solo secondo è $I \otimes B$, e per la (3) i loro prodotti nei due ordini coincidono. Operazioni su parti distinte commutano sempre, ed è indifferente quale si esegua per prima. Se due sistemi non interagiscono l’energia è $H_A \otimes I + I \otimes H_B$, i livelli sono le somme di quelli dei singoli sistemi, e poiché i due termini commutano la lezione 8 dà

$$e^{-iHt/\hbar} = e^{-iH_At/\hbar} \otimes e^{-iH_Bt/\hbar}.$$

Uno stato prodotto resta dunque un prodotto finché manca un termine di energia che riguardi entrambe le parti. Nei circuiti questa funzione è svolta dalle porte su due qubit.

## La matrice di uno stato {#matrice}

Uno stato qualsiasi del sistema composto si scrive

$$\ket{\Psi} = \sum_{j,k} C_{jk}\,\ket{jk},$$

e i suoi coefficienti formano una matrice con $m$ righe e $n$ colonne. Lo stato è un prodotto se e soltanto se $C_{jk} = \phi_j\psi_k$, cioè se tutte le righe sono proporzionali fra loro. Per due qubit la condizione equivale a $\det C = 0$. Gli stati che non la soddisfano si dicono **entangled**, e sono la regola: scegliendo a caso quattro ampiezze il determinante è quasi certamente diverso da zero.

Lo si può confermare contando i parametri. Uno stato di un qubit, a meno della fase comune, è individuato da due numeri reali, e il prodotto di $n$ stati ne richiede $2n$. Uno stato generico di $n$ qubit ha $2^n$ ampiezze complesse, cioè $2^{n+1}$ numeri reali, dai quali se ne tolgono due per la normalizzazione e per la fase. Con dieci qubit i prodotti dipendono da 20 parametri, gli stati generici da 2046.

Le probabilità nella base di partenza sono insufficienti a riconoscerli, come si vede dall’esempio seguente. I due stati

$$\frac{\ket{00} + \ket{01} + \ket{10} + \ket{11}}{2}, \quad \frac{\ket{00} + \ket{01} + \ket{10} - \ket{11}}{2}$$

danno a ogni coppia di cifre la stessa probabilità, 1/4. Il primo ha determinante nullo ed è il prodotto di due stati $\ket{+}$, il secondo ha determinante $-1/2$, il valore assoluto più grande possibile.

## La decomposizione di Schmidt {#schmidt}

**Teorema.** Per ogni stato $\ket{\Psi}$ esistono una base ortonormale $\ket{u_k}$ del primo spazio e una $\ket{w_k}$ del secondo tali che

$$\ket{\Psi} = \sum_{k = 1}^{r} s_k\,\ket{u_k}\ket{w_k}, \quad s_k > 0, \quad \sum_k s_k^2 = 1.$$

La matrice $CC^\dagger$ è hermitiana, e per il teorema spettrale ha una base ortonormale di autovettori $\ket{u_k}$. Si sviluppi lo stato rispetto a questa base, $\ket{\Psi} = \sum_k \ket{u_k}\ket{v_k}$, con vettori $\ket{v_k}$ del secondo spazio ancora da determinare. Calcolandone i prodotti scalari si trova $\braket{v_j}{v_k} = \bra{u_k}CC^\dagger\ket{u_j}$, che è zero per $j \neq k$, ed è uguale all’autovalore per $j = k$. I vettori $\ket{v_k}$ sono dunque ortogonali fra loro, le loro lunghezze sono le radici degli autovalori, e dividendo per esse quelli non nulli si ottiene la (7).

Una doppia somma con $mn$ termini si è ridotta a una somma semplice, che ne contiene al più quanti sono gli stati della parte più piccola. I numeri $s_k$ non dipendono da alcuna scelta, e nessuna operazione unitaria eseguita separatamente sulle due parti li può modificare. Il numero $r$ dei termini, detto **rango di Schmidt**, vale 1 per i prodotti e soltanto per essi.

Dalla decomposizione si ricava anche quali misure siano correlate perfettamente, perché chi misura il primo sistema nella base dei vettori $\ket{u_k}$ trova il risultato $k$ con probabilità $s_k^2$, e dopo quella lettura il secondo sistema si trova con certezza nello stato $\ket{w_k}$.

Si consideri lo stato con tre ampiezze uguali,

$$\ket{\Psi} = \frac{\ket{00} + \ket{01} + \ket{10}}{\sqrt{3}}, \quad C = \frac{1}{\sqrt{3}}\pmatrix{1 & 1 \\ 1 & 0}.$$

Il determinante è $-1/3$, e poiché $s_1s_2 = |\det C|$ e $s_1^2 + s_2^2 = 1$ risulta $s_{1,2}^2 = (3 \pm \sqrt{5})/6$, cioè 0,873 e 0,127. Le basi adatte si ottengono ruotando quelle di partenza di 31,7 gradi.

```figura nome=schmidt
Durante la rotazione simultanea delle due basi variano i coefficienti dello stato (8), fra i quali sono evidenziati in ambra quelli negativi.
```

Il programma percorre il calcolo in senso inverso. Prepara i due termini della (7) con una rotazione e una porta CNOT, e poi ruota le basi: i termini diventano tre.

```esempio vista=bonds
// Costruisce uno stato con tre ampiezze uguali a partire dalla sua decomposizione di Schmidt.

// La prima parte del sistema.
qubit a;
// La seconda parte.
qubit b;
// Assegna alla prima i due coefficienti di Schmidt, il secondo con segno negativo.
ry(-2 * arccos(sqrt((3 + sqrt(5)) / 6))) a;
// Copia la cifra nella seconda, e ottiene i due termini della decomposizione.
cx a, b;
// Ruota la base della prima parte di 31,7 gradi.
ry(arctan(2)) a;
// Ruota nello stesso modo quella della seconda.
ry(arctan(2)) b;
```
```uscita
00 1/3
01 1/3
10 1/3
```

Per tre o più sistemi una decomposizione di questo genere in generale manca. Lo stato $(\ket{000} + \ket{111})/\sqrt{2}$ la possiede; quello che contiene con ampiezze uguali $\ket{001}$, $\ket{010}$ e $\ket{100}$ ne è privo, e i due rappresentano tipi diversi di entanglement.

## Approssimazione a rango ridotto {#pochi_termini}

La decomposizione risolve anche un problema di approssimazione, come trovò Schmidt per le funzioni e come Carl Eckart e Gale Young dimostrarono per le matrici nel 1936. Se si vuole sostituire $C$ con una matrice che abbia soltanto $q$ termini, la scelta migliore consiste nel conservare i $q$ valori $s_k$ più grandi, e l’errore quadratico è la somma dei quadrati di quelli trascurati. L’esperimento applica il risultato a un’immagine, considerata come la matrice dei coefficienti di uno stato: le righe corrispondono al primo sistema, le colonne al secondo.

```esperimento nome=rango
```

Un’immagine composta di bande orizzontali e verticali si riproduce con pochi termini; una diagonale ne richiede quanti sono i suoi punti. La compressione riesce quando le due parti sono poco correlate.

## Simulazione classica e rango di Schmidt {#classico}

Il medesimo principio permette di stabilire quando un calcolatore quantistico si possa simulare. Si dispongano $n$ qubit in fila, in modo che a ogni taglio della fila corrisponda una decomposizione di Schmidt, con un certo rango. Se nessun rango supera $\chi$, applicando la (7) un taglio dopo l’altro ogni ampiezza si scrive come prodotto di matrici di ordine $\chi$, una per qubit, scelta secondo il valore della cifra, e i numeri necessari sono al più $2n\chi^2$ in luogo di $2^n$.

```figura nome=catena
A ogni taglio della catena di otto qubit corrisponde una colonna di altezza proporzionale al logaritmo del rango di Schmidt, il cui valore è indicato in cifre.
```

Con 50 qubit e $\chi = 16$ bastano 25 600 numeri, mentre uno stato generico ne richiede più di un milione di miliardi. Guifré Vidal dimostrò nel 2003 che anche l’applicazione di una porta si esegue con un numero di operazioni che cresce come una potenza di $\chi$, e che un calcolo quantistico con stati puri può superare esponenzialmente quello classico soltanto se l’entanglement aumenta con le dimensioni del problema. Richard Jozsa e Noah Linden giunsero nello stesso periodo a una conclusione affine.

La condizione è necessaria ma insufficiente, giacché i circuiti composti di porte H, S e CNOT producono stati con il massimo rango possibile, e per il teorema di Gottesman e Knill si simulano ugualmente, con un metodo diverso. Il rango di Schmidt misura il costo di una rappresentazione particolare, quella per prodotti di matrici, e per la simulazione in generale fornisce soltanto un limite superiore.

## Problema: Criterio di separabilità degli stati puri {#riconoscere}

Per i seguenti stati di due qubit si dica quali siano prodotti, e per ciascuno si calcolino i coefficienti di Schmidt: $\frac{1}{5}(3\ket{00} + 4\ket{11})$; $\frac{1}{5}(3\ket{00} + 4\ket{01})$; $\frac{1}{5}(2\ket{00} + 2\ket{01} + 4\ket{10} - \ket{11})$.

```svolgimento
Il primo stato è già scritto nella forma (7) della lezione, con coefficienti $4/5$ e $3/5$. Il determinante è $12/25$, il loro prodotto.

Nel secondo la matrice ha la seconda riga nulla, il determinante è zero e lo stato è il prodotto di $\ket{0}$ per $(3\ket{0} + 4\ket{1})/5$. Il solo coefficiente è 1.

Nel terzo la somma dei quadrati è $(4 + 4 + 16 + 1)/25 = 1$, e lo stato è normalizzato. Il determinante è

$$\det C = \frac{2 \cdot (-1) - 2 \cdot 4}{25} = -\frac{2}{5}.$$

I quadrati dei coefficienti hanno somma 1 e prodotto $4/25$, e sono quindi le soluzioni di $x^2 - x + 4/25 = 0$, cioè $4/5$ e $1/5$. I coefficienti sono $2/\sqrt{5}$ e $1/\sqrt{5}$, circa 0,894 e 0,447.

Il metodo vale per ogni stato di due qubit, e richiede il solo determinante, senza le basi. Il prodotto $s_1s_2$ è massimo quando i due numeri sono uguali, e vale allora 1/2, che è pertanto anche il massimo valore assoluto del determinante.
```

## Problema: Due spin che interagiscono {#scambio}

L’energia di due spin vicini è $H = \frac{J}{4}(X \otimes X + Y \otimes Y + Z \otimes Z)$. Si trovino i livelli, si descriva l’evoluzione dello stato $\ket{01}$ e si dica per quale durata essa produca il massimo entanglement.

```svolgimento
Si calcoli l’effetto della somma dei tre prodotti sulla base. Su $\ket{00}$ e $\ket{11}$ i primi due termini si cancellano e il terzo dà 1. Su $\ket{01}$ il terzo dà $-1$, e i primi due, sommandosi, danno $2\ket{10}$. Se si indica con $F$ l’operatore che scambia i due qubit,

$$X \otimes X + Y \otimes Y + Z \otimes Z = 2F - I, \quad H = \frac{J}{4}\,(2F - I).$$

Poiché $F^2 = I$, gli autovalori di $F$ sono 1 e $-1$. Al primo corrispondono gli stati che lo scambio lascia invariati, $\ket{00}$, $\ket{11}$ e $(\ket{01} + \ket{10})/\sqrt{2}$, con energia $J/4$; al secondo il solo stato $(\ket{01} - \ket{10})/\sqrt{2}$, con energia $-3J/4$. I livelli sono due, distanti $J$, e quello inferiore è occupato da uno stato con il massimo entanglement.

Per l’evoluzione si usa la formula delle matrici con quadrato uguale all’identità. A meno di una fase comune,

$$U(t) = e^{-iJtF/2\hbar} = \cos\frac{Jt}{2\hbar}\,I - i\,\sin\frac{Jt}{2\hbar}\,F.$$

Partendo da $\ket{01}$ si trova $\cos\frac{Jt}{2\hbar}\ket{01} - i\sin\frac{Jt}{2\hbar}\ket{10}$. Dopo il tempo $\pi\hbar/J$ i due qubit si sono scambiati; dopo la metà di quel tempo le due ampiezze hanno lo stesso modulo, il determinante ha modulo 1/2 e l’entanglement è massimo. L’operazione si chiama radice dello scambio.

Daniel Loss e David DiVincenzo ne fecero nel 1998 la porta fondamentale di un calcolatore con gli spin di elettroni racchiusi in punti quantici, dove $J$ si regola abbassando la barriera fra due buche vicine. Nel 2005 un gruppo di Harvard eseguì la radice dello scambio in 180 picosecondi, un valore che corrisponde a $J = \pi\hbar/2t$, circa 5,7 microelettronvolt.
```

## Problema: Massima sovrapposizione con uno stato prodotto {#piu_vicino}

Si dimostri che il massimo di $|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})|^2$, al variare degli stati prodotto, è il quadrato del più grande coefficiente di Schmidt. Si calcoli il valore per lo stato (8) e per la coppia $(\ket{00} + \ket{11})/\sqrt{2}$.

```svolgimento
Si scriva $\ket{\Psi}$ nella forma (7), e si sviluppino i due fattori nelle basi corrispondenti, $\ket{\phi} = \sum_k a_k\ket{u_k}$ e $\ket{\chi} = \sum_k b_k\ket{w_k}$. Allora

$$|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})| = \left|\sum_k s_ka_kb_k\right| \leq s_1\sum_k |a_k|\,|b_k| \leq s_1.$$

La prima disuguaglianza sostituisce ogni $s_k$ con il più grande, la seconda è quella di Cauchy, applicata a due liste di lunghezza al più 1. L’uguaglianza si ha per $\ket{\phi} = \ket{u_1}$ e $\ket{\chi} = \ket{w_1}$.

Per lo stato (8) il massimo è 0,873. Il prodotto $\ket{00}$, che dalla (8) sembrerebbe una buona approssimazione, dà soltanto 1/3; quello ottimo si ottiene ruotando entrambi i qubit di 31,7 gradi. Per la coppia con ampiezze uguali il massimo è 1/2, e viene raggiunto da infiniti prodotti, perché i due coefficienti coincidono e ogni base può svolgere la funzione di quella di Schmidt.

Il risultato è il caso $q = 1$ del teorema di Eckart e Young. L’errore quadratico della migliore approssimazione è $1 - s_1^2$, la somma dei quadrati dei coefficienti trascurati, e dal punto di vista della misura è la probabilità che un apparecchio disposto a riconoscere quel prodotto risponda di no.
```
