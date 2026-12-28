---
titolo: L’oscillatore armonico
obiettivo: Ricavare lo spettro dell’oscillatore armonico con il metodo algebrico e spiegare il ruolo dell’anarmonicità nella realizzazione di un qubit.
simbolo: orologio
fonti: M. Planck, Eine neue Strahlungshypothese, 1911 | R. S. Mulliken, The Band Spectrum of Boron Monoxide, 1924 | W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | E. Schrödinger, Der stetige Übergang von der Mikro- zur Makromechanik, 1926 | M. Born, P. Jordan, Elementare Quantenmechanik, 1930 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | R. J. Glauber, Coherent and Incoherent States of the Radiation Field, 1963 | J. M. Martinis, M. H. Devoret, J. Clarke, Energy-Level Quantization in the Zero-Voltage State of a Current-Biased Josephson Junction, 1985 | J. Koch e altri, Charge-Insensitive Qubit Design Derived from the Cooper Pair Box, 2007 | H. Kragh, Preludes to Dark Energy: Zero-Point Energy and Vacuum Speculations, 2011 | M. Rushka, J. K. Freericks, A Completely Algebraic Solution of the Simple Harmonic Oscillator, 2020 | R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe, Exponential Quantum Speedup in Simulating Coupled Classical Oscillators, 2023 | Halliday, Resnick, Walker, §§15.1–15.6, 31.1 | Zee, §IV.2 | Haroche, Raimond, §3.1
---
L’oscillatore ebbe un ruolo nella teoria dei quanti fin dall’origine, poiché Max Planck ne suddivise l’energia in elementi nel 1900, per ricavare la formula della radiazione, e nel 1911, modificando il proprio ragionamento, trovò che un oscillatore conserva in media mezzo elemento anche allo zero assoluto. L’ipotesi parve a molti poco credibile, finché nel 1924 Robert Mulliken osservò che gli spettri di molecole uguali, composte di isotopi diversi, si accordano fra loro soltanto se i livelli della vibrazione sono contati a partire da un mezzo. L’anno successivo Werner Heisenberg ottenne i valori $(n + \frac{1}{2})h\nu$ nell’articolo da cui nacque la meccanica delle matrici, e nel 1926 Erwin Schrödinger li ritrovò con la propria equazione.

I livelli si possono dunque ricavare in due modi, e questa lezione segue il primo, nella forma algebrica che Max Born e Pascual Jordan, e poco dopo Paul Dirac, esposero nei loro trattati del 1930. Il procedimento evita di risolvere un’equazione differenziale del secondo ordine e rende manifesto che i livelli dipendono soltanto dal commutatore di posizione e quantità di moto. L’interesse per il calcolo quantistico è diretto: un circuito superconduttore è un oscillatore, e la condizione che permette di farne un qubit si comprende a partire dai suoi livelli.

## Operatori di creazione e di annichilazione {#operatori}

L’hamiltoniana è quella classica, con $X$ e $P$ al posto delle variabili:

$$H = \frac{P^2}{2m} + \frac{m\omega^2X^2}{2}.$$

Nella lezione 1 le due variabili erano state riunite in un numero complesso, la cui evoluzione è una rotazione uniforme. Si definiscano nello stesso modo, dividendo per $\sqrt{\hbar}$ così da eliminare le unità di misura, l’operatore $a$ e il suo aggiunto:

$$a = \sqrt{\frac{m\omega}{2\hbar}}\,X + \frac{i}{\sqrt{2m\omega\hbar}}\,P, \quad a^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\,X - \frac{i}{\sqrt{2m\omega\hbar}}\,P.$$

Moltiplicandoli nei due ordini possibili e servendosi di $[X, P] = i\hbar$ si trova

$$[a, a^\dagger] = 1, \quad H = \hbar\omega\left(a^\dagger a + \frac{1}{2}\right).$$

Classicamente l’energia è $\omega|a|^2$; il termine $\frac{1}{2}$ proviene dal fatto che i due operatori non commutano. Resta da trovare lo spettro di $N = a^\dagger a$.

