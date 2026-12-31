---
titolo: Il qubit e la sfera di Bloch
obiettivo: Rappresentare lo stato puro di un qubit sulla sfera di Bloch e ricavare le probabilità di misura lungo assi diversi.
simbolo: sfera
slide: 169
fonti: F. Bloch, Nuclear Induction, 1946 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | A. S. Holevo, Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel, 1973 | B. Schumacher, Quantum Coding, 1995 | Mermin, §§1.5, 1.8 | Haroche, Raimond, §§2.1, 3.3
---
Nell’interferometro della lezione 1.1, fra i due divisori di fascio la particella ha la stessa probabilità di essere rivelata su ciascun cammino, sia con uno sfasamento nullo sia con uno sfasamento di 180°. Se si lasciano ricombinare i fasci, la particella raggiunge con certezza l’uscita 0 nel primo caso e l’uscita 1 nel secondo. Per prevedere l’esito di questa misura occorre dunque conoscere anche la fase relativa delle ampiezze.

I due cammini, due polarizzazioni ortogonali di un fotone o due livelli di energia di un atomo possono rappresentare gli stati di base di un **qubit**, l’unità elementare dell’informazione quantistica. Il termine nacque in una conversazione fra Benjamin Schumacher e William Wootters. Nel lavoro inviato a *Physical Review A* nel 1993 e pubblicato nel 1995, Schumacher espresse in qubit il limite di compressione di una sorgente quantistica, stabilendo così l’analogo del teorema di Shannon sulla codifica di sorgente.

## Stato puro e misura nella base di calcolo {#ampiezze}

Scelti due stati fisici ortogonali per rappresentare le cifre 0 e 1, i corrispondenti vettori di norma uno costituiscono la *base di calcolo* dello spazio vettoriale complesso di dimensione due associato al qubit. In questa base ogni stato puro si scrive nella forma

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}, \quad |\alpha|^2 + |\beta|^2 = 1,$$

dove $\alpha$ e $\beta$ sono le ampiezze complesse dei due stati di base. Per la regola di Born, una misura in questa base dà zero con probabilità $|\alpha|^2$ e uno con probabilità $|\beta|^2$. La normalizzazione assicura che la somma delle due probabilità sia uno.

Dopo una misura proiettiva ideale il qubit si trova nello stato di base corrispondente all’esito osservato, per cui una seconda misura immediata nella stessa base riproduce con certezza la prima lettura. Per stimare le ampiezze originarie, a meno di una fase comune, si ripete invece la preparazione e si misurano gruppi distinti di qubit in basi diverse. Il primo esempio della raccolta illustra questo procedimento, detto tomografia.

La porta RY trasforma lo stato $\ket{0}$ in $\cos(\theta/2)\ket{0} + \sin(\theta/2)\ket{1}$. Nel programma si sceglie come angolo di rotazione `2 * arccos(0.6)`, così che il coseno del semiangolo valga 3/5. Poiché il semiangolo appartiene al primo quadrante, il seno è positivo e vale 4/5. Elevando al quadrato le due ampiezze si ottengono le probabilità 9/25 e 16/25.

```esempio vista=amplitudes
// Prepara un qubit con ampiezze reali 3/5 e 4/5 e lo misura nella base di calcolo.

// Il qubit parte dallo stato 0.
qubit q;
// Il bit registra l’esito della misura.
bit c;
// La rotazione assegna allo stato 0 un’ampiezza pari al coseno del semiangolo, cioè 3/5.
ry(2 * arccos(0.6)) q;
// La misura dà 0 con probabilità 9/25 e 1 con probabilità 16/25.
c = measure q;
```
```uscita
0 9/25
1 16/25
```

## Coordinate dello stato sulla sfera di Bloch {#sfera}

Per assegnare le due ampiezze complesse della (1) occorrono quattro numeri reali, legati fra loro dalla condizione di normalizzazione. Inoltre, se si moltiplicano entrambe le ampiezze per $e^{i\gamma}$, ogni proiezione dello stato acquista lo stesso fattore di modulo uno. La probabilità di ciascun esito resta dunque invariata qualunque sia la base di misura.

Si può allora scegliere la fase comune in modo da rendere $\alpha$ reale e non negativo. Per descrivere lo stato fisico bastano i due angoli che compaiono nell’espressione

$$\ket{\psi} = \cos\frac{\theta}{2}\ket{0} + e^{i\varphi}\sin\frac{\theta}{2}\ket{1}, \quad 0 \leq \theta \leq \pi, \quad 0 \leq \varphi < 2\pi.$$

Sulla **sfera di Bloch**, di raggio unitario, l’angolo polare $\theta$ si misura a partire dal semiasse verticale positivo, mentre l’azimut $\varphi$ indica la fase relativa. I poli corrispondono agli stati $\ket{0}$ e $\ket{1}$. In ciascuno di essi una delle due ampiezze si annulla e l’azimut è indeterminato.

Questa rappresentazione deriva dallo studio del moto dei momenti magnetici nucleari pubblicato da Felix Bloch nel 1946. Nel 1957 Richard Feynman, Frank Vernon e Robert Hellwarth la estesero a qualunque sistema a due livelli.

Per ricavare le probabilità nella base di calcolo basta conoscere la coordinata verticale $z = \cos\theta$. Dalla (2) e dalle formule di bisezione si ottiene

$$P(0) = \cos^2\frac{\theta}{2} = \frac{1 + z}{2}, \quad P(1) = \frac{1 - z}{2}.$$

