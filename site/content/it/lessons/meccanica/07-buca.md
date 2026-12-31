---
titolo: La buca e i livelli di energia
obiettivo: Determinare le energie ammesse in una buca a pareti impenetrabili e in una buca di profondità finita, quindi ricavare il tempo di passaggio fra due buche dalla separazione dei livelli inferiori.
simbolo: onda
fonti: E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | F. Hund, Zur Deutung der Molekelspektren, 1927 | C. E. Cleeton, N. H. Williams, Electromagnetic Waves of 1.1 cm Wave-Length and the Absorption Spectrum of Ammonia, 1934 | J. P. Gordon, H. J. Zeiger, C. H. Townes, Molecular Microwave Oscillator and New Hyperfine Structure in the Microwave Spectrum of NH₃, 1954 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | R. Dingle, W. Wiegmann, C. H. Henry, Quantum States of Confined Carriers in Very Thin AlGaAs–GaAs–AlGaAs Heterostructures, 1974 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | T. Hayashi e altri, Coherent Manipulation of Electronic States in a Double Quantum Dot, 2003 | Halliday, Resnick, Walker, §§16.7, 39.1–39.3
---
Nella prima memoria del 1926 Erwin Schrödinger paragonò la comparsa di numeri interi nello spettro dell’atomo alla successione dei modi di vibrazione di una corda. Per la corda fissata agli estremi, studiata nella lezione M.2, i modi di vibrazione soddisfano la stessa equazione spaziale e le stesse condizioni al contorno delle autofunzioni di una particella confinata fra due pareti impenetrabili. La diversa natura delle due leggi di evoluzione si riconosce dall’ordine delle derivate temporali. Raddoppiando il numero di semionde si raddoppia la frequenza della corda e si quadruplica l’energia della particella.

In una buca di profondità finita la funzione d’onda penetra nella regione esterna come nel gradino della lezione precedente. Se si accostano due buche, le code delle autofunzioni si sovrappongono nella barriera che le separa. Dalla differenza fra le due energie più basse si può allora ricavare l’accoppiamento fra i due siti introdotto nella lezione M.4.

## Condizioni agli estremi e frequenze proprie della corda {#corda}

Per una corda tesa di lunghezza $L$ con gli estremi fissi, lo spostamento trasversale $u(x, t)$ soddisfa l’equazione delle onde della lezione M.2,

$$\frac{\partial^2 u}{\partial t^2} = v^2\,\frac{\partial^2 u}{\partial x^2}, \quad u(0, t) = u(L, t) = 0,$$

dove $v$ è la velocità di propagazione. Poiché in un modo normale tutti i punti della corda tranne i nodi oscillano alla stessa frequenza, con un’opportuna scelta dell’origine dei tempi si può porre $u(x, t) = \varphi(x)\,\cos\omega t$. La (1) dà per il profilo spaziale $\varphi$ il problema agli autovalori

$$-\frac{d^2\varphi}{dx^2} = \frac{\omega^2}{v^2}\,\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

L’operatore che associa a ogni funzione l’opposto della sua derivata seconda agisce qui su funzioni nulle agli estremi. Per una pulsazione positiva, la condizione in $x = 0$ seleziona le soluzioni proporzionali a $\sin(\omega x/v)$. Perché la soluzione si annulli anche in $x = L$ senza essere identicamente nulla, $\omega L/v$ deve essere un multiplo intero positivo di $\pi$. Si ottengono così i modi

$$\varphi_n(x) = \sin\frac{n\pi x}{L}, \quad \omega_n = n\,\frac{\pi v}{L}, \quad n = 1, 2, 3, \ldots$$

L’intero che conta le semionde comprese fra gli estremi fissi della corda individua anche il livello di energia della particella confinata fra due pareti.

## Livelli di energia fra due pareti impenetrabili {#pareti}

Per una particella di massa $m$ che si muove fra due pareti impenetrabili con potenziale nullo in $0 < x < L$, si separi la parte spaziale $\varphi(x)$ dal fattore temporale $e^{-iEt/\hbar}$, con $\hbar = h/2\pi$. Dall’equazione di Schrödinger si ottiene

$$-\frac{\hbar^2}{2m}\,\frac{d^2\varphi}{dx^2} = E\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

