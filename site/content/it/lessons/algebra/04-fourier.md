---
titolo: Analisi di Fourier
obiettivo: Calcolare i coefficienti di Fourier mediante proiezioni ortogonali e ricavare il vincolo fra la larghezza di un’onda e quella del suo spettro.
simbolo: periodo
fonti: J. Fourier, Théorie analytique de la chaleur, 1822 | P. G. L. Dirichlet, Sur la convergence des séries trigonométriques, 1829 | H. Wilbraham, On a Certain Periodic Function, 1848 | J. W. Gibbs, Fourier’s Series, 1899 | E. T. Whittaker, On the Functions which are Represented by the Expansions of the Interpolation-Theory, 1915 | H. Nyquist, Certain Topics in Telegraph Transmission Theory, 1928 | C. E. Shannon, Communication in the Presence of Noise, 1949 | J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | N. Ahmed, T. Natarajan, K. R. Rao, Discrete Cosine Transform, 1974 | H. D. Lüke, The Origins of the Sampling Theorem, 1999 | Lay, §6.8 | Zee, pp. 104, 115–116
---
Una corda tesa fra due punti fissi, sollevata in un punto intermedio, assume una forma triangolare. Nel punto di presa la pendenza cambia bruscamente, mentre ogni somma finita di sinusoidi ha derivata continua. La possibilità di rappresentare anche un profilo di questo genere fu al centro della discussione che a metà del Settecento oppose Daniel Bernoulli a Jean le Rond d’Alembert e a Leonhard Euler. Secondo Bernoulli bastava sovrapporre i modi di vibrazione della corda, le cui frequenze sono multipli interi della fondamentale.

Nel 1807, in una memoria sulla propagazione del calore presentata all’Istituto di Francia, Joseph Fourier espresse la distribuzione iniziale della temperatura mediante una serie trigonometrica. Joseph-Louis Lagrange sollevò obiezioni sulla generalità del procedimento, che Fourier espose poi nella *Théorie analytique de la chaleur* del 1822.

Nel caso della corda la difficoltà si può formulare distinguendo il calcolo dei coefficienti dalla convergenza della serie. La proiezione ortogonale studiata nella lezione A.3 determina il contributo di ciascuna armonica. Resta da stabilire in quale senso, sommando un numero crescente di armoniche, si ritrovi il profilo assegnato, anche nel punto in cui cambia bruscamente la pendenza.

## Ortogonalità dei seni e convergenza delle somme parziali {#base}

Per una corda di lunghezza $L$, le funzioni $\sin(n\pi x/L)$, con $n$ intero positivo, descrivono profili con spostamento nullo agli estremi. Per calcolare il prodotto scalare di due di queste funzioni si usano le formule di addizione e sottrazione del coseno, da cui

$$\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \frac{1}{2}\int_0^L \left[\cos\frac{(m-n)\pi x}{L} - \cos\frac{(m+n)\pi x}{L}\right]dx.$$

L’integrale di $\cos(k\pi x/L)$ è nullo per $k$ intero diverso da zero e vale $L$ per $k = 0$. Due seni di indice diverso sono quindi ortogonali e il quadrato della norma di ciascuno vale $L/2$. Per ottenere il coefficiente di una funzione $f$ nello sviluppo $\sum_n b_n\sin(n\pi x/L)$, si divide il prodotto scalare con il seno corrispondente per il quadrato della norma del seno. Si trova

$$b_n = \frac{2}{L}\int_0^L f(x)\,\sin\frac{n\pi x}{L}\,dx.$$

La somma parziale così ottenuta è la proiezione di $f$ sul sottospazio generato dai primi $N$ seni. Per il teorema della lezione A.3, fra tutte le combinazioni di questi $N$ elementi essa rende minimo l’integrale del quadrato dello scarto. Al crescere di $N$, l’ortogonalità fra le sinusoidi assicura che i coefficienti già calcolati rimangano invariati.

