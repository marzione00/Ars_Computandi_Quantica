---
titolo: La buca e i livelli di energia
obiettivo: Ricavare i livelli discreti di una particella confinata, dalla corda vibrante alla doppia buca che realizza un sistema a due stati.
simbolo: onda
fonti: J. le R. d’Alembert, Recherches sur la courbe que forme une corde tendue mise en vibration, 1747 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | F. Hund, Zur Deutung der Molekelspektren, 1927 | C. E. Cleeton, N. H. Williams, Electromagnetic Waves of 1.1 cm Wave-Length and the Absorption Spectrum of Ammonia, 1934 | J. P. Gordon, H. J. Zeiger, C. H. Townes, Molecular Microwave Oscillator and New Hyperfine Structure in the Microwave Spectrum of NH₃, 1954 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | R. Dingle, W. Wiegmann, C. H. Henry, Quantum States of Confined Carriers in Very Thin AlGaAs–GaAs–AlGaAs Heterostructures, 1974 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | T. Hayashi e altri, Coherent Manipulation of Electronic States in a Double Quantum Dot, 2003 | Halliday, Resnick, Walker, §§16.7, 39.1–39.3
---
Nelle prime righe della memoria del gennaio 1926 Erwin Schrödinger osservò che nella sua teoria i numeri interi compaiono con la stessa naturalezza con cui è intero il numero dei nodi di una corda vibrante. I livelli dell’atomo, che Bohr aveva dovuto postulare, diventavano gli autovalori di un’equazione, e il titolo stesso del lavoro presentava la quantizzazione come un problema di autovalori. Questa lezione svolge il confronto nel caso in cui esso è più stretto, quello di una particella chiusa fra due pareti, e ne indica i limiti. Dalla buca con pareti invalicabili si passa poi a quella di profondità finita e a due buche vicine, nelle quali compare per la prima volta, partendo dalla meccanica, un sistema che si comporta come un qubit.

L’equazione di Schrödinger è quella introdotta nella lezione 4; l’attraversamento di una barriera è stato studiato nella lezione 6, e la matrice che servirà per i calcoli numerici nella lezione 7 di Algebra.

## La corda fissata agli estremi {#corda}

Una corda tesa di lunghezza $L$, fissata agli estremi, si sposta trasversalmente di una quantità $u(x, t)$ che soddisfa l’equazione ricavata da Jean le Rond d’Alembert nel 1747,

$$\frac{\partial^2 u}{\partial t^2} = v^2\,\frac{\partial^2 u}{\partial x^2}, \quad u(0, t) = u(L, t) = 0,$$

dove $v$ è la velocità con cui le onde percorrono la corda. Come per le perline, si cercano i moti nei quali ogni punto oscilla con la stessa frequenza, $u(x, t) = \varphi(x)\,\cos\omega t$. Sostituendo si trova che la forma $\varphi$ deve soddisfare

$$-\frac{d^2\varphi}{dx^2} = \frac{\omega^2}{v^2}\,\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

L’operazione che a una funzione associa l’opposto della sua derivata seconda è lineare, e la (2) chiede di trovarne gli autovettori fra le funzioni nulle agli estremi. Le soluzioni che si annullano per $x = 0$ sono proporzionali a $\sin(\omega x/v)$; l’annullamento per $x = L$ impone che $\omega L/v$ sia un multiplo intero di $\pi$, e si ottengono i modi

$$\varphi_n(x) = \sin\frac{n\pi x}{L}, \quad \omega_n = n\,\frac{\pi v}{L}, \quad n = 1, 2, 3, \ldots$$

L’equazione differenziale ammette ogni frequenza, e a selezionare i valori discreti sono le due condizioni agli estremi. Daniel Bernoulli sostenne che ogni moto della corda è una sovrapposizione di questi modi; d’Alembert ed Euler ritenevano che le sinusoidi non potessero rappresentare una forma arbitraria, e la controversia fu chiarita soltanto dopo i lavori di Fourier, esposti nella lezione 4 di Algebra.