Si moltiplichi la (4) per $\varphi^*$ e si integri per parti. Poiché i termini al bordo si annullano, per una funzione normalizzata l’energia $E$ è uguale a $\hbar^2/2m$ volte l’integrale di $|d\varphi/dx|^2$. L’integrale potrebbe annullarsi soltanto per una funzione costante, che per le condizioni agli estremi sarebbe identicamente nulla e quindi incompatibile con la normalizzazione. Le energie sono dunque positive e, normalizzando le soluzioni della (2), si trova

$$\varphi_n(x) = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}, \quad E_n = \frac{\pi^2\hbar^2}{2mL^2}\,n^2.$$

Le frequenze della corda crescono come $n$ e le energie della particella come $n^2$ perché la derivata temporale è del secondo ordine nell’equazione delle onde e del primo in quella di Schrödinger. L’autovalore spaziale $(n\pi/L)^2$ è infatti proporzionale al quadrato della pulsazione nella (2) e all’energia nella (4). La sinusoide rappresenta per la corda uno spostamento, per la particella un’ampiezza di probabilità.

```figura nome=scale
I valori sono espressi in unità della frequenza fondamentale per la corda e dell’energia fondamentale per la particella. Al quarto modo la colonna verde raggiunge quattro volte il valore iniziale e quella blu sedici volte.
```

Anche la relazione di indeterminazione della lezione M.5 esclude che l’energia cinetica media sia nulla, poiché una quantità di moto sempre uguale a zero sarebbe incompatibile con il confinamento in un intervallo di larghezza $L$.

Per un elettrone fra pareti distanti un nanometro, $E_1$ vale 0,376 elettronvolt e alla transizione dal secondo livello al primo corrisponde un fotone infrarosso di energia 1,13 elettronvolt e lunghezza d’onda 1,1 micrometri. Per un granello di un microgrammo che si muove a un millimetro al secondo fra pareti distanti un millimetro, dalla (5) si ricava un indice $n$ dell’ordine di $3 \cdot 10^{18}$. La separazione relativa fra livelli consecutivi, circa $2/n$, è allora così piccola che lo spettro appare continuo.

Nel 1974 Raymond Dingle, William Wiegmann e Charles Henry studiarono un sottile strato di arseniuro di gallio interposto fra due strati di arseniuro di alluminio e gallio. Nelle buche di profondità finita così formate distinsero, mediante misure di assorbimento ottico, fino a otto transizioni associate agli stati confinati di elettroni e lacune.

## Approssimazione dei livelli con il metodo delle differenze finite {#griglia}

Si divida la buca in $N + 1$ intervalli di lunghezza $a = L/(N+1)$ e si indichi con $\varphi_j$ il valore della funzione nel punto $x_j = ja$. In ciascun punto interno si approssima la derivata seconda con la differenza fra le pendenze dei due tratti adiacenti divisa per il passo,

$$\frac{d^2\varphi}{dx^2} \approx \frac{\varphi_{j-1} - 2\varphi_j + \varphi_{j+1}}{a^2},$$

e, fissati a zero i valori agli estremi, per le incognite interne si ottiene

$$\frac{\hbar^2}{2ma^2}\,K\boldsymbol{\varphi} = E\boldsymbol{\varphi},$$

dove $K$ è la matrice della catena di perline della lezione A.7, con 2 sulla diagonale principale e $-1$ sulle due adiacenti. Gli autovettori sono le sinusoidi campionate negli $N$ punti interni e gli autovalori della matrice valgono $4\sin^2(n\pi/(2(N+1)))$. Dal confronto con la (5) risulta che, posto $\theta = n\pi/(2(N+1))$, il rapporto fra energia approssimata ed energia esatta è $(\sin\theta/\theta)^2$.

| Punti interni | Primo livello | Secondo livello | Terzo livello |
|---|---|---|---|
| 3 | 0,950 | 0,811 | 0,615 |
| 7 | 0,987 | 0,950 | 0,890 |
| 15 | 0,997 | 0,987 | 0,971 |
| 63 | 0,9998 | 0,9992 | 0,9982 |

```figura nome=griglia
La spezzata blu unisce i valori del terzo modo nei punti della griglia, compresi gli estremi fissi. Passando da 3 a 7 e poi a 15 punti interni, la spezzata si avvicina alla sinusoide in ambra.
```

Con tre punti interni si sottostima l’energia del primo livello di circa il 5% e quella del terzo del 39%. La diversa precisione dipende dal numero di punti disponibili per ciascuna semionda. A indice fissato, raddoppiando il numero degli intervalli si dimezza l’angolo che compare nel rapporto fra le energie. Poiché il primo termine dell’errore relativo nello sviluppo attorno allo zero è quadratico nell’angolo, l’errore si riduce a circa un quarto.

