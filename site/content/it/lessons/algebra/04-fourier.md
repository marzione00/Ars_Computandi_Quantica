---
titolo: Analisi di Fourier
obiettivo: Scomporre una funzione in armoniche e ricavare il vincolo che lega la durata di un segnale alla sua estensione in frequenza.
simbolo: periodo
fonti: J. Fourier, Théorie analytique de la chaleur, 1822 | P. G. L. Dirichlet, Sur la convergence des séries trigonométriques, 1829 | H. Wilbraham, On a Certain Periodic Function, 1848 | J. W. Gibbs, Fourier’s Series, 1899 | E. T. Whittaker, On the Functions which are Represented by the Expansions of the Interpolation-Theory, 1915 | H. Nyquist, Certain Topics in Telegraph Transmission Theory, 1928 | C. E. Shannon, Communication in the Presence of Noise, 1949 | J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | N. Ahmed, T. Natarajan, K. R. Rao, Discrete Cosine Transform, 1974 | H. D. Lüke, The Origins of the Sampling Theorem, 1999 | Lay, §6.8 | Zee, pp. 104, 115–116
---
Verso la metà del Settecento Daniel Bernoulli sostenne che ogni movimento di una corda tesa è una sovrapposizione di oscillazioni sinusoidali, le cui frequenze sono multiple di quella fondamentale. Jean le Rond d’Alembert e Leonhard Euler obiettarono che una somma di funzioni così regolari non avrebbe potuto riprodurre una forma qualsiasi, e Joseph-Louis Lagrange condivise la loro opinione. La questione si riaprì quando Joseph Fourier, studiando la propagazione del calore, presentò all’Istituto di Francia nel dicembre del 1807 una memoria nella quale rappresentava con serie trigonometriche distribuzioni di temperatura arbitrarie. Lagrange si oppose alla pubblicazione, e l’opera completa apparve soltanto nel 1822. Una dimostrazione soddisfacente, con le ipotesi necessarie, fu data nel 1829 da Peter Gustav Lejeune Dirichlet.

Con gli strumenti delle tre lezioni precedenti il problema si formula in poche parole. Le sinusoidi sono una base ortogonale di uno spazio di funzioni, e i coefficienti della serie sono le coordinate in quella base, calcolate mediante proiezioni. Rimane da spiegare perché questa base sia preferibile a ogni altra, e la ragione sarà individuata nel comportamento delle onde rispetto alle traslazioni.

## Le sinusoidi come base {#base}

Si considerino le funzioni reali definite fra 0 e $L$ e nulle agli estremi, come la forma di una corda fissata. Le funzioni $\sin(n\pi x/L)$, con $n$ intero positivo, appartengono allo spazio, e il prodotto di due di esse si trasforma in una differenza di coseni:

$$\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \frac{1}{2}\int_0^L \left[\cos\frac{(m-n)\pi x}{L} - \cos\frac{(m+n)\pi x}{L}\right]dx.$$

L’integrale di $\cos(k\pi x/L)$ è nullo se $k$ è un intero diverso da zero, ed è uguale a $L$ se $k = 0$. Le funzioni sono dunque a due a due ortogonali, e il quadrato della loro lunghezza è $L/2$. Se una funzione $f$ è uguale alla somma di una serie $\sum_n b_n\sin(n\pi x/L)$, moltiplicando per una delle sinusoidi e integrando si trova

$$b_n = \frac{2}{L}\int_0^L f(x)\,\sin\frac{n\pi x}{L}\,dx.$$

Il coefficiente è la coordinata della proiezione di $f$ sulla direzione della sinusoide. Anche quando ci si limita ai primi $N$ termini la (2) conserva un significato preciso, poiché per il teorema della lezione 3 la somma parziale è, fra tutte le combinazioni delle prime $N$ sinusoidi, quella che rende minimo l’integrale del quadrato della differenza, e l’aumento di $N$ lascia invariati i coefficienti già calcolati.

Che le sinusoidi bastino a rappresentare ogni funzione è invece un teorema da dimostrare. Dirichlet provò che per una funzione composta di un numero finito di tratti monotoni e continui la serie converge in ogni punto di continuità al valore della funzione, e nei punti di salto alla media dei due valori. La dimostrazione, che richiede lo studio di un integrale oscillante, si trova nei trattati di analisi; il caso di un numero finito di punti, sufficiente per i calcolatori classici e quantistici, sarà dimostrato fra poco.