## La particella fra due pareti {#pareti}

Si consideri ora una particella di massa $m$, libera di muoversi per $0 < x < L$ e trattenuta da pareti che non può oltrepassare. In uno stato di energia definita la funzione d’onda è il prodotto di una parte spaziale $\varphi(x)$ per il fattore $e^{-iEt/\hbar}$, dove $\hbar = h/2\pi$, e l’equazione di Schrödinger diventa

$$-\frac{\hbar^2}{2m}\,\frac{d^2\varphi}{dx^2} = E\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

A parte le costanti è la (2). L’energia è necessariamente positiva: moltiplicando per $\varphi^*$ e integrando per parti fra le due pareti, dove la funzione si annulla, si trova che $E$ è uguale a $\hbar^2/2m$ volte l’integrale di $|d\varphi/dx|^2$. Le soluzioni, normalizzate in modo che la probabilità complessiva sia 1, sono

$$\varphi_n(x) = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}, \quad E_n = \frac{\pi^2\hbar^2}{2mL^2}\,n^2.$$

Le forme coincidono con quelle della corda, mentre è diversa la scala dei valori, perché le frequenze della corda crescono come $n$ e le energie della particella come $n^2$. La differenza proviene dalla dipendenza dal tempo, che nell’equazione della corda è del secondo ordine e in quella di Schrödinger del primo: l’autovalore dell’operazione spaziale, uguale a $(n\pi/L)^2$ in entrambi i casi, è proporzionale al quadrato della frequenza nella prima e alla frequenza nella seconda. È diverso anche ciò che oscilla, uno spostamento misurabile per la corda e un’ampiezza di probabilità per la particella.

```figura nome=scale
Le prime quattro frequenze della corda e le prime quattro energie della particella, riferite al valore più basso.
```

Che il livello inferiore abbia un’energia diversa da zero è una conseguenza della relazione di indeterminazione della lezione 5, poiché una particella ferma avrebbe una quantità di moto determinata esattamente, e ciò è incompatibile con il fatto che la sua posizione sia nota a meno di $L$.

I valori numerici spiegano perché la discretezza sfugga all’esperienza comune. Per un elettrone in una buca larga un nanometro $E_1$ vale 0,376 elettronvolt, e il passaggio dal secondo livello al primo libera 1,13 elettronvolt, che corrispondono a una radiazione infrarossa di 1,1 micrometri. Un granello di un microgrammo, che si muova alla velocità di un millimetro al secondo in una scatola larga un millimetro, si trova invece a un livello con $n$ dell’ordine di $3 \cdot 10^{18}$, e la distanza relativa dal successivo, circa $2/n$, è fuori della portata di ogni strumento.

Buche di questo tipo si possono costruire, come dimostrarono nel 1974 Raymond Dingle, William Wiegmann e Charles Henry, dei Bell Laboratories, i quali racchiusero uno strato sottilissimo di arseniuro di gallio fra due strati di un composto nel quale gli elettroni hanno un’energia maggiore, e nello spettro di assorbimento della luce distinsero fino a otto transizioni fra livelli confinati.

## Il calcolo numerico dei livelli {#griglia}

Il legame con la lezione di Algebra diventa esplicito quando si calcolano i livelli con un programma. Si divida la buca in $N + 1$ intervalli di lunghezza $a = L/(N+1)$, e sia $\varphi_j$ il valore della funzione nel punto $x_j = ja$. La derivata seconda si approssima confrontando il valore centrale con i due vicini,

$$\frac{d^2\varphi}{dx^2} \approx \frac{\varphi_{j-1} - 2\varphi_j + \varphi_{j+1}}{a^2},$$

e la (4) si trasforma nel sistema di equazioni

$$\frac{\hbar^2}{2ma^2}\,K\boldsymbol{\varphi} = E\boldsymbol{\varphi},$$