Per un potenziale reale $V(x)$ si aggiungono i valori $V(x_j)$ alla diagonale dell’hamiltoniana della (7). La matrice resta simmetrica e ammette una base ortonormale di autovettori. Per controllare la convergenza di ciascun livello si ripete il calcolo aumentando $N$.

## Oscillazioni della posizione media e ricorrenza dello stato iniziale {#moto}

La densità $|\varphi_n(x)|^2$ di un autostato dell’energia è indipendente dal tempo. Per la sovrapposizione dei primi due autostati con uguali ampiezze iniziali, invece, le due componenti acquistano fasi diverse e la densità all’istante $t$ è

$$|\psi(x, t)|^2 = \frac{\varphi_1^2 + \varphi_2^2}{2} + \varphi_1\varphi_2\,\cos\frac{(E_2 - E_1)\,t}{\hbar},$$

dove il prodotto delle autofunzioni assume valori opposti in punti simmetrici rispetto al centro della buca. Il termine di interferenza contribuisce perciò in uguale misura e con segno opposto alla probabilità nelle due metà. Integrando il prodotto della posizione per la densità (8) si trova che il valore medio oscilla attorno al centro con ampiezza $16L/(9\pi^2)$, circa il 18% della larghezza, e frequenza $(E_2 - E_1)/h$. Per l’elettrone dell’esempio il periodo è di 3,7 femtosecondi.

```figura nome=oscillazione
La posizione media, indicata in ambra, passa dal 32% al 68% della larghezza in mezzo periodo. Dopo un quarto di periodo il termine di interferenza si annulla e la densità in blu è simmetrica rispetto al centro.
```

Poiché tutte le energie sono multipli interi di $E_1$, dopo un tempo $h/E_1$ ciascun fattore $e^{-iE_nt/\hbar}$ torna a uno e qualunque funzione d’onda iniziale si ricompone. Analogamente, nella corda il profilo si ripete dopo un tempo $2L/v$ perché tutte le frequenze sono multipli della fondamentale. Nella catena di tre perline, invece, i rapporti fra le frequenze sono irrazionali e manca un periodo comune.

## Stati pari e dispari in una buca di profondità finita {#finita}

Si sposti l’origine al centro della buca e si scelga il potenziale nullo per $|x| < a$, con $a = L/2$, e uguale a $V_0$ altrove. Per uno stato legato di energia inferiore a $V_0$ la soluzione interna è sinusoidale, con numero d’onda $k$. All’esterno la normalizzabilità impone su ciascun lato un decadimento esponenziale con costante $\kappa$. I due parametri sono

$$k = \frac{\sqrt{2mE}}{\hbar}, \quad \kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}.$$

Per simmetria le soluzioni interne si possono scegliere pari, proporzionali a $\cos kx$, oppure dispari, proporzionali a $\sin kx$. Basta raccordare la funzione e la derivata prima in $x = a$, poiché la parità assicura il raccordo anche all’altro estremo. Uguagliando i rapporti fra derivata e funzione si eliminano le costanti di ampiezza e per la soluzione pari si ottiene $k\,\tan ka = \kappa$. Introducendo le variabili adimensionali

$$z = ka, \quad z_0 = \frac{a\sqrt{2mV_0}}{\hbar},$$

le condizioni di raccordo per gli stati pari e dispari diventano rispettivamente

$$z\,\tan z = \sqrt{z_0^2 - z^2}, \quad -\frac{z}{\tan z} = \sqrt{z_0^2 - z^2}.$$

La massa, la larghezza e la profondità della buca determinano il parametro $z_0$. Si consideri la prima equazione della (11). Per $z$ compreso fra zero e $\pi/2$ il primo membro cresce da zero e diverge al polo della tangente. Il secondo decresce dal valore $z_0$ fino ad annullarsi al limite del suo dominio. Sia che si raggiunga prima lo zero della radice, sia che si raggiunga prima il polo della tangente, la differenza fra i due membri cambia segno una sola volta.

Anche una buca arbitrariamente poco profonda possiede quindi uno stato legato pari. Nei successivi intervalli si alternano stati dispari e pari, con un nuovo livello ogni volta che $z_0$ supera un multiplo positivo di $\pi/2$.