Sia $\ket{n}$ un autovettore di $N$, di lunghezza 1, con autovalore $n$. Il numero $n$ è uguale a $\bra{n}a^\dagger a\ket{n}$, cioè al quadrato della lunghezza di $a\ket{n}$, e quindi non è negativo. Dalla (3) segue inoltre $Na = a(N - 1)$, sicché $a\ket{n}$, se è diverso da zero, è un autovettore con autovalore $n - 1$; analogamente $a^\dagger\ket{n}$ lo è con autovalore $n + 1$. Tenendo conto delle lunghezze,

$$a\ket{n} = \sqrt{n}\,\ket{n - 1}, \quad a^\dagger\ket{n} = \sqrt{n + 1}\,\ket{n + 1}.$$

Applicando più volte $a$ si scende di un’unità per volta, e si arriverebbe a valori negativi, che sono esclusi. La discesa deve perciò incontrare un vettore che $a$ annulla, e questo accade soltanto se $n$ è un numero intero, mentre la salita non ha termine. I livelli sono

$$E_n = \hbar\omega\left(n + \frac{1}{2}\right), \quad n = 0, 1, 2, \ldots$$

L’operatore $a$ sottrae un quanto di energia, $a^\dagger$ lo aggiunge, e $N$ conta i quanti, donde i nomi di operatori di **distruzione**, di **creazione** e **numero**. Le loro matrici hanno infinite righe, come richiede il teorema della lezione 5 di Algebra: in dimensione finita la prima delle (3) sarebbe impossibile.

## Le funzioni d’onda {#funzioni}

Lo stato inferiore si ricava dalla condizione $a\ket{0} = 0$, che nella base delle posizioni è un’equazione differenziale del primo ordine. La soluzione è unica, a meno di un fattore, ed è una gaussiana:

$$\varphi_0' = -\frac{m\omega}{\hbar}\,x\varphi_0, \quad \varphi_0(x) = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/2\hbar}.$$

Il suo scarto quadratico medio è $\sqrt{\hbar/2m\omega}$, e il prodotto con quello della quantità di moto è $\hbar/2$. È lo stato che raggiunge il limite dimostrato in un esercizio della lezione 5. Gli altri si ottengono applicando $a^\dagger$, che a ogni passo moltiplica il polinomio davanti all’esponenziale per un’espressione di primo grado, ne aumenta il grado di uno e aggiunge un nodo. Poiché ogni livello discende da $\varphi_0$, che è unico, non ve ne sono altri.

```figura nome=livelli
Per i primi quattro livelli dell’oscillatore, le funzioni d’onda sono affiancate da segmenti tratteggiati i cui estremi indicano i punti di inversione del moto classico alla stessa energia.
```

I livelli sono equidistanti, diversamente da quelli della buca, che si allontanano. La distanza è proporzionale alla frequenza, e per gli oggetti ordinari è trascurabile: un pendolo di un chilogrammo e di un metro, che oscilli con ampiezza di un centimetro, si trova a un livello con $n$ prossimo a $1{,}5 \cdot 10^{30}$. L’energia del livello inferiore, detta **energia di punto zero**, non può essere ceduta, poiché nessuno stato ne possiede una minore. Essa dipende dalla massa attraverso $\omega$, e ciò spiega l’osservazione di Mulliken: due isotopi hanno energie di punto zero diverse, e le righe dei loro spettri risultano spostate.

## Evoluzione degli stati coerenti {#moto}

Nella primavera del 1926 Hendrik Lorentz osservò che la densità di probabilità di uno stato stazionario dell’oscillatore è indipendente dal tempo e quindi non riproduce il moto oscillatorio classico. In risposta a Lorentz, Schrödinger costruì un pacchetto che oscilla nel potenziale parabolico conservando la propria forma. Esso si costruisce chiedendo che $a$ si comporti come il numero complesso di cui ha preso il posto. Per ogni $\alpha$ complesso si cerchi un vettore tale che

