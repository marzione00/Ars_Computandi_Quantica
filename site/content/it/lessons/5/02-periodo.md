---
titolo: La ricerca del periodo
obiettivo: Determinare con una misura il periodo di una moltiplicazione modulare.
simbolo: periodo
slide: 152
fonti: P. W. Shor, Algorithms for Quantum Computation: Discrete Logarithms and Factoring, 1994 | P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | Mermin, §§3.4, 3.7
---
Nella primavera del 1994 Peter Shor, ricercatore dei Bell Laboratories, trovò un algoritmo quantistico per i logaritmi discreti e, nella stessa settimana in cui lo espose in un seminario, uno per la fattorizzazione. Il punto di partenza era il lavoro di Daniel Simon: sostituendo allo XOR l’addizione fra interi, e alla trasformata di Walsh–Hadamard quella di Fourier, lo stesso schema permette di trovare il periodo di una funzione definita sui numeri naturali. La notizia si diffuse prima ancora che l’articolo fosse scritto, e il calcolo quantistico, coltivato fino ad allora da pochi specialisti, divenne un campo di ricerca riconosciuto.

## L’ordine di un numero {#ordine}

Siano $a$ e $N$ due interi privi di divisori comuni. Le potenze di $a$, ridotte modulo $N$, assumono un numero finito di valori e prima o poi si ripetono; poiché la moltiplicazione per $a$ è invertibile, la prima ripetizione è il valore 1. Il più piccolo intero positivo $r$ per il quale

$$a^r \equiv 1 \pmod{N}$$

si chiama **ordine** di $a$ modulo $N$, ed è il periodo della funzione $f(x) = a^x \bmod N$. Per $a = 2$ e $N = 15$ i resti sono 1, 2, 4, 8, 1, 2, 4, 8, e l’ordine è 4.

Quando $N$ ha centinaia di cifre l’ordine è in genere confrontabile con $N$ stesso, e il calcolo successivo delle potenze fino alla ripetizione è impraticabile. Il valore della funzione in un singolo punto si ottiene invece rapidamente, anche per $x$ enorme, mediante quadrati successivi: si calcolano $a$, $a^2$, $a^4$, $a^8$, e si moltiplicano fra loro quelli che corrispondono alle cifre 1 di $x$. Il numero delle moltiplicazioni è al più il doppio del numero delle cifre binarie di $x$.

## Lo schema dell’algoritmo {#schema}

Il circuito impiega un registro `a` per l’esponente, con $Q = 2^t$ valori possibili, e un registro `b` per il resto. Dopo le porte H e il calcolo reversibile di $f$ lo stato è

$$\frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} \ket{x}\ket{a^x \bmod N}.$$

Si supponga di leggere il registro `b`: gli esponenti compatibili con il resto osservato formano la progressione $x_0, x_0 + r, x_0 + 2r, \ldots$, e il registro `a` si riduce alla loro sovrapposizione. Una lettura diretta fornirebbe uno di essi a caso, e poiché $x_0$ varia a ogni esecuzione non se ne potrebbe ricavare $r$. La trasformata di Fourier elimina la dipendenza da $x_0$: una traslazione della successione moltiplica i coefficienti per una fase e ne lascia invariati i moduli.

Se $r$ divide $Q$, i termini della progressione sono $Q/r$ e l’ampiezza dell’esito $y$ risulta proporzionale a

$$\sum_{j=0}^{Q/r - 1} e^{2\pi i\, j r y / Q},$$

che vale $Q/r$ quando $y$ è un multiplo di $Q/r$ e si annulla in ogni altro caso, perché gli addendi si distribuiscono uniformemente lungo la circonferenza. Gli esiti possibili sono pertanto gli $r$ numeri

$$y = k\,\frac{Q}{r}, \quad k = 0, 1, \ldots, r - 1,$$

ciascuno con probabilità $1/r$. Come nell’algoritmo di Simon, la misura del secondo registro si può omettere senza modificare le probabilità.

```figura nome=pettine
Nel registro degli esponenti per a = 2, N = 15 e Q = 16, i colori distinguono i resti e le colonne rosse indicano i moduli delle ampiezze dopo la trasformata.
```

## Un circuito per la moltiplicazione modulo 15 {#moltiplicare}

La base 2 e il modulo 15 consentono un circuito di dimensioni minime. Raddoppiare un numero di quattro bit modulo 15 equivale a far scorrere le cifre di un posto verso sinistra, riportando in fondo quella che esce, giacché $16 \equiv 1$; tre scambi sono sufficienti. Il calcolo di $2^x$ applica la moltiplicazione per 2 quando la cifra $x_0$ vale 1, quella per $2^2 = 4$ quando vale 1 la cifra $x_1$, e nessuna operazione per la cifra $x_2$, poiché $2^4 = 16 \equiv 1$.