L’esempio meno favorevole è la funzione costante uguale a 1, che non si annulla agli estremi. La (2) fornisce $b_n = 4/(n\pi)$ per $n$ dispari e zero per $n$ pari. Con un solo termine il quadrato medio dell’errore è il 18,9%, con tre termini il 6,7%, e tende a zero al crescere del loro numero. Vicino agli estremi le somme parziali superano però il valore corretto di una quantità che non diminuisce, prossima al 18%, e si addensa in una regione sempre più stretta. Il fenomeno, descritto da Henry Wilbraham nel 1848 in un articolo che passò inosservato, ha preso il nome da Josiah Willard Gibbs, il quale vi richiamò l’attenzione in una lettera del 1899. La convergenza in media quadratica è quindi compatibile con un errore massimo che resta finito.

```figura nome=armoniche
Le somme parziali della serie di Fourier approssimano la funzione costante nell’intervallo fra 0 e L.
```

## La base degli esponenziali complessi {#esponenziali}

Per funzioni complesse e periodiche, con periodo $L$, conviene la base

$$e_n(x) = \frac{1}{\sqrt{L}}\,e^{2\pi i n x/L}, \quad n = 0, \pm 1, \pm 2, \ldots,$$

che è ortonormale, perché il prodotto $e_m^*e_n$ è un esponenziale che compie un numero intero di giri e ha integrale nullo se $m \neq n$. Le sinusoidi ne sono combinazioni, come mostrano le formule di Euler. Ogni termine è caratterizzato dal **numero d’onda** $k = 2\pi n/L$, che misura la variazione della fase per unità di lunghezza ed è legato alla lunghezza d’onda dalla relazione $\lambda = 2\pi/|k|$. Il segno di $k$ distingue i due versi in cui la fase può crescere, distinzione assente nelle funzioni seno e coseno e necessaria in meccanica quantistica, dove il numero d’onda determina la quantità di moto.

## La trasformata discreta di Fourier {#finita}

Una successione di $N$ numeri complessi $f_0, \ldots, f_{N-1}$ si può considerare una funzione periodica osservata in $N$ punti equidistanti. Le liste

$$e_y(x) = \frac{1}{\sqrt{N}}\,e^{2\pi i xy/N}, \quad x, y = 0, 1, \ldots, N - 1,$$

sono $N$ vettori di uno spazio di dimensione $N$. Il prodotto scalare di $e_y$ ed $e_z$ è la somma delle potenze di una radice $N$-esima dell’unità, divisa per $N$, e per la proprietà dimostrata nella lezione 1 vale 1 se $y = z$ e zero altrimenti. I vettori formano perciò una base ortonormale, e la completezza, che nel caso continuo richiedeva un teorema difficile, si riduce al conteggio delle dimensioni. Le coordinate

$$\hat{f}_y = \frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e^{-2\pi i xy/N} f_x$$

costituiscono la **trasformata discreta**. La matrice che le produce è unitaria, e la somma dei quadrati dei moduli è la stessa per $f$ e per $\hat{f}$. La trasformata quantistica del modulo 5 usa il segno opposto nell’esponente: è la trasformazione inversa della (5), e la scelta fra le due è una convenzione.

## Le traslazioni {#traslazioni}

Si indichi con $T$ l’operazione che sposta una successione di un posto, portando l’ultimo elemento al primo: $(Tf)_x = f_{x-1}$, dove l’indice si calcola modulo $N$. Applicata a una delle onde (4) essa dà

$$(Te_y)_x = \frac{1}{\sqrt{N}}\,e^{2\pi i (x-1)y/N} = e^{-2\pi i y/N}\,e_y(x).$$

La forma dell’onda resta la stessa, e l’intero effetto dello spostamento consiste nella moltiplicazione per un numero di modulo 1. Le onde sono pertanto gli autovettori di $T$, secondo la definizione che la lezione 7 studierà in generale, e gli autovalori sono tutti diversi. La proprietà le individua: ogni base di autovettori di $T$ coincide con la (4), a meno di fattori e dell’ordine.

Ne segue in primo luogo una proprietà delle leggi fisiche. Se una di esse è la stessa in tutti i punti dello spazio, l’operazione $A$ che la esprime commuta con le traslazioni, $AT = TA$; allora $Ae_y$ è ancora un autovettore di $T$ con lo stesso autovalore, ed è quindi un multiplo di $e_y$. Nella base delle onde ogni operazione di questo tipo è diagonale, e un sistema di $N$ equazioni accoppiate si separa in $N$ equazioni indipendenti. È la ragione per cui la stessa base serve al calore, alle vibrazioni, alla luce e agli elettroni.