$$a\ket{\alpha} = \alpha\ket{\alpha}, \quad \ket{\alpha} = e^{-|\alpha|^2/2}\sum_{n = 0}^{\infty} \frac{\alpha^n}{\sqrt{n!}}\,\ket{n}.$$

Le coordinate si trovano con la prima delle (4), che dà $c_{n+1}\sqrt{n + 1} = \alpha c_n$. Lo stato si chiama **coerente**, secondo il termine introdotto da Roy Glauber nel 1963. La probabilità di trovarvi $n$ quanti segue la distribuzione di Poisson, con media $|\alpha|^2$ e scarto $|\alpha|$.

Per l’evoluzione basta moltiplicare la coordinata $n$ per $e^{-iE_nt/\hbar}$. Il fattore $e^{-in\omega t}$ si riunisce con $\alpha^n$, e

$$\ket{\psi(t)} = e^{-i\omega t/2}\,\ket{\alpha e^{-i\omega t}}.$$

Lo stato resta coerente, e il suo parametro ruota come la variabile classica. La posizione media è $\sqrt{2\hbar/m\omega}\,|\alpha|\cos(\omega t - \gamma)$, dove $\gamma$ è l’argomento di $\alpha$; la larghezza è in ogni istante quella dello stato inferiore, perché anche la condizione $a\varphi = \alpha\varphi$ ha per soluzione una gaussiana con lo stesso esponente quadratico.

```figura nome=coerente
Nel medesimo potenziale parabolico il pacchetto blu ha la larghezza dello stato fondamentale e quello in ambra ha inizialmente una larghezza dimezzata.
```

Schrödinger sperava che pacchetti di questo genere rappresentassero le particelle in ogni circostanza. Il risultato dipende invece dall’equidistanza dei livelli, per la quale tutte le fasi relative tornano al valore iniziale dopo un periodo, e nella maggior parte dei sistemi un pacchetto si disperde. La stessa proprietà fa dell’oscillatore un orologio esatto, come si può verificare con un programma che ne rappresenta i primi quattro livelli con due cifre binarie, prepara una sovrapposizione uniforme, lascia passare un quarto di periodo e lo rilegge con la trasformata di Fourier.

```esempio vista=amplitudes
// Usa quattro livelli di un oscillatore come orologio.

// Le due cifre indicano il numero dei quanti, da 0 a 3.
qubit[2] n;
// Rende equiprobabili i quattro livelli.
h n;
// Fa trascorrere un quarto di periodo per la cifra di valore 1.
p(-pi/2) n[0];
// Fa trascorrere lo stesso tempo per la cifra di valore 2, la cui fase avanza del doppio.
p(-pi) n[1];
// Comincia la trasformata di Fourier con lo scambio delle cifre.
swap n[0], n[1];
// Elabora la prima cifra.
h n[0];
// Aggiunge la fase che collega le due cifre.
cp(pi/2) n[0], n[1];
// Elabora la seconda cifra.
h n[1];
```
```uscita
01 1
```

Il risultato è il tempo trascorso, in quarti di periodo, poiché i quattro stati corrispondenti ai quattro quarti sono ortogonali, e una lettura li distingue con certezza.

L’esperimento permette di scegliere lo spostamento e la larghezza di un pacchetto, e mostra la distribuzione del numero dei quanti.

```esperimento nome=parabola
```

## L’oscillatore anarmonico e il transmon {#circuito}

In un circuito composto di un condensatore e di un induttore l’energia è $Q^2/2C + \Phi^2/2L$, dove $Q$ è la carica e $\Phi$ il flusso magnetico. È la (1) con altri nomi, e la pulsazione è $1/\sqrt{LC}$. A 5 gigahertz un quanto vale 20,7 microelettronvolt, l’energia termica corrispondente a 0,24 kelvin; raffreddando il circuito a 20 millikelvin il numero medio dei quanti scende a $6 \cdot 10^{-6}$, e il circuito si trova nello stato inferiore.