Nel 1829 Peter Gustav Lejeune Dirichlet stabilì condizioni sufficienti per la convergenza puntuale delle serie trigonometriche. Per applicare il suo risultato alla serie di seni si prolunga la funzione a sinistra dell’origine per disparità e si ripete periodicamente il profilo ottenuto.

Si supponga di poter dividere un periodo in un numero finito di tratti sui quali la funzione sia continua e monotona, con limiti finiti agli estremi di ciascun tratto. Nei punti di continuità la serie converge allora al valore della funzione, nei punti di salto alla media dei due limiti laterali. La dimostrazione, che richiede lo studio di un integrale oscillante, è omessa.

Per la funzione costante uguale a 1, il prolungamento dispari presenta un salto di ampiezza 2 a ciascun estremo. La (2) dà $b_n = 4/(n\pi)$ per $n$ dispari e zero per $n$ pari. Per il teorema di Pitagora, sottraendo dal quadrato della norma della funzione i quadrati delle norme delle proiezioni e dividendo per la lunghezza dell’intervallo si ottiene il quadrato medio dell’errore. Con la sola fondamentale vale il 18,9% e con le prime tre armoniche dispari scende al 6,7%.

Al crescere del numero di armoniche il quadrato medio dell’errore tende a zero, ma lo scarto in prossimità del salto può rimanere apprezzabile. Il primo massimo si avvicina al punto di discontinuità e la sua altezza tende a un valore superiore di circa il 18% a quello della costante. Henry Wilbraham descrisse nel 1848 questo effetto, oggi noto come **fenomeno di Gibbs** dal nome di Josiah Willard Gibbs, che lo discusse nel 1899.

```figura nome=armoniche
La curva azzurra mostra le somme di una, due, tre e dieci armoniche dispari. Agli estremi tutte le somme valgono zero, mentre all’interno dell’intervallo le oscillazioni più ampie si concentrano sempre più vicino ai bordi.
```

## Le armoniche complesse di una funzione periodica {#esponenziali}

Per sviluppare una funzione complessa di periodo $L$ in serie di Fourier si usano gli esponenziali

$$e_n(x) = \frac{1}{\sqrt{L}}\,e^{2\pi i n x/L}, \quad n = 0, \pm 1, \pm 2, \ldots,$$

che formano una base ortonormale per il prodotto scalare su un periodo. Per verificarne l’ortogonalità si osservi che, nel prodotto $e_m^*e_n$ con $m \neq n$, la fase compie un numero intero di giri e l’integrale è quindi nullo. Per indici uguali l’integrando è costante e ha integrale 1.

La variazione della fase per unità di lunghezza è il **numero d’onda** $k = 2\pi n/L$. Per un’armonica non costante la lunghezza d’onda è $\lambda = 2\pi/|k|$ e il segno di $k$ indica in quale verso cresce la fase. Le formule di Eulero esprimono il seno e il coseno mediante due esponenziali di numeri d’onda opposti, ai quali in meccanica quantistica corrispondono quantità di moto opposte.

## I coefficienti della trasformata discreta di Fourier {#finita}

Si consideri una successione di $N$ numeri complessi $f_0, \ldots, f_{N-1}$ come l’insieme dei valori di una funzione periodica in $N$ punti equidistanti di un periodo. Numerando i punti a partire da zero, a ciascun indice di frequenza si associa il vettore di componenti

$$e_y(x) = \frac{1}{\sqrt{N}}\,e^{2\pi i xy/N}, \quad x, y = 0, 1, \ldots, N - 1,$$

Si ottengono così $N$ vettori in uno spazio di dimensione $N$. Il prodotto scalare di $e_y$ ed $e_z$ è la media delle potenze consecutive di una radice $N$-esima dell’unità, dall’esponente zero fino a quello immediatamente inferiore a $N$. Per l’identità della lezione A.1 tale media vale 1 se $y = z$ e zero altrimenti. I vettori ortonormali sono indipendenti e il loro numero è pari alla dimensione dello spazio, per cui formano una base. Le coordinate della successione in questa base,