Due punti diametralmente opposti sulla sfera rappresentano stati ortogonali, come si vede subito nel caso dei poli. Per ogni altro punto si passa al suo antipodo sostituendo all’angolo polare il suo supplementare e aumentando l’azimut di mezzo giro. Nella (2) il seno e il coseno del semiangolo si scambiano e il fattore di fase cambia segno. I due termini del prodotto scalare fra i vettori di stato si elidono. Una misura nella base formata da questi vettori distingue dunque i due stati con certezza.

Ogni porta unitaria su un qubit induce una rotazione della sfera. La porta X compie mezzo giro attorno all’asse $x$, mentre S e Z producono rispettivamente un quarto di giro e mezzo giro attorno all’asse verticale. Alla porta H corrisponde una rotazione di 180° attorno alla bisettrice dei semiassi positivi $x$ e $z$.

```figura nome=sfera
Dopo la prima porta H il vettore di Bloch ha l’estremo sull’equatore. Le due porte S ne aumentano l’azimut di 90° ciascuna lasciando invariata la quota, per cui nei tre punti equatoriali la probabilità di leggere zero è sempre 1/2. Con l’ultima porta H il vettore raggiunge il polo sud.
```

## Misura nella base degli stati + e − {#equatore}

I due punti dell’equatore che nella figura precedono e seguono la coppia di porte S rappresentano gli stati $\ket{+} = (\ket{0} + \ket{1})/\sqrt{2}$ e $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$. Sono gli stati dei cammini subito prima del secondo divisore nelle due regolazioni dell’interferometro considerate all’inizio della lezione. Per distinguerli si applica H prima di misurare nella base di calcolo. Dalla (3) di 1.1 si ricava infatti

$$H\ket{+} = \ket{0}, \quad H\ket{-} = \ket{1}.$$

```esempio vista=spheres
// Distingue gli stati + e − mediante una rotazione seguita dalla misura nella base di calcolo.

// Il qubit a serve per preparare lo stato +.
qubit a;
// Il qubit b serve per preparare lo stato −.
qubit b;
// La cifra di sinistra registra l’esito di a e quella di destra l’esito di b.
bit[2] c;
// La porta H prepara lo stato + sul primo qubit.
h a;
// La stessa porta prepara lo stato + sul secondo qubit.
h b;
// Sul secondo qubit la porta Z cambia il segno dell’ampiezza di 1 e produce lo stato −.
z b;
// Sul primo qubit la porta H trasforma lo stato + nello stato 0.
h a;
// Sul secondo qubit la stessa rotazione trasforma lo stato − nello stato 1.
h b;
// La misura del primo qubit dà 0 con certezza.
c[1] = measure a;
// La misura del secondo qubit dà 1 con certezza.
c[0] = measure b;
```
```uscita
01 1
```

Nel programma la cifra di sinistra registra la misura del qubit `a`, preparato nello stato +, e quella di destra la misura di `b`, preparato nello stato −. Si ottiene quindi sempre 01. Per un qubit in uno stato qualunque, applicare H e misurare nella base di calcolo equivale a misurare direttamente nella base dei due stati equatoriali della (4). Nel modulo 2 si esprimerà questa equivalenza in termini di osservabili.

## Stati misti e informazione classica accessibile {#classico}

Un bit classico che assuma i valori zero e uno con probabilità $p$ e $1 - p$ si può rappresentare sulla sfera di Bloch mediante la corrispondente miscela dei due stati di base. Le miscele così ottenute occupano il diametro verticale della sfera, i cui estremi corrispondono ai due esiti certi.

Il vettore di Bloch di una miscela di stati puri è la media dei rispettivi vettori, ponderata con le probabilità di preparazione. Se i due stati ai poli sono preparati con uguale probabilità, i loro vettori si compensano e si ottiene lo stato massimamente misto, rappresentato dal centro della sfera. Nella base di calcolo la miscela e lo stato + danno entrambi esiti equiprobabili. Nella base della (4) le probabilità rimangono uguali per la miscela, mentre per lo stato + il primo esito è certo.

Ai punti interni alla sfera corrispondono stati misti. Nell’interferometro della lezione 1.4, per esempio, il qubit che rappresenta il cammino può trovarsi in uno stato misto anche quando lo stato della coppia formata da quel qubit e dal rivelatore è puro.

Un angolo come $\varphi$ varia con continuità, ma la quantità di informazione che si può trasmettere scegliendone il valore è limitata. Si supponga che il mittente scelga, in funzione del messaggio, lo stato di $n$ qubit e che il destinatario disponga soltanto dei qubit ricevuti. Per il teorema di Alexander Holevo del 1973, l’informazione mutua fra il messaggio e l’esito di qualunque misura, anche collettiva, è al più di $n$ bit. La precisione crescente che si ottiene nella tomografia dipende dal numero di esemplari preparati indipendentemente nello stesso stato.

## Esercizio: Preparazione dello stato equatoriale +i {#equatore_i}

Si prepari lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$ a partire dallo stato iniziale del qubit, rappresentato dal polo nord. Si confrontino la quota e l’azimut del punto ottenuto con quelli del punto +i nella figura.

```inizio
qubit q;
// Si inseriscano le porte necessarie a raggiungere il punto +i.

```
```soluzione confronta=stato
qubit q;
// La porta H prepara lo stato + sull’equatore.
h q;
// La porta S aumenta di 90 gradi la fase relativa dell’ampiezza di 1.
s q;
```
```sbagliata
qubit q;
h q;
```
```suggerimento
Applicando `h` allo stato $\ket{0}$ si ottiene lo stato equatoriale $\ket{+}$.
```
```suggerimento
Gli stati +i e $\ket{+}$ hanno la stessa quota. Per passare dal secondo al primo occorre aumentare l’azimut di 90 gradi.
```