Per usarlo come qubit occorre limitarsi ai primi due livelli, e l’equidistanza lo impedisce. Un segnale oscillante alla pulsazione $\omega$ equivale a una forza esterna, che aggiunge ad $a$ un numero dipendente dal tempo. Lo stato resta allora un autovettore di $a$: a partire da $\ket{0}$ il segnale produce uno stato coerente, distribuito su molti livelli, e in nessun istante lo stato $\ket{1}$.

Per rendere selettiva l’eccitazione si modifica la spaziatura fra i livelli introducendo una giunzione Josephson, che sostituisce all’energia dell’induttore, proporzionale al quadrato di una variabile $\varphi$, l’espressione $-E_J\cos\varphi$. Per oscillazioni piccole la differenza è una correzione, calcolata nel secondo esercizio, e

$$E_n - E_{n-1} \approx \sqrt{8E_JE_C} - nE_C,$$

dove $E_C$ è l’energia di carica di un elettrone sul condensatore. Con $E_J/h = 14$ gigahertz ed $E_C/h = 0{,}25$ il primo salto è a 5,04 gigahertz e il secondo a 4,79. Un segnale accordato sul primo, purché duri molto più del reciproco di 0,25 gigahertz, cioè di 4 nanosecondi, lascia quasi vuoto il terzo livello. John Martinis, Michel Devoret e John Clarke osservarono livelli distinti in una giunzione nel 1985; il dispositivo descritto qui è il **transmon**, proposto nel 2007 da Jens Koch e dai suoi collaboratori a Yale.

```figura nome=salita
Lo stesso segnale modifica le probabilità di occupazione dei livelli di un oscillatore armonico, a sinistra, e di un circuito in cui accoppia soltanto i primi due livelli, a destra.
```

## Simulazione di sistemi di oscillatori accoppiati {#classico}

Un insieme di oscillatori classici collegati fra loro è descritto dall’equazione $\ddot{\mathbf{u}} = -\omega_0^2K\mathbf{u}$, come le perline della lezione 7 di Algebra. La matrice $K$ si può scrivere come $BB^{T}$, dove $B$ ha una riga per ogni massa e una colonna per ogni tratto di filo, con 1 e $-1$ ai due estremi del tratto. Posto $\mathbf{v} = \dot{\mathbf{u}}$ e $\mathbf{y} = \omega_0B^{T}\mathbf{u}$, che rappresenta gli allungamenti, il sistema diventa

$$i\,\frac{d}{dt}\pmatrix{\mathbf{v} \\ i\mathbf{y}} = -\omega_0\pmatrix{0 & B \\ B^{T} & 0}\pmatrix{\mathbf{v} \\ i\mathbf{y}}.$$

È un’equazione di Schrödinger con una matrice hermitiana, e la grandezza che si conserva, la somma dei quadrati delle componenti, è il doppio dell’energia meccanica divisa per la massa. Un sistema classico viene così rappresentato esattamente dalle ampiezze di uno quantistico.

Nel 2023 Ryan Babbush, Dominic Berry, Robin Kothari, Rolando Somma e Nathan Wiebe ne trassero un algoritmo. Le coordinate di $2^n$ oscillatori occupano un registro di circa $n$ qubit, e se masse e molle sono date da una regola che si calcola facilmente l’evoluzione richiede un numero di porte che cresce come un polinomio in $n$. Essi dimostrarono anche che un algoritmo classico, che possa soltanto interrogare la regola, ha bisogno di un numero esponenziale di richieste. Il vantaggio riguarda grandezze complessive, come la parte dell’energia posseduta da un gruppo di masse, e viene meno per chi voglia conoscere la posizione di ciascuna, poiché la sola scrittura del risultato richiederebbe $2^n$ numeri. L’oscillatore, dal quale la teoria dei quanti ebbe origine, costituisce così anche uno dei casi in cui il vantaggio del calcolo quantistico è meglio fondato.

