---
titolo: I numeri complessi
obiettivo: Definire i numeri complessi, interpretarne il prodotto come una rotazione e spiegare quale funzione essi svolgano nella descrizione delle onde e delle ampiezze.
simbolo: rotazione
fonti: R. Bombelli, L’Algebra, 1572 | L. Euler, Introductio in analysin infinitorum, 1748 | C. Wessel, Om Directionens analytiske Betegning, 1799 | J.-R. Argand, Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques, 1806 | W. R. Hamilton, Theory of Conjugate Functions, or Algebraic Couples, 1837 | C. P. Steinmetz, Complex Quantities and Their Use in Electrical Engineering, 1893 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | D. Aharonov, A Simple Proof that Toffoli and Hadamard are Quantum Universal, 2003 | M.-O. Renou e altri, Quantum Theory Based on Real Numbers Can Be Experimentally Falsified, 2021 | M.-C. Chen e altri, Ruling Out Real-Valued Standard Formalism of Quantum Theory, 2022 | Lay, app. B, §5.5
---
I numeri complessi entrarono nella matematica attraverso le equazioni di terzo grado, in un caso nel quale il risultato cercato era un numero ordinario. La formula risolutiva pubblicata da Gerolamo Cardano nel 1545 richiede talvolta di estrarre la radice quadrata di un numero negativo, sebbene l’equazione abbia soluzioni reali, e nel 1572 Rafael Bombelli mostrò che si può proseguire il calcolo, a condizione di stabilire regole per operare con quelle radici, le quali furono tuttavia considerate per oltre due secoli un artificio. L’interpretazione geometrica, trovata da Caspar Wessel nel 1797 e, indipendentemente, da Jean-Robert Argand nel 1806, fu accolta soltanto dopo che Carl Friedrich Gauss la ebbe esposta nel 1831; due anni più tardi William Rowan Hamilton propose di definire i numeri complessi come coppie di numeri reali, eliminando ogni riferimento a quantità impossibili.

In meccanica quantistica le ampiezze sono numeri complessi, e il lettore ne ha già incontrato l’effetto nelle figure di interferenza della parte storica. Questa lezione ne espone l’algebra, ne ricava il legame con le oscillazioni e discute, nella parte finale, se la teoria potrebbe farne a meno.

## L’equazione di Bombelli {#bombelli}

Si consideri l’equazione

$$x^3 = 15x + 4,$$

che ammette la soluzione $x = 4$, come si verifica per sostituzione. La formula di Cardano ne fornisce invece l’espressione

$$x = (2 + \sqrt{-121})^{1/3} + (2 - \sqrt{-121})^{1/3}.$$

Bombelli suppose che le due radici cubiche avessero la forma $a + b\sqrt{-1}$ e $a - b\sqrt{-1}$, con gli stessi numeri reali $a$ e $b$, e trovò che $a = 2$ e $b = 1$ soddisfano la condizione, poiché

$$(2 + \sqrt{-1})^3 = 8 + 12\sqrt{-1} - 6 - \sqrt{-1} = 2 + 11\sqrt{-1}$$

e $11\sqrt{-1}$ è la radice quadrata di $-121$. Nella somma i termini che contengono $\sqrt{-1}$ si annullano, e resta $x = 4$. Il procedimento conduce da un dato reale a un risultato reale attraversando quantità che reali non sono, e fu questa circostanza a impedire che venissero scartate. La stessa situazione si presenterà nel calcolo quantistico, dove i dati e le probabilità sono numeri reali e le ampiezze intermedie sono complesse.

## Definizione e operazioni {#definizione}

Un **numero complesso** è una coppia ordinata $(a, b)$ di numeri reali, detti rispettivamente **parte reale** e **parte immaginaria**. Le coppie si sommano componente per componente e si moltiplicano secondo la regola

$$(a, b)(c, d) = (ac - bd,\; ad + bc).$$

Le coppie della forma $(a, 0)$ si sommano e si moltiplicano come i numeri reali, e con essi vengono identificate. La coppia $(0, 1)$, indicata con $i$, ha per quadrato $(-1, 0)$, vale a dire $-1$. Ogni numero complesso si scrive perciò $z = a + ib$, e la (4) si ottiene sviluppando il prodotto con le regole ordinarie e sostituendo $i^2$ con $-1$. La definizione di Hamilton mostra che nessuna ipotesi aggiuntiva è necessaria: chi ammette i numeri reali ammette anche le loro coppie.