In secondo luogo si ottiene un risultato utile al calcolo quantistico: dalla (6) si ricava che, spostando una successione di $s$ posti, la coordinata $\hat{f}_y$ viene moltiplicata per $e^{-2\pi i ys/N}$, e il suo modulo rimane invariato. Le probabilità lette dopo una trasformata dipendono soltanto dalla forma della successione, qualunque sia il punto da cui essa comincia. L’algoritmo di Shor si fonda su questa proprietà, perché produce una successione periodica con un punto iniziale casuale e deve ricavarne il periodo.

```figura nome=traslazione
Le colonne in primo piano indicano i moduli dei coefficienti di Fourier della successione di otto valori e le lancette ne indicano le fasi.
```

Il programma lo verifica su quattro valori. Il registro contiene le posizioni 1 e 3 con uguale ampiezza, cioè una successione di periodo 2 che parte da 1. La trasformata ne dà i multipli di $4/2$, vale a dire 0 e 2, come avrebbe fatto partendo da 0.

```esempio vista=amplitudes
// Ricava il periodo di una successione, qualunque sia il punto di partenza.

// Il registro rappresenta una posizione da 0 a 3.
qubit[2] q;
// La successione parte dalla posizione 1.
x q[0];
// Sovrappone le posizioni 1 e 3, che distano 2.
h q[1];
// Comincia la trasformata dalla cifra più significativa.
h q[1];
// Aggiunge la fase che dipende dalla cifra meno significativa.
cp(pi/2) q[0], q[1];
// Elabora la cifra meno significativa.
h q[0];
// Riporta le cifre nell’ordine corretto.
swap q[0], q[1];
```
```uscita
00 1/2
10 1/2
```

## Dalla somma all’integrale {#integrale}

Se il periodo $L$ cresce senza limite, i numeri d’onda permessi, distanti $2\pi/L$ l’uno dall’altro, riempiono la retta, e la serie diventa un integrale. Per funzioni con integrale del quadrato finito si pone

$$\hat{f}(k) = \frac{1}{\sqrt{2\pi}}\int e^{-ikx}f(x)\,dx, \quad f(x) = \frac{1}{\sqrt{2\pi}}\int e^{ikx}\hat{f}(k)\,dk,$$

dove gli integrali si estendono a tutta la retta. La conservazione della lunghezza si trasferisce agli integrali di $|f|^2$ e $|\hat{f}|^2$, e derivando la seconda delle (7) si vede che alla derivata di $f$ corrisponde la moltiplicazione di $\hat{f}$ per $ik$. Le equazioni differenziali a coefficienti costanti diventano algebriche, come era accaduto per le oscillazioni nel tempo.

Un esempio al quale si farà spesso ricorso è la funzione gaussiana. Con le costanti scelte in modo che gli integrali dei quadrati valgano 1, si ha

$$f(x) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}, \quad \hat{f}(k) = \left(\frac{2\sigma^2}{\pi}\right)^{1/4} e^{-\sigma^2k^2}.$$

La trasformata è ancora una gaussiana. Come larghezza si prenda la deviazione standard calcolata con i pesi $|f(x)|^2$ e $|\hat{f}(k)|^2$: per la prima si trova $\Delta x = \sigma$, per la seconda $\Delta k = 1/(2\sigma)$. Restringendo la forma d’onda si allarga l’insieme dei numeri d’onda necessari a comporla, e il prodotto delle due larghezze è costante. Per le funzioni di ogni altra forma esso è maggiore, e vale la disuguaglianza

$$\Delta x\,\Delta k \geq \frac{1}{2},$$

dimostrata nell’ultimo esercizio, che è un teorema sulle funzioni, valido per i suoni e per i segnali radio come per gli elettroni. Un suono molto breve è privo di un’altezza definita, e la meccanica quantistica vi aggiunge soltanto l’interpretazione del numero d’onda come quantità di moto, divisa per $\hbar$.

```figura nome=larghezze
Al variare della larghezza della gaussiana nei tre casi illustrati, la larghezza della sua trasformata varia in proporzione inversa.
```

L’esperimento permette di comporre alcune forme con un numero variabile di sinusoidi, e di osservare come l’errore si distribuisca.

```esperimento nome=forme
```

## Il campionamento {#campionamento}

Un calcolatore riceve una funzione attraverso i valori che essa assume in punti separati da un intervallo $a$. Due onde i cui numeri d’onda differiscono di $2\pi/a$ hanno in quei punti gli stessi valori, perché la loro fase differisce di un numero intero di giri, e il calcolatore non può distinguerle.

```figura nome=campioni
Nei dieci punti di campionamento le due sinusoidi assumono gli stessi valori, benché abbiano frequenze diverse.
```

