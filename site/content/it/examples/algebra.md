---
titolo: Algebra
obiettivo: Verificare l’effetto di due riflessioni successive, l’invarianza dei coefficienti di Schmidt per rotazioni locali e la relazione fra un sottospazio binario e il suo ortogonale.
---
## Rotazione nel piano delle ampiezze mediante le porte Z e H {#riflessioni}

Nel piano delle ampiezze reali le porte Z e H rappresentano due riflessioni. L’asse di Z coincide con il primo asse coordinato e quello di H forma con esso un angolo di 22,5°. Per il risultato dimostrato nel primo problema della lezione A.5, la successione delle due riflessioni, prima Z e poi H, equivale a una rotazione di 45°, il doppio dell’angolo fra i due assi.

Il circuito ripete la sequenza due volte. Per seguire il moto del vettore nella vista Ampiezze si torni allo stato iniziale con «Da capo» e si avanzi con «Passo». A partire da $\ket{0}$ la prima coppia di riflessioni porta il vettore a 45°. La seconda applicazione di Z cambia il segno della seconda componente e porta l’angolo a −45°, lasciando invariate le probabilità. L’ultima porta H riflette il vettore attorno all’asse inclinato di 22,5° e lo porta nella direzione a 90°, corrispondente a $\ket{1}$. Per compiere un giro completo occorrono otto applicazioni della sequenza.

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

La decomposizione di Schmidt di uno stato puro di due qubit contiene al più due termini. Nello stato $\frac{\sqrt{3}}{2}\ket{00} + \frac{1}{2}\ket{11}$ le due basi di Schmidt coincidono con le rispettive basi di calcolo. Ruotando separatamente i due qubit si trasformano i vettori delle basi di Schmidt senza alterarne l’ortonormalità. Si ottiene quindi una decomposizione dello stato trasformato con gli stessi due coefficienti, anche quando nella base di calcolo compaiono quattro ampiezze diverse da zero.

Nella vista Ampiezze si confrontino il secondo, il quarto e il sesto passo del circuito. Subito dopo la porta CNOT le sole stringhe con probabilità diversa da zero sono 00 e 11. Le loro probabilità, 3/4 e 1/4, sono i quadrati dei coefficienti di Schmidt. Dopo le due rotazioni locali si possono osservare tutte e quattro le stringhe. Applicando le rotazioni inverse si ritrovano nella base di calcolo le due probabilità iniziali.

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

Le stringhe 000 e 110 formano un sottospazio di dimensione uno nello spazio delle stringhe di tre bit. Per determinarne il complemento ortogonale basta considerare il generatore 110. Il prodotto con questo vettore è la somma modulo due delle prime due cifre della stringa in esame. Le due cifre devono dunque coincidere, mentre la terza è libera.

Il circuito prepara la sovrapposizione uniforme di 000 e 110 e applica una porta H a ciascun qubit. Le stringhe 000, 001, 110 e 111, ciascuna con probabilità 1/4, esauriscono le possibilità appena individuate. Il prodotto delle cardinalità dei due sottospazi è $2 \cdot 4 = 2^3$, in accordo con la formula delle dimensioni della lezione A.12. La stessa trasformazione interviene nell’algoritmo di Simon del modulo 4.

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
