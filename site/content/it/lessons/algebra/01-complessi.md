---
titolo: I numeri complessi
obiettivo: Interpretare il prodotto di numeri complessi nel piano e ricavare le probabilità di lettura di un qubit dalla fase relativa delle sue ampiezze.
simbolo: rotazione
fonti: R. Bombelli, L’Algebra, 1572 | L. Euler, Introductio in analysin infinitorum, 1748 | C. Wessel, Om Directionens analytiske Betegning, 1799 | J.-R. Argand, Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques, 1806 | W. R. Hamilton, Theory of Conjugate Functions, or Algebraic Couples, 1837 | C. P. Steinmetz, Complex Quantities and Their Use in Electrical Engineering, 1893 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | D. Aharonov, A Simple Proof that Toffoli and Hadamard are Quantum Universal, 2003 | M.-O. Renou e altri, Quantum Theory Based on Real Numbers Can Be Experimentally Falsified, 2021 | M.-C. Chen e altri, Ruling Out Real-Valued Standard Formalism of Quantum Theory, 2022 | Lay, app. B, §5.5
---
In un esperimento a due fenditure si osservi sullo schermo il centro di una frangia scura. Chiudendo ora l’una ora l’altra fenditura, si vede che ciascuna da sola illumina quel punto. Quando entrambe sono aperte, le onde che vi giungono hanno uguale ampiezza e fasi opposte. Nel piano complesso alle due onde corrispondono vettori di uguale lunghezza e verso opposto, la cui somma è nulla.

La rappresentazione di un’oscillazione mediante un vettore rotante si fonda sulla legge di moltiplicazione dei numeri complessi. Nel 1572 Rafael Bombelli si servì di questa legge in un problema di algebra, per ricavare una soluzione reale di un’equazione di terzo grado da un’espressione contenente radici quadrate di numeri negativi.

## Le radici complesse nella formula di Cardano {#bombelli}

Fra gli esempi trattati da Bombelli nell’*Algebra* figura l’equazione

$$x^3 = 15x + 4,$$

di cui $x = 4$ è una soluzione, come si verifica per sostituzione. La formula pubblicata da Gerolamo Cardano nel 1545 dà per la stessa soluzione l’espressione

$$x = (2 + \sqrt{-121})^{1/3} + (2 - \sqrt{-121})^{1/3}.$$

Per valutare i radicali della (2), Bombelli cercò due radici cubiche della forma $a + b\sqrt{-1}$ e $a - b\sqrt{-1}$, con $a$ e $b$ reali. Con la notazione odierna si verifica la scelta $a = 2$ e $b = 1$ sviluppando il cubo

$$(2 + \sqrt{-1})^3 = 8 + 12\sqrt{-1} - 6 - \sqrt{-1} = 2 + 11\sqrt{-1}$$

e osservando che $11\sqrt{-1}$ è una radice quadrata di $-121$. Invertendo il segno della parte immaginaria si ottiene la seconda radice cubica, cosicché nella somma i termini contenenti $\sqrt{-1}$ si elidono e si ritrova $x = 4$. Nel primo problema della lezione si esamina come abbinare le altre radici cubiche per ottenere tutte le soluzioni.

## La rappresentazione mediante coppie di numeri reali {#definizione}

In una memoria pubblicata nel 1837, William Rowan Hamilton costruì l’aritmetica dei numeri complessi a partire da quella dei reali. Un **numero complesso** è una coppia ordinata $(a, b)$ di numeri reali, il primo dei quali si chiama **parte reale** e il secondo **parte immaginaria**. La somma si esegue componente per componente, mentre il prodotto è definito dalla regola

$$(a, b)(c, d) = (ac - bd,\; ad + bc).$$

Poiché sulle coppie della forma $(a, 0)$ le due operazioni riproducono l’addizione e la moltiplicazione dei numeri reali, si identifica ciascuna di queste coppie con la sua prima componente. Secondo la regola di Hamilton (4), il quadrato della coppia $(0, 1)$, indicata con $i$, è $(-1, 0)$, ossia $-1$. Si può quindi scrivere ogni numero complesso nella forma $z = a + ib$ e ritrovare la (4) sviluppando il prodotto di due binomi e sostituendo $i^2$ con $-1$.

Cambiando segno alla parte immaginaria di $z = a + ib$ si ottiene il **coniugato** $z^* = a - ib$. Poiché il prodotto $z z^* = a^2 + b^2$ è reale e non negativo, si definisce il **modulo** del numero complesso ponendo