## Problema: Le fluttuazioni a un livello qualsiasi {#fluttuazioni}

Si calcolino i valori medi di $X$, $X^2$, $P^2$ e $X^4$ nel livello $n$. Si confronti lo scarto della posizione con quello di un oscillatore classico della stessa energia.

```svolgimento
Dalla (2) della lezione si ricavano

$$X = \sqrt{\frac{\hbar}{2m\omega}}\,(a + a^\dagger), \quad P = -i\sqrt{\frac{m\omega\hbar}{2}}\,(a - a^\dagger).$$

Il vettore $(a + a^\dagger)\ket{n}$ è una combinazione di $\ket{n-1}$ e $\ket{n+1}$, ortogonali a $\ket{n}$, e la media di $X$ è nulla. La media di $X^2$ è il quadrato della lunghezza di $X\ket{n}$. I due termini sono ortogonali fra loro, con quadrati $n$ e $n + 1$, quindi

$$\langle X^2\rangle = \frac{\hbar}{2m\omega}\,(2n + 1), \quad \langle P^2\rangle = \frac{m\omega\hbar}{2}\,(2n + 1).$$

Il prodotto degli scarti è $(n + \frac{1}{2})\hbar$, e soltanto per $n = 0$ raggiunge il minimo. Moltiplicando il primo valore per $m\omega^2/2$ e il secondo per $1/2m$ si ottiene in entrambi i casi $E_n/2$: l’energia è divisa in parti uguali fra i due termini.

Per la quarta potenza si calcola la lunghezza di $X^2\ket{n}$. Applicando due volte $a + a^\dagger$ si ottiene una combinazione di $\ket{n-2}$, $\ket{n}$ e $\ket{n+2}$, con coefficienti $\sqrt{n(n-1)}$, $2n + 1$ e $\sqrt{(n+1)(n+2)}$. La somma dei loro quadrati dà

$$\langle X^4\rangle = \left(\frac{\hbar}{2m\omega}\right)^2(6n^2 + 6n + 3).$$

Un oscillatore classico di ampiezza $A$ ha energia $m\omega^2A^2/2$, e la media di $x^2$ in un periodo è $A^2/2$, cioè $E/m\omega^2$. Sostituendo $E = E_n$ si ritrova il valore quantistico. Lo scarto è dunque lo stesso a ogni livello, per quanto le due distribuzioni siano diverse: quella classica è massima agli estremi, quella quantistica ha $n$ zeri.
```

## Problema: Le distanze fra i livelli di un transmon {#anarmonico}

L’hamiltoniana di un transmon è $H = 4E_CN_c^2 - E_J\cos\varphi$, dove $N_c$ è il numero delle coppie di elettroni trasferite e $[\varphi, N_c] = i$. Si sviluppi il coseno fino alla quarta potenza e si calcolino i livelli, usando il valore medio della correzione nello stato non perturbato.

