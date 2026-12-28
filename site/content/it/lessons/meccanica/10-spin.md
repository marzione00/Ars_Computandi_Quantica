---
titolo: Lo spin
obiettivo: Studiare il moto di uno spin in un campo magnetico, dalla precessione alla risonanza, e mostrare che ogni sistema a due livelli obbedisce alle stesse equazioni.
simbolo: magnete
fonti: G. E. Uhlenbeck, S. Goudsmit, Ersetzung der Hypothese vom unmechanischen Zwang, 1925 | L. H. Thomas, The Motion of the Spinning Electron, 1926 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | I. I. Rabi, Space Quantization in a Gyrating Magnetic Field, 1937 | I. I. Rabi, J. R. Zacharias, S. Millman, P. Kusch, A New Method of Measuring Nuclear Magnetic Moment, 1938 | F. Bloch, Nuclear Induction, 1946 | N. F. Ramsey, A New Molecular Beam Resonance Method, 1949 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | H. Rauch e altri, Verification of Coherent Spinor Rotation of Fermions, 1975 | S. A. Werner, R. Colella, A. W. Overhauser, C. F. Eagen, Observation of the Phase Shift of a Neutron Due to Precession in a Magnetic Field, 1975 | S. L. Braunstein e altri, Separability of Very Noisy Mixed States and Implications for NMR Quantum Computing, 1999 | Halliday, Resnick, Walker, §§11.9, 28.7, 28.8, 40.2, 40.3 | Zee, pp. 244–260 | Haroche, Raimond, §3.3
---
Nel 1925 l’interpretazione degli spettri atomici richiedeva di assegnare a ciascun elettrone un numero quantico supplementare con due soli valori possibili. Ralph Kronig propose di associarlo a una rotazione dell’elettrone su sé stesso, ipotesi che Wolfgang Pauli lo dissuase dal pubblicare. Nell’ottobre dello stesso anno George Uhlenbeck e Samuel Goudsmit attribuirono all’elettrone un momento angolare intrinseco con componente di modulo $\hbar/2$ e un momento magnetico. Dopo che Llewellyn Thomas ebbe risolto nei primi mesi del 1926 una discrepanza di un fattore 2, Pauli elaborò nel 1927 una teoria dello *spin* indipendente dall’immagine classica di una sfera in rotazione.

Per il calcolo quantistico lo spin è il caso di riferimento, essendo il sistema più semplice possibile, con due soli stati distinguibili, e il modo di comandarlo, trovato da Isidor Rabi negli anni Trenta, è quello con cui si comandano oggi i qubit di ogni tipo.

## Un giroscopio magnetico {#giroscopio}

L’asse di una trottola inclinata descrive un cono attorno alla verticale, perché il peso esercita un momento perpendicolare all’asse, e il momento angolare, invece di diminuire, cambia direzione. Un magnete che possieda un momento angolare $\mathbf{s}$ e un momento magnetico proporzionale, $\boldsymbol{\mu} = \gamma\mathbf{s}$, si comporta allo stesso modo in un campo magnetico $\mathbf{B}$:

$$\frac{d\mathbf{s}}{dt} = \gamma\,\mathbf{s} \times \mathbf{B}.$$

La lunghezza di $\mathbf{s}$ e l’angolo con il campo restano costanti, e il vettore ruota attorno a $\mathbf{B}$ con pulsazione $\omega_0 = \gamma B$, detta di Larmor. Tale **precessione** ha la stessa velocità qualunque sia l’inclinazione. La costante $\gamma$ è propria di ogni particella: per l’elettrone, in valore assoluto, $\gamma/2\pi$ è 28,0 gigahertz per tesla, per il protone 42,6 megahertz per tesla.

## Quantizzazione della componente dello spin {#due_valori}

Il momento angolare quantistico è definito dalle proprietà delle rotazioni. Poiché due rotazioni attorno ad assi diversi non commutano, come ha mostrato la lezione 8 di Algebra, non commutano neppure gli operatori che le generano, cioè le tre componenti del momento angolare, per le quali valgono le relazioni che la lezione 1 ha trovato con le parentesi di Poisson, moltiplicate per $i\hbar$ secondo la regola di Dirac:

$$[S_x, S_y] = i\hbar S_z, \quad [S_y, S_z] = i\hbar S_x, \quad [S_z, S_x] = i\hbar S_y.$$

