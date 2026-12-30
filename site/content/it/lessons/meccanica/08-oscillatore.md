---
titolo: L’oscillatore armonico
obiettivo: Ricavare i livelli di energia dell’oscillatore armonico, descrivere il moto di uno stato coerente e stabilire in quali condizioni un circuito oscillante può funzionare da qubit.
simbolo: orologio
fonti: M. Planck, Eine neue Strahlungshypothese, 1911 | R. S. Mulliken, The Band Spectrum of Boron Monoxide, 1924 | W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | E. Schrödinger, Der stetige Übergang von der Mikro- zur Makromechanik, 1926 | M. Born, P. Jordan, Elementare Quantenmechanik, 1930 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | R. J. Glauber, Coherent and Incoherent States of the Radiation Field, 1963 | J. M. Martinis, M. H. Devoret, J. Clarke, Energy-Level Quantization in the Zero-Voltage State of a Current-Biased Josephson Junction, 1985 | J. Koch e altri, Charge-Insensitive Qubit Design Derived from the Cooper Pair Box, 2007 | H. Kragh, Preludes to Dark Energy: Zero-Point Energy and Vacuum Speculations, 2011 | M. Rushka, J. K. Freericks, A Completely Algebraic Solution of the Simple Harmonic Oscillator, 2020 | R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe, Exponential Quantum Speedup in Simulating Coupled Classical Oscillators, 2023 | Halliday, Resnick, Walker, §§15.1–15.6, 31.1 | Zee, §IV.2 | Haroche, Raimond, §3.1
---
Nel 1924 Robert Mulliken riconobbe nello spettro del monossido di boro due serie di bande, una per ciascuno dei due isotopi del boro. Per rendere conto degli spostamenti fra le bande corrispondenti occorreva attribuire alla molecola un’energia di vibrazione anche nello stato fondamentale. Una simile energia residua, pari a mezzo quanto, era già comparsa nel 1911 nella seconda teoria della radiazione di Max Planck.

Il valore $(n + \frac{1}{2})h\nu$ per l’energia dell’oscillatore si ritrova tanto nel lavoro del 1925 con cui Werner Heisenberg inaugurò la meccanica delle matrici quanto nella soluzione dell’equazione d’onda che Erwin Schrödinger pubblicò l’anno seguente.

Nei due trattati del 1930, quello di Max Born e Pascual Jordan e quello di Paul Dirac, la derivazione algebrica riconduce il mezzo quanto alla forma quadratica dell’hamiltoniana e alla relazione di commutazione fra posizione e quantità di moto. La stessa derivazione spiega perché i livelli siano equidistanti, proprietà che nei circuiti superconduttori ostacola l’eccitazione selettiva dei due livelli destinati a rappresentare un qubit.

## Operatori di creazione e di annichilazione {#operatori}

Sostituendo alla posizione e alla quantità di moto i rispettivi operatori $X$ e $P$, dall’energia classica di una particella in un potenziale parabolico si ricava l’hamiltoniana

$$H = \frac{P^2}{2m} + \frac{m\omega^2X^2}{2}.$$

Nella lezione M.1 le due variabili classiche erano state riunite in un numero complesso che descriveva una rotazione uniforme. Dividendo la combinazione corrispondente per $\sqrt{\hbar}$ si ottengono l’operatore adimensionale $a$ e il suo aggiunto

$$a = \sqrt{\frac{m\omega}{2\hbar}}\,X + \frac{i}{\sqrt{2m\omega\hbar}}\,P, \quad a^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\,X - \frac{i}{\sqrt{2m\omega\hbar}}\,P.$$

Nei due prodotti che si ottengono invertendo l’ordine dei fattori, i termini misti si riducono a un multiplo del commutatore $[X, P] = i\hbar$. Ne seguono le identità

$$[a, a^\dagger] = 1, \quad H = \hbar\omega\left(a^\dagger a + \frac{1}{2}\right).$$

Nell’espressione classica dell’energia, $\omega|a|^2$, si possono scambiare i due fattori complessi coniugati. Nell’hamiltoniana quantistica (3) il segno del termine misto dipende dall’ordine dei fattori. Il termine $\frac{1}{2}$ compensa il contributo del commutatore al prodotto $N = a^\dagger a$, di cui occorre ora determinare gli autovalori.