$$\hat{f}_y = \frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e^{-2\pi i xy/N} f_x$$

costituiscono la **trasformata discreta di Fourier**. Poiché il cambiamento di base è unitario, la somma dei quadrati dei moduli delle componenti ha lo stesso valore per $f$ e per $\hat{f}$. Nel modulo 5 la trasformata quantistica di Fourier è definita con il segno positivo nell’esponente e coincide pertanto con l’inversa della (5).

## Effetto di una traslazione ciclica sulle fasi {#traslazioni}

Sia $T$ la traslazione che sposta ogni termine di un posto verso destra e riporta l’ultimo al primo posto. Con questa convenzione $(Tf)_x = f_{x-1}$, dove gli indici si calcolano modulo $N$. Per ciascuna delle onde della (4) si ha

$$(Te_y)_x = \frac{1}{\sqrt{N}}\,e^{2\pi i (x-1)y/N} = e^{-2\pi i y/N}\,e_y(x).$$

La traslazione moltiplica tutte le componenti di ciascuna onda per lo stesso fattore di fase. Un vettore non nullo che una trasformazione manda in un proprio multiplo si chiama **autovettore** e il fattore moltiplicativo è il relativo **autovalore**.

Per determinare tutti gli autovettori di $T$ si sviluppi un vettore nella base di Fourier. Se nello sviluppo comparissero due onde distinte, i loro coefficienti acquisterebbero per la (6) fattori di fase diversi e il vettore traslato non potrebbe essere proporzionale a quello iniziale. Ogni autovettore di $T$ è dunque un multiplo di una sola delle onde (4).

Un operatore lineare $A$ che agisce allo stesso modo in ogni punto della successione periodica commuta con la traslazione, ossia $AT = TA$. Applicando questa identità a un’onda si vede che $Ae_y$, sotto l’azione di $T$, acquista lo stesso fattore di fase dell’onda iniziale. Se l’immagine è diversa da zero, è quindi un autovettore con lo stesso autovalore e perciò un multiplo di $e_y$. La matrice dell’operatore nella base di Fourier è dunque diagonale, anche quando alcune immagini sono nulle. Un sistema di $N$ equazioni accoppiate si riduce così a $N$ equazioni che si possono risolvere separatamente, una per ciascuna frequenza.

Iterando la (6) si trova che una traslazione di $s$ posti moltiplica il coefficiente $\hat{f}_y$ per $e^{-2\pi i ys/N}$ e ne lascia invariato il modulo. Se la successione rappresenta le ampiezze di uno stato, le probabilità di lettura dopo la trasformata sono quindi indipendenti dalla traslazione ciclica iniziale.

```figura nome=traslazione
Le colonne azzurre mostrano gli otto valori della successione prima e dopo due spostamenti di un posto ciascuno. A ogni spostamento le colonne in ambra, che rappresentano i moduli dei coefficienti, conservano la stessa altezza. L’angolo di cui ruota ciascuna lancetta indica la variazione della fase corrispondente.
```

Nel programma le ampiezze sono uguali nelle posizioni 1 e 3 e nulle nelle altre due. La successione ha periodo 2 e la trasformata è diversa da zero soltanto in corrispondenza dei multipli di $4/2$, ossia degli indici 0 e 2. Dopo l’esecuzione, selezionando la vista Ampiezze si leggono per le stringhe 00 e 10 due probabilità uguali a un mezzo. Se si omette la porta X iniziale, la sovrapposizione di partenza occupa le posizioni 0 e 2. Le probabilità finali restano invariate, mentre la fase relativa delle due ampiezze passa da mezzo giro a zero.

