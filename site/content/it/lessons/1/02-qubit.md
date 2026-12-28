---
titolo: Il qubit e la sfera di Bloch
obiettivo: Descrivere lo stato di un qubit mediante le ampiezze e rappresentarlo come punto di una sfera.
simbolo: sfera
slide: 169
fonti: F. Bloch, Nuclear Induction, 1946 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | A. S. Holevo, Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel, 1973 | B. Schumacher, Quantum Coding, 1995 | Mermin, §§1.5, 1.8 | Haroche, Raimond, §§2.1, 3.3
---
La lezione precedente ha trattato due cammini; la descrizione ottenuta si applica senza modifiche a qualunque sistema fisico che possieda due stati distinguibili, quali le due polarizzazioni di un fotone, le due orientazioni dello spin di un elettrone o due livelli di energia di un atomo. L’osservazione che tali sistemi costituiscono l’unità naturale dell’informazione quantistica, come il bit lo è di quella classica, si consolidò negli anni Novanta, e il termine **qubit**, nato in una conversazione fra Benjamin Schumacher e William Wootters, si affermò con l’articolo che Schumacher consegnò nel 1993 e pubblicò nel 1995, nel quale è dimostrato per gli stati quantistici l’analogo del primo teorema di Shannon.

## Le ampiezze {#ampiezze}

Lo stato di un qubit è una combinazione

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}, \quad |\alpha|^2 + |\beta|^2 = 1,$$

nella quale $\alpha$ e $\beta$ sono numeri complessi. Una lettura restituisce 0 con probabilità $|\alpha|^2$ e 1 con probabilità $|\beta|^2$, secondo la regola di Born, e la condizione di normalizzazione esprime la certezza che si ottenga uno dei due esiti. Dopo la lettura il qubit si trova nello stato corrispondente al risultato, sicché una seconda lettura immediata lo conferma. L’operazione è irreversibile: da un singolo esito è impossibile risalire alle ampiezze, che si possono soltanto stimare preparando molte volte lo stesso stato.

Il programma seguente prepara lo stato di ampiezze 3/5 e 4/5 mediante la porta RY, che ruota lo stato $\ket{0}$ in $\cos(\theta/2)\ket{0} + \sin(\theta/2)\ket{1}$.

```esempio vista=amplitudes
// Prepara un qubit con ampiezze 3/5 e 4/5 e lo legge.

// Il qubit si trova inizialmente nello stato 0.
qubit q;
// Il bit conserva l’esito.
bit c;
// L’angolo è scelto in modo che il coseno della sua metà valga 3/5.
ry(2 * arccos(0.6)) q;
// L’esito è 0 con probabilità 9/25 e 1 con probabilità 16/25.
c = measure q;
```
```uscita
0 9/25
1 16/25
```

## La sfera di Bloch {#sfera}

La (1) contiene quattro numeri reali, ma due di essi sono superflui. La normalizzazione ne elimina uno; l’altro si elimina osservando che due stati che differiscono per un fattore comune $e^{i\gamma}$ danno le stesse probabilità in qualunque misura, poiché il fattore scompare nel quadrato del modulo, e che si può quindi scegliere $\alpha$ reale e non negativo. Lo stato risulta così determinato da due angoli:

$$\ket{\psi} = \cos\frac{\theta}{2}\ket{0} + e^{i\varphi}\sin\frac{\theta}{2}\ket{1}, \quad 0 \leq \theta \leq \pi, \quad 0 \leq \varphi < 2\pi.$$

Essi individuano un punto su una sfera di raggio unitario, con $\theta$ misurato dal polo superiore e $\varphi$ attorno all’asse verticale. La rappresentazione deriva dal lavoro con cui Felix Bloch descrisse, nel 1946, il moto dei momenti magnetici nucleari in un campo esterno, e fu estesa nel 1957 a ogni sistema con due livelli da Richard Feynman, Frank Vernon e Robert Hellwarth. I poli corrispondono a $\ket{0}$ e $\ket{1}$, e le probabilità della lettura dipendono dalla sola altezza $z = \cos\theta$:

$$P(0) = \cos^2\frac{\theta}{2} = \frac{1 + z}{2}, \quad P(1) = \frac{1 - z}{2}.$$