Sia $\ket{n}$ un autovettore normalizzato di $N$ con autovalore $n$. Poiché $n$ coincide con il valore medio $\bra{n}a^\dagger a\ket{n}$, pari al quadrato della norma di $a\ket{n}$, l’autovalore è non negativo.

Dalla (3) si ricava inoltre $Na = a(N - 1)$. Applicando entrambi i membri all’autovettore scelto si vede che $a\ket{n}$, se diverso dal vettore nullo, ha autovalore $n - 1$. Analogamente $a^\dagger\ket{n}$ ha autovalore $n + 1$ e il quadrato della sua norma supera di un’unità quello del primo vettore. Con una scelta opportuna delle fasi degli autovettori si ottengono i coefficienti reali non negativi delle relazioni

$$a\ket{n} = \sqrt{n}\,\ket{n - 1}, \quad a^\dagger\ket{n} = \sqrt{n + 1}\,\ket{n + 1}.$$

A ogni applicazione di $a$ l’autovalore diminuisce di un’unità, purché il vettore ottenuto sia diverso da zero. Se il procedimento potesse continuare indefinitamente, si otterrebbe un autovalore negativo, in contraddizione con il risultato appena dimostrato. Si deve quindi raggiungere uno stato che $a$ annulla e che per la (4) ha autovalore zero. L’autovalore iniziale $n$ coincide con il numero di passi compiuti per raggiungerlo ed è dunque intero. Nel verso opposto si può procedere indefinitamente, poiché il coefficiente nella seconda delle (4) è sempre positivo. Lo spettro dell’energia è quindi

$$E_n = \hbar\omega\left(n + \frac{1}{2}\right), \quad n = 0, 1, 2, \ldots$$

L’operatore $a$, detto di **annichilazione** o di **distruzione**, sottrae un quanto di energia a ogni stato eccitato, mentre l’operatore di **creazione** $a^\dagger$ ne aggiunge uno. L’autovalore dell’**operatore numero** $N$ indica il numero di quanti di energia al di sopra del livello fondamentale. Come si è visto nella lezione A.5, in dimensione finita la traccia di un commutatore è nulla, mentre quella dell’identità coincide con la dimensione dello spazio. La prima delle (3) richiede dunque uno spazio di dimensione infinita.

## Funzioni d’onda degli stati stazionari {#funzioni}

Nella rappresentazione delle posizioni la condizione $a\ket{0} = 0$ si traduce in un’equazione differenziale del primo ordine, la cui soluzione normalizzata è unica a meno di una fase costante. Scegliendola reale e positiva si trova

$$\varphi_0' = -\frac{m\omega}{\hbar}\,x\varphi_0, \quad \varphi_0(x) = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/2\hbar}.$$

Nello stato fondamentale lo scarto della posizione vale $\sqrt{\hbar/2m\omega}$ e il suo prodotto con lo scarto della quantità di moto raggiunge il limite inferiore $\hbar/2$ ricavato nella lezione M.5. Ogni applicazione di $a^\dagger$ a un autostato combina la moltiplicazione per la posizione con la derivazione rispetto a essa. Il risultato è il prodotto della stessa gaussiana per un polinomio di grado superiore di un’unità. A meno della normalizzazione e del cambiamento di scala della variabile, questi polinomi sono quelli di Hermite.

Per mostrare che anche i livelli eccitati sono non degeneri si considerino due autovettori normalizzati dello stesso livello. Dopo un numero di applicazioni dell’operatore di annichilazione pari all’indice del livello, si ottengono due vettori proporzionali a $\varphi_0$. Poiché a ogni passaggio il coefficiente nella (4) è diverso da zero, si può risalire al livello iniziale con l’operatore di creazione. Anche i due vettori di partenza differiscono dunque al più per una fase.

```figura nome=livelli
Per ciascuno dei primi quattro livelli, le intersezioni della curva con il segmento tratteggiato individuano i nodi della funzione d’onda. Gli estremi del segmento indicano i punti di inversione del moto classico alla stessa energia.
```