```esempio vista=amplitudes
// Il circuito trasforma una successione di periodo 2 traslata di un posto.

// I due qubit codificano le quattro posizioni numerate da 0 a 3.
qubit[2] q;
// La porta X fissa a 1 la cifra meno significativa.
x q[0];
// La porta H prepara una sovrapposizione uniforme delle posizioni 1 e 3.
h q[1];
// La trasformata inizia con una porta H sulla cifra più significativa.
h q[1];
// La porta controllata introduce un quarto di giro se entrambe le cifre valgono 1.
cp(pi/2) q[0], q[1];
// La seconda porta H della trasformata agisce sulla cifra meno significativa.
h q[0];
// Lo scambio finale riporta le due cifre nell’ordine di lettura.
swap q[0], q[1];
```
```uscita
00 1/2
10 1/2
```

## La trasformata di Fourier sulla retta e la relazione di indeterminazione {#integrale}

Si consideri una funzione liscia e nulla fuori di un intervallo limitato. Ripetendola con periodo $L$ abbastanza lungo perché le copie non si sovrappongano, si possono calcolare i coefficienti della serie integrando su una sola copia.

Fra due numeri d’onda consecutivi la distanza $2\pi/L$ tende a zero al crescere del periodo. In ogni termine della serie il fattore di normalizzazione della (3) compare sia nel coefficiente sia nell’onda. Il suo quadrato, pari al reciproco del periodo, è dunque proporzionale alla distanza fra numeri d’onda consecutivi. A meno di una costante si riconosce così una somma di Riemann rispetto al numero d’onda. Adottando per la trasformata e per la sua inversa la stessa normalizzazione, al limite si ottengono le formule

$$\hat{f}(k) = \frac{1}{\sqrt{2\pi}}\int e^{-ikx}f(x)\,dx, \quad f(x) = \frac{1}{\sqrt{2\pi}}\int e^{ikx}\hat{f}(k)\,dk,$$

dove gli integrali si estendono a tutta la retta. Il teorema di Plancherel, di cui si omette la dimostrazione, consente di estendere la trasformata per continuità a tutte le funzioni a quadrato integrabile. Gli integrali di $|f|^2$ e di $|\hat{f}|^2$ coincidono e, quando gli integrali della (7) non convergono in senso ordinario, si ricorre al limite in media quadratica precisato nella lezione A.6.

Per una funzione liscia a decrescenza rapida si può derivare sotto il segno di integrale nella formula di inversione. Alla derivata di $f$ corrisponde quindi il prodotto di $\hat{f}$ per $ik$. La trasformata riduce così un’equazione differenziale lineare a coefficienti costanti a un’equazione algebrica per ciascun numero d’onda.

Per una gaussiana centrata nell’origine, normalizzata in modo che l’integrale del quadrato del modulo valga 1, il calcolo della trasformata dà

$$f(x) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}, \quad \hat{f}(k) = \left(\frac{2\sigma^2}{\pi}\right)^{1/4} e^{-\sigma^2k^2}.$$

Per confrontare le larghezze delle due gaussiane si calcolano le deviazioni standard delle densità $|f(x)|^2$ e $|\hat{f}(k)|^2$, che valgono rispettivamente $\Delta x = \sigma$ e $\Delta k = 1/(2\sigma)$. Se si dimezza la larghezza dell’onda, quella della trasformata raddoppia e il prodotto delle due deviazioni standard resta uguale a un mezzo. Le gaussiane realizzano così il minimo consentito dalla disuguaglianza

$$\Delta x\,\Delta k \geq \frac{1}{2},$$

di cui si dà la dimostrazione per funzioni regolari nell’ultimo problema. Se la variabile indipendente è il tempo, la stessa disuguaglianza lega la durata di un segnale alla dispersione delle sue frequenze angolari. In meccanica quantistica, poiché la quantità di moto si ottiene moltiplicando il numero d’onda per $\hbar$, la (9) determina il limite inferiore del prodotto delle dispersioni di posizione e quantità di moto.

```figura nome=larghezze
La curva posteriore rappresenta il quadrato del modulo dell’onda in funzione della posizione, quella anteriore il quadrato del modulo della trasformata in funzione del numero d’onda. I segmenti si estendono per una deviazione standard da ciascun lato del centro.
```