Per un elettrone in una buca larga un nanometro e profonda un elettronvolt, $z_0$ vale 2,56 e i due livelli legati hanno energie di 0,191 e 0,703 elettronvolt rispetto al fondo. La penetrazione dell’onda oltre i bordi abbassa l’energia fondamentale da 0,376 a 0,191 elettronvolt. Per questo stato $1/\kappa$ vale 0,22 nanometri e la probabilità di trovare l’elettrone all’esterno della buca è del 5,8%.

```figura nome=pareti
A larghezza fissa di un nanometro, la profondità della buca scende da 2 a 1 e poi a 0,25 elettronvolt. La linea tratteggiata indica l’energia fondamentale, mentre la curva blu rappresenta l’autofunzione in scala convenzionale. Al diminuire della profondità si allungano le code esterne.
```

## Separazione dei livelli e tempo di passaggio nella doppia buca {#doppia}

Fra due buche uguali a quella dell’esempio precedente si interponga una barriera di spessore $b$. Nel limite di separazione infinita i due stati fondamentali hanno la stessa energia. A distanza finita la sovrapposizione delle code nella barriera dà luogo a due livelli distinti.

Lo stato inferiore, $\ket{+}$, è pari rispetto al centro della barriera, mentre quello superiore, $\ket{-}$, è dispari e ha un nodo al centro. La tabella riporta la separazione $\Delta$ fra le energie, calcolata raccordando la funzione e la derivata alle quattro interfacce, e il tempo di passaggio fra le buche.

| Spessore della barriera | Separazione dei livelli | Tempo di passaggio |
|---|---|---|
| 0,5 nm | 18,6 meV | 0,111 ps |
| 1,0 nm | 1,86 meV | 1,11 ps |
| 1,5 nm | 0,186 meV | 11,1 ps |
| 2,0 nm | 0,0186 meV | 111 ps |

A ogni aumento di mezzo nanometro dello spessore della barriera, la separazione fra i livelli si riduce di un fattore prossimo a dieci e il tempo di passaggio aumenta nella stessa proporzione. Il fattore $e^{\kappa b}$ ricavato in M.6 vale infatti circa dieci se si assume per $b$ lo spessore aggiuntivo di mezzo nanometro e per la costante di attenuazione il valore calcolato nella buca isolata.

Finché la popolazione dei livelli superiori è trascurabile, bastano i due autostati inferiori per descrivere il moto. Scegliendo il segno dell’autofunzione dispari in modo che le due autofunzioni si rinforzino a sinistra, si ottengono le combinazioni ortonormali

$$\ket{s} = \frac{\ket{+} + \ket{-}}{\sqrt{2}}, \quad \ket{d} = \frac{\ket{+} - \ket{-}}{\sqrt{2}},$$

localizzate prevalentemente a sinistra e a destra, rispettivamente. Nella base che identifica questi vettori con $\ket{0}$ e $\ket{1}$, gli autostati dell’energia corrispondono alle combinazioni $\ket{+}$ e $\ket{-}$ della lezione A.2. Indicando con $E_0$ la media delle due energie, si ottiene l’hamiltoniana

$$H = \pmatrix{E_0 & -\Delta/2 \\ -\Delta/2 & E_0} = E_0 I - \frac{\Delta}{2}X,$$

dove $X$ scambia i due vettori di base. Il confronto con la (5) della lezione M.4 identifica il parametro di accoppiamento con la metà della separazione dei livelli. Dopo un tempo $t$, fra le componenti pari e dispari dello stato iniziale $\ket{s}$ si è accumulata una differenza di fase $\Delta t/\hbar$. Per effetto del segno meno nella seconda delle (12), la proiezione sul vettore localizzato a destra è la semidifferenza dei due fattori di fase. Il quadrato del suo modulo dà la probabilità

$$P_d(t) = \left|\frac{1 - e^{-i\Delta t/\hbar}}{2}\right|^2 = \sin^2\frac{\Delta t}{2\hbar}.$$

Al tempo di passaggio $h/(2\Delta)$ riportato nella tabella, la fase relativa raggiunge mezzo giro e lo stato coincide, a meno di una fase globale, con il vettore localizzato a destra. La (14) assegna quindi probabilità uno a questo stato. Una misura di posizione può tuttavia rivelare la particella nella metà sinistra, dove la funzione d’onda di questo stato conserva una piccola coda.

