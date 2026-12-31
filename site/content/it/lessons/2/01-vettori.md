---
titolo: Vettori di stato e basi di misura
obiettivo: Rappresentare uno stato puro in basi ortonormali diverse e ricavare dai prodotti scalari le probabilità di misura.
simbolo: vettori
slide: 319
fonti: W. Heisenberg, Über quantentheoretische Umdeutung, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, app. A
---
Nell’interferometro della lezione 1.1 si può rivelare la particella lungo uno dei due cammini oppure osservare da quale uscita emerga dopo la ricombinazione dei fasci. Per prevedere le probabilità degli esiti delle due misure si parte dallo stesso stato, quello immediatamente precedente alla ricombinazione. Le ampiezze che intervengono nei due calcoli sono le coordinate di un unico vettore rispetto a due diverse basi ortonormali.

La meccanica delle matrici, elaborata nel 1925 da Werner Heisenberg, Max Born e Pascual Jordan, e la meccanica ondulatoria, introdotta da Schrödinger nel 1926, trovarono una formulazione comune nell’opera di Dirac del 1930. In questa formulazione, di cui von Neumann precisò i fondamenti matematici nel 1932, gli stati puri sono rappresentati da vettori e le grandezze fisiche da operatori lineari.

Poiché per un registro di qubit lo spazio dei vettori di stato ha dimensione finita, bastano le operazioni sulle matrici studiate in Algebra per introdurre la notazione proposta da Dirac nel 1939.

## Notazione di Dirac e prodotto scalare {#ket}

Nella notazione di Dirac il simbolo $\ket{\psi}$, detto **ket**, indica un vettore. Per rappresentare uno stato puro del qubit si sceglie un ket di norma uno, le cui coordinate in una base ortonormale si dispongono in colonna. Nella **base di calcolo**, detta anche *base computazionale*, ai due vettori di base e a una loro combinazione lineare corrispondono rispettivamente le colonne

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

Al ket si associa il **bra** $\bra{\psi}$, la cui rappresentazione nella base prescelta si ottiene trasponendo la colonna del ket e coniugandone gli elementi. Moltiplicando la riga associata al primo vettore per la colonna del secondo si ottiene il **prodotto scalare**

$$\braket{\phi}{\psi} = \pmatrix{\gamma^* & \delta^*}\pmatrix{\alpha \\ \beta} = \gamma^*\alpha + \delta^*\beta,$$

dove $\gamma$ e $\delta$ sono le coordinate di $\ket{\phi}$. Se si moltiplica il primo vettore per uno scalare complesso, nella riga compare il coniugato dello scalare, mentre un fattore che moltiplica il secondo vettore rimane invariato. Il prodotto scalare è quindi antilineare nel primo argomento e lineare nel secondo, e lo scambio dei due argomenti lo trasforma nel suo complesso coniugato.

Quando i due vettori coincidono, la (2) dà la somma dei quadrati dei moduli delle ampiezze, per cui la condizione di normalizzazione si scrive $\braket{\psi}{\psi} = 1$. Due vettori si dicono **ortogonali** se il loro prodotto scalare è nullo. Poiché $\ket{0}$ e $\ket{1}$ sono ortogonali e hanno entrambi norma unitaria, formano una base **ortonormale**.

## Probabilità di misura e regola di Born {#born}

Sostituendo al primo vettore della (2) ciascuno dei due vettori della base di calcolo si ritrovano le ampiezze $\braket{0}{\psi} = \alpha$ e $\braket{1}{\psi} = \beta$. Il calcolo si estende a qualunque dimensione finita, poiché nel prodotto scalare con un vettore della base tutte le componenti lungo gli altri assi danno contributo nullo. Se a ciascun vettore di una base ortonormale $\ket{e_1}, \ldots, \ket{e_d}$ corrisponde un esito distinto della misura, la regola di Born assegna all’esito $k$ la probabilità

$$P(k) = |\braket{e_k}{\psi}|^2.$$

Ciascuna probabilità è dunque il quadrato della norma della proiezione dello stato sul corrispondente asse della base. Per il teorema di Pitagora la somma di questi quadrati è il quadrato della norma del vettore di stato e vale perciò uno, qualunque sia la base ortonormale scelta.

```figura nome=quadrati
Per ampiezze reali, le proiezioni del vettore di stato sugli assi |0⟩ e |1⟩ sono i lati di due quadrati le cui aree rappresentano le probabilità degli esiti. Quando le ampiezze sono entrambe positive, l’angolo con il primo asse è metà dell’angolo polare sulla sfera di Bloch.
```