Il **coniugato** di $z = a + ib$ è $z^* = a - ib$. Il prodotto $z z^* = a^2 + b^2$ è reale e non negativo, e la sua radice quadrata si chiama **modulo**:

$$|z| = \sqrt{a^2 + b^2}.$$

Se $z$ è diverso da zero il suo inverso è $z^*/|z|^2$, e la divisione è quindi sempre possibile. Il coniugato di un prodotto è uguale al prodotto dei coniugati, e ne segue che $|zw| = |z|\,|w|$. Per quattro numeri interi questa uguaglianza afferma che il prodotto di due somme di due quadrati è ancora una somma di due quadrati, proprietà che era nota agli aritmetici molto tempo prima della definizione dei numeri complessi.

## Il piano e le rotazioni {#piano}

Alla coppia $(a, b)$ corrisponde un punto del piano, oppure la freccia che congiunge l’origine a quel punto. La somma è allora la composizione delle frecce secondo la regola del parallelogramma. Per interpretare il prodotto conviene descrivere la freccia mediante la sua lunghezza $r = |z|$ e l’angolo $\theta$ che essa forma con l’asse reale, chiamato **argomento** o **fase**:

$$z = r\,(\cos\theta + i\sin\theta).$$

Moltiplicando due numeri scritti in questa forma, con moduli $r$ e $s$ e fasi $\theta$ e $\varphi$, si trova

$$zw = rs\,\left[(\cos\theta\cos\varphi - \sin\theta\sin\varphi) + i\,(\sin\theta\cos\varphi + \cos\theta\sin\varphi)\right],$$

e le due parentesi sono le espressioni del coseno e del seno di $\theta + \varphi$, sicché in un prodotto i moduli si moltiplicano e le fasi si sommano. La moltiplicazione per un numero di modulo 1 ruota quindi ogni freccia di un angolo fissato senza modificarne la lunghezza, e in particolare $i$ corrisponde a un quarto di giro. La relazione $i^2 = -1$ esprime il fatto che due quarti di giro consecutivi rovesciano la freccia.

```figura nome=giro
Il prodotto di due numeri complessi. Il primo ha modulo 0,9 e fase 35°, il secondo modulo 1,2 e fase 70°.
```

## L’esponenziale {#esponenziale}

La somma delle fasi in un prodotto ricorda la somma degli esponenti nel prodotto di due potenze, e la somiglianza ha una ragione precisa, che si riconosce considerando la funzione $f(\theta) = \cos\theta + i\sin\theta$. Derivando si ottiene

$$f'(\theta) = -\sin\theta + i\cos\theta = i f(\theta), \quad f(0) = 1.$$

L’esponenziale $e^{k\theta}$ è, per $k$ reale, la sola funzione che vale 1 nell’origine ed è uguale alla propria derivata divisa per $k$. Estendendo la definizione al valore $k = i$ si ha la **formula di Euler**, pubblicata nel 1748:

$$e^{i\theta} = \cos\theta + i\sin\theta.$$

L’unicità si dimostra in poche righe: se $g$ soddisfa la (8), la derivata del prodotto $g(\theta)f(\theta)^*$ è $i g f^* - i g f^* = 0$, sicché il prodotto è costante e vale 1, e poiché $f^*$ è l’inverso di $f$ si conclude che $g = f$. Ne derivano le espressioni

$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i},$$

con le quali le identità trigonometriche si riducono a prodotti di potenze. Elevando la (9) alla potenza $n$, per esempio, si ha $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$, e dal confronto delle parti reali e immaginarie si ricavano le formule per i multipli di un angolo.

## Le oscillazioni {#oscillazioni}

Se la fase cresce uniformemente nel tempo, $\theta = \omega t$, il numero $Ae^{i\omega t}$ percorre una circonferenza di raggio $|A|$, e la sua parte reale compie un’oscillazione. La grandezza $\omega$ è la **pulsazione**, e il periodo è $2\pi/\omega$. Una scrittura siffatta offre un vantaggio di calcolo, perché derivare rispetto al tempo equivale a moltiplicare per $i\omega$; le equazioni differenziali delle oscillazioni si trasformano così in equazioni algebriche. Charles Proteus Steinmetz introdusse nel 1893 il metodo nello studio delle correnti alternate, dove è tuttora in uso.

```figura nome=ombra
Un numero complesso di modulo costante che ruota e la sua parte reale, tracciata al crescere del tempo.
```

Quando si sommano due oscillazioni con la stessa pulsazione il fattore $e^{i\omega t}$ si raccoglie, e il risultato dipende soltanto dalla somma delle **ampiezze complesse**. Siano $1$ ed $e^{i\varphi}$ le ampiezze di due onde uguali che giungono nello stesso punto con una differenza di fase $\varphi$. Il quadrato del modulo della somma è