La separazione fra livelli consecutivi è costante e proporzionale alla frequenza. Per un pendolo lungo un metro, di massa pari a un chilogrammo e ampiezza pari a un centimetro, l’energia classica corrisponde a un valore di $n$ prossimo a $1{,}5 \cdot 10^{30}$. In queste condizioni la variazione relativa di energia associata a un quanto è trascurabile.

L’energia dello stato fondamentale, detta **energia di punto zero**, dipende dalla massa attraverso la pulsazione $\omega$. Nelle molecole studiate da Mulliken la sostituzione di un isotopo modifica la massa ridotta e quindi la frequenza di vibrazione. Le energie di punto zero degli stati elettronici fra i quali avviene la transizione subiscono variazioni diverse, che contribuiscono allo spostamento delle bande.

## Evoluzione degli stati coerenti {#moto}

La densità di probabilità di uno stato stazionario è indipendente dal tempo, come osservò Hendrik Lorentz nella primavera del 1926 discutendo con Schrödinger il rapporto fra il moto classico e la teoria ondulatoria. In risposta a Lorentz, Schrödinger costruì un pacchetto la cui densità oscilla nel potenziale parabolico senza deformarsi.

Una caratterizzazione algebrica di questi pacchetti si ottiene cercando gli autovettori di $a$. Poiché l’operatore di annichilazione non è hermitiano, i suoi autovalori possono essere complessi. Per ogni numero complesso $\alpha$ si trova lo stato normalizzato

$$a\ket{\alpha} = \alpha\ket{\alpha}, \quad \ket{\alpha} = e^{-|\alpha|^2/2}\sum_{n = 0}^{\infty} \frac{\alpha^n}{\sqrt{n!}}\,\ket{n}.$$

Uguagliando i coefficienti di uno stesso autostato dell’energia nei due membri dell’equazione agli autovalori, per la prima delle (4) si ottiene $c_{n+1}\sqrt{n + 1} = \alpha c_n$. La ricorrenza determina tutti i coefficienti a partire da quello dello stato fondamentale, il cui modulo si fissa imponendo che la somma dei moduli quadrati sia uno. Si ricava così lo sviluppo (7).

In uno **stato coerente**, secondo la denominazione introdotta da Roy Glauber nel 1963, il numero $n$ di quanti misurati segue dunque una distribuzione di Poisson di media $|\alpha|^2$ e scarto quadratico medio $|\alpha|$.

Nel corso dell’evoluzione il coefficiente di indice $n$ acquista il fattore di fase $e^{-iE_nt/\hbar}$. La parte $e^{-in\omega t}$ di questo fattore, moltiplicata per $\alpha^n$, si può incorporare nel parametro dello stato coerente. Rimane una fase comune a tutti i termini della serie, per cui

$$\ket{\psi(t)} = e^{-i\omega t/2}\,\ket{\alpha e^{-i\omega t}}.$$

Il parametro dello stato coerente descrive quindi la stessa rotazione uniforme della variabile classica. La posizione media oscilla secondo la legge $\sqrt{2\hbar/m\omega}\,|\alpha|\cos(\omega t - \gamma)$, dove $\gamma$ è l’argomento di $\alpha$. Poiché nell’equazione $a\varphi = \alpha\varphi$ l’autovalore modifica soltanto il termine lineare dell’esponente della gaussiana, lo scarto della posizione rimane uguale a quello dello stato fondamentale.

```figura nome=coerente
Le due densità hanno lo stesso centro. La larghezza del pacchetto blu rimane costante, mentre quella del pacchetto color ambra, inizialmente pari alla metà della prima, quadruplica nel primo quarto di periodo.
```

Il pacchetto blu conserva la propria forma durante l’intera oscillazione perché rappresenta uno stato coerente. Anche il pacchetto in ambra, che si deforma durante il moto, ritrova la distribuzione iniziale dopo un periodo. Questo ritorno è comune a tutte le sovrapposizioni di autostati dell’oscillatore armonico, poiché le differenze di energia sono multipli interi dello stesso quanto e tutte le fasi relative tornano simultaneamente al valore iniziale.