Nell’esperimento si confrontino la corda pizzicata e la funzione costante scegliendo lo stesso numero di sinusoidi. Il secondo grafico riporta i moduli dei coefficienti. Per la costante, passando da cinque a sei sinusoidi, il quadrato medio dell’errore resta al 6,69% perché il sesto coefficiente è zero.

```esperimento nome=forme
```

## Il campionamento dei segnali a banda limitata {#campionamento}

Si campionino a partire dall’origine, con passo $a$, due onde di uguale ampiezza e fase iniziale i cui numeri d’onda differiscano di $2\pi/a$. Poiché la differenza di fase cresce di un giro a ogni passo, le onde assumono gli stessi valori in tutti i punti della griglia.

```figura nome=campioni
La sinusoide azzurra compie un’oscillazione nell’intervallo illustrato, quella in ambra ne compie nove e parte con pendenza opposta. Dividendo il periodo dell’onda più lenta in dieci intervalli uguali, si ottengono undici punti di campionamento, estremi compresi, nei quali le due curve coincidono.
```

Per una funzione a quadrato integrabile il cui spettro sia contenuto fra $-\pi/a$ e $\pi/a$, il **teorema del campionamento** assicura che i campioni sull’intera griglia determinano univocamente il suo rappresentante continuo. In effetti, a meno di un fattore costante e dell’ordine degli indici, i campioni sono i coefficienti di Fourier dello spettro su un intervallo di ampiezza $2\pi/a$. Conosciuti questi coefficienti, si ricostruisce lo spettro e dalla (7) si ricava la funzione. Per sinusoidi pure occorre escludere l’ambiguità fra le due frequenze estreme, che sulla griglia danno gli stessi valori.

Nella ricostruzione storica di Hans Dieter Lüke, il problema compare nel 1915 negli studi di Edmund Whittaker sull’interpolazione e nel 1928 in quelli di Harry Nyquist sulla telegrafia. Vladimir Kotel’nikov enunciò il teorema per le comunicazioni radio nel 1933 e Claude Shannon ne diffuse la formulazione nel 1949. Nel caso del compact disc, la frequenza di campionamento di 44 100 hertz fissa il limite a 22 050 hertz.

Per una durata di osservazione $D$ e frequenze inferiori a $F$, campionando al doppio della frequenza limite si raccolgono circa $2FD$ valori. La stima del numero di parametri necessari a descrivere il segnale è approssimata, perché un segnale a banda limitata diverso da zero non può essere rigorosamente nullo fuori di un intervallo di tempo finito.

## Il costo della trasformata e la compressione delle immagini {#classico}

Il calcolo diretto di tutti i coefficienti della (5) richiede $N^2$ prodotti. Quando il numero dei punti è una potenza di due, l’algoritmo di Cooley e Tukey per la trasformata rapida di Fourier richiede un numero di operazioni proporzionale a $N\log_2 N$. Per circa un milione di punti il rapporto fra le due espressioni è dell’ordine di cinquantamila. La scomposizione ricorsiva alla base del risparmio è esaminata nel modulo 5.

Applicata ai coefficienti di un polinomio, la trasformata dà, a meno del fattore $\sqrt{N}$ e della convenzione sul segno dell’esponente, i valori del polinomio nelle radici dell’unità. Per moltiplicare due polinomi come nella lezione A.2 si possono quindi calcolare i valori dei fattori, moltiplicarli a ogni ascissa e risalire ai coefficienti del prodotto con la trasformata inversa.

Nello standard JPEG del 1992 la trasformata discreta del coseno, proposta nel 1974 da Nasir Ahmed, T. Natarajan e K. R. Rao, si applica a blocchi di otto pixel per otto. Dove la luminosità varia lentamente, molti coefficienti delle alte frequenze sono così piccoli che la quantizzazione li arrotonda a zero. La quantità di dati da codificare si riduce, con una perdita di dettaglio che dipende dal passo di quantizzazione.