## Misura nella base di calcolo e nella base di Hadamard {#base}

Nello stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ preparato in 1.2, una misura nella base di calcolo rivela la particella sul cammino 0 con probabilità 9/25 e sul cammino 1 con probabilità 16/25. Per prevedere gli esiti dopo la ricombinazione occorrono le coordinate dello stesso stato nella base di Hadamard, formata da $\ket{+}$ e $\ket{-}$, ossia i prodotti scalari

$$\braket{+}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \braket{-}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}},$$

dai quali si ricavano le probabilità 49/50 e 1/50. Le ampiezze 3/5 e 4/5 dei due cammini, che alla prima uscita si sommano, alla seconda si compensano quasi interamente.

Nel simulatore la porta H svolge la funzione del secondo divisore. Poiché trasforma $\ket{+}$ in $\ket{0}$ e $\ket{-}$ in $\ket{1}$, le ampiezze nella base di calcolo dopo la porta sono proprio le coordinate della (4). Leggere il bit all’uscita equivale dunque a misurare nella base di Hadamard lo stato che precede la porta.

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

## Limite di Helstrom per due stati puri equiprobabili {#distinguibilita}

Una sorgente prepara a ogni prova uno di due stati puri noti, scelti con uguale probabilità. Per identificare lo stato preparato si dispone di un unico esemplare e si deve decidere in base all’esito di una misura. Se i due stati sono ortogonali, basta misurare in una base che li contenga entrambi, mentre nel caso generale la massima probabilità di successo è data dal limite di Helstrom

$$P_{\text{max}} = \frac{1}{2}\left(1 + \sqrt{1 - |\braket{\phi}{\psi}|^2}\right).$$

La (5) dà uno per due stati ortogonali e 1/2 per due vettori che differiscono soltanto per una fase globale, poiché in quest’ultimo caso la sorgente prepara sempre lo stesso stato fisico. Se la scelta avviene fra lo stato zero e lo stato più, il quadrato del modulo del prodotto scalare vale 1/2 e la probabilità massima di successo è circa 0,854.

Per un qubit, il limite si ricava dalla geometria della sfera di Bloch come mostra un esercizio di A.10. Nel modulo 7 si riprenderà il problema della distinguibilità degli stati non ortogonali.

## Vettori di probabilità e vettori di stato {#classico}

Nella descrizione di una macchina probabilistica le componenti del vettore sono le probabilità delle singole configurazioni. Per un registro quantistico in uno stato puro sono le ampiezze, dalle quali si ricavano le probabilità mediante la (3). Come mostra la tabella, la condizione che la somma delle probabilità valga uno impone nei due casi vincoli diversi sulle matrici che descrivono l’evoluzione in un passo.

| | Macchina probabilistica | Sistema quantistico |
|---|---|---|
| Componenti | reali non negative | complesse |
| Normalizzazione | somma delle componenti uguale a 1 | somma dei quadrati dei moduli uguale a 1 |
| Evoluzione in un passo | matrice stocastica per colonne | matrice unitaria |
| Probabilità nella base scelta | valore della componente | quadrato del modulo della componente |

In una matrice stocastica per colonne ogni colonna descrive la distribuzione degli esiti a partire da una configurazione certa, per cui i suoi elementi sono non negativi e hanno somma uno. Le distribuzioni di probabilità formano un simplesso i cui vertici corrispondono alle configurazioni certe.

Si supponga che anche l’inversa della matrice sia stocastica. Se l’immagine di un vertice fosse interna a un segmento che unisce due distribuzioni distinte, applicando l’inversa si otterrebbe un segmento del simplesso con il vertice di partenza al suo interno, in contraddizione con la definizione di vertice. La trasformazione manda dunque vertici in vertici e, poiché è invertibile, li permuta.

Nel caso del qubit, le rotazioni usate nella lezione 1.2 per preparare lo stato sono reversibili e dipendono con continuità da un angolo. Al variare dell’angolo le ampiezze possono cambiare, mentre la norma del vettore di stato rimane costante. Da questa proprietà, richiesta per ogni stato iniziale, si ricava la condizione di unitarietà della matrice di una porta.

## Esercizio: Preparazione dello stato ortogonale {#ortogonale}

Si completi il circuito in modo da trasformare lo stato $(3\ket{0} + 4\ket{1})/5$ in uno stato ortogonale a quello assegnato. Il complemento ortogonale del vettore dato ha dimensione uno, per cui tutte le soluzioni di norma unitaria differiscono soltanto per una fase globale.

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