Da queste sole uguaglianze discendono i valori possibili, con un ragionamento simile a quello dell’oscillatore e svolto nel primo esercizio. Una componente può assumere i valori da $-j\hbar$ a $j\hbar$, a distanza $\hbar$ l’uno dall’altro, dove $2j$ è un numero intero. I valori interi di $j$ descrivono il moto di una particella attorno a un centro; quelli semiinteri sono compatibili con le (2), e il più piccolo è realizzato dall’elettrone, dal protone e dal neutrone. Per $j = 1/2$ i valori sono due, e gli operatori sono le matrici di Pauli moltiplicate per $\hbar/2$:

$$S_x = \frac{\hbar}{2}X, \quad S_y = \frac{\hbar}{2}Y, \quad S_z = \frac{\hbar}{2}Z.$$

La componente lungo una direzione $\mathbf{n}$ è $\frac{\hbar}{2}\,\mathbf{n} \cdot \boldsymbol{\sigma}$, e i suoi valori sono ancora $\pm\hbar/2$, comunque si scelga la direzione. Uno spin orientato con certezza lungo $\mathbf{n}$, misurato lungo una direzione che forma con essa un angolo $\theta$, dà il valore positivo con probabilità $\cos^2(\theta/2)$. Il valore medio è $\frac{\hbar}{2}\cos\theta$, la proiezione che ci si attenderebbe da un vettore, e nessuna misura singola lo fornisce.

## La precessione {#precessione}

L’energia di un magnete nel campo è $-\boldsymbol{\mu} \cdot \mathbf{B}$. Con il campo lungo $z$ l’hamiltoniana e l’evoluzione sono

$$H = -\frac{\hbar\omega_0}{2}\,Z, \quad U(t) = e^{i\omega_0tZ/2}.$$

Vi sono due livelli, distanti $\hbar\omega_0$, e l’evoluzione è una rotazione attorno a $z$ di un angolo $-\omega_0t$. Il teorema di Ehrenfest, applicato alle (2), dà per i valori medi esattamente la (1): poiché l’hamiltoniana è lineare nelle componenti, la media delle forze coincide con la forza calcolata sui valori medi, e il vettore dei valori medi si muove come una trottola classica.

```figura nome=precessione
Durante la precessione di uno spin inclinato di 60 gradi rispetto al campo verticale, la lunghezza della sua proiezione sul piano orizzontale rimane costante.
```

La componente lungo il campo è costante, e una sua misura dà sempre le stesse probabilità, 3/4 e 1/4 nella figura. Le componenti orizzontali oscillano, e in una bobina posta accanto a un gran numero di spin inducono una tensione. Felix Bloch e, indipendentemente, Edward Purcell riferirono nel 1946 di avere osservato il segnale dei nuclei, e la tecnica ha dato origine agli apparecchi per la risonanza magnetica. In un campo di 3 tesla, tipico di quelli ospedalieri, i protoni dell’acqua precedono a 128 megahertz.

## Periodicità delle rotazioni per lo spin 1/2 {#due_giri}

Quando $\omega_0t = 2\pi$ il vettore dei valori medi ha compiuto un giro, e la (4) dà $U = -I$. Lo stato ha cambiato segno, e soltanto dopo due giri è quello di partenza. Poiché una fase comune è inosservabile, per rilevarla occorre confrontare lo spin che ha ruotato con uno che non lo ha fatto.

Il confronto si può eseguire con l’interferometro del modulo 1. Nel 1975 due gruppi, quello viennese di Helmut Rauch e quello americano di Samuel Werner, divisero un fascio di neutroni in un cristallo di silicio, fecero attraversare a una delle due parti un campo magnetico e le riunirono. L’intensità all’uscita è proporzionale a

$$I(\theta) = \frac{1}{2}\left(1 + \cos\frac{\theta}{2}\right),$$

dove $\theta$ è l’angolo di precessione. Dopo un giro completo il fascio è spento, e torna alla piena intensità dopo due. Una misura del 1978 trovò per il periodo 716,8 gradi, con un’incertezza di 3,8, in accordo con i 720 previsti.

```figura nome=giri
Al variare dell’angolo di precessione si segue l’intensità all’uscita dell’interferometro, mentre il cerchio indica la direzione dello spin vista dall’alto.
```

## La risonanza {#risonanza}

Per portare uno spin da un livello all’altro un campo costante è insufficiente, poiché produce soltanto una precessione e lascia invariata la componente lungo la propria direzione. Rabi trovò nel 1937 che serve un campo debole, perpendicolare al primo, che giri insieme allo spin. L’hamiltoniana diventa