Il programma prepara una sovrapposizione uniforme dei primi quattro livelli. In un quarto di periodo la fase di ciascuna componente diminuisce di un quarto di giro rispetto a quella del livello immediatamente inferiore. Poiché nel registro la cifra di sinistra ha peso doppio rispetto a quella di destra, la porta `p` applicata al qubit di sinistra introduce uno sfasamento di mezzo giro. La trasformata di Fourier converte infine la progressione delle fasi nel numero di quarti di periodo trascorsi.

```esempio vista=amplitudes
// Distingue quattro istanti nel periodo di un oscillatore armonico.

// I due qubit rappresentano in base due il numero di quanti, da 0 a 3.
qubit[2] n;
// Prepara i quattro livelli con la stessa ampiezza.
h n;
// Il contributo della cifra di peso 1 alla fase è di un quarto di giro in senso negativo.
p(-pi/2) n[0];
// La cifra di peso 2 contribuisce con un angolo doppio nello stesso intervallo di tempo.
p(-pi) n[1];
// Lo scambio inverte l’ordine delle cifre per la trasformata di Fourier.
swap n[0], n[1];
// La prima porta di Hadamard combina le ampiezze degli stati che differiscono nella cifra di peso 1.
h n[0];
// La fase controllata dipende dal valore di entrambe le cifre.
cp(pi/2) n[0], n[1];
// La seconda porta di Hadamard completa la trasformata.
h n[1];
```
```uscita
01 1
```

Ai quattro istanti equidistanti nell’arco di un periodo corrispondono quattro stati ortogonali, che la trasformata di Fourier associa a quattro stringhe distinte. L’esito 01 identifica quindi con certezza il primo quarto di periodo, a meno di un numero intero di periodi completi.

Nell’esperimento si mantenga fisso lo spostamento iniziale e si confrontino due pacchetti, uno di larghezza naturale e uno di larghezza dimezzata. Si osservi come varia lo scarto della posizione al passaggio per il centro e si confrontino le distribuzioni del numero di quanti.

```esperimento nome=parabola
```

## L’oscillatore anarmonico e il transmon {#circuito}

In un circuito costituito da un condensatore e da un induttore, l’energia $Q^2/2C + \Phi^2/2L$ dipende dalla carica $Q$ del condensatore e dal flusso $\Phi$ concatenato con l’induttore. Il confronto con la (1) identifica un oscillatore di pulsazione $1/\sqrt{LC}$. Alla frequenza di 5 gigahertz un quanto di energia vale 20,7 microelettronvolt, pari all’energia termica a 0,24 kelvin. In equilibrio a 20 millikelvin il numero medio di quanti è appena $6 \cdot 10^{-6}$ e la probabilità di trovare il circuito nello stato fondamentale è prossima a uno.

Per usare i primi due livelli come stati di base di un qubit occorre poter eccitare la prima transizione selettivamente. Nell’oscillatore armonico, però, tutte le transizioni fra livelli consecutivi hanno la stessa pulsazione $\omega$. Una forza esterna che si accoppia linearmente alla posizione aggiunge all’evoluzione libera di $a$ un termine numerico dipendente dal tempo. Se inizialmente lo stato è coerente, rimane dunque un autovettore di $a$ con autovalore in generale diverso. Se si parte dallo stato $\ket{0}$, al termine dell’impulso il numero di quanti segue ancora una distribuzione di Poisson, nella quale la probabilità di occupare il solo stato $\ket{1}$ è sempre inferiore a uno.

In un **transmon** una giunzione Josephson sostituisce l’induttore. L’energia della giunzione dipende dalla differenza di fase $\varphi$ fra i due superconduttori secondo la legge $-E_J\cos\varphi$. Per piccole oscillazioni attorno al minimo del potenziale il termine quadratico restituisce l’oscillatore armonico, mentre quello di quarto grado modifica le distanze fra i primi livelli. Al primo ordine, come si dimostra nel secondo problema, si ottiene

$$E_n - E_{n-1} \approx \sqrt{8E_JE_C} - nE_C,$$

dove $E_C$ è l’energia necessaria per caricare il condensatore inizialmente scarico con la carica di un elettrone. Per $E_J/h = 14$ gigahertz ed $E_C/h = 0{,}25$ gigahertz, le prime due frequenze di transizione valgono in questa approssimazione 5,04 e 4,79 gigahertz. Per eccitare selettivamente la prima occorre che la larghezza di banda dell’impulso e la frequenza delle oscillazioni indotte siano piccole rispetto alla separazione di 0,25 gigahertz. Per soddisfare il vincolo sulla banda, la durata dell’impulso deve quindi superare largamente i 4 nanosecondi, pari al reciproco della separazione in frequenza.