L’ambiguità scompare se si sa in anticipo che la funzione contiene soltanto numeri d’onda compresi fra $-\pi/a$ e $\pi/a$, un intervallo lungo esattamente $2\pi/a$, poiché in questo caso i valori nei punti determinano la funzione dovunque. Il **teorema del campionamento** ha una storia composita: Edmund Whittaker lo ricavò nel 1915 in uno studio sull’interpolazione, Harry Nyquist ne trovò nel 1928 il corrispettivo per i segnali telegrafici, Vladimir Kotel’nikov lo enunciò nel 1933 per le comunicazioni radio, e Claude Shannon, che lo rese noto nel 1949, lo considerava già patrimonio comune degli ingegneri. I compact disc registrano 44 100 valori al secondo, e possono così riprodurre frequenze fino a 22 050 hertz, poco oltre il limite dell’udito.

Il teorema stabilisce anche quanti numeri indipendenti contenga un segnale di durata $D$ composto di frequenze inferiori a $F$: all’incirca $2FD$. Una funzione continua si riduce così a un vettore di dimensione finita, e la precisione è limitata soltanto da ciò che si trascura al di fuori dei due intervalli.

## Trasformata rapida di Fourier e compressione delle immagini {#classico}

La (5) richiede $N^2$ prodotti se viene calcolata direttamente, e un numero proporzionale a $N\log_2 N$ con l’algoritmo di Cooley e Tukey, del quale tratta il modulo 5. Per un milione di punti il rapporto è di cinquantamila a uno. La stessa trasformata realizza il cambiamento di base annunciato nella lezione 2: i valori di un polinomio nelle radici dell’unità sono, a meno del fattore $\sqrt{N}$ e del segno dell’esponente, la trasformata dei suoi coefficienti, e due polinomi si moltiplicano rapidamente passando ai valori e tornando ai coefficienti.

Nel 1974 Nasir Ahmed, T. Natarajan e K. R. Rao proposero la trasformata discreta del coseno, che lo standard JPEG del 1992 applica a blocchi di otto punti per otto. Nelle regioni di un’immagine in cui la luminosità varia lentamente, gran parte dei coefficienti delle frequenze più alte ha un valore prossimo a zero. La quantizzazione di questi coefficienti consente di ridurre il volume dei dati sacrificando dettagli in genere poco percettibili.

Il circuito del modulo 5 esegue la trasformata (5) su $2^n$ ampiezze con circa $n^2/2$ porte. Una misura restituisce l’indice di un solo coefficiente, con probabilità pari al quadrato del suo modulo. La trasformata risulta quindi particolarmente utile quando la probabilità si concentra su pochi indici dai quali si ricava l’informazione cercata, come nel caso delle successioni periodiche.

## Problema: Una corda pizzicata {#pizzicata}

Una corda di lunghezza $L$ viene tirata di una quantità $h$ nel punto $x = c$ e assume la forma di un triangolo. Si calcolino i coefficienti (2). Si dica quali armoniche manchino se la corda è pizzicata nel punto medio, e dove si debba pizzicarla per eliminare la settima.

```svolgimento
La funzione vale $hx/c$ fra 0 e $c$, e $h(L - x)/(L - c)$ fra $c$ e $L$. Si ponga $q = n\pi/L$. Integrando per parti, e tenendo conto del fatto che $f$ si annulla agli estremi,

$$\int_0^L f(x)\sin qx\,dx = \frac{1}{q}\int_0^L f'(x)\cos qx\,dx.$$

La derivata $f'$ è costante nei due tratti, dove vale $h/c$ e $-h/(L - c)$. L’integrale del coseno fra 0 e $c$ è $\sin(qc)/q$, e quello fra $c$ e $L$ è $-\sin(qc)/q$, giacché $\sin qL = 0$. Si ottiene

$$b_n = \frac{2}{L}\,\frac{\sin qc}{q^2}\left(\frac{h}{c} + \frac{h}{L - c}\right) = \frac{2hL^2}{\pi^2n^2\,c\,(L - c)}\,\sin\frac{n\pi c}{L}.$$

Nel punto medio, $c = L/2$, il seno è $\sin(n\pi/2)$, nullo per $n$ pari: mancano tutte le armoniche pari, e le dispari hanno ampiezze $8h/(\pi^2n^2)$ con segni alterni.

In generale manca l’armonica $n$ quando $nc/L$ è un intero, cioè quando la corda viene pizzicata in un punto che l’armonica lascia fermo. Per eliminare la settima si può scegliere $c = L/7$, oppure un altro multiplo di $L/7$.

I coefficienti diminuiscono come $1/n^2$, più rapidamente di quelli della funzione costante, che diminuiscono come $1/n$. La differenza dipende dalla regolarità: la forma triangolare è continua e ha uno spigolo, mentre l’altra, prolungata come funzione dispari, ha un salto.
```

