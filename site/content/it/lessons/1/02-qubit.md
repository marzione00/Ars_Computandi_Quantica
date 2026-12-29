---
titolo: Il qubit e la sfera di Bloch
obiettivo: Rappresentare lo stato puro di un qubit sulla sfera di Bloch e ricavare le probabilità di misura lungo assi diversi.
simbolo: sfera
slide: 169
fonti: F. Bloch, Nuclear Induction, 1946 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | A. S. Holevo, Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel, 1973 | B. Schumacher, Quantum Coding, 1995 | Mermin, §§1.5, 1.8 | Haroche, Raimond, §§2.1, 3.3
---
Nell’interferometro della lezione 1.1 una misura fra i due divisori di fascio rivelerebbe la particella con uguale probabilità su ciascun cammino, sia con uno sfasamento nullo sia con uno sfasamento di 180°. Lasciando invece che i due fasci si ricombinino senza misurare il cammino, si ottiene con certezza l’uscita 0 nel primo caso e l’uscita 1 nel secondo. Per prevedere l’esito di questa misura occorre dunque conoscere anche la fase relativa delle due ampiezze.

I due cammini, due polarizzazioni ortogonali di un fotone o due livelli di energia di un atomo possono rappresentare gli stati di base di un **qubit**, l’unità elementare dell’informazione quantistica. Il termine nacque in una conversazione fra Benjamin Schumacher e William Wootters. Nel lavoro inviato a *Physical Review A* nel 1993 e pubblicato nel 1995, Schumacher espresse in qubit il limite di compressione di una sorgente quantistica, stabilendo così l’analogo del teorema di Shannon sulla codifica di sorgente.

## Stato puro e misura nella base di calcolo {#ampiezze}

Fissati i due stati che rappresentano le cifre 0 e 1, i vettori ortonormali corrispondenti formano la *base di calcolo* dello spazio vettoriale complesso di dimensione due associato al qubit. Rispetto a questa base ogni stato puro si scrive nella forma

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}, \quad |\alpha|^2 + |\beta|^2 = 1,$$

dove $\alpha$ e $\beta$ sono le ampiezze complesse dei due stati di base. Per la regola di Born, una misura in questa base dà zero con probabilità $|\alpha|^2$ e uno con probabilità $|\beta|^2$. La normalizzazione assicura che la somma delle due probabilità sia uno.

Dopo una misura proiettiva ideale il qubit si trova nello stato di base corrispondente all’esito osservato. Ripetendo subito la misura nella stessa base si ottiene quindi lo stesso risultato. Per stimare le ampiezze dello stato originario, a meno di una fase comune, occorre invece ripetere la preparazione ed eseguire misure in più basi, come nell’esempio di tomografia del laboratorio.

Nel programma la porta RY trasforma lo stato $\ket{0}$ in $\cos(\theta/2)\ket{0} + \sin(\theta/2)\ket{1}$. Per ottenere ampiezze reali positive pari a 3/5 e 4/5 si sceglie un angolo di rotazione il cui semiangolo abbia coseno 3/5 e seno 4/5. Le probabilità previste dalla (1) sono quindi 9/25 e 16/25.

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

Le due ampiezze complesse della (1) dipendono da quattro parametri reali, legati da una condizione di normalizzazione. Un secondo grado di libertà si elimina osservando che la moltiplicazione di entrambe le ampiezze per $e^{i\gamma}$ lascia invariate le probabilità di qualunque misura. Il fattore di fase comune si può dunque scegliere in modo che $\alpha$ sia reale e non negativo. I due parametri rimanenti si esprimono mediante gli angoli della rappresentazione

$$\ket{\psi} = \cos\frac{\theta}{2}\ket{0} + e^{i\varphi}\sin\frac{\theta}{2}\ket{1}, \quad 0 \leq \theta \leq \pi, \quad 0 \leq \varphi < 2\pi.$$