Gli angoli della (2) sono dimezzati rispetto a quelli della sfera, e due punti diametralmente opposti rappresentano perciò stati ortogonali, cioè distinguibili con certezza mediante una misura opportuna. Ogni porta su un solo qubit corrisponde a una rotazione della sfera attorno a un asse: la porta X compie mezzo giro attorno all’asse $x$, le porte S e Z ruotano di 90° e di 180° attorno all’asse verticale, la porta H di 180° attorno alla bisettrice degli assi $x$ e $z$.

```figura nome=sfera
Lo stato di un qubit sulla sfera di Bloch durante la successione di porte H, S, S, H. La traccia mostra la rotazione compiuta da ciascuna.
```

## Stati con le stesse probabilità {#equatore}

Tutti i punti dell’equatore danno 0 e 1 con probabilità 1/2, e una misura diretta è incapace di distinguerli. I due stati $\ket{+} = (\ket{0} + \ket{1})/\sqrt{2}$ e $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$ occupano tuttavia due punti opposti dell’equatore. La porta H sposta il primo al polo nord e il secondo al polo sud. Una misura permette così di distinguerli con certezza. Infatti

$$H\ket{+} = \ket{0}, \quad H\ket{-} = \ket{1}.$$

```esempio vista=spheres
// Distingue con certezza due stati che danno le stesse probabilità.

// Il primo qubit verrà preparato nello stato più.
qubit a;
// Il secondo qubit verrà preparato nello stato meno.
qubit b;
// Il bit c[1] riceve l’esito di a, il bit c[0] quello di b.
bit[2] c;
// Porta il primo qubit nello stato più.
h a;
// Porta il secondo qubit nello stesso stato.
h b;
// Cambia il segno dell’ampiezza di 1 nel secondo qubit: una lettura diretta non rivelerebbe la differenza.
z b;
// Ruota il primo qubit dall’equatore al polo superiore.
h a;
// La stessa rotazione porta il secondo qubit al polo inferiore.
h b;
// Legge il primo qubit, che vale sempre 0.
c[1] = measure a;
// Legge il secondo qubit, che vale sempre 1.
c[0] = measure b;
```
```uscita
01 1
```

L’informazione ottenibile da un qubit dipende dunque dalla misura prescelta, e una rotazione che precede la lettura equivale a scegliere un’altra misura. Il modulo 2 darà a questa osservazione la forma generale, mediante la nozione di osservabile.

## Il corrispettivo classico {#classico}

L’analogo classico della (1) è un bit casuale, descritto dalle probabilità $p$ e $1 - p$. Il suo insieme di stati è un segmento, i cui estremi sono i due valori certi; il segmento si ritrova nella sfera come diametro verticale, e ogni punto interno di quest’ultima rappresenta un qubit di cui si possiede una conoscenza incompleta. Lo spazio degli stati certi, che per il bit si riduce a due punti, è per il qubit una superficie continua.

La continuità potrebbe suggerire che un qubit contenga una quantità illimitata di informazione, dato che l’angolo $\varphi$ ha infinite cifre. Un teorema dimostrato da Alexander Holevo nel 1973 lo esclude: l’informazione che si può ricavare con qualunque misura da $n$ qubit, preparati in stati scelti dal mittente, è al massimo di $n$ bit. Le ampiezze determinano il calcolo e rimangono in gran parte inaccessibili alla lettura; la progettazione degli algoritmi quantistici consiste perciò soprattutto nel disporle in modo che i pochi bit ricavabili contengano la risposta cercata.

## Esercizio: Un punto dell’equatore {#equatore_i}

Si prepari lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$, indicato con +i nella figura.

```inizio
qubit q;
// Le porte che preparano lo stato.

```
```soluzione confronta=stato
qubit q;
// Porta lo stato sull’equatore, nel punto più.
h q;
// Aggiunge una fase di 90 gradi al termine 1.
s q;
```
```sbagliata
qubit q;
h q;
```
```suggerimento
La porta `h` conduce da $\ket{0}$ al punto $\ket{+}$, che appartiene all’equatore.
```
```suggerimento
Dal punto $\ket{+}$ al punto cercato la distanza è un quarto di giro attorno all’asse verticale.
```