John Martinis, Michel Devoret e John Clarke osservarono nel 1985 la quantizzazione dei livelli di energia in una giunzione Josephson. Il progetto del transmon risale al lavoro di Jens Koch e collaboratori del 2007.

```figura nome=salita
A sinistra l’impulso risonante popola più livelli dell’oscillatore armonico. A destra, nel limite di eccitazione selettiva, la probabilità oscilla fra i primi due livelli.
```

## Simulazione di sistemi di oscillatori accoppiati {#classico}

Per le perline della lezione A.7 le equazioni del moto si scrivono nella forma $\ddot{\mathbf{u}} = -\omega_0^2K\mathbf{u}$. La matrice $K$ si fattorizza nel prodotto $BB^{T}$, dove la matrice di incidenza $B$ ha una riga per ciascuna massa mobile e una colonna per ciascun tratto di filo. Ai due estremi di un tratto si assegnano i coefficienti 1 e $-1$, omettendo la riga dell’eventuale estremo fisso. Con le variabili $\mathbf{v} = \dot{\mathbf{u}}$ e $\mathbf{y} = \omega_0B^{T}\mathbf{u}$, che rappresentano rispettivamente le velocità e gli allungamenti moltiplicati per la pulsazione di riferimento, si ottiene il sistema del primo ordine

$$i\,\frac{d}{dt}\pmatrix{\mathbf{v} \\ i\mathbf{y}} = -\omega_0\pmatrix{0 & B \\ B^{T} & 0}\pmatrix{\mathbf{v} \\ i\mathbf{y}}.$$

La matrice a destra è hermitiana, per cui l’equazione ha la forma di quella di Schrödinger. Il quadrato della norma del vettore di stato coincide con il doppio dell’energia meccanica diviso per la massa di una perlina. La conservazione della norma esprime dunque la conservazione dell’energia del sistema classico.

Nel 2023 Ryan Babbush, Dominic Berry, Robin Kothari, Rolando Somma e Nathan Wiebe hanno utilizzato questa corrispondenza per stimare, ad esempio, quale frazione dell’energia totale sia dovuta al moto di una singola massa. Quando il numero di collegamenti per massa è limitato, le ampiezze associate a $2^n$ oscillatori si possono rappresentare, previa normalizzazione, con poco più di $n$ qubit. Si supponga che la preparazione dello stato iniziale e la consultazione dei dati sulle masse e sulle costanti elastiche abbiano costo polinomiale in $n$. Fissate le scale fisiche, la durata dell’evoluzione e la precisione richiesta, anche il costo della stima è polinomiale.

Per particolari famiglie di sistemi gli autori hanno dimostrato che, nelle stesse condizioni di accesso ai dati, ogni algoritmo classico richiede un numero esponenziale di interrogazioni. Il vantaggio riguarda la stima di una grandezza scelta in anticipo, poiché per restituire tutte le posizioni occorrerebbe comunque scrivere $2^n$ numeri.

## Problema: Momenti della posizione e della quantità di moto {#fluttuazioni}

Per un oscillatore armonico si calcolino i valori medi di $X$, $X^2$, $P^2$ e $X^4$ nello stato stazionario di indice $n$. Si confronti lo scarto quadratico medio della posizione con quello ottenuto campionando uniformemente nel tempo il moto di un oscillatore classico di pari energia.