dove $K$ è la matrice delle perline, con 2 sulla diagonale e $-1$ accanto. I suoi autovettori sono sinusoidi campionate negli $N$ punti, e i suoi autovalori $4\sin^2(n\pi/(2(N+1)))$. Il rapporto fra l’energia approssimata e quella esatta dipende dal solo angolo $\theta = n\pi/(2(N+1))$, ed è uguale a $(\sin\theta/\theta)^2$.

| Punti interni | Primo livello | Secondo livello | Terzo livello |
|---|---|---|---|
| 3 | 0,950 | 0,811 | 0,615 |
| 7 | 0,987 | 0,950 | 0,890 |
| 15 | 0,997 | 0,987 | 0,971 |
| 63 | 0,9998 | 0,9992 | 0,9982 |

```figura nome=griglia
Il terzo livello calcolato con 3, 7 e 15 punti. La linea in ambra è la soluzione esatta.
```

Tre perline riproducono quindi il primo livello con un errore del 5%, e raddoppiando il numero degli intervalli l’errore si riduce a circa un quarto. Se dentro la buca agisce un potenziale $V(x)$, i suoi valori $V(x_j)$ si aggiungono alla diagonale. La matrice resta simmetrica, il teorema spettrale assicura che gli autovettori formano una base, e il procedimento è quello con cui si calcolano i livelli quando una soluzione in formule è impossibile. Il passaggio al limite per $N$ infinito richiede tuttavia la forma generale del teorema, dovuta a von Neumann, che in questo corso viene soltanto enunciata.

## Il moto dentro la buca {#moto}

In uno stato di energia definita la densità di probabilità $|\varphi_n(x)|^2$ è costante nel tempo, e nessuna misura di posizione rileva un movimento, che si manifesta soltanto nelle sovrapposizioni. Si prepari la particella in quella, con pesi uguali, dei primi due livelli. La densità al tempo $t$ è

$$|\psi(x, t)|^2 = \frac{\varphi_1^2 + \varphi_2^2}{2} + \varphi_1\varphi_2\,\cos\frac{(E_2 - E_1)\,t}{\hbar},$$

e il suo ultimo termine, dovuto all’interferenza, ha segno opposto nelle due metà della buca. La posizione media oscilla attorno al centro con ampiezza $16L/(9\pi^2)$, circa il 18% della larghezza, e con frequenza $(E_2 - E_1)/h$. Per l’elettrone dell’esempio il periodo è di 3,7 femtosecondi.

```figura nome=oscillazione
La sovrapposizione dei primi due livelli in un periodo. L’area sotto la curva è sempre 1.
```

Poiché le energie sono multipli interi di $E_1$, dopo il tempo $h/E_1$ ogni fattore $e^{-iE_nt/\hbar}$ è tornato a 1, e qualunque stato iniziale si ricompone esattamente. La proprietà è comune alla corda, che ritorna alla forma di partenza dopo il tempo $2L/v$, e in entrambi i casi dipende dalla particolare successione degli autovalori. Le tre perline, le cui frequenze hanno rapporti irrazionali, ne sono prive.

## Una buca di profondità finita {#finita}

Nei sistemi reali le pareti hanno un’altezza finita. Per descriverle si assuma che il potenziale sia nullo per $|x| < a$, con $a = L/2$, e uguale a $V_0$ altrove, e si cerchino gli stati con energia minore di $V_0$. All’interno la soluzione è ancora una sinusoide, di numero d’onda $k$; all’esterno, come nella barriera della lezione 6, è un’esponenziale decrescente con costante $\kappa$, dove

$$k = \frac{\sqrt{2mE}}{\hbar}, \quad \kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}.$$

La simmetria del potenziale permette di considerare separatamente le funzioni pari, proporzionali a $\cos kx$ nella buca, e quelle dispari, proporzionali a $\sin kx$. Per $x = a$ devono raccordarsi sia la funzione sia la derivata prima. Dividendo la seconda condizione per la prima la costante di proporzionalità si elimina, e per gli stati pari resta $k\,\tan ka = \kappa$. Posto

