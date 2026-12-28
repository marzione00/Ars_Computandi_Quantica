---
titolo: Algebra
obiettivo: Verificare l’effetto di due riflessioni successive, l’invarianza dei coefficienti di Schmidt per rotazioni locali e la relazione fra un sottospazio binario e il suo ortogonale.
---
## Rotazione nel piano delle ampiezze mediante le porte Z e H {#riflessioni}

Nel piano delle ampiezze reali le porte Z e H rappresentano due riflessioni. L’asse di Z coincide con il primo asse coordinato, mentre quello di H forma con esso un angolo di 22,5°. Come si è dimostrato nel primo problema della lezione 5, applicando prima Z e poi H si ottiene una rotazione di 45°, pari al doppio dell’angolo fra i due assi.

Il circuito ripete due volte la sequenza Z, H e trasforma così lo stato $\ket{0}$ nello stato $\ket{1}$ con una rotazione complessiva di 90°. Nella vista delle ampiezze si può osservare come, alla seconda applicazione di Z, il vettore passi da 45° a −45° per effetto del cambiamento di segno della seconda componente. Per compiere un giro completo occorrono otto applicazioni della sequenza.

```esempio vista=amplitudes
// Il circuito compone due volte le riflessioni Z e H.

// Lo stato iniziale è il primo vettore della base di calcolo.
qubit q;
// La riflessione Z lascia invariato il vettore iniziale.
z q;
// La riflessione H porta il vettore a 45° rispetto al primo asse.
h q;
// La porta Z cambia l’angolo da 45° a −45°.
z q;
// L’ultima riflessione porta il vettore a 90° e rende certo l’esito 1.
h q;
```
```uscita
1 1
```

## Invarianza dei coefficienti di Schmidt per rotazioni locali {#schmidt}

La decomposizione di Schmidt di uno stato puro di due qubit contiene al più due termini. Nello stato $\frac{\sqrt{3}}{2}\ket{00} + \frac{1}{2}\ket{11}$ i vettori delle due basi di Schmidt coincidono con quelli delle basi di calcolo. Le rotazioni locali modificano i vettori delle due basi preservandone l’ortonormalità e lasciano quindi invariati i coefficienti di Schmidt, anche quando nella base di calcolo tutte e quattro le ampiezze sono diverse da zero.

Eseguendo il circuito un passo alla volta, si possono confrontare le probabilità di 00 e 11 subito dopo la porta CNOT e dopo le due rotazioni inverse. In entrambi i casi le probabilità valgono rispettivamente 3/4 e 1/4, i quadrati dei coefficienti di Schmidt.

```esempio vista=bonds
// Il circuito applica a ciascun qubit una rotazione e poi la sua inversa.

// Il qubit a funge da controllo della porta CNOT.
qubit a;
// Il qubit b è il bersaglio della porta CNOT.
qubit b;
// La rotazione assegna al primo qubit le ampiezze √3/2 e 1/2.
ry(pi/3) a;
// La porta CNOT associa le due ampiezze ai vettori 00 e 11.
cx a, b;
// La prima rotazione locale agisce sul qubit a con un angolo di 0,7 radianti.
ry(0.7) a;
// Il qubit b ruota attorno allo stesso asse di un angolo di −1,1 radianti.
ry(-1.1) b;
// La rotazione inversa sul qubit a ripristina i vettori della prima base.
ry(-0.7) a;
// La rotazione inversa sul qubit b ripristina lo stato preparato dalla CNOT.
ry(1.1) b;
```
```uscita
00 3/4
11 1/4
```

## Complemento ortogonale di un sottospazio di stringhe binarie {#ortogonale}

Le stringhe 000 e 110 formano un sottospazio di dimensione uno nello spazio delle stringhe di tre bit. Ogni stringa è ortogonale a 000, mentre l’ortogonalità a 110 impone che la somma modulo due delle prime due cifre sia nulla, ossia che le due cifre coincidano.

Il circuito prepara la sovrapposizione uniforme di 000 e 110 e applica una porta H a ciascun qubit. Le quattro stringhe che si osservano con probabilità 1/4 sono precisamente quelle che soddisfano la condizione di ortogonalità. Il prodotto delle cardinalità dei due sottospazi vale $2 \cdot 4 = 2^3$, in accordo con la formula delle dimensioni della lezione 12. La stessa trasformazione interviene nell’algoritmo di Simon del modulo 4.

```esempio vista=results
// Il circuito prepara la sovrapposizione uniforme delle stringhe del complemento ortogonale.

// Il registro q rappresenta tre cifre binarie, con la più significativa a sinistra.
qubit[3] q;
// La porta H sovrappone con uguale ampiezza i due valori della prima cifra.
h q[2];
// La porta CNOT produce la sovrapposizione uniforme di 000 e 110.
cx q[2], q[1];
// Le tre porte H annullano le ampiezze delle stringhe con le prime due cifre diverse.
h q;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```