```svolgimento
Risolvendo le (2) rispetto alla posizione e alla quantità di moto si ottiene

$$X = \sqrt{\frac{\hbar}{2m\omega}}\,(a + a^\dagger), \quad P = -i\sqrt{\frac{m\omega\hbar}{2}}\,(a - a^\dagger).$$

Nel vettore $(a + a^\dagger)\ket{n}$ compaiono soltanto gli stati $\ket{n-1}$ e $\ket{n+1}$, entrambi ortogonali a $\ket{n}$. Il primo termine è assente nello stato fondamentale. Il valore medio di $X$ è dunque nullo, come quello della quantità di moto. Per calcolare la media di $X^2$ basta sommare i quadrati delle norme delle componenti ortogonali di $X\ket{n}$. A meno del fattore comune, tali quadrati valgono $n$ e $n + 1$. Lo stesso calcolo per la quantità di moto dà

$$\langle X^2\rangle = \frac{\hbar}{2m\omega}\,(2n + 1), \quad \langle P^2\rangle = \frac{m\omega\hbar}{2}\,(2n + 1).$$

Il prodotto degli scarti quadratici medi vale $(n + \frac{1}{2})\hbar$ e raggiunge il minimo soltanto per $n = 0$. Moltiplicando la prima media per $m\omega^2/2$ e la seconda per $1/2m$ si trova in entrambi i casi $E_n/2$, sicché in ogni stato stazionario le energie medie potenziale e cinetica sono uguali.

Il quarto momento della posizione coincide con il quadrato della norma di $X^2\ket{n}$. Applicando due volte $a + a^\dagger$ si trovano, lungo $\ket{n-2}$, $\ket{n}$ e $\ket{n+2}$, i coefficienti $\sqrt{n(n-1)}$, $2n + 1$ e $\sqrt{(n+1)(n+2)}$. Per i primi due livelli si omette il termine di indice negativo, il cui coefficiente si annulla. Ripristinando il fattore di scala si ottiene

$$\langle X^4\rangle = \left(\frac{\hbar}{2m\omega}\right)^2(6n^2 + 6n + 3).$$

L’energia di un oscillatore classico di ampiezza $A$ è $m\omega^2A^2/2$. Poiché la media temporale di $x^2$ su un periodo vale $A^2/2$, il secondo momento della posizione è $E/m\omega^2$. Per $E = E_n$ i due scarti quadratici medi coincidono, benché le distribuzioni siano diverse. La densità classica diverge nei punti di inversione, mentre quella quantistica si estende oltre questi punti e ha $n$ nodi.
```

## Problema: Correzione ai livelli del transmon dovuta al termine quartico {#anarmonico}

In assenza di carica di compensazione l’hamiltoniana di un transmon è $H = 4E_CN_c^2 - E_J\cos\varphi$, dove $N_c$ conta le coppie di elettroni trasferite attraverso la giunzione e $[\varphi, N_c] = i$. Nell’approssimazione delle piccole oscillazioni si sviluppi il potenziale fino al quarto grado e si calcoli la correzione ai livelli di energia al primo ordine nella perturbazione.

```svolgimento
Nello sviluppo $-E_J\cos\varphi \approx -E_J + E_J\varphi^2/2 - E_J\varphi^4/24$, la costante modifica soltanto l’origine delle energie. Sommando il termine quadratico all’energia di carica si ritrova la (1) con $X = \varphi$ e $P = \hbar N_c$. Il confronto dei coefficienti dà $1/2m = 4E_C/\hbar^2$ e $m\omega^2 = E_J$, da cui

$$\hbar\omega = \sqrt{8E_JE_C}, \quad \frac{\hbar}{m\omega} = \sqrt{\frac{8E_C}{E_J}}.$$

Per calcolare la correzione si consideri un’hamiltoniana $H$ che dipende regolarmente da un parametro $\varepsilon$ e un suo autovettore normalizzato $\ket{\varphi}$ associato a un livello non degenere. Derivando $E = \bra{\varphi}H\ket{\varphi}$ si ottengono tre termini. Nei due che contengono la derivata di $\ket{\varphi}$, l’equazione agli autovalori permette di raccogliere a fattore comune $E$. Rimane la derivata di $\braket{\varphi}{\varphi}$, nulla per la normalizzazione. Il terzo termine dà dunque da solo la variazione dell’energia, $dE/d\varepsilon = \bra{\varphi}(dH/d\varepsilon)\ket{\varphi}$.

Se il parametro moltiplica il termine di quarto grado, la derivata calcolata in zero dà la correzione al primo ordine come valore medio di tale termine nello stato imperturbato.

Applicando il risultato del problema precedente alla variabile di fase si trova

$$-\frac{E_J}{24}\,\langle\varphi^4\rangle = -\frac{E_J}{24} \cdot \frac{1}{4} \cdot \frac{8E_C}{E_J}\,(6n^2 + 6n + 3) = -\frac{E_C}{4}\,(2n^2 + 2n + 1).$$

Sottraendo alla correzione del livello $n$ quella del livello $n - 1$ si ottiene $-nE_C$, come nella (9). A quest’ordine la separazione fra due livelli consecutivi si riduce a ogni passo di $E_C$, indipendentemente da $E_J$.

Con $E_J/h = 14$ ed $E_C/h = 0{,}25$ gigahertz la frequenza dell’oscillatore armonico di riferimento vale $\sqrt{8 \cdot 14 \cdot 0{,}25} = 5{,}29$ gigahertz. Le prime due frequenze di transizione scendono quindi a 5,04 e 4,79 gigahertz. La diagonalizzazione numerica dell’hamiltoniana completa dà rispettivamente 5,03 e 4,74 gigahertz. L’approssimazione sottostima così di circa 34,5 megahertz la separazione fra le due frequenze.

Aumentando $E_J$ a parità di energia di carica diminuiscono sia la sensibilità del circuito alle fluttuazioni di carica sia l’anarmonicità relativa $E_C/\hbar\omega$, che decresce come $\sqrt{E_C/8E_J}$. La prima diminuzione, di tipo esponenziale, è molto più rapida della seconda. Questa diversa dipendenza dai parametri permette di attenuare gli effetti delle fluttuazioni conservando una separazione delle frequenze sufficiente per il controllo selettivo del qubit.
```

