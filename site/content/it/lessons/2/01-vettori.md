---
titolo: Vettori di stato e basi di misura
obiettivo: Rappresentare uno stato puro in basi ortonormali diverse e ricavare dai prodotti scalari le probabilità di misura.
simbolo: vettori
slide: 319
fonti: W. Heisenberg, Über quantentheoretische Umdeutung, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, app. A
---
Nell’interferometro della lezione 1.1 si può scegliere se rivelare la particella lungo uno dei due cammini oppure a una delle uscite del secondo divisore di fascio. Le due misure si possono riferire entrambe allo stato che precede la ricombinazione. Le ampiezze da cui si ricavano le probabilità degli esiti sono allora le coordinate dello stesso vettore in due diverse basi ortonormali.

La rappresentazione degli stati puri mediante vettori e delle grandezze fisiche mediante operatori lineari è comune alla meccanica delle matrici, elaborata nel 1925 da Werner Heisenberg, Max Born e Pascual Jordan, e alla meccanica ondulatoria, introdotta da Schrödinger nel 1926. Dirac ne diede una formulazione unitaria nel 1930 e von Neumann ne precisò i fondamenti matematici nel 1932. Poiché lo spazio degli stati di un registro di qubit ha dimensione finita, per introdurre la notazione di Dirac del 1939 bastano le operazioni sulle matrici studiate nella parte dedicata all’Algebra.

## Notazione di Dirac e prodotto scalare {#ket}

Nella notazione di Dirac il simbolo $\ket{\psi}$, detto **ket**, indica il vettore di norma uno che rappresenta lo stato puro del qubit. Fissata una base ortonormale, si dispongono in colonna le sue due componenti complesse. Nella **base di calcolo**, detta anche *base computazionale*, le colonne che rappresentano i due vettori di base e una loro combinazione lineare sono

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

Al ket si associa il **bra** $\bra{\psi}$, che nella stessa base è rappresentato dalla riga ottenuta per trasposizione e coniugazione della colonna. Moltiplicando la riga del primo vettore per la colonna del secondo si ottiene il **prodotto scalare**

$$\braket{\phi}{\psi} = \pmatrix{\gamma^* & \delta^*}\pmatrix{\alpha \\ \beta} = \gamma^*\alpha + \delta^*\beta,$$

dove $\gamma$ e $\delta$ sono le componenti di $\ket{\phi}$. Per la presenza del coniugato nella riga, il prodotto scalare è antilineare nel primo argomento e lineare nel secondo. Scambiando gli argomenti si ottiene il complesso coniugato del prodotto iniziale.

Quando i due vettori coincidono, la (2) dà la somma dei quadrati dei moduli delle ampiezze, per cui la condizione di normalizzazione si scrive $\braket{\psi}{\psi} = 1$. Due vettori si dicono **ortogonali** se il loro prodotto scalare è nullo. Poiché $\ket{0}$ e $\ket{1}$ sono ortogonali e hanno entrambi norma unitaria, formano una base **ortonormale**.

## La regola di Born {#born}

Nella base di calcolo, sostituendo al primo vettore della (2) ciascuno dei due vettori di base, si ritrovano le ampiezze $\braket{0}{\psi} = \alpha$ e $\braket{1}{\psi} = \beta$. Il procedimento si estende a spazi di dimensione arbitraria. Se a ciascun vettore di una base ortonormale $\ket{e_1}, \ldots, \ket{e_d}$ corrisponde un esito distinto della misura, la regola di Born assegna all’esito $k$ la probabilità

$$P(k) = |\braket{e_k}{\psi}|^2.$$

Per il teorema di Pitagora, la somma dei quadrati delle norme delle proiezioni ortogonali sugli assi della base è uguale al quadrato della norma del vettore. La normalizzazione dello stato garantisce quindi che le probabilità date dalla (3) abbiano somma uno in qualunque base ortonormale.

```figura nome=quadrati
Nel piano delle ampiezze reali, i quadrati costruiti sulle proiezioni del vettore lungo gli assi |0⟩ e |1⟩ hanno per aree le probabilità dei due esiti. Per ampiezze positive, l’angolo con il primo asse è metà dell’angolo polare sulla sfera di Bloch.
```

## Misura nella base di calcolo e nella base di Hadamard {#base}

Nello stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ una misura nella base di calcolo dà zero con probabilità 9/25 e uno con probabilità 16/25. Per una misura nella base di Hadamard, formata da $\ket{+}$ e $\ket{-}$, occorre invece calcolare i prodotti scalari

$$\braket{+}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \braket{-}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}},$$

dai quali si ricavano le probabilità 49/50 e 1/50. La piccola probabilità del secondo esito dipende dalla cancellazione parziale dei due termini che concorrono alla sua ampiezza.