$$|1 + e^{i\varphi}|^2 = (1 + e^{i\varphi})(1 + e^{-i\varphi}) = 2\,(1 + \cos\varphi),$$

e si ritrova la formula dell’interferenza incontrata nella seconda lezione della parte storica. Il termine $2\cos\varphi$ proviene dai due prodotti misti, che mancherebbero se si sommassero i quadrati dei moduli. La (11) contiene l’intera differenza fra una teoria che somma ampiezze e una che somma probabilità.

## Le radici dell’unità {#radici}

L’equazione $z^n = 1$ ha esattamente $n$ soluzioni complesse. Il modulo di $z$ deve essere 1, e la fase deve essere tale che, moltiplicata per $n$, dia un numero intero di giri; posto $\omega = e^{2\pi i/n}$, le soluzioni sono

$$1,\; \omega,\; \omega^2,\; \ldots,\; \omega^{n-1},$$

e occupano i vertici di un poligono regolare. Dalla proprietà seguente dipendono la trasformata di Fourier e quasi tutti gli algoritmi del modulo 5. Per ogni intero $k$ che non sia un multiplo di $n$ si ha

$$\sum_{j=0}^{n-1} \omega^{jk} = 0,$$

mentre la somma vale $n$ se $k$ è un multiplo di $n$, poiché in tal caso tutti gli addendi sono uguali a 1. Per dimostrare la (13) si osservi che la somma $S$ soddisfa $\omega^k S = S$, perché la moltiplicazione porta ciascun addendo nel successivo e l’ultimo nel primo; essendo $\omega^k$ diverso da 1, deve essere $S = 0$.

```figura nome=radici
Le otto radici ottave dell’unità, elevate a una potenza e sommate una dopo l’altra. La scala della somma varia da un momento all’altro.
```

## Le fasi di un qubit {#fasi}

Lo stato di un qubit è descritto da due ampiezze complesse $\alpha$ e $\beta$, tali che $|\alpha|^2 + |\beta|^2 = 1$, e i due termini della somma sono le probabilità dei risultati 0 e 1. Una probabilità è un modulo al quadrato e non cambia se si moltiplicano entrambe le ampiezze per lo stesso numero $e^{i\gamma}$: la **fase globale** non ha effetti osservabili. La **fase relativa**, cioè la differenza fra le fasi di $\alpha$ e di $\beta$, è invece misurabile, purché le due ampiezze vengano sommate prima della lettura. Il circuito seguente realizza la (11) con $\varphi = \pi/3$.

```esempio vista=amplitudes
// Trasforma una differenza di fase in una differenza di probabilità.

// Il qubit parte dallo stato 0.
qubit q;
// Divide lo stato in due ampiezze uguali.
h q;
// Ruota di 60° la fase dell’ampiezza relativa al valore 1.
p(pi/3) q;
// Somma e sottrae le due ampiezze, che ora interferiscono.
h q;
```
```uscita
0 3/4
1 1/4
```

Dopo la seconda porta H l’ampiezza dello stato 0 è $(1 + e^{i\varphi})/2$, e la sua probabilità è un quarto della (11), cioè $(1 + \cos\varphi)/2$. Per $\varphi = \pi/3$ il coseno vale $1/2$, e si ottengono le frazioni indicate.

## I numeri complessi sono indispensabili? {#necessari}

Nella fisica classica l’uso dei numeri complessi è una comodità, poiché alla fine del calcolo si considera la sola parte reale. Erwin Schrödinger avrebbe voluto che la situazione restasse la stessa: in una lettera a Hendrik Lorentz del 6 giugno 1926 definì sgradevole la presenza dei numeri complessi nella propria equazione, e si disse convinto che la funzione d’onda fosse in fondo una funzione reale.

Una prima risposta è che si possono sempre eliminare raddoppiando le componenti. Alla coppia $a + ib$ si fa corrispondere la matrice reale

$$a + ib \mapsto \pmatrix{a & -b \\ b & a},$$

che agisce sul piano come la moltiplicazione per quel numero. Una matrice unitaria di ordine $n$ diventa in questo modo una matrice ortogonale di ordine $2n$, e un circuito su $n$ qubit con ampiezze complesse si riproduce con ampiezze reali aggiungendo un solo qubit, nel quale vengono registrate le parti reale e immaginaria. Il risultato si ricava dal lavoro di Ethan Bernstein e Umesh Vazirani del 1997. I numeri complessi non sono dunque indispensabili al calcolo quantistico, i cui vantaggi dipendono dalla possibilità che le ampiezze abbiano segno negativo.