## Problema: Energia media all’equilibrio termico {#termico}

Un oscillatore in equilibrio alla temperatura $T$ occupa il livello $n$ con probabilità proporzionale a $e^{-E_n/kT}$. Si determinino il numero medio di quanti e l’energia media nei limiti di alta e bassa temperatura. Si valuti quindi l’eccitazione del modo di vibrazione della molecola di azoto a 300 kelvin, sapendo che il quanto di energia vale 0,29 elettronvolt.

```svolgimento
Posto $q = e^{-\hbar\omega/kT}$, le probabilità di occupazione sono proporzionali a $q^n$, poiché il fattore dovuto al termine $\frac{1}{2}$ è comune a tutti i livelli. Dalla somma della serie geometrica, pari a $1/(1 - q)$, si ricavano le probabilità normalizzate $p_n = (1 - q)q^n$. Per calcolare la media si deriva la serie geometrica rispetto a $q$ e si moltiplica il risultato per la ragione della serie e per il fattore di normalizzazione. Si ottiene così

$$\bar{n} = (1 - q)\sum_n nq^n = \frac{q}{1 - q} = \frac{1}{e^{\hbar\omega/kT} - 1}, \quad \langle E\rangle = \hbar\omega\left(\bar{n} + \frac{1}{2}\right).$$

L’espressione del numero medio di quanti è la legge di Planck, che nel modulo 1 servirà a stimare la temperatura di un processore.

Il rapporto $u = \hbar\omega/kT$ esprime il quanto di energia in unità di energia termica. Ad alta temperatura $u$ è piccolo e lo sviluppo $1/(e^u - 1) = 1/u - 1/2 + u/12 + \ldots$ dà

$$\langle E\rangle = kT\left(1 + \frac{u^2}{12} + \ldots\right).$$

Il termine $-1/2$ dello sviluppo compensa il contributo dell’energia di punto zero. L’energia media tende così al valore classico $kT$, mentre omettendo l’energia del livello fondamentale rimarrebbe uno scarto costante di $-\hbar\omega/2$. A bassa temperatura, quando $u$ è grande, il numero medio di quanti $\bar{n}$ è prossimo a $e^{-u}$ e la dipendenza dell’energia media dalla temperatura si attenua esponenzialmente.

Per l’azoto a 300 kelvin si hanno $kT = 0{,}0259$ elettronvolt, $u = 11{,}2$ e $\bar{n} \approx 1{,}3 \cdot 10^{-5}$. La probabilità di eccitare il modo di vibrazione è quindi tanto piccola da rendere trascurabile il suo contributo al calore specifico. Si spiega così la discrepanza fra la previsione classica dell’equipartizione e le misure sui gas biatomici discussa nella terza lezione della parte storica.
```