$$H = -\frac{\hbar\omega_0}{2}\,Z - \frac{\hbar\Omega}{2}\left(X\cos\omega t - Y\sin\omega t\right),$$

dove $\omega$ è la pulsazione del campo rotante e $\Omega$ ne misura l’intensità. Dipende dal tempo, e la dipendenza si elimina osservando il sistema da un riferimento che ruota con il campo. Si ponga $\ket{\psi} = e^{i\omega tZ/2}\ket{\chi}$; sostituendo nell’equazione di Schrödinger si trova che $\ket{\chi}$ evolve secondo l’operatore costante

$$H' = -\frac{\hbar}{2}\left(\delta Z + \Omega X\right), \quad \delta = \omega_0 - \omega.$$

La rotazione del riferimento ha quasi annullato il campo principale, del quale resta la differenza $\delta$, e il campo debole è diventato importante. L’evoluzione è una rotazione attorno all’asse di direzione $(\Omega, 0, \delta)$ con velocità $\sqrt{\Omega^2 + \delta^2}$, e la probabilità di trovare in $\ket{1}$ uno spin partito da $\ket{0}$ è

$$P_1(t) = \frac{\Omega^2}{\Omega^2 + \delta^2}\,\sin^2\frac{\sqrt{\Omega^2 + \delta^2}\;t}{2}.$$

È l’espressione che la lezione 7 aveva trovato per due buche diverse. Alla risonanza, $\delta = 0$, il passaggio è completo dopo il tempo $\pi/\Omega$, per quanto debole sia il campo; con $\delta = 3\Omega$ la probabilità non supera un decimo.

```figura nome=spirale
Nel sistema di riferimento del laboratorio la velocità angolare di precessione dello spin attorno al campo principale è dieci volte maggiore di quella della rotazione indotta dal campo debole.
```

Rabi e i suoi collaboratori applicarono il metodo ai nuclei nel 1938, facendo variare il campo finché un fascio di molecole mostrava una brusca diminuzione. Per comandare un qubit si fissa la frequenza e si regola la durata: il segnale che agisce per il tempo $t$ realizza una rotazione di angolo $\Omega t$ attorno a un asse orizzontale, scelto mediante la fase del segnale stesso. Uno spin di elettrone in un campo di 0,18 tesla ha una frequenza di 5 gigahertz, la stessa dei circuiti della lezione 8, e un campo rotante di 36 microtesla lo rovescia in mezzo microsecondo.

```esperimento nome=risonanza
```

## Rappresentazione dei sistemi a due livelli {#universale}

Una matrice hermitiana di ordine 2 è sempre una combinazione di $I$, $X$, $Y$ e $Z$ con coefficienti reali. L’energia di un sistema qualsiasi, se due soli livelli sono accessibili, si può dunque scrivere

$$H = E_0I - \frac{\hbar}{2}\,\boldsymbol{\omega} \cdot \boldsymbol{\sigma},$$

e le sue probabilità evolvono come quelle di uno spin in un campo $\boldsymbol{\omega}$, per quanto nessuna delle grandezze abbia a che fare con un magnete. Richard Feynman, Frank Vernon e Robert Hellwarth ne fecero nel 1957 un metodo generale, pensando al maser.

| Sistema | $\ket{0}$ e $\ket{1}$ | Componente lungo $z$ | Componente lungo $x$ |
|---|---|---|---|
| Spin | verso l’alto e verso il basso | campo costante | campo rotante |
| Doppia buca, lezione 7 | a sinistra e a destra | differenza di profondità | passaggio per effetto tunnel |
| Transmon, lezione 8 | nessun quanto e un quanto | differenza dei livelli | segnale a microonde |
| Interferometro, modulo 1 | primo e secondo cammino | differenza di lunghezza | specchio semiriflettente |

Norman Ramsey trovò nel 1949 che due segnali brevi, separati da un’attesa, sono preferibili a uno lungo: il primo porta lo spin sull’orizzonte, l’attesa $T$ lascia crescere l’angolo $\delta T$, il secondo lo converte in una probabilità, $P_1 = \cos^2(\delta T/2)$. Il programma ne simula uno con $\delta T = 2\pi/3$.