$$|z| = \sqrt{a^2 + b^2}.$$

Per $z$ diverso da zero l’inverso è dunque $z^*/|z|^2$. Dalla stessa identità si ricava la regola per il modulo di un prodotto. Poiché il coniugato del prodotto è il prodotto dei coniugati, nel calcolo del quadrato del modulo si può associare ciascun fattore al proprio coniugato. Si ottiene così il prodotto dei quadrati dei due moduli, da cui per estrazione della radice quadrata segue $|zw| = |z|\,|w|$.

Se due interi sono entrambi somme di due quadrati, li si può interpretare come quadrati dei moduli di due numeri complessi a componenti intere. Poiché per la (4) anche il prodotto ha componenti intere, la somma dei quadrati di queste ultime è il prodotto dei due interi di partenza.

## Modulo e argomento del prodotto nel piano complesso {#piano}

Nel 1797 Caspar Wessel espose l’interpretazione geometrica dei numeri complessi in una memoria che apparve a stampa nel 1799. Jean-Robert Argand giunse indipendentemente alla stessa rappresentazione nel 1806 e Carl Friedrich Gauss ne discusse nel 1831.

Alla coppia $(a, b)$ si associa il punto del piano che ha per ascissa la parte reale e per ordinata la parte immaginaria. I segmenti orientati che uniscono l’origine a questi punti si sommano secondo la regola del parallelogramma.

Per un punto diverso dall’origine si possono usare come coordinate la distanza $r = |z|$ dall’origine e l’angolo $\theta$ misurato in senso antiorario a partire dal semiasse reale positivo. Questo angolo, definito a meno di giri interi, si chiama **argomento** o **fase** del numero complesso. Dalle proiezioni sui due assi si ricava la forma polare

$$z = r\,(\cos\theta + i\sin\theta).$$

Se due numeri complessi diversi da zero hanno moduli $r$ e $s$ e argomenti $\theta$ e $\varphi$, sviluppando il prodotto delle due espressioni polari si ottiene

$$zw = rs\,\left[(\cos\theta\cos\varphi - \sin\theta\sin\varphi) + i\,(\sin\theta\cos\varphi + \cos\theta\sin\varphi)\right],$$

dove, per le formule di addizione, i coefficienti fra parentesi sono il coseno e il seno di $\theta + \varphi$. Nel prodotto si moltiplicano dunque i moduli e si sommano gli argomenti. Quando uno dei fattori ha modulo unitario, il prodotto si ottiene ruotando l’altro fattore attorno all’origine di un angolo pari all’argomento del primo. Moltiplicando due volte per $i$ si compiono due quarti di giro in senso antiorario e si inverte così il verso del vettore, in accordo con la relazione $i^2 = -1$.

```figura nome=giro
Il primo fattore ha modulo 0,9 e argomento 35°. Per ottenere il prodotto, rappresentato in ambra, si ruota di 35° il secondo fattore, di argomento 70°, e si riduce la sua lunghezza da 1,2 a 1,08. L’argomento finale è 105°.
```

## La formula di Eulero e le funzioni trigonometriche {#esponenziale}

Sulla circonferenza unitaria, l’addizione degli argomenti corrisponde alla moltiplicazione dei numeri complessi. Per esprimere questa corrispondenza mediante l’esponenziale si consideri la funzione $f(\theta) = \cos\theta + i\sin\theta$. Derivando rispetto all’angolo espresso in radianti si ottiene

$$f'(\theta) = -\sin\theta + i\cos\theta = i f(\theta), \quad f(0) = 1.$$

La funzione esponenziale $e^{k\theta}$ è caratterizzata, per $k$ reale, dalla condizione che il suo valore nell’origine sia 1 e che la sua derivata sia il prodotto di $k$ per la funzione stessa. La (8) mostra che, estendendo questa caratterizzazione al caso $k = i$, si ottiene la **formula di Eulero**, pubblicata nel 1748,

$$e^{i\theta} = \cos\theta + i\sin\theta.$$

Per verificare che la (8) determini univocamente l’esponenziale si consideri una qualunque soluzione $g$ della stessa equazione con lo stesso valore iniziale. La derivata di $g(\theta)f(\theta)^*$ è $i g f^* - i g f^* = 0$, dunque il prodotto conserva per ogni angolo il valore 1 che assume nell’origine. Sulla circonferenza unitaria $f^*$ è l’inverso di $f$ e si conclude che $g = f$.