```esempio vista=results
// Cerca il periodo di 2^x modulo 15.

// Il registro contiene l’esponente, da 0 a 7.
qubit[3] a;
// Il registro contiene il resto della potenza.
qubit[4] b;
// Tre bit conservano la lettura del primo registro.
bit[3] c;
// Definisce la moltiplicazione per 2 modulo 15, uno scorrimento ciclico di un posto.
gate per2 a, b, d, e {
  // Porta la seconda cifra al primo posto.
  swap a, b;
  // Porta la terza cifra al secondo posto.
  swap b, d;
  // Porta la quarta cifra al terzo posto e la prima all’ultimo.
  swap d, e;
}
// Definisce la moltiplicazione per 4 modulo 15, uno scorrimento di due posti.
gate per4 a, b, d, e {
  // Scambia la prima e la terza cifra.
  swap a, d;
  // Scambia la seconda e la quarta cifra.
  swap b, e;
}
// Definisce la trasformata su tre qubit, con a come cifra più significativa.
gate qft3 a, b, d {
  // Elabora la prima cifra.
  h a;
  // Aggiunge il contributo della seconda cifra.
  cp(pi/2) b, a;
  // Aggiunge il contributo della terza cifra.
  cp(pi/4) d, a;
  // Elabora la seconda cifra.
  h b;
  // Aggiunge il contributo della terza cifra.
  cp(pi/2) d, b;
  // Elabora la terza cifra.
  h d;
  // Riporta le cifre nell’ordine corretto.
  swap a, d;
}
// Prepara la sovrapposizione degli otto esponenti.
h a;
// Assegna al secondo registro il valore iniziale 1.
x b[0];
// Moltiplica per 2 se la cifra x0 dell’esponente vale 1.
ctrl @ per2 a[0], b[3], b[2], b[1], b[0];
// Moltiplica per 4 se la cifra x1 vale 1.
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
// Applica la trasformata inversa al registro degli esponenti.
inv @ qft3 a[2], a[1], a[0];
// Legge un multiplo di 8 diviso per il periodo.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

Con $Q = 8$ e $r = 4$ la (4) prevede gli esiti 0, 2, 4 e 6, come si osserva. L’impiego della trasformata inversa al posto di quella diretta cambia il segno delle fasi e lascia uguali le probabilità.

## Dalla lettura al periodo {#leggere}

Ogni lettura $y$ fornisce la frazione $y/Q = k/r$, che ridotta ai minimi termini ha come denominatore $r$ oppure un suo divisore.

| Lettura | Frazione | Denominatore |
|---|---|---|
| 010 | 2/8 = 1/4 | 4 |
| 110 | 6/8 = 3/4 | 4 |
| 100 | 4/8 = 1/2 | 2, un divisore di 4 |
| 000 | 0 | nessuna informazione |

Il valore trovato si controlla immediatamente, verificando la (1). Se il controllo fallisce si ripete l’esecuzione, e i denominatori ottenuti in prove diverse si combinano mediante il minimo comune multiplo. La probabilità che $k$ e $r$ siano privi di divisori comuni diminuisce con $r$ molto lentamente, sicché poche ripetizioni sono sufficienti anche per numeri molto grandi.

L’esempio è favorevole sotto due aspetti, poiché il periodo divide $Q$ e la moltiplicazione è un semplice scorrimento. La prima condizione verrà abbandonata nella prossima lezione; quanto alla seconda, per un modulo generico occorre un circuito aritmetico completo, che con i metodi elementari impiega un numero di porte dell’ordine di $n^3$ per numeri di $n$ bit, e che costituisce quasi per intero il costo dell’algoritmo.

## Il costo della ricerca classica del periodo {#classico}

Il migliore procedimento generale per trovare un periodo consultando la funzione come una scatola chiusa cerca una collisione, e richiede un numero di valutazioni dell’ordine di $\sqrt{r}$: con numeri di 600 cifre esso è fuori questione. Il problema di Shor si distingue tuttavia da quello di Simon in un aspetto essenziale, perché la funzione $a^x \bmod N$ è assegnata mediante una formula, e un algoritmo classico può sfruttarne la struttura. Il vantaggio quantistico non è quindi dimostrato: si fonda sull’assenza di un procedimento classico efficiente, cercato senza successo da quando la questione assunse importanza pratica, e dal quale, per la riduzione che la quarta lezione esporrà, si otterrebbe anche un metodo rapido di fattorizzazione.

## Esercizio: Il periodo della base 4 {#base_4}

Si completi il circuito affinché calcoli $4^x \bmod 15$, il cui periodo è 2.

```inizio
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// La moltiplicazione controllata.

inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// La cifra x0 comporta un fattore 4; per le altre i fattori sono 16 e 256, entrambi con resto 1.
ctrl @ per4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
Si scriva $4^x = 4^{x_0} \cdot 16^{x_1} \cdot 256^{x_2}$ e si calcolino i resti dei tre fattori.
```