```esempio vista=spheres
// Confronta la frequenza di un segnale con quella di uno spin, secondo il metodo di Ramsey.

// Lo spin parte dal livello 0.
qubit spin;
// Il primo segnale lo porta sull’orizzonte.
rx(pi/2) spin;
// Durante l’attesa la differenza di frequenza lo fa ruotare di un terzo di giro.
rz(-2 * pi / 3) spin;
// Il secondo segnale trasforma l’angolo in una probabilità.
rx(pi/2) spin;
```
```uscita
0 3/4
1 1/4
```

La precisione dipende soltanto dalla durata dell’attesa, e con questo procedimento mantengono il segnale in accordo con l’atomo gli orologi che dal 1967 definiscono il secondo, contando 9 192 631 770 oscillazioni fra due livelli dell’atomo di cesio.

## Costo della simulazione di sistemi di spin {#classico}

La (1) ha la forma di un’equazione classica e permette di simulare uno spin isolato mediante tre numeri reali. Per $N$ spin inizialmente indipendenti e privi di interazioni bastano $3N$ numeri, mentre per un sistema di spin interagenti che sviluppa entanglement la rappresentazione generale dello stato puro richiede $2^N$ ampiezze. Questa differenza nel costo della simulazione ebbe rilievo nel dibattito sui primi calcolatori quantistici.

Fra il 1998 e il 2001 gli algoritmi con pochi qubit, fino alla fattorizzazione di 15, furono eseguiti con la risonanza magnetica su molecole in soluzione. A temperatura ambiente i due livelli di un nucleo sono occupati quasi in ugual misura: per un protone in 3 tesla la differenza fra le probabilità è di un centomillesimo. Nel 1999 Samuel Braunstein e altri cinque autori dimostrarono che stati così vicini al disordine completo si possono sempre descrivere come miscele di spin indipendenti, sicché in quegli esperimenti l’entanglement era assente a ogni istante. La dinamica era quella prevista dalle porte, e per simularla con un gran numero di nuclei non si conosceva un metodo classico efficiente; restava dubbio se si potesse parlare di calcolo quantistico in senso pieno. La questione di quale risorsa sia responsabile del vantaggio, che si pose in quell’occasione, verrà ripresa più volte nei moduli seguenti.

## Problema: I valori possibili di un momento angolare {#momento}

Si dimostri, usando soltanto le (2), che i valori di $S_z$ sono $m\hbar$ con $m = -j, -j + 1, \ldots, j$, e che $2j$ è un numero intero.

```svolgimento
Si ponga $\hbar = 1$. L’operatore $S^2 = S_x^2 + S_y^2 + S_z^2$ commuta con le tre componenti. Per $S_z$ si ha infatti $[S_x^2, S_z] = -i(S_xS_y + S_yS_x)$ e $[S_y^2, S_z] = i(S_xS_y + S_yS_x)$, che si cancellano. Esiste perciò una base di autovettori comuni a $S^2$ e a $S_z$; sia $\ket{m}$ uno di essi, di lunghezza 1, con autovalori $\lambda$ e $m$.

Si definiscano $S_+ = S_x + iS_y$ e $S_- = S_x - iS_y$, l’uno aggiunto dell’altro. Dalle (2)

$$[S_z, S_\pm] = \pm S_\pm, \quad S_-S_+ = S^2 - S_z^2 - S_z.$$

La prima uguaglianza mostra che $S_+\ket{m}$, se non è nullo, è autovettore di $S_z$ con valore $m + 1$, e la seconda ne fornisce il quadrato della lunghezza, $\lambda - m(m + 1)$. Allo stesso modo $S_-\ket{m}$ ha valore $m - 1$ e quadrato della lunghezza $\lambda - m(m - 1)$.

Le lunghezze non possono essere negative, e quindi la salita deve terminare. Sia $j$ il valore più alto: per esso $\lambda = j(j + 1)$. Anche la discesa deve terminare, in un valore $m'$ per il quale $\lambda = m'(m' - 1)$. L’equazione $m'(m' - 1) = j(j + 1)$ ha le soluzioni $m' = -j$ e $m' = j + 1$, e la seconda è esclusa. Dal valore più alto al più basso si scende di un’unità per volta, e la distanza $2j$ è un numero intero.

Il ragionamento è quello usato per l’oscillatore, con la differenza che la scala termina da entrambe le parti. I valori semiinteri sono privi di corrispondenza con un moto nello spazio, perché una funzione d’onda che dipenda da un angolo deve tornare a sé stessa dopo un giro, il che impone un $m$ intero, mentre uno stato con $j = 1/2$ cambia segno.
```