Sommando e sottraendo le espressioni della (9) per due angoli opposti si ottiene

$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i},$$

da cui si possono ricavare le identità trigonometriche mediante le regole di calcolo delle potenze. Elevando per esempio la (9) a una potenza intera $n$ si trova $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$. Uguagliando le parti reali e poi quelle immaginarie dei due membri si esprimono il coseno e il seno dell’angolo multiplo in funzione di quelli dell’angolo iniziale.

## La fase relativa nella sovrapposizione di due oscillazioni {#oscillazioni}

Se l’angolo di rotazione cresce uniformemente con il tempo, secondo la legge $\theta = \omega t$, il punto rappresentato da $Ae^{i\omega t}$ percorre una circonferenza di raggio $|A|$ e la sua proiezione sull’asse reale compie un’oscillazione sinusoidale. Per una **pulsazione** $\omega$ positiva il periodo, cioè il tempo necessario a compiere un giro, è $2\pi/\omega$.

Poiché la derivazione rispetto al tempo equivale a moltiplicare l’esponenziale per $i\omega$, la ricerca di soluzioni sinusoidali di un’equazione differenziale lineare a coefficienti costanti si riduce a un calcolo algebrico. Nel 1893 Charles Proteus Steinmetz espose questo metodo per lo studio dei circuiti a corrente alternata.

```figura nome=ombra
La curva color ambra riporta la parte reale del numero complesso in funzione del tempo. All’inizio la proiezione coincide con il raggio, dopo un quarto di periodo si annulla e dopo mezzo periodo raggiunge il minimo.
```

Nella somma di due oscillazioni della stessa pulsazione si può raccogliere il fattore comune $e^{i\omega t}$. Rimane così da sommare le **ampiezze complesse**, che specificano il modulo e la fase iniziale di ciascuna oscillazione. Se nel punto di osservazione le due onde hanno ampiezze complesse $1$ ed $e^{i\varphi}$, la loro differenza di fase è $\varphi$ e il quadrato del modulo della somma vale

$$|1 + e^{i\varphi}|^2 = (1 + e^{i\varphi})(1 + e^{-i\varphi}) = 2\,(1 + \cos\varphi),$$

in accordo con la legge di interferenza ricavata nella seconda lezione di Origini. Il termine $2\cos\varphi$ deriva dai due prodotti misti. A parità di fase l’intensità è quattro volte quella di una sola onda, mentre in opposizione di fase si annulla. La somma delle intensità separate darebbe in entrambi i casi il valore 2.

## Le radici dell’unità e la somma delle loro potenze {#radici}

L’equazione $z^n = 1$, con esponente intero positivo, ammette esattamente $n$ soluzioni complesse. Infatti, il modulo di $z$ deve essere 1 e il suo argomento, moltiplicato per $n$, deve corrispondere a un numero intero di giri. Indicando ora con $\omega = e^{2\pi i/n}$ la radice che si ottiene compiendo un ennesimo di giro, le soluzioni si scrivono

$$1,\; \omega,\; \omega^2,\; \ldots,\; \omega^{n-1},$$

e sono equidistanti lungo la circonferenza unitaria. Nel calcolo dei coefficienti di Fourier si userà la seguente proprietà delle loro potenze. Per ogni intero $k$ che non sia multiplo di $n$ vale l’identità

$$\sum_{j=0}^{n-1} \omega^{jk} = 0,$$

mentre la somma è uguale a $n$ se $k$ è multiplo di $n$, perché allora tutti gli addendi valgono 1. Per dimostrare la (13) si indichi con $S$ la somma e la si moltiplichi per la ragione della progressione. Ogni termine si trasforma nel successivo e l’ultimo nel primo, per cui $\omega^k S = S$. Poiché per ipotesi $\omega^k$ è diversa da 1, l’uguaglianza è possibile soltanto per $S = 0$.

```figura nome=radici
A sinistra si elevano le otto radici ottave dell’unità, nell’ordine, agli esponenti 1, 2, 3 e 0. A destra si sommano i vettori risultanti disponendoli l’uno di seguito all’altro. La scala varia fra i quattro casi. Nei primi tre la spezzata si chiude, nell’ultimo la somma vale 8.
```

## Fase globale e fase relativa di un qubit {#fasi}