$$z = ka, \quad z_0 = \frac{a\sqrt{2mV_0}}{\hbar},$$

le condizioni per i due tipi di stato sono

$$z\,\tan z = \sqrt{z_0^2 - z^2}, \quad -\frac{z}{\tan z} = \sqrt{z_0^2 - z^2}.$$

Nel parametro $z_0$ sono riunite larghezza, profondità e massa. Il primo membro della condizione pari cresce da zero all’infinito mentre $z$ va da 0 a $\pi/2$, il secondo membro decresce da $z_0$, e un punto d’incontro esiste sempre, sicché una buca simmetrica, per quanto poco profonda, possiede almeno un livello. Un livello ulteriore si aggiunge ogni volta che $z_0$ supera un multiplo di $\pi/2$.

Per un elettrone in una buca larga un nanometro e profonda un elettronvolt $z_0$ vale 2,56, e i livelli sono due, con energie di 0,191 e 0,703 elettronvolt, mentre fra pareti invalicabili il primo sarebbe a 0,376. La riduzione ha una causa evidente nella forma della funzione, che non è più costretta ad annullarsi sulle pareti e prosegue oltre di esse per una distanza dell’ordine di $1/\kappa$, qui di 0,22 nanometri. Nel livello inferiore la probabilità di trovare l’elettrone fuori della buca, dove la sua energia è minore di quella potenziale e una particella classica non può entrare, è del 5,8%.

```figura nome=pareti
Il livello inferiore di un elettrone in una buca larga un nanometro, per tre profondità. Le altezze delle pareti sono in scala fra loro, l’ampiezza dell’onda è arbitraria.
```

## Due buche e un sistema a due stati {#doppia}

Si pongano due buche uguali alla precedente l’una accanto all’altra, separate da una barriera di spessore $b$. Se la barriera è molto spessa, i livelli inferiori sono due e hanno la stessa energia, uno per ciascuna buca. Per uno spessore finito le code esponenziali si sovrappongono, e la simmetria impone che gli stati di energia definita siano pari o dispari rispetto al centro. I due livelli si separano: quello pari, $\ket{+}$, si abbassa, quello dispari, $\ket{-}$, si alza, e la loro distanza $\Delta$ dipende dallo spessore della barriera.

| Spessore della barriera | Distanza fra i livelli | Tempo di passaggio |
|---|---|---|
| 0,5 nm | 18,6 meV | 0,111 ps |
| 1,0 nm | 1,86 meV | 1,11 ps |
| 1,5 nm | 0,186 meV | 11,1 ps |
| 2,0 nm | 0,0186 meV | 111 ps |

Ogni mezzo nanometro aggiunto divide la distanza per dieci, un fattore uguale a $e^{\kappa b}$ con $b$ di mezzo nanometro, e dato quindi dalla stessa esponenziale che governa l’effetto tunnel.

Finché le energie in gioco sono piccole rispetto alla distanza dai livelli superiori, lo stato della particella resta una combinazione dei due inferiori. Conviene allora adottare come base le loro somma e differenza,

$$\ket{s} = \frac{\ket{+} + \ket{-}}{\sqrt{2}}, \quad \ket{d} = \frac{\ket{+} - \ket{-}}{\sqrt{2}},$$

che rappresentano la particella localizzata nella buca di sinistra e in quella di destra. Identificando i due stati localizzati con $\ket{0}$ e $\ket{1}$, quelli di energia definita sono gli stati $\ket{+}$ e $\ket{-}$ che si incontreranno nel modulo 1, e la notazione è stata scelta per questo. Indicando con $E_0$ la media delle due energie, l’operatore dell’energia ha in questa base la matrice

$$H = \pmatrix{E_0 & -\Delta/2 \\ -\Delta/2 & E_0} = E_0 I - \frac{\Delta}{2}X,$$