Il circuito del modulo 5 applica l’inversa della (5) a $2^n$ ampiezze con circa $n^2/2$ porte. La misura del registro restituisce un solo indice, con probabilità pari al quadrato del modulo del coefficiente corrispondente. Nell’analisi di una successione periodica si sfrutta la concentrazione delle probabilità in prossimità di indici dai quali si può risalire al periodo.

## Problema: Le armoniche di una corda pizzicata {#pizzicata}

Una corda di lunghezza $L$, fissata agli estremi, viene sollevata di un’altezza $h$ nel punto $x = c$. Per il profilo triangolare così ottenuto si calcolino i coefficienti della serie di seni e si determinino le armoniche assenti quando si pizzica la corda nel punto medio. Si individuino infine i punti di presa che escludono la settima armonica.

```svolgimento
Lo spostamento della corda è $hx/c$ fra 0 e $c$ e $h(L - x)/(L - c)$ fra $c$ e $L$. Posto $q = n\pi/L$, si integra per parti su ciascuno dei due tratti. I contributi agli estremi della corda sono nulli perché vi si annulla $f$, mentre quelli nel punto di presa si cancellano per la continuità dello spostamento. Si ottiene così

$$\int_0^L f(x)\sin qx\,dx = \frac{1}{q}\int_0^L f'(x)\cos qx\,dx.$$

Nei due tratti la derivata $f'$ assume rispettivamente i valori costanti $h/c$ e $-h/(L - c)$. L’integrale del coseno fra 0 e $c$ vale $\sin(qc)/q$, mentre fra $c$ e $L$ vale $-\sin(qc)/q$, poiché $\sin qL = 0$. Sostituendo nella (2) si trova

$$b_n = \frac{2}{L}\,\frac{\sin qc}{q^2}\left(\frac{h}{c} + \frac{h}{L - c}\right) = \frac{2hL^2}{\pi^2n^2\,c\,(L - c)}\,\sin\frac{n\pi c}{L}.$$

Per una corda pizzicata nel punto medio, $c = L/2$, il fattore $\sin(n\pi/2)$ si annulla per ogni indice $n$ pari. Restano le sole armoniche dispari, con coefficienti di modulo $8h/(\pi^2n^2)$ e segni alterni.

Più in generale, il coefficiente dell’armonica di indice $n$ è nullo se e solo se $nc/L$ è intero, ossia se il punto di presa coincide con un nodo di quell’armonica. Per escludere la settima si può scegliere $c = L/7$ oppure uno dei successivi cinque multipli di $L/7$ interni alla corda.

La presenza di un fattore $1/n^2$ nei coefficienti della forma triangolare, in luogo del fattore $1/n$ della funzione costante, dipende dalla regolarità dei rispettivi prolungamenti dispari. Per la corda è la pendenza a subire un salto nel punto di presa, mentre per la costante è il valore della funzione a essere discontinuo agli estremi.
```

## Problema: Prodotto di polinomi e numero di campioni {#prodotto}

Si calcoli il prodotto di $1 + 2x$ e $3 + x$ a partire dai valori dei due polinomi nelle quattro radici quarte dell’unità. Si spieghi quale informazione si perderebbe usando le sole radici quadrate dell’unità.