```figura nome=doppia
Per una barriera spessa 0,5 nanometri, le curve blu e verde rappresentano le autofunzioni pari e dispari. La curva in ambra mostra la densità della sovrapposizione. Quando la fase relativa varia di mezzo giro, la probabilità nella metà destra passa da circa lo 0,38% al 99,62%.
```

Fra i sistemi molecolari ai quali si applica il meccanismo studiato da Friedrich Hund nel 1927 vi è l’ammoniaca, in cui l’atomo di azoto può trovarsi da una parte o dall’altra del piano dei tre atomi di idrogeno. La banda di assorbimento osservata da Claud Cleeton e Neal Williams nel 1934 corrisponde a una frequenza di inversione prossima a 24 gigahertz, da cui si ricava un tempo di passaggio di circa 21 picosecondi. Nel 1954 il primo maser sfruttò una transizione fra livelli di inversione dell’ammoniaca.

Nel 2003 Toshiaki Hayashi e collaboratori controllarono con impulsi di tensione il moto di un elettrone fra due punti quantici, piccole regioni di un semiconduttore che confinano la carica. I due stati localizzati costituivano la base di un qubit.

Nella base della (13) l’evoluzione, a meno di una fase globale, è una rotazione attorno all’asse X di angolo opposto a $\Delta t/\hbar$. Il circuito associa allo stato 1 l’opposto del vettore di destra della (12). La scelta della fase inverte il segno degli elementi fuori diagonale della matrice e quindi anche quello dell’angolo di rotazione, lasciando invariate le probabilità di occupazione. A un terzo del tempo di passaggio la rotazione è di 60° e la (14) assegna probabilità 1/4 allo stato di destra.

```esempio vista=spheres
// Il circuito calcola le probabilità di occupazione delle due buche.

// Lo stato 0 rappresenta la particella a sinistra e lo stato 1 la particella a destra.
qubit buca;
// La rotazione riproduce un terzo del tempo di passaggio nella convenzione di fase del circuito.
rx(pi / 3) buca;
```
```uscita
0 3/4
1 1/4
```

Nell’esperimento, con i fondi delle buche alla stessa quota, si aumenti lo spessore della barriera da 0,5 a un nanometro e si confrontino i tempi calcolati sulla griglia con quelli della tabella. Si alzi poi il fondo della buca sinistra di 10 millielettronvolt e si osservi come varia la massima probabilità di trovare l’elettrone a destra.

```esperimento nome=buche
```

## Memoria classica ed evoluzione coerente in una doppia buca {#classico}

Nel modello di memoria proposto da Rolf Landauer nel 1961 e discusso nel modulo 0, la posizione di una particella in un potenziale a due minimi distingue i valori 0 e 1 del bit. La durata della memorizzazione dipende dagli scambi di energia con l’ambiente.

Se i passaggi indotti dalle fluttuazioni termiche sono indipendenti dalla storia precedente del sistema e avvengono con lo stesso tasso $\gamma$ nei due versi, la probabilità $p$ di occupare la buca destra varia secondo il bilancio fra flusso entrante e uscente. Risolvendo $dp/dt = \gamma(1 - p) - \gamma p$ con la particella inizialmente a sinistra si trova

$$p(t) = \frac{1 - e^{-2\gamma t}}{2}.$$

Per tempi brevi la probabilità di passaggio cresce come $\gamma t$ nel modello termico e come $(\Delta t/2\hbar)^2$ nel modello coerente. A tempi lunghi la prima tende a un mezzo, qualunque fosse il valore scritto, mentre nella (14) la probabilità continua a oscillare fra zero e uno.

La matrice di transizione del modello termico ha autovalori 1 ed $e^{-2\gamma t}$. Il secondo moltiplica la differenza fra le probabilità di occupazione, che tende a zero. Nell’evoluzione unitaria entrambi gli autovalori hanno modulo uno e l’oscillazione dipende dalla fase relativa. Per conservare un bit si richiede che $1/\gamma$ superi di molto la durata prevista per la memorizzazione, mentre per controllare l’oscillazione del qubit occorre regolare la separazione $\Delta$ fra i livelli e limitare la perdita di coerenza durante il calcolo.

Su una griglia di $N$ punti l’hamiltoniana di una particella ha al più tre elementi non nulli per riga. Per $q$ particelle in una dimensione, la funzione d’onda dipende da $q$ coordinate e la griglia completa comprende $N^q$ configurazioni, cioè $10^{20}$ per dieci particelle e cento punti per coordinata. Questa crescita motivò la proposta di Richard Feynman del 1981 di simulare la dinamica quantistica mediante un altro sistema quantistico.