Lo stato puro di un qubit è rappresentato, nella base di calcolo, da due ampiezze complesse $\alpha$ e $\beta$ che soddisfano la condizione $|\alpha|^2 + |\beta|^2 = 1$. I due addendi sono le probabilità degli esiti 0 e 1 in una misura nella stessa base. Moltiplicando entrambe le ampiezze per il fattore $e^{i\gamma}$ si introduce una **fase globale**. Per la linearità dell’evoluzione, il fattore comune si conserva anche dopo l’applicazione di altre porte e scompare nel calcolo delle probabilità.

Quando entrambe le ampiezze sono diverse da zero, la differenza fra gli argomenti di $\alpha$ e di $\beta$ ne definisce la **fase relativa**. Il suo effetto sulle probabilità si osserva combinando le ampiezze con una porta H. Nel circuito seguente la porta di fase introduce uno sfasamento $\varphi = \pi/3$ fra i due termini della sovrapposizione.

```esempio vista=amplitudes
// Il circuito mostra come la fase relativa influisca sulle probabilità di lettura.

// Il qubit q si trova inizialmente nello stato zero.
qubit q;
// La prima porta H prepara due ampiezze uguali con la stessa fase.
h q;
// La porta di fase aumenta di 60° l’argomento dell’ampiezza associata a 1.
p(pi/3) q;
// La seconda porta H combina le ampiezze per somma e per differenza.
h q;
```
```uscita
0 3/4
1 1/4
```

Dopo la seconda porta H l’ampiezza associata a 0 è $(1 + e^{i\varphi})/2$, per cui il quadrato del suo modulo è un quarto del risultato della (11), ossia $(1 + \cos\varphi)/2$. Per $\varphi = \pi/3$ il coseno vale $1/2$ e si ottengono le probabilità del 75% per 0 e del 25% per 1. Poiché il circuito termina prima della misura, dopo l’esecuzione si possono verificare entrambi i valori selezionando la vista Ampiezze.

## La simulazione con ampiezze reali e l’indipendenza delle sorgenti {#necessari}

Nel calcolo delle correnti alternate la grandezza fisica si ricava prendendo la parte reale dell’oscillazione complessa. Nella lettera del 6 giugno 1926 a Hendrik Lorentz, Erwin Schrödinger espresse riserve sull’uso dei numeri complessi nella propria equazione e sostenne che la funzione d’onda dovesse avere una formulazione reale.

Per riprodurre le probabilità di lettura di un circuito si possono trattare separatamente le parti reali e immaginarie delle ampiezze. Al numero $a + ib$ si associa la matrice reale

$$a + ib \mapsto \pmatrix{a & -b \\ b & a},$$

che trasforma le coordinate di un punto del piano come la moltiplicazione per quel numero. Sostituendo ciascun elemento di una matrice unitaria di ordine $n$ con il blocco della (14) si ottiene una matrice ortogonale di ordine $2n$, come si dimostra nell’ultimo problema.

Nel caso di un registro di $n$ qubit, basta quindi un qubit aggiuntivo per distinguere, per ciascuna configurazione, la parte reale dell’ampiezza da quella immaginaria. Sommando le probabilità dei due valori del qubit aggiunto si ritrova il quadrato del modulo dell’ampiezza originaria. La costruzione, dovuta a Ethan Bernstein e Umesh Vazirani, è ripresa da Dorit Aharonov nella dimostrazione dell’universalità delle porte di Toffoli e di Hadamard.

Il qubit aggiunto è comune all’intero registro. Quando le parti del sistema provengono da due sorgenti indipendenti si pone quindi il problema di riprodurre le correlazioni fra le misure con ampiezze reali, rispettando anche il vincolo di indipendenza delle preparazioni.

Nel 2021 Marc-Olivier Renou e i suoi collaboratori studiarono una rete con due sorgenti indipendenti e tre stazioni di misura. Per una particolare combinazione delle correlazioni ricavarono un limite valido per spazi di stati reali di qualunque dimensione, assumendo che i sistemi si compongano mediante il prodotto tensoriale ordinario. Nel 2022 due gruppi osservarono valori superiori a quel limite, come prevedeva la teoria complessa. La simulazione della (14) resta applicabile al circuito nel suo insieme, poiché in quel calcolo si è liberi di usare un registro ausiliario comune alle due sorgenti.

## Il costo del prodotto complesso e gli errori di arrotondamento {#classico}

Rappresentando le due componenti di un numero complesso in virgola mobile, il prodotto della (4) richiede quattro moltiplicazioni reali, un’addizione e una sottrazione. Se si calcolano invece i tre prodotti $ac$, $bd$ e $(a + b)(c + d)$, la differenza dei primi due dà la parte reale, mentre sottraendo dal terzo la loro somma si ottiene la parte immaginaria. Il risparmio di una moltiplicazione comporta quindi tre addizioni o sottrazioni in più.