## Problema: Moltiplicazione di polinomi mediante la trasformata discreta {#prodotto}

Si calcoli il prodotto dei polinomi $1 + 2x$ e $3 + x$ passando attraverso i loro valori nelle quattro radici quarte dell’unità, e si spieghi perché due radici non sarebbero sufficienti.

```svolgimento
Le radici sono $1$, $i$, $-1$ e $-i$. I valori dei due polinomi e i loro prodotti sono:

| Punto | Primo | Secondo | Prodotto |
|---|---|---|---|
| $1$ | $3$ | $4$ | $12$ |
| $i$ | $1 + 2i$ | $3 + i$ | $1 + 7i$ |
| $-1$ | $-1$ | $2$ | $-2$ |
| $-i$ | $1 - 2i$ | $3 - i$ | $1 - 7i$ |

Il coefficiente $c_m$ del prodotto si ottiene moltiplicando ciascun valore per la potenza $-m$ del punto corrispondente, sommando e dividendo per 4, come segue dall’ortogonalità delle onde. Si trova

$$c_0 = \frac{12 + (1 + 7i) - 2 + (1 - 7i)}{4} = 3, \quad c_1 = \frac{12 + (7 - i) + 2 + (7 + i)}{4} = 7,$$

$$c_2 = \frac{12 - (1 + 7i) - 2 - (1 - 7i)}{4} = 2, \quad c_3 = \frac{12 - (7 - i) + 2 - (7 + i)}{4} = 0.$$

Il prodotto è $3 + 7x + 2x^2$. Per $x = 10$ i due polinomi valgono 21 e 13, e il risultato 273 è il loro prodotto: la moltiplicazione rapida degli interi più usata si fonda su questo procedimento.

Con le sole radici 1 e $-1$ si disporrebbe di due valori, insufficienti a determinare un polinomio di secondo grado, che appartiene a uno spazio di dimensione 3. Le potenze $x^0$ e $x^2$ assumono gli stessi valori nei due punti, e il calcolo ne darebbe soltanto la somma, $3 + 2 = 5$: è la stessa ambiguità del campionamento troppo rado.
```

## Problema: Il principio di indeterminazione di Fourier {#larghezze}

Si dimostri la (9) per una funzione derivabile con integrale di $|f|^2$ uguale a 1, che tenda a zero abbastanza rapidamente all’infinito, supponendo che i valori medi di $x$ e di $k$ siano nulli. Si dica per quali funzioni vale l’uguaglianza.

```svolgimento
Con i valori medi nulli, $\Delta x$ è la lunghezza della funzione $xf(x)$ e $\Delta k$ quella della funzione $k\hat{f}(k)$. Alla derivata di $f$ corrisponde $ik\hat{f}$, e la trasformata conserva le lunghezze, sicché $\Delta k$ è anche la lunghezza di $f'(x)$.

Si integri per parti la funzione $x\,(|f|^2)'$. Il termine agli estremi si annulla, e resta

$$\int x\,\frac{d|f|^2}{dx}\,dx = -\int |f|^2\,dx = -1.$$

D’altra parte la derivata di $|f|^2 = f^*f$ è il doppio della parte reale di $f^*f'$. L’uguaglianza precedente si scrive quindi

$$2\,\text{Re}\int (xf)^*\,f'\,dx = -1.$$

L’integrale è il prodotto scalare di $xf$ e $f'$. La sua parte reale non supera in valore assoluto il modulo, e per la disuguaglianza di Cauchy il modulo non supera il prodotto delle lunghezze. Ne segue

$$1 \leq 2\,\Delta x\,\Delta k,$$

che è la (9).

L’uguaglianza richiede che i due vettori siano proporzionali, $f' = -cxf$, e che il loro prodotto scalare sia reale e negativo, cioè $c$ positivo. L’equazione differenziale ha per soluzioni $f(x) = Ae^{-cx^2/2}$, e con $c = 1/(2\sigma^2)$ si riconosce la gaussiana della (8). Nessun’altra funzione raggiunge il minimo.

Se i valori medi sono $x_0$ e $k_0$, si applica il risultato alla funzione $e^{-ik_0x}f(x + x_0)$, che ha le stesse larghezze e medie nulle.
```