dove $X$ è la matrice che scambia i due stati. Se la particella si trova inizialmente a sinistra, dopo un tempo $t$ i due termini di $\ket{s}$ hanno acquistato fasi che differiscono di $\Delta t/\hbar$, e la probabilità di trovarla a destra è

$$P_d(t) = \left|\frac{1 - e^{-i\Delta t/\hbar}}{2}\right|^2 = \sin^2\frac{\Delta t}{2\hbar}.$$

Trascorso il tempo $h/(2\Delta)$, riportato nell’ultima colonna della tabella, il passaggio è completo, e poi si ripete in senso inverso.

```figura nome=doppia
I due stati inferiori di una doppia buca, con la barriera di mezzo nanometro, e il moto della loro sovrapposizione.
```

Friedrich Hund descrisse questo meccanismo nel 1927, in uno studio sugli spettri delle molecole che contiene la prima applicazione dell’effetto tunnel. L’esempio più noto è l’ammoniaca, nella quale l’atomo di azoto può stare dall’una o dall’altra parte del piano dei tre atomi di idrogeno. La distanza fra i due livelli corrisponde a una frequenza prossima a 24 gigahertz, misurata da Claud Cleeton e Neal Williams nel 1934, e a un tempo di passaggio di 21 picosecondi; su questa coppia di livelli funzionò nel 1954 il primo maser. Nel 2003 Toshiaki Hayashi e i suoi collaboratori realizzarono la doppia buca con due punti quantici, piccole regioni di un semiconduttore nelle quali si può confinare un elettrone, e ne comandarono il passaggio con impulsi di tensione, assegnando ai due stati localizzati la funzione di 0 e 1.

La sola differenza rispetto a un qubit del laboratorio è il nome degli stati. L’evoluzione generata dalla (13) è, a meno di una fase comune, una rotazione attorno all’asse X di un angolo $\Delta t/\hbar$, che il programma riproduce per un terzo del tempo di passaggio.

```esempio vista=spheres
// Simula una particella in una doppia buca: 0 indica la buca di sinistra, 1 quella di destra.

// La particella si trova inizialmente a sinistra.
qubit buca;
// Lascia agire l’energia della (13) per un terzo del tempo di passaggio.
rx(pi / 3) buca;
```
```uscita
0 3/4
1 1/4
```

L’esperimento calcola i livelli di una doppia buca con la matrice della (7), e mostra il moto di una particella collocata a sinistra.

```esperimento nome=buche
```

## Il corrispettivo classico {#classico}

Una doppia buca è anche il modello con cui Rolf Landauer rappresentò, nell’articolo del 1961 citato nel modulo 0, un elemento di memoria: una particella in un potenziale con due minimi vale 0 se si trova a sinistra e 1 se si trova a destra. Il medesimo sistema fisico può dunque conservare un bit o realizzare un qubit, e la distinzione dipende dal regime in cui viene fatto funzionare.

Nel caso classico la particella è a contatto con un ambiente caldo, e può superare la barriera in modo casuale. Sia $\gamma$ la probabilità di passaggio nell’unità di tempo, uguale nei due versi. La probabilità $p$ di trovarla a destra soddisfa $dp/dt = \gamma(1 - p) - \gamma p$, e partendo da sinistra si ha

$$p(t) = \frac{1 - e^{-2\gamma t}}{2}.$$

Per tempi brevi la probabilità classica cresce come $\gamma t$ e quella quantistica come $(\Delta t/2\hbar)^2$; in seguito la prima si assesta sul valore 1/2, che equivale alla perdita del bit, mentre la seconda raggiunge 1 e torna a zero. Nel linguaggio degli autovalori, la matrice stocastica che descrive il caso classico ha autovalori 1 e $e^{-2\gamma t}$, il secondo dei quali tende a zero, e quella unitaria ha due autovalori di modulo 1. Una memoria richiede che $1/\gamma$ sia di anni, e perciò barriere alte; un qubit richiede che $\Delta$ sia regolabile dall’esterno e che il contatto con l’ambiente sia trascurabile per il tempo del calcolo, due esigenze il cui contrasto sarà esaminato nel modulo 1.