Nel 2021 Marc-Olivier Renou e i suoi collaboratori hanno posto la questione in una forma più precisa. Si supponga che gli spazi degli stati siano reali e che due sistemi preparati indipendentemente si compongano, come nella teoria ordinaria, mediante il prodotto tensoriale. Esiste allora un esperimento con due sorgenti indipendenti e tre osservatori per il quale la teoria reale prevede correlazioni inferiori a quelle della teoria complessa, qualunque sia la dimensione degli spazi. Due gruppi hanno eseguito la prova nel 2022 e hanno trovato valori incompatibili con la teoria reale. Il risultato non contraddice il precedente, perché il qubit aggiuntivo del circuito reale è condiviso da tutte le parti, e un elemento condiviso è precisamente ciò che l’ipotesi di indipendenza delle sorgenti esclude. La conclusione riguarda pertanto una teoria reale con una determinata regola di composizione, e chi volesse conservare i numeri reali dovrebbe modificare quella regola.

## Il corrispettivo classico {#classico}

Un calcolatore classico rappresenta un numero complesso con due numeri reali in virgola mobile, e la (4) richiede quattro prodotti e due somme. I prodotti si possono ridurre a tre, calcolando $ac$, $bd$ e $(a + b)(c + d)$: la parte reale è la differenza dei primi due, e quella immaginaria si ottiene sottraendoli entrambi dal terzo. L’idea di scambiare una moltiplicazione con alcune somme è la stessa che nel 1960 condusse Anatolij Karacuba a moltiplicare due interi di $n$ cifre con un numero di operazioni proporzionale a $n^{1{,}585}$, invece che a $n^2$.

Trattandosi di una rappresentazione approssimata, quando si moltiplica ripetutamente per lo stesso $e^{i\theta}$ arrotondato il modulo si allontana da 1, e i programmi che simulano un registro quantistico devono controllare che la somma delle probabilità resti uguale a 1 entro la precisione voluta. Un dispositivo quantistico incontra una difficoltà analoga in forma diversa: le fasi sono grandezze continue, ogni porta le realizza con un piccolo errore, e gli errori si accumulano. La correzione, esposta nel modulo 7, è possibile perché la misura di controllo riduce un errore continuo a un insieme finito di casi.

## Problema: Le tre soluzioni di Bombelli {#tre_soluzioni}

Si trovino tutte le soluzioni dell’equazione $x^3 = 15x + 4$ servendosi delle radici cubiche complesse che compaiono nella formula di Cardano.

```svolgimento
Si cerchi una soluzione della forma $x = u + v$. Poiché $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$, l’equazione è soddisfatta se

$$u^3 + v^3 = 4, \quad uv = 5.$$

I cubi hanno dunque somma 4 e prodotto 125, e sono le radici di $t^2 - 4t + 125 = 0$, cioè $2 \pm 11i$. Bombelli ha mostrato che $(2 + i)^3 = 2 + 11i$. Ogni numero diverso da zero possiede però tre radici cubiche, che si ottengono da una di esse moltiplicandola per le radici terze dell’unità $1$, $\omega$ e $\omega^2$, dove

$$\omega = e^{2\pi i/3} = -\frac{1}{2} + i\,\frac{\sqrt{3}}{2}.$$

La condizione $uv = 5$ accoppia le radici: se $u = \omega^k(2 + i)$, deve essere $v = \omega^{-k}(2 - i)$, che è il coniugato di $u$, dal momento che $(2 + i)(2 - i) = 5$. Ne segue che $x = u + u^*$ è il doppio della parte reale di $u$, ed è sempre reale.

Per $k = 0$ si ha $x = 4$. Per $k = 1$ la parte reale di $\omega(2 + i)$ è $-1 - \sqrt{3}/2$, e per $k = 2$ è $-1 + \sqrt{3}/2$. Le tre soluzioni sono

$$x = 4, \quad x = -2 - \sqrt{3}, \quad x = -2 + \sqrt{3}.$$

Per controllo si divida il polinomio $x^3 - 15x - 4$ per $x - 4$: il quoziente è $x^2 + 4x + 1$, le cui radici sono appunto $-2 \pm \sqrt{3}$.
```

## Problema: Molte fenditure {#fenditure}