## Problema: Probabilità nel primo terzo della buca e limite classico {#terzo}

Una particella occupa il livello $n$ di una buca larga $L$ con pareti impenetrabili. Si calcoli la probabilità di trovarla nel terzo di sinistra per $n = 1$, $2$ e $3$. Si determini a quale valore tende questa probabilità per $n$ grande e lo si confronti con la frazione di tempo che una particella classica trascorre nello stesso intervallo.

```svolgimento
Riprendendo l’origine delle coordinate sulla parete sinistra, si integra il quadrato dell’autofunzione (5) fra zero e $L/3$,

$$P_n = \frac{2}{L}\int_0^{L/3} \sin^2\frac{n\pi x}{L}\,dx.$$

Per l’identità $\sin^2\alpha = (1 - \cos 2\alpha)/2$, il termine costante dell’integrando contribuisce alla probabilità per $1/3$. Dal termine oscillante si ottiene il contributo

$$-\frac{1}{L}\int_0^{L/3}\cos\frac{2n\pi x}{L}\,dx = -\frac{1}{2n\pi}\,\sin\frac{2n\pi}{3},$$

che, sommato a quello costante, dà

$$P_n = \frac{1}{3} - \frac{1}{2n\pi}\,\sin\frac{2n\pi}{3}.$$

Per $n = 1$ il seno vale $\sqrt{3}/2$ e si ottiene $P_1 = 1/3 - \sqrt{3}/(4\pi)$, circa 0,196. Il massimo della densità cade al centro della buca, fuori dall’intervallo di integrazione. Per $n = 2$ il seno vale $-\sqrt{3}/2$ e la probabilità sale a $P_2 = 1/3 + \sqrt{3}/(8\pi)$, circa 0,402, poiché il massimo di sinistra, situato in $L/4$, cade nel primo terzo. Per $n = 3$ ciascun terzo contiene un’intera semionda, per cui il termine oscillante ha integrale nullo e $P_3 = 1/3$.

Una particella classica che si muove a velocità di modulo costante fra le pareti trascorre nel primo terzo una frazione $1/3$ di ogni periodo. Lo scarto fra la probabilità quantistica e questa frazione è al più $1/(2n\pi)$ e tende quindi a zero al crescere di $n$. La convergenza riguarda la probabilità integrata su un intervallo fissato, mentre il profilo della densità continua a oscillare fra zero e $2/L$ su scale spaziali sempre più piccole.
```

## Problema: Energia di legame in una buca poco profonda {#poco_profonda}

Per un elettrone in una buca larga un nanometro e profonda 0,1 elettronvolt si calcoli l’energia dell’unico stato legato, usando $\sqrt{2m \cdot 1\,\text{eV}}/\hbar = 5{,}123$ nm⁻¹. Si mostri poi che, nel limite di $z_0$ piccolo, l’energia di legame, misurata dal livello fino al bordo superiore della buca, è approssimativamente $V_0 z_0^2$.

```svolgimento
Alla semilarghezza $a = 0{,}5$ nanometri corrisponde $z_0 = 0{,}5 \cdot 5{,}123 \cdot \sqrt{0{,}1} = 0{,}810$. Poiché questo valore è inferiore a $\pi/2$, l’unico stato legato ha un’autofunzione pari e la sua energia si ricava risolvendo $z\,\tan z = \sqrt{z_0^2 - z^2}$ con $z_0^2 = 0{,}656$.

Nella tabella il primo membro dell’equazione è minore del secondo per 0,600 e maggiore per 0,700. Poiché la differenza è strettamente crescente, il confronto fra le ultime tre coppie di valori restringe l’intervallo che contiene l’unica radice.

| $z$ | $z\,\tan z$ | $\sqrt{z_0^2 - z^2}$ |
|---|---|---|
| 0,600 | 0,410 | 0,544 |
| 0,700 | 0,590 | 0,408 |
| 0,640 | 0,477 | 0,497 |
| 0,650 | 0,494 | 0,483 |
| 0,647 | 0,489 | 0,487 |

Proseguendo il calcolo fra 0,640 e 0,647 si trova $z \approx 0{,}6466$. Poiché l’energia è proporzionale al quadrato di $z$ e per $z = z_0$ raggiunge il valore $V_0$ al bordo della buca, si ottiene

$$E = V_0\,\frac{z^2}{z_0^2} = 0{,}1 \cdot \frac{0{,}4181}{0{,}6562} \approx 0{,}0637\,\text{eV}.$$

Quando $z_0$ è molto piccolo, anche $z$ lo è e si può approssimare la tangente con il suo argomento. Elevando al quadrato l’equazione di raccordo si ottiene allora $z^4 = z_0^2 - z^2$. Poiché il primo membro è trascurabile rispetto a $z^2$, al primo ordine si ha $z^2 = z_0^2$. Sostituendo questa stima nel termine di quarto grado si ricava $z_0^2 - z^2 \approx z_0^4$, da cui segue l’energia di legame

$$V_0 - E = V_0\,\frac{z_0^2 - z^2}{z_0^2} \approx V_0 z_0^2.$$

A larghezza fissata, quando la profondità $V_0$ tende a zero l’energia di legame diminuisce come il quadrato della profondità, poiché $z_0^2$ è proporzionale a $V_0$. Per la buca dell’esempio, dove $z_0$ è circa 0,81, la formula asintotica dà un’energia di legame di 0,066 elettronvolt, quasi doppia rispetto ai 0,036 elettronvolt ricavati dalla soluzione numerica.
```