```svolgimento
Sostituendo alla variabile le quattro radici $1$, $i$, $-1$ e $-i$ si ottengono i valori riportati nella tabella. Nell’ultima colonna figurano i prodotti dei valori della stessa riga.

| Punto | Primo | Secondo | Prodotto |
|---|---|---|---|
| $1$ | $3$ | $4$ | $12$ |
| $i$ | $1 + 2i$ | $3 + i$ | $1 + 7i$ |
| $-1$ | $-1$ | $2$ | $-2$ |
| $-i$ | $1 - 2i$ | $3 - i$ | $1 - 7i$ |

Per isolare il coefficiente $c_m$, si moltiplica ciascun elemento dell’ultima colonna per la potenza di esponente $-m$ della radice corrispondente e si fa la media dei quattro risultati. Per l’ortogonalità delle onde della (4), tutti i termini di grado diverso da quello cercato hanno media nulla. Il calcolo dà

$$c_0 = \frac{12 + (1 + 7i) - 2 + (1 - 7i)}{4} = 3, \quad c_1 = \frac{12 + (7 - i) + 2 + (7 + i)}{4} = 7,$$

$$c_2 = \frac{12 - (1 + 7i) - 2 - (1 - 7i)}{4} = 2, \quad c_3 = \frac{12 - (7 - i) + 2 - (7 + i)}{4} = 0.$$

Il polinomio prodotto è dunque $3 + 7x + 2x^2$. Ponendo $x = 10$ si ritrova il prodotto di 21 per 13, pari a 273. La rappresentazione di un intero mediante un polinomio che ha per coefficienti le sue cifre consente di applicare lo stesso procedimento alla moltiplicazione di interi, tenendo conto dei riporti.

Con le sole radici 1 e $-1$ si avrebbero due valori per determinare tre coefficienti. Poiché $x^0$ e $x^2$ valgono entrambe 1 nei due punti, la media dei valori del prodotto darebbe la somma dei coefficienti di grado zero e due, $3 + 2 = 5$. Le due potenze sono indistinguibili sui campioni disponibili, proprio come le sinusoidi dell’esempio sul campionamento.
```

## Problema: La disuguaglianza di indeterminazione e il caso di uguaglianza {#larghezze}

Si dimostri la (9) per una funzione regolare con integrale di $|f|^2$ uguale a 1, assumendo che la funzione e la sua derivata decrescano rapidamente all’infinito e che i valori medi di $x$ e di $k$ siano nulli. Si determinino le funzioni per cui vale l’uguaglianza.

```svolgimento
Poiché i valori medi sono nulli, $\Delta x$ è la norma di $xf(x)$ e $\Delta k$ è la norma di $k\hat{f}(k)$. Alla derivata di $f$ corrisponde la trasformata $ik\hat{f}$, per cui, in virtù della conservazione della norma, $\Delta k$ coincide con la norma di $f'(x)$.

Nell’integrale di $x\,(|f|^2)'$ sull’intera retta si può integrare per parti. Il termine al bordo si annulla per l’ipotesi di decrescenza e dalla normalizzazione segue

$$\int x\,\frac{d|f|^2}{dx}\,dx = -\int |f|^2\,dx = -1.$$

Poiché la derivata di $|f|^2 = f^*f$ è il doppio della parte reale di $f^*f'$, la stessa uguaglianza si può scrivere nella forma

$$2\,\text{Re}\int (xf)^*\,f'\,dx = -1.$$

L’integrale è il prodotto scalare di $xf$ e $f'$. Il valore assoluto della sua parte reale è al più uguale al modulo del prodotto scalare, che per la disuguaglianza di Cauchy e Schwarz non supera il prodotto delle norme. Ne segue

$$1 \leq 2\,\Delta x\,\Delta k,$$

da cui si ricava la (9) dividendo per due.

L’uguaglianza nella prima stima richiede che il prodotto scalare sia reale, e l’integrazione per parti ne fissa il segno negativo. Nella disuguaglianza di Cauchy e Schwarz l’uguaglianza richiede invece che i due vettori siano proporzionali. Le due condizioni equivalgono a $f' = -cxf$ con $c$ reale positivo. Le soluzioni sono $f(x) = Ae^{-cx^2/2}$, dove la normalizzazione fissa il modulo della costante moltiplicativa. Ponendo $c = 1/(2\sigma^2)$ si ritrova la gaussiana della (8), a meno di una fase costante.

Per valori medi arbitrari $x_0$ e $k_0$ basta applicare il risultato a $e^{-ik_0x}f(x + x_0)$. La traslazione dell’argomento e il fattore di fase riportano nell’origine i centri delle due distribuzioni senza alterarne le larghezze.
```