Uno schermo opaco ha $N$ fenditure ugualmente distanziate, e le onde che ne provengono giungono in un punto lontano con ampiezze uguali e con fasi $0, \varphi, 2\varphi, \ldots, (N - 1)\varphi$. Si calcoli l’intensità, prendendo come unità quella di una sola fenditura, e si determinino i valori di $\varphi$ per i quali essa è massima e quelli per i quali si annulla.

```svolgimento
L’ampiezza complessiva è la somma di una progressione geometrica di ragione $e^{i\varphi}$:

$$A = \sum_{j=0}^{N-1} e^{ij\varphi} = \frac{e^{iN\varphi} - 1}{e^{i\varphi} - 1},$$

se $\varphi$ non è un multiplo di $2\pi$. Dal numeratore si raccoglie $e^{iN\varphi/2}$ e dal denominatore $e^{i\varphi/2}$; ricordando l’espressione del seno mediante esponenziali,

$$A = e^{i(N-1)\varphi/2}\,\frac{\sin(N\varphi/2)}{\sin(\varphi/2)}.$$

Il primo fattore ha modulo 1, e l’intensità è

$$I = \frac{\sin^2(N\varphi/2)}{\sin^2(\varphi/2)}.$$

Per $N = 2$, essendo $\sin\varphi = 2\sin(\varphi/2)\cos(\varphi/2)$, si riottiene $4\cos^2(\varphi/2) = 2(1 + \cos\varphi)$.

Quando $\varphi$ è un multiplo di $2\pi$ tutti gli addendi valgono 1 e $I = N^2$, il valore massimo, poiché il modulo di una somma non supera la somma dei moduli. L’intensità si annulla quando $N\varphi$ è un multiplo di $2\pi$ e $\varphi$ non lo è: gli addendi sono allora le radici $N$-esime dell’unità, eventualmente ripetute, e la loro somma è zero. Fra due massimi principali vi sono quindi $N - 1$ zeri.

Il primo zero si trova a $\varphi = 2\pi/N$, cosicché il massimo diventa più stretto al crescere di $N$, mentre la sua altezza cresce come $N^2$. La trasformata di Fourier quantistica si comporta nello stesso modo, e la stima della fase deve a questo fatto la propria precisione.
```

## Problema: Eliminare i numeri complessi {#eliminare}

Si dimostri che la corrispondenza fra $a + ib$ e la matrice reale con righe $(a, -b)$ e $(b, a)$ conserva le somme, i prodotti e la coniugazione, e che, applicata a ogni elemento di una matrice unitaria di ordine $n$, produce una matrice ortogonale di ordine $2n$.

```svolgimento
Si indichi con $R(z)$ la matrice associata a $z$. Per le somme la proprietà è evidente. Per i prodotti si calcoli

$$\pmatrix{a & -b \\ b & a}\pmatrix{c & -d \\ d & c} = \pmatrix{ac - bd & -(ad + bc) \\ ad + bc & ac - bd},$$

che è la matrice associata a $(ac - bd) + i(ad + bc)$. Il coniugato $a - ib$ corrisponde infine alla matrice con $b$ cambiato di segno, che è la trasposta: $R(z^*) = R(z)^T$.

Sia ora $U$ una matrice complessa di ordine $n$, e sia $R(U)$ la matrice reale di ordine $2n$ ottenuta sostituendo ogni elemento $u_{jk}$ con il blocco $R(u_{jk})$. Le matrici a blocchi si moltiplicano con la regola ordinaria, trattando i blocchi come elementi nell’ordine in cui compaiono. Il blocco di posto $(j, k)$ di $R(U)R(V)$ è perciò

$$\sum_{l} R(u_{jl})R(v_{lk}) = R\left(\sum_{l} u_{jl}v_{lk}\right),$$

e si conclude che $R(U)R(V) = R(UV)$. La trasposta di $R(U)$ ha nel posto $(j, k)$ il blocco $R(u_{kj})^T = R(u_{kj}^*)$, cioè coincide con $R(U^\dagger)$. Se $U$ è unitaria,

$$R(U)^T R(U) = R(U^\dagger U) = R(I),$$

e $R(I)$ è la matrice identica di ordine $2n$. La matrice $R(U)$ è reale e la sua trasposta ne è l’inversa: è quindi ortogonale.

Con $n = 2^q$ la dimensione raddoppiata è $2^{q+1}$, quella di un registro con un qubit in più, il cui valore distingue la parte reale di ogni ampiezza da quella immaginaria. Le probabilità dei risultati sui qubit originari si conservano, perché $a^2 + b^2$ è la somma delle probabilità dei due valori del qubit aggiunto.
```