Nel 1960 Anatolij Karacuba ricondusse la moltiplicazione di due interi di $n$ cifre a tre prodotti di interi con circa la metà delle cifre ciascuno. Con la scomposizione ricorsiva, il numero di operazioni sulle cifre cresce all’incirca come $n^{1{,}585}$, mentre con l’algoritmo scolastico cresce come $n^2$.

Nella simulazione di una rotazione, le componenti del fattore $e^{i\theta}$ sono in genere arrotondate. Il modulo del fattore memorizzato può quindi differire da 1 e, ripetendo il prodotto, lo scarto può accumularsi. Per questo nei simulatori quantistici si controlla che la somma delle probabilità resti uguale a 1 entro una tolleranza assegnata.

In un dispositivo fisico l’angolo di rotazione può discostarsi dal valore previsto se il campo esterno agisce per un tempo diverso da quello prescritto. Nel modulo 7 si vedrà come, per un errore continuo di questo tipo, una misura di controllo con un numero finito di esiti possa indicare quale correzione applicare, purché l’errore rientri fra quelli correggibili dal codice.

## Problema: Le tre soluzioni dell’equazione di Bombelli {#tre_soluzioni}

Si determinino le tre soluzioni di $x^3 = 15x + 4$, precisando come si debbano abbinare le radici cubiche nella formula di Cardano.

```svolgimento
Ponendo $x = u + v$ e sviluppando il cubo della somma si trova $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$. Il confronto con la (1) mostra che basta imporre le condizioni

$$u^3 + v^3 = 4, \quad uv = 5.$$

Poiché i due cubi hanno somma 4 e prodotto 125, sono le radici dell’equazione $t^2 - 4t + 125 = 0$, ossia $2 \pm 11i$. Dal calcolo di Bombelli si ha $(2 + i)^3 = 2 + 11i$. Per ottenere tutte le radici cubiche di uno stesso numero complesso diverso da zero, basta moltiplicarne una per le tre radici dell’unità $1$, $\omega$ e $\omega^2$, dove

$$\omega = e^{2\pi i/3} = -\frac{1}{2} + i\,\frac{\sqrt{3}}{2}.$$

La condizione $uv = 5$ vincola la scelta della seconda radice cubica una volta fissata la prima. Se $u = \omega^k(2 + i)$, si deve prendere $v = \omega^{-k}(2 - i)$, che è il coniugato di $u$, poiché $(2 + i)(2 - i) = 5$. In ciascuno dei tre casi la somma $x = u + u^*$ è dunque il doppio della parte reale di $u$.

Alla scelta $k = 0$ corrisponde la soluzione già nota $x = 4$. Per $k = 1$ la parte reale di $\omega(2 + i)$ vale $-1 - \sqrt{3}/2$, mentre per $k = 2$ la parte reale della radice cubica vale $-1 + \sqrt{3}/2$. Raddoppiando i tre valori si ottengono le soluzioni

$$x = 4, \quad x = -2 - \sqrt{3}, \quad x = -2 + \sqrt{3}.$$

Una verifica indipendente si ottiene dividendo il polinomio $x^3 - 15x - 4$ per $x - 4$. Il quoziente $x^2 + 4x + 1$ ha per radici $-2 \pm \sqrt{3}$, in accordo con il calcolo mediante i radicali complessi.
```

## Problema: Massimi e zeri dell’intensità prodotta da un reticolo {#fenditure}

Da $N$ fenditure equidistanti giungono a un punto di osservazione lontano onde di uguale ampiezza, con fasi $0, \varphi, 2\varphi, \ldots, (N - 1)\varphi$. Assumendo come unità l’intensità dovuta a una sola fenditura, si calcoli l’intensità risultante in funzione di $\varphi$ e si determinino i massimi principali e gli zeri.