Sulla **sfera di Bloch**, di raggio unitario, l’angolo polare $\theta$ si misura a partire dal semiasse verticale positivo, mentre l’azimut $\varphi$ indica la fase relativa. I poli corrispondono agli stati $\ket{0}$ e $\ket{1}$. In ciascuno di essi una delle due ampiezze si annulla e l’azimut è indeterminato.

Questa rappresentazione deriva dallo studio del moto dei momenti magnetici nucleari pubblicato da Felix Bloch nel 1946. Richard Feynman, Frank Vernon e Robert Hellwarth la estesero nel 1957 a qualunque sistema a due livelli. Nella base di calcolo le probabilità di misura dipendono dalla sola coordinata verticale $z = \cos\theta$, secondo le identità

$$P(0) = \cos^2\frac{\theta}{2} = \frac{1 + z}{2}, \quad P(1) = \frac{1 - z}{2}.$$

Nella (2) il seno e il coseno dipendono dalla metà dell’angolo polare, mentre la fase relativa coincide con l’intero azimut. Due punti diametralmente opposti rappresentano stati ortogonali, distinguibili con certezza mediante una misura nella base che essi formano.

Ogni porta unitaria su un qubit induce una rotazione della sfera. La porta X compie mezzo giro attorno all’asse $x$, mentre S e Z producono rispettivamente un quarto di giro e mezzo giro attorno all’asse verticale. Alla porta H corrisponde una rotazione di 180° attorno alla bisettrice dei semiassi positivi $x$ e $z$.

```figura nome=sfera
Per effetto della prima porta H, il vettore di Bloch si sposta dal polo nord all’equatore. Le due porte S ne aumentano l’azimut di 90° ciascuna, a quota costante. Con l’ultima porta H il vettore raggiunge il polo sud.
```

## Distinzione di due stati equatoriali mediante la porta H {#equatore}

Tutti gli stati rappresentati sull’equatore danno zero e uno con uguale probabilità nella base di calcolo. Fra questi, gli stati $\ket{+} = (\ket{0} + \ket{1})/\sqrt{2}$ e $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$ hanno fasi relative che differiscono di 180° e occupano due punti diametralmente opposti. Per distinguerli si applica la porta H prima della misura. Dalle relazioni della lezione 1.1 si ricava infatti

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

Nella stringa 01 lo zero identifica lo stato + e l’uno lo stato −. Applicare H e poi misurare nella base di calcolo equivale dunque a misurare direttamente nella base formata dai due stati equatoriali della (4). Nel modulo 2 questa equivalenza sarà formulata in termini di osservabili.

## Stati misti e informazione classica accessibile {#classico}

La distribuzione di un bit classico è determinata dalle probabilità $p$ e $1 - p$ dei valori zero e uno. Al variare della prima probabilità fra zero e uno si percorre il segmento che congiunge i due esiti certi. Nella sfera di Bloch questo segmento corrisponde al diametro verticale, i cui punti rappresentano miscele dei due stati della base di calcolo.

Più in generale, il vettore di Bloch di una miscela di stati puri è la media dei rispettivi vettori, ponderata con le probabilità di preparazione. I punti interni alla sfera rappresentano stati misti, che si incontrano anche nella descrizione di un qubit appartenente a un sistema più ampio, come si vedrà nella lezione 1.4.

La precisione con cui si può specificare un angolo come $\varphi$ va distinta dalla quantità di informazione che una misura permette di ricavare sul messaggio codificato. Si supponga che un mittente scelga, in funzione del messaggio, lo stato di $n$ qubit e che il destinatario disponga soltanto dei qubit ricevuti. Per il teorema di Alexander Holevo del 1973, l’informazione mutua fra il messaggio e l’esito di qualunque misura, anche collettiva, è al più di $n$ bit. Nella tomografia la precisione della stima aumenta con il numero di preparazioni indipendenti, sulle quali si eseguono le misure.

## Esercizio: Preparazione dello stato equatoriale +i {#equatore_i}

A partire dallo stato iniziale del qubit, si prepari lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$, contrassegnato nella figura con +i.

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
Per raggiungere il punto +i a partire da $\ket{+}$ occorre una rotazione di 90 gradi in senso positivo attorno all’asse verticale.
```