```svolgimento
Lo sviluppo è $-E_J\cos\varphi \approx -E_J + E_J\varphi^2/2 - E_J\varphi^4/24$. I primi termini formano un oscillatore. Il confronto con la (1) della lezione, ponendo $X = \varphi$ e $P = \hbar N_c$, dà $1/2m = 4E_C/\hbar^2$ e $m\omega^2 = E_J$, da cui

$$\hbar\omega = \sqrt{8E_JE_C}, \quad \frac{\hbar}{m\omega} = \sqrt{\frac{8E_C}{E_J}}.$$

Il valore medio della correzione è giustificato da un’osservazione generale. Se $H$ dipende da un parametro $\varepsilon$ e $\ket{\varphi}$ è un suo autovettore di lunghezza 1, derivando $E = \bra{\varphi}H\ket{\varphi}$ i termini che contengono la derivata di $\ket{\varphi}$ danno $E$ moltiplicata per la derivata di $\braket{\varphi}{\varphi}$, che è zero. Resta $dE/d\varepsilon = \bra{\varphi}(dH/d\varepsilon)\ket{\varphi}$, e per un termine aggiuntivo piccolo lo spostamento del livello è, al primo ordine, la media di quel termine.

Con il risultato dell’esercizio precedente

$$-\frac{E_J}{24}\,\langle\varphi^4\rangle = -\frac{E_J}{24} \cdot \frac{1}{4} \cdot \frac{8E_C}{E_J}\,(6n^2 + 6n + 3) = -\frac{E_C}{4}\,(2n^2 + 2n + 1).$$

La differenza fra il valore per $n$ e quello per $n - 1$ è $-nE_C$, e si ottiene la (9). Ogni salto è più piccolo del precedente della quantità $E_C$, qualunque sia $E_J$.

Con $E_J/h = 14$ e $E_C/h = 0{,}25$ gigahertz si ha $\sqrt{8 \cdot 14 \cdot 0{,}25} = 5{,}29$, e i primi due salti sono 5,04 e 4,79. Calcolando numericamente gli autovalori dell’hamiltoniana completa si trovano 5,03 e 4,74: l’approssimazione è buona per il primo, e sottostima leggermente la differenza fra i due.

La scelta dei valori richiede un compromesso. Aumentando $E_J$ il circuito diventa meno sensibile alle cariche estranee, che sono la causa principale di errore quando i due valori sono vicini, ma la differenza relativa fra i salti, $E_C/\hbar\omega$, diminuisce come $\sqrt{E_C/8E_J}$. Koch e i suoi collaboratori osservarono che il primo effetto è esponenziale e il secondo segue una potenza, e che esiste perciò un ampio intervallo di valori convenienti.
```

## Problema: Un oscillatore a temperatura assegnata {#termico}

Un oscillatore in equilibrio alla temperatura $T$ si trova al livello $n$ con probabilità proporzionale a $e^{-E_n/kT}$. Si calcolino il numero medio dei quanti e l’energia media. Si discutano i limiti, e si applichi il risultato alla molecola di azoto, il cui quanto di vibrazione è 0,29 elettronvolt.

```svolgimento
Posto $q = e^{-\hbar\omega/kT}$, le probabilità sono proporzionali a $q^n$, perché il fattore dovuto al termine $\frac{1}{2}$ è comune. La somma delle potenze è $1/(1 - q)$, e quindi $p_n = (1 - q)q^n$. La media si ottiene derivando la somma rispetto a $q$:

$$\bar{n} = (1 - q)\sum_n nq^n = \frac{q}{1 - q} = \frac{1}{e^{\hbar\omega/kT} - 1}, \quad \langle E\rangle = \hbar\omega\left(\bar{n} + \frac{1}{2}\right).$$

È la formula di Planck, che il modulo 1 userà per stabilire la temperatura di un processore.

Si ponga $u = \hbar\omega/kT$. Per $u$ piccolo lo sviluppo $1/(e^u - 1) = 1/u - 1/2 + u/12 + \ldots$ dà

$$\langle E\rangle = kT\left(1 + \frac{u^2}{12} + \ldots\right).$$

Il termine $-1/2$ si cancella con l’energia di punto zero, e l’energia media tende al valore classico $kT$ senza costanti aggiuntive. Senza il mezzo quanto resterebbe uno scarto di $-\hbar\omega/2$ a ogni temperatura. Per $u$ grande $\bar{n}$ è prossimo a $e^{-u}$, l’energia è quella di punto zero, e una piccola variazione di temperatura non la modifica.

Per l’azoto a 300 kelvin $kT = 0{,}0259$ elettronvolt, $u = 11{,}2$ e $\bar{n} \approx 1{,}3 \cdot 10^{-5}$. Quasi tutte le molecole dell’aria si trovano nel livello inferiore, e la vibrazione non contribuisce al calore specifico. È la risposta alla difficoltà che James Clerk Maxwell aveva incontrato applicando ai gas il teorema di equipartizione, della quale ha trattato la terza lezione della parte storica.
```