Il procedimento numerico della lezione permette anche di riconoscere quando la simulazione classica diventi onerosa. Per una particella su $N$ punti la matrice ha pochi elementi diversi da zero, e i livelli si calcolano rapidamente. Per $q$ particelle la funzione d’onda dipende da $q$ coordinate, i punti della griglia diventano $N^q$, e con cento punti e dieci particelle sono già $10^{20}$. Di questa difficoltà si servì Richard Feynman nel 1981 per proporre un calcolatore che fosse esso stesso un sistema quantistico.

## Problema: Un terzo della buca {#terzo}

Una particella si trova al livello $n$ di una buca di larghezza $L$ con pareti invalicabili. Si calcoli la probabilità di trovarla nel primo terzo della buca, si esaminino i casi $n = 1$, $2$ e $3$, e si confronti il risultato per $n$ grande con quello di una particella classica.

```svolgimento
La probabilità è l’integrale della densità fra 0 e $L/3$:

$$P_n = \frac{2}{L}\int_0^{L/3} \sin^2\frac{n\pi x}{L}\,dx.$$

Si usa l’identità $\sin^2\alpha = (1 - \cos 2\alpha)/2$. Il primo termine dà $1/3$. Il secondo è

$$-\frac{1}{L}\int_0^{L/3}\cos\frac{2n\pi x}{L}\,dx = -\frac{1}{2n\pi}\,\sin\frac{2n\pi}{3},$$

e quindi

$$P_n = \frac{1}{3} - \frac{1}{2n\pi}\,\sin\frac{2n\pi}{3}.$$

Per $n = 1$ il seno vale $\sqrt{3}/2$, e $P_1 = 1/3 - \sqrt{3}/(4\pi)$, circa 0,196: nel livello inferiore la particella sta di preferenza al centro. Per $n = 2$ il seno vale $-\sqrt{3}/2$, e $P_2 = 1/3 + \sqrt{3}/(8\pi)$, circa 0,402, perché uno dei due massimi, a $L/4$, cade nel primo terzo. Per $n = 3$ il seno si annulla e $P_3 = 1/3$; la densità ha tre massimi uguali, uno per ogni terzo.

Una particella classica che rimbalzi fra le pareti a velocità costante trascorre in ogni tratto un tempo proporzionale alla sua lunghezza, e la probabilità è $1/3$. Lo scarto della formula quantistica è al più $1/(2n\pi)$, e tende a zero al crescere di $n$. L’accordo riguarda la media su un intervallo di lunghezza fissata; la densità nei singoli punti continua a oscillare fra 0 e $2/L$.
```

## Problema: Una buca poco profonda {#poco_profonda}

Si calcoli l’energia dell’unico livello di un elettrone in una buca larga un nanometro e profonda 0,1 elettronvolt, sapendo che $\sqrt{2m \cdot 1\,\text{eV}}/\hbar = 5{,}123$ nm⁻¹. Si mostri poi che, quando $z_0$ è molto piccolo, il livello si trova sotto il bordo della buca di una quantità prossima a $V_0 z_0^2$.