## Problema: Probabilità massima di trasferimento fra buche asimmetriche {#diverse}

Si alzi il fondo della buca sinistra in modo che l’energia dello stato localizzato a sinistra superi di $\varepsilon$ quella dello stato localizzato a destra. Mantenendo invariato l’accoppiamento, si scriva l’hamiltoniana nella base degli stati localizzati, se ne determinino gli autovalori e si calcoli la massima probabilità di passaggio da sinistra a destra.

```svolgimento
Sottraendo dall’hamiltoniana l’energia media dei due stati localizzati moltiplicata per l’identità, si elimina una fase comune alle due componenti. Nella convenzione della (13) rimane la matrice

$$H = \frac{1}{2}\pmatrix{\varepsilon & -\Delta \\ -\Delta & -\varepsilon}.$$

La matrice ha traccia nulla e determinante $-(\varepsilon^2 + \Delta^2)/4$. Posto $\Omega = \sqrt{\varepsilon^2 + \Delta^2}$, gli autovalori rispetto all’energia media sono $\pm\Omega/2$ e la loro separazione $\Omega$ raggiunge il minimo $\Delta$ quando i fondi delle buche sono alla stessa quota.

Moltiplicando la matrice per se stessa si trova $H^2 = (\Omega^2/4)\,I$. Nello sviluppo in serie dell’esponenziale $e^{-iHt/\hbar}$ si possono quindi raccogliere le potenze pari come multipli dell’identità e le dispari come multipli di $H$. Le due serie si sommano rispettivamente mediante il coseno e il seno, ottenendo

$$e^{-iHt/\hbar} = \cos\frac{\Omega t}{2\hbar}\,I - i\,\frac{2H}{\Omega}\,\sin\frac{\Omega t}{2\hbar}.$$

Per una particella preparata a sinistra, l’ampiezza di passaggio a destra è l’elemento della seconda riga e della prima colonna, pari a $i(\Delta/\Omega)\,\sin(\Omega t/2\hbar)$. Il quadrato del suo modulo dà

$$P_d(t) = \frac{\Delta^2}{\varepsilon^2 + \Delta^2}\,\sin^2\frac{\Omega t}{2\hbar},$$

il cui massimo è $\Delta^2/(\varepsilon^2 + \Delta^2)$. Per $\varepsilon = 0$ si ritrova la (14), mentre per $\varepsilon = \Delta$ il massimo si riduce a $1/2$. Quando $\varepsilon = 10\Delta$ la probabilità di passaggio non supera $1/101$, ossia poco meno dell’1%.

Per una barriera spessa un nanometro, con $\Delta$ pari a 1,86 millielettronvolt, una differenza di energia di 18,6 millielettronvolt mantiene la probabilità di passaggio sotto l’1%. Azzerando la differenza per un intervallo $h/(2\Delta)$ si ottiene il trasferimento completo fra i due stati localizzati. Su questo principio si basa il controllo mediante impulsi di tensione nell’esperimento di Hayashi e collaboratori. Nella lezione M.10, per uno spin in un campo magnetico rotante, lo scarto dalla frequenza di risonanza avrà un ruolo analogo a quello dell’asimmetria fra le buche.
```