Nel simulatore la lettura avviene nella base di calcolo. Per misurare il qubit nella base di Hadamard si interpone fra la preparazione e la lettura una porta H, che trasforma $\ket{+}$ in $\ket{0}$ e $\ket{-}$ in $\ket{1}$. Le due ampiezze in uscita dalla porta sono pertanto i prodotti scalari della (4).

```esempio vista=amplitudes
// Il circuito misura nella base di Hadamard un qubit di ampiezze 3/5 e 4/5.

// Il qubit si trova inizialmente nello stato 0.
qubit q;
// Il bit vale 0 per l’esito più e 1 per l’esito meno.
bit c;
// La rotazione prepara le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) q;
// La porta H trasforma i vettori della base di Hadamard in quelli della base di calcolo.
h q;
// La lettura dà 0 con probabilità 49/50 e 1 con probabilità 1/50.
c = measure q;
```
```uscita
0 49/50
1 1/50
```

## Discriminazione fra due stati puri {#distinguibilita}

Una sorgente prepara con uguale probabilità uno di due stati puri noti. Per stabilire quale dei due sia stato preparato si dispone di un solo esemplare e a ogni prova occorre dare una risposta. Se gli stati sono ortogonali, una misura in una base che li comprende entrambi consente di identificarli con certezza. Nel caso generale la massima probabilità di successo è data dal limite di Helstrom

$$P_{\text{max}} = \frac{1}{2}\left(1 + \sqrt{1 - |\braket{\phi}{\psi}|^2}\right).$$

Per stati ortogonali la (5) dà una probabilità di successo pari a uno, mentre per due vettori che differiscono soltanto per una fase globale dà 1/2, poiché entrambi rappresentano lo stesso stato fisico. Se la sorgente prepara lo stato zero oppure lo stato più, il quadrato del modulo del prodotto scalare vale 1/2 e la probabilità massima di successo è circa 0,854. Un esercizio della lezione A.10 ricava il limite per un qubit a partire dalla rappresentazione sulla sfera di Bloch. Il modulo 7 riprende la questione della distinguibilità degli stati non ortogonali.

## Vettori di probabilità e vettori di stato {#classico}

Anche per una macchina probabilistica si possono disporre in colonna i coefficienti che descrivono lo stato. A ciascuna configurazione corrisponde direttamente una probabilità, mentre per un registro quantistico in uno stato puro la probabilità si ricava dalla corrispondente ampiezza mediante la (3). La tabella confronta un passo della macchina con l’evoluzione di un registro isolato fra due misure.

| | Macchina probabilistica | Sistema quantistico |
|---|---|---|
| Componenti | reali non negative | complesse |
| Normalizzazione | somma delle componenti uguale a 1 | somma dei quadrati dei moduli uguale a 1 |
| Evoluzione in un passo | matrice stocastica per colonne | matrice unitaria |
| Probabilità nella base scelta | valore della componente | quadrato del modulo della componente |

Una matrice stocastica per colonne ha elementi non negativi e ogni sua colonna ha somma uno. Le distribuzioni di probabilità formano un simplesso, i cui vertici corrispondono alle configurazioni certe. Se anche l’inversa della matrice è stocastica, a ogni vertice deve corrispondere un vertice. In caso contrario, applicando l’inversa a una combinazione convessa di distribuzioni distinte, si esprimerebbe il vertice di partenza come combinazione convessa di altri punti del simplesso. Le sole trasformazioni reversibili di questo tipo sono quindi le permutazioni.

Per un vettore di stato la condizione di norma unitaria consente invece intere famiglie di trasformazioni reversibili che dipendono con continuità da un angolo, come le rotazioni impiegate per preparare il qubit. La lezione seguente ne studia la rappresentazione mediante matrici unitarie.

## Esercizio: Preparazione dello stato ortogonale {#ortogonale}

Si completi il circuito in modo da trasformare lo stato $(3\ket{0} + 4\ket{1})/5$ in uno stato ortogonale. In dimensione due il sottospazio ortogonale al vettore assegnato ha dimensione uno, per cui tutti i suoi vettori unitari differiscono soltanto per una fase globale.

```inizio
qubit q;
// La rotazione prepara lo stato assegnato.
ry(2 * arccos(0.6)) q;
// Si aggiungano le porte necessarie per preparare lo stato ortogonale.

```
```soluzione confronta=stato
qubit q;
ry(2 * arccos(0.6)) q;
// La porta X scambia le due ampiezze, che diventano 4/5 e 3/5.
x q;
// La porta Z cambia il segno della seconda ampiezza e annulla il prodotto scalare con il vettore iniziale.
z q;
```
```sbagliata
qubit q;
ry(2 * arccos(0.6)) q;
x q;
```
```suggerimento
Se le componenti del vettore $(a, b)$ sono reali, il vettore $(b, -a)$ ha la stessa norma ed è ortogonale al primo.
```