```svolgimento
Con $a = 0{,}5$ nanometri si ha $z_0 = 0{,}5 \cdot 5{,}123 \cdot \sqrt{0{,}1} = 0{,}810$, minore di $\pi/2$. Vi è dunque un solo livello, pari, che risolve $z\,\tan z = \sqrt{z_0^2 - z^2}$ con $z_0^2 = 0{,}656$.

Si procede per tentativi, restringendo l’intervallo in cui la differenza fra i due membri cambia segno.

| $z$ | $z\,\tan z$ | $\sqrt{z_0^2 - z^2}$ |
|---|---|---|
| 0,600 | 0,410 | 0,544 |
| 0,700 | 0,590 | 0,408 |
| 0,640 | 0,477 | 0,497 |
| 0,650 | 0,494 | 0,483 |
| 0,647 | 0,489 | 0,487 |

La soluzione è $z \approx 0{,}6466$. Poiché l’energia è proporzionale al quadrato di $z$, e $z = z_0$ corrisponderebbe a $V_0$,

$$E = V_0\,\frac{z^2}{z_0^2} = 0{,}1 \cdot \frac{0{,}4181}{0{,}6562} \approx 0{,}0637\,\text{eV}.$$

Quando $z_0$ è molto piccolo anche $z$ lo è, e la tangente si può sostituire con il suo argomento. L’equazione diventa $z^4 = z_0^2 - z^2$. Il primo membro è molto minore di $z^2$, sicché in prima approssimazione $z^2 = z_0^2$; sostituendo questo valore nel primo membro si ha $z_0^2 - z^2 \approx z_0^4$. La distanza del livello dal bordo è allora

$$V_0 - E = V_0\,\frac{z_0^2 - z^2}{z_0^2} \approx V_0 z_0^2.$$

Il livello esiste per ogni profondità, e si avvicina al bordo come il quadrato di $V_0$, poiché $z_0^2$ è a sua volta proporzionale a $V_0$. Nella buca del problema $z_0$ non è piccolo, e l’approssimazione, che darebbe 0,066 elettronvolt sotto il bordo invece di 0,036, è inadeguata.
```

## Problema: Due buche diverse {#diverse}

Le due buche abbiano profondità leggermente differenti, così che la particella possieda a sinistra un’energia maggiore di $\varepsilon$ rispetto a destra. Si scriva l’operatore dell’energia nella base degli stati localizzati, se ne trovino gli autovalori e si calcoli la massima probabilità di passaggio.

```svolgimento
Trascurando la media delle energie, che produce una fase comune, la matrice è

$$H = \frac{1}{2}\pmatrix{\varepsilon & -\Delta \\ -\Delta & -\varepsilon}.$$

La traccia è nulla e il determinante è $-(\varepsilon^2 + \Delta^2)/4$. Posto $\Omega = \sqrt{\varepsilon^2 + \Delta^2}$, gli autovalori sono $\pm\Omega/2$: la distanza fra i livelli è $\Omega$, e non può scendere sotto $\Delta$.

Per l’evoluzione si osservi che $H^2 = (\Omega^2/4)\,I$, come si verifica con un prodotto. Nella serie dell’esponenziale $e^{-iHt/\hbar}$ le potenze pari sono allora multipli della matrice identica e le dispari multipli di $H$, e sommando le due parti si trova

$$e^{-iHt/\hbar} = \cos\frac{\Omega t}{2\hbar}\,I - i\,\frac{2H}{\Omega}\,\sin\frac{\Omega t}{2\hbar}.$$

L’ampiezza del passaggio da sinistra a destra è l’elemento della seconda riga e della prima colonna, che vale $i(\Delta/\Omega)\,\sin(\Omega t/2\hbar)$. La probabilità è quindi

$$P_d(t) = \frac{\Delta^2}{\varepsilon^2 + \Delta^2}\,\sin^2\frac{\Omega t}{2\hbar},$$

e il suo massimo è $\Delta^2/(\varepsilon^2 + \Delta^2)$. Con $\varepsilon = 0$ si ritrova la (14) della lezione. Con $\varepsilon = \Delta$ il massimo è $1/2$; con $\varepsilon = 10\Delta$ è $1/101$, meno dell’1%, e la particella resta in pratica dove si trova.

Se ne ricava il modo di comandare il passaggio. Per la barriera di un nanometro $\Delta$ vale 1,86 millielettronvolt, e una differenza di 18,6 millielettronvolt fra le due buche, ottenibile con un campo elettrico, basta a bloccarlo; annullandola per il tempo $h/(2\Delta)$ si trasferisce la particella. L’esperimento del 2003 si svolse secondo questo schema, e la stessa espressione ricomparirà nella lezione 10 per uno spin in un campo magnetico rotante.
```