```svolgimento
L’ampiezza risultante si calcola sommando i termini di una progressione geometrica di ragione $e^{i\varphi}$. La formula per la somma dà

$$A = \sum_{j=0}^{N-1} e^{ij\varphi} = \frac{e^{iN\varphi} - 1}{e^{i\varphi} - 1},$$

purché $\varphi$ non sia multiplo di $2\pi$. Raccogliendo $e^{iN\varphi/2}$ al numeratore e $e^{i\varphi/2}$ al denominatore, in ciascuna delle due differenze rimangono esponenziali di argomenti opposti. Applicando la formula del seno nella (10) si ricava quindi

$$A = e^{i(N-1)\varphi/2}\,\frac{\sin(N\varphi/2)}{\sin(\varphi/2)}.$$

Poiché il primo fattore ha modulo unitario, il quadrato del modulo dell’ampiezza si riduce a

$$I = \frac{\sin^2(N\varphi/2)}{\sin^2(\varphi/2)}.$$

Nel caso di $N = 2$ fenditure, l’identità $\sin\varphi = 2\sin(\varphi/2)\cos(\varphi/2)$ permette di riscrivere l’intensità nella forma $4\cos^2(\varphi/2) = 2(1 + \cos\varphi)$, in accordo con la (11).

Quando $\varphi$ è multiplo di $2\pi$, nella somma iniziale tutti gli addendi valgono 1. L’intensità raggiunge quindi il valore $I = N^2$, che è il massimo possibile perché il modulo della somma non supera la somma dei moduli.

L’intensità si annulla quando $N\varphi$ è multiplo di $2\pi$ e $\varphi$ non lo è. In tal caso gli addendi sono radici $N$-esime dell’unità, eventualmente ripetute, e per la (13) la loro somma è nulla. Fra due massimi principali consecutivi si contano così $N - 1$ zeri.

Il primo zero a destra del massimo centrale si trova in $\varphi = 2\pi/N$. Al crescere di $N$ si riduce quindi la larghezza del massimo, mentre l’intensità al centro cresce come $N^2$. Nel modulo 5 la stessa somma di esponenziali determina la distribuzione degli esiti nella stima quantistica di una fase.
```

## Problema: Rappresentazione reale delle matrici unitarie {#eliminare}

Si dimostri che la corrispondenza della (14) fra $a + ib$ e la matrice reale di righe $(a, -b)$ e $(b, a)$ conserva somme e prodotti e trasforma la coniugazione nella trasposizione. Si deduca che, applicata a ogni elemento di una matrice unitaria di ordine $n$, essa produce una matrice ortogonale di ordine $2n$.

```svolgimento
Si indichi con $R(z)$ la matrice associata al numero complesso $z$. Poiché ogni elemento della matrice dipende linearmente dalle due componenti del numero, la corrispondenza conserva le somme. Per i prodotti si ottiene

$$\pmatrix{a & -b \\ b & a}\pmatrix{c & -d \\ d & c} = \pmatrix{ac - bd & -(ad + bc) \\ ad + bc & ac - bd},$$

che, per la (4), è la matrice associata a $(ac - bd) + i(ad + bc)$. Passando al coniugato $a - ib$, il cambiamento di segno di $b$ scambia fra loro i due elementi esterni alla diagonale, per cui $R(z^*) = R(z)^T$.

Data una matrice complessa $U$ di ordine $n$, si costruisca la matrice reale $R(U)$ di ordine $2n$ sostituendo a ciascun elemento $u_{jk}$ il blocco $R(u_{jk})$. Nel prodotto di due matrici così costruite si moltiplicano i blocchi di una riga per quelli della colonna corrispondente e si sommano i prodotti. Il blocco di posto $(j, k)$ di $R(U)R(V)$ è pertanto

$$\sum_{l} R(u_{jl})R(v_{lk}) = R\left(\sum_{l} u_{jl}v_{lk}\right),$$

da cui segue $R(U)R(V) = R(UV)$. La trasposizione di $R(U)$ scambia le righe con le colonne dei blocchi e traspone anche ogni singolo blocco. Al posto $(j, k)$ si trova quindi $R(u_{kj})^T = R(u_{kj}^*)$, come in $R(U^\dagger)$. Se $U$ è unitaria, si ottiene

$$R(U)^T R(U) = R(U^\dagger U) = R(I),$$

dove $R(I)$ è la matrice identità di ordine $2n$. La matrice reale $R(U)$ è quindi ortogonale, poiché la sua inversa coincide con la trasposta.

Per $n = 2^q$, la dimensione dello spazio reale è $2^{q+1}$ e corrisponde a quella di un registro con un qubit aggiuntivo. Ai due valori di questo qubit si associano rispettivamente la parte reale e quella immaginaria di ogni ampiezza. Trascurandone il valore nella lettura, si sommano le due probabilità e si ritrova $a^2 + b^2$, la probabilità della configurazione originaria.
```