## Problema: La precisione di un orologio {#orologio}

Un segnale di intensità $\Omega$ e durata $\pi/\Omega$ rovescia uno spin alla risonanza. Si calcoli per quale $\delta$ la probabilità si annulla la prima volta. Si confronti con il metodo di Ramsey, in cui i segnali sono brevissimi e l’attesa è $T$, e si valuti la larghezza in frequenza per $T$ uguale a mezzo secondo.

```svolgimento
Con $t = \pi/\Omega$ il seno della (8) si annulla quando $\sqrt{\Omega^2 + \delta^2}\,\pi/2\Omega = \pi$, cioè per $\delta^2 = 3\Omega^2$. In funzione della durata, $\delta = \sqrt{3}\,\pi/t$.

Con il metodo di Ramsey $P_1 = \cos^2(\delta T/2)$, che si annulla per $\delta = \pi/T$. A parità di tempo complessivo la prima frangia è più stretta di un fattore 1,73. Il vantaggio maggiore consiste però nella stabilità, giacché durante un segnale lungo ogni variazione dell’intensità o del campo lungo il percorso altera il risultato, mentre nell’attesa agisce soltanto la differenza di frequenza, e l’angolo finale dipende dalla sua media.

In frequenza, $\delta = 2\pi\,\Delta\nu$, e la distanza fra il massimo e il primo zero è $\Delta\nu = 1/2T$. Con $T = 0{,}5$ secondi è un hertz, su un segnale di 9,19 gigahertz: la larghezza relativa è circa $10^{-10}$. Il centro della frangia si determina con una precisione molto maggiore della sua larghezza ripetendo la misura, con un errore che diminuisce come l’inverso della radice del numero delle ripetizioni.

La precisione aumenta ancora se gli spin sono entangled: quando $N$ di essi sono preparati in modo che le loro fasi si sommino, l’angolo cresce come $N\delta T$, e la frangia si restringe di $N$ volte invece che di $\sqrt{N}$. La stima della fase, nel modulo 5, sfrutta lo stesso principio, aumentando il tempo di attesa di un qubit in luogo del loro numero.
```

## Problema: Rotazione dello spin in un fascio di neutroni {#neutroni}

Un neutrone lento, con lunghezza d’onda di 0,18 nanometri, attraversa un campo magnetico esteso per un centimetro. Si calcoli il campo che lo fa ruotare di un giro, sapendo che $\gamma = 1{,}83 \cdot 10^8$ radianti al secondo per tesla e che $h/m = 3{,}96 \cdot 10^{-7}$ metri quadrati al secondo. Si calcoli poi l’intensità quando i neutroni hanno spin orientati a caso.

```svolgimento
La velocità è $v = h/m\lambda = 3{,}96 \cdot 10^{-7}/1{,}8 \cdot 10^{-10} = 2200$ metri al secondo, e il centimetro viene percorso in 4,5 microsecondi. L’angolo è $\theta = \gamma Bt$, e per un giro

$$B = \frac{2\pi v}{\gamma\ell} = \frac{2\pi \cdot 2200}{1{,}83 \cdot 10^8 \cdot 0{,}01} = 7{,}5 \cdot 10^{-3} \text{ tesla}.$$

È un campo modesto, circa centocinquanta volte quello terrestre.

Per l’intensità si consideri dapprima uno spin orientato lungo il campo, nello stato $\ket{0}$. La (4) lo moltiplica per $e^{i\theta/2}$, e riunendo le due metà del fascio, con uguali ampiezze, l’intensità è $|1 + e^{i\theta/2}|^2/4 = \frac{1}{2}(1 + \cos\frac{\theta}{2})$. Per uno spin opposto la fase è $e^{-i\theta/2}$, e l’intensità è la stessa. Uno spin in uno stato qualsiasi $\alpha\ket{0} + \beta\ket{1}$ ha intensità uguale alla somma delle due, con pesi $|\alpha|^2$ e $|\beta|^2$, e dà ancora la (5).

Il risultato non dipende dall’orientazione, e i neutroni possono essere orientati a caso, come lo erano negli esperimenti del 1975. Uno spin perpendicolare al campo compie un giro che si potrebbe seguire con uno strumento; uno spin parallelo non si muove affatto. Il cambiamento di segno è comune a entrambi, e appartiene all’operazione di rotazione più che allo stato che la subisce.
```
