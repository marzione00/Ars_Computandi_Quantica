---
titolo: L’equazione di Schrödinger
obiettivo: Risolvere l’equazione di Schrödinger per una particella su due siti, ricavare l’equazione di continuità e determinare come variano i valori medi della posizione e della quantità di moto.
simbolo: campo
fonti: E. Schrödinger, Quantisierung als Eigenwertproblem, Vierte Mitteilung, 1926 | M. Born, Quantenmechanik der Stoßvorgänge, 1926 | E. Madelung, Quantentheorie in hydrodynamischer Form, 1927 | P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | L. Mandelstam, I. Tamm, The Uncertainty Relation between Energy and Time in Non-relativistic Quantum Mechanics, 1945 | J. Crank, P. Nicolson, A Practical Method for Numerical Evaluation of Solutions of Partial Differential Equations of the Heat-Conduction Type, 1947 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | A. Goldberg, H. M. Schey, J. L. Schwartz, Computer-Generated Motion Pictures of One-Dimensional Quantum-Mechanical Transmission and Reflection Phenomena, 1967 | F. Bloch, Heisenberg and the Early Days of Quantum Mechanics, 1976 | C. Zalka, Simulating Quantum Systems on a Quantum Computer, 1998 | N. Margolus, L. B. Levitin, The Maximum Speed of Dynamical Evolution, 1998 | Halliday, Resnick, Walker, §§38.5, 38.6 | Haroche, Raimond, §2.1
---
Le relazioni di de Broglie permettono di risalire dalla quantità di moto e dall’energia di una particella libera alla lunghezza d’onda e alla frequenza dell’onda associata. Se la particella è soggetta a una forza, per prevedere come si deformi un profilo d’onda assegnato all’istante iniziale occorre una legge di evoluzione.

Alla fine del 1925 Felix Bloch, allora studente a Zurigo, assistette a un seminario in cui Erwin Schrödinger esponeva la tesi di de Broglie. Secondo la testimonianza che Bloch pubblicò nel 1976, fu Peter Debye a osservare in quell’occasione che una teoria ondulatoria della materia richiedeva un’equazione d’onda. La versione dipendente dal tempo dell’equazione di Schrödinger apparve nella quarta comunicazione sulla meccanica ondulatoria, datata giugno 1926.

## Dall’onda piana all’equazione di Schrödinger {#costruzione}

Per una particella libera di quantità di moto $p$ ed energia $E$, le relazioni $p = \hbar k$ ed $E = \hbar\omega$ assegnano all’onda piana la forma

$$\psi(x, t) = e^{i(px - Et)/\hbar}.$$

La derivata temporale della (1) introduce il fattore $-iE/\hbar$ e la derivata seconda rispetto alla posizione il fattore $-p^2/\hbar^2$. Poiché l’energia cinetica non relativistica vale $p^2/2m$, si possono eliminare $p$ ed $E$ fra le due espressioni ottenendo

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}.$$

Per linearità, anche un pacchetto formato sovrapponendo onde piane di diversa quantità di moto soddisfa la (2). La sovrapposizione permette di costruire stati normalizzabili sull’intera retta, dove la singola onda piana, di modulo costante, ha norma infinita.

Per una particella soggetta a un potenziale reale $V(x)$ indipendente dal tempo si postula l’equazione

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi.$$

Nelle regioni in cui $V$ è costante e l’energia supera il potenziale, la (3) ammette onde piane la cui quantità di moto ha modulo $p = \sqrt{2m(E - V)}$. Si ritrova così la relazione fra lunghezza d’onda e quantità di moto impiegata nel confronto con l’ottica geometrica nella lezione precedente. L’estensione della (3) ai potenziali variabili nello spazio si giustifica con il confronto fra le sue previsioni e i dati sperimentali.

Poiché la (3) è del primo ordine nel tempo, la derivata temporale si ricava dal profilo spaziale dell’onda. Fissate le condizioni al contorno che rendono autoaggiunto l’operatore al secondo membro, il dato iniziale che determina l’evoluzione è la funzione complessa $\psi$. Per due onde piane con quantità di moto opposte il modulo è identico, mentre la fase varia in versi opposti lungo l’asse della posizione. Dalla variazione spaziale della fase dipende, come si vedrà, il verso della corrente di probabilità.

```figura nome=elica
Lungo l’asse della posizione, l’altezza della curva rappresenta la parte reale della funzione d’onda e lo scostamento laterale la parte immaginaria. Invertendo il verso di avvolgimento dell’elica si conserva il quadrato della distanza dall’asse, ossia la densità di probabilità tracciata in ambra.
```

## Operatore hamiltoniano e moto fra due siti {#generale}

Nella funzione di Hamilton $p^2/2m + V(x)$ si sostituisca alla quantità di moto l’operatore $P = -i\hbar\,d/dx$ introdotto nella lezione 6 di Algebra. L’operatore $H$ così ottenuto, detto **hamiltoniana**, agisce sulla funzione d’onda come prescrive il secondo membro della (3). Nella notazione di Dirac l’equazione di Schrödinger assume la forma

$$i\hbar\,\frac{d}{dt}\ket{\psi} = H\ket{\psi},$$

che descrive l’evoluzione dello stato puro di un sistema isolato. La scelta dell’operatore autoaggiunto $H$ e dello spazio degli stati permette di trattare nella stessa forma il moto di più particelle e quello di sistemi con un numero finito di stati di base.

Si consideri una particella che possa occupare due siti, indicati con 0 e 1, e passare dall’uno all’altro attraverso una barriera. Si assuma che i due siti abbiano la stessa energia, scelta come zero di riferimento, e che l’elemento di matrice $-J$ che li accoppia sia reale e negativo. Per le ampiezze di occupazione la (4) diventa

$$i\hbar\,\frac{d\psi_0}{dt} = -J\psi_1, \quad i\hbar\,\frac{d\psi_1}{dt} = -J\psi_0.$$

Sommando e sottraendo membro a membro le due equazioni si trova che la somma $\psi_0 + \psi_1$ e la differenza $\psi_0 - \psi_1$ delle ampiezze evolvono separatamente, con fattori di fase rispettivamente uguali a $e^{iJt/\hbar}$ ed $e^{-iJt/\hbar}$. Se al tempo zero la particella occupa il sito 0, il valore iniziale di entrambe le combinazioni è uno e le ampiezze ai tempi successivi sono

$$\psi_0(t) = \cos\frac{Jt}{\hbar}, \quad \psi_1(t) = i\,\sin\frac{Jt}{\hbar}.$$

Le probabilità di occupazione dei due siti oscillano nel tempo come i quadrati del coseno e del seno. Sul qubit che rappresenta la particella, la porta `rx` di angolo $-2Jt/\hbar$ produce le ampiezze della (6). All’istante in cui $Jt/\hbar$ vale un sesto di $\pi$, la probabilità di ritrovare la particella nel sito iniziale è dunque tre quarti.

```esempio vista=spheres
// Il circuito simula il passaggio di una particella fra due siti.

// Il qubit parte dallo stato 0, che corrisponde al sito iniziale.
qubit q;
// La rotazione riproduce l’evoluzione per un tempo pari a πħ/(6J).
rx(-pi/3) q;
```
```uscita
0 3/4
1 1/4
```

## Conservazione della norma e corrente di probabilità {#probabilita}

Nel modello a due siti l’identità trigonometrica fra i quadrati del seno e del coseno garantisce che la somma delle probabilità resti uguale a uno. Per estendere il risultato a un sistema qualunque si deriva il quadrato della norma dello stato e si sostituiscono le derivate temporali date dalla (4) e dalla sua aggiunta. Si ottiene

$$\frac{d}{dt}\braket{\psi}{\psi} = \frac{1}{i\hbar}\left(\bra{\psi}H\ket{\psi} - \bra{\psi}H^\dagger\ket{\psi}\right) = 0,$$

poiché $H$ coincide con il proprio aggiunto. La stessa proprietà che garantisce la realtà dello spettro dell’energia assicura la conservazione della norma per ogni stato iniziale. In dimensione finita se ne deduce direttamente l’unitarietà dell’evoluzione, come nella lezione 3 di Algebra.

Per una particella sulla retta si può seguire anche la variazione della probabilità di trovarla in un dato intervallo. Nella derivata temporale della densità $\rho = |\psi|^2$ i due contributi del potenziale $V$ si elidono perché $V$ è reale. Raccogliendo i termini cinetici in una derivata spaziale si ottiene l’equazione di continuità

$$\frac{\partial\rho}{\partial t} + \frac{\partial j}{\partial x} = 0, \quad j = \frac{\hbar}{m}\,\text{Im}\left(\psi^*\,\frac{\partial\psi}{\partial x}\right).$$

Integrando la (8) fra $x_1$ e $x_2$ si trova che la derivata temporale della probabilità nell’intervallo è pari alla **corrente di probabilità** $j$ all’estremo sinistro diminuita della corrente all’estremo destro. Per l’onda piana (1) la corrente è il prodotto della velocità $p/m$ per la densità, mentre si annulla per una funzione d’onda reale a meno di una fase comune a tutti i punti.

```figura nome=corrente
Fra due pareti impenetrabili, la sovrapposizione dei due stati di energia più bassa produce la densità in blu. Dopo un quarto di periodo la corrente al centro è positiva e la probabilità nella metà destra cresce. Dopo mezzo periodo il profilo della densità è il riflesso di quello iniziale rispetto al centro.
```

## Stati stazionari e fasi relative {#stazionari}

Per un’hamiltoniana indipendente dal tempo si cerchino soluzioni della (4) della forma $\ket{\psi(t)} = f(t)\ket{\varphi}$. Poiché la derivata temporale è proporzionale al vettore fisso $\ket{\varphi}$, anche l’azione di $H$ su tale vettore deve restituirne un multiplo. Il vettore è dunque un autovettore dell’hamiltoniana e il suo autovalore determina la dipendenza dal tempo secondo la legge

$$H\ket{\varphi} = E\ket{\varphi}, \quad \ket{\psi(t)} = e^{-iEt/\hbar}\ket{\varphi}.$$

Il fattore esponenziale nella (9) introduce una fase comune a tutte le ampiezze, che si elide nel calcolo delle probabilità. Per qualunque osservabile indipendente dal tempo, la distribuzione dei risultati di misura rimane quindi invariata. Se nel modello di Bohr la stazionarietà di un’orbita indicava l’assenza di emissione durante il moto dell’elettrone, nella meccanica ondulatoria è l’invarianza delle distribuzioni di probabilità a caratterizzare uno **stato stazionario**.

Quando gli autovettori $\ket{\varphi_n}$ costituiscono una base ortonormale completa, le proiezioni $c_n = \braket{\varphi_n}{\psi(0)}$ dello stato iniziale sui singoli autovettori forniscono i coefficienti dello sviluppo

$$\ket{\psi(t)} = \sum_n c_n\,e^{-iE_nt/\hbar}\,\ket{\varphi_n}.$$

Le fasi relative delle componenti variano con pulsazioni $(E_n - E_m)/\hbar$, da cui dipendono le oscillazioni della densità osservate nella figura. Sommando i pesi $|c_n|^2$ per tutti gli autovettori con la stessa energia si ottiene la probabilità di misurare quel valore. Poiché i pesi sono costanti, si conservano tanto la distribuzione dell’energia quanto il suo valore medio. Per la particella libera sulla retta, dove le energie formano un continuo, nella prossima lezione la somma lascerà il posto a un integrale di Fourier.

## Teorema di Ehrenfest e moto del centro del pacchetto {#ehrenfest}

Se un’osservabile $A$ non dipende esplicitamente dal tempo, l’eventuale variazione del valore medio $\bra{\psi}A\ket{\psi}$ è dovuta all’evoluzione dello stato. Supponendo che i prodotti di operatori siano definiti sullo stato considerato, dalla (4) si ricava

$$\frac{d}{dt}\bra{\psi}A\ket{\psi} = \frac{1}{i\hbar}\,\bra{\psi}[A, H]\ket{\psi}.$$

Al secondo membro della (11) compare il valore medio dell’operatore che, secondo la regola di Dirac, corrisponde alla parentesi di Poisson dell’osservabile classica con $H$. Se l’osservabile commuta con l’hamiltoniana, il suo valore medio è costante. Applicando la (11) alla posizione e alla quantità di moto e usando la relazione $[X, P] = i\hbar$ si ottiene

$$\frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \quad \frac{d\langle P\rangle}{dt} = -\langle V'(X)\rangle.$$

Le equazioni (12), pubblicate da Paul Ehrenfest nel 1927, assegnano al centro del pacchetto un’accelerazione pari alla forza media divisa per la massa. Per confrontarne il moto con quello di una particella classica, occorre stabilire quando la media della forza coincida con la forza calcolata nella posizione media.

L’uguaglianza vale per qualunque pacchetto se $V'$ è una funzione affine di $x$, come accade per la particella libera, per una forza uniforme e per l’oscillatore armonico. Per altre leggi di forza, il centro segue con buona approssimazione la traiettoria classica finché il pacchetto rimane confinato in una regione in cui si possono trascurare i termini di ordine superiore al primo nello sviluppo della forza attorno alla posizione media.

```figura nome=caduta
Sotto l’azione di una forza uniforme diretta verso destra, il pacchetto inizialmente in moto verso sinistra rallenta e inverte il moto. Il centro della distribuzione coincide in ogni istante con la posizione della sfera che rappresenta la particella classica, mentre la larghezza cresce come nel moto libero.
```

## Fase della funzione d’onda ed equazione di Hamilton–Jacobi {#limite}

Nelle regioni in cui la densità è positiva si può esprimere la funzione d’onda in termini del modulo e della fase ponendo $\psi = \sqrt{\rho}\,e^{iS/\hbar}$. Dividendo la (3) per la funzione d’onda e separando la parte immaginaria si ritrova l’equazione di continuità (8), nella quale la corrente è il prodotto della densità $\rho$ per la velocità $\frac{1}{m}\,\partial S/\partial x$. Dalla parte reale si ricava

$$\frac{\partial S}{\partial t} + \frac{1}{2m}\left(\frac{\partial S}{\partial x}\right)^2 + V - \frac{\hbar^2}{2m}\,\frac{1}{\sqrt{\rho}}\,\frac{\partial^2\sqrt{\rho}}{\partial x^2} = 0.$$

Dove il modulo varia poco sulla scala della lunghezza d’onda locale, l’ultimo termine della (13) può risultare trascurabile rispetto a quello cinetico. In questa approssimazione $S$ soddisfa l’equazione di Hamilton–Jacobi per l’azione. A energia fissata, separando la dipendenza lineare dal tempo si ritrova come parte spaziale la funzione caratteristica di Hamilton introdotta nella lezione precedente. In prossimità di un nodo l’approssimazione richiede particolare cautela, poiché nel nodo stesso la fase è indefinita.

Erwin Madelung presentò nel 1927 le equazioni (8) e (13) nella forma delle equazioni del moto di un fluido. Nell’interpretazione proposta da David Bohm nel 1952, discussa nella lezione 9 di Origini, l’ultimo termine della (13) ha il significato di un potenziale che contribuisce a determinare la traiettoria della particella.

## Metodo di Crank–Nicolson e separazione dei termini dell’hamiltoniana {#classico}

Una volta discretizzato lo spazio, si consideri l’evoluzione del vettore delle ampiezze durante un intervallo di durata $h$. Il metodo di Eulero esplicito, che moltiplica per $h$ la derivata iniziale e somma l’incremento allo stato di partenza, amplifica ogni componente di energia diversa da zero. Per evitare questa instabilità si può valutare il secondo membro della (4) sulla media degli stati ai due estremi del passo. Applicando lo schema proposto nel 1947 da John Crank e Phyllis Nicolson per l’equazione del calore si ottiene

$$\left(I + \frac{ih}{2\hbar}H\right)\ket{\psi'} = \left(I - \frac{ih}{2\hbar}H\right)\ket{\psi}.$$

Per una matrice hamiltoniana hermitiana il passaggio da $\ket{\psi}$ a $\ket{\psi'}$ è unitario, sebbene l’errore sulle fasi relative possa alterare la distribuzione della posizione, come mostra il secondo problema. Nel 1967 Abraham Goldberg, Harry Schey e Judah Schwartz impiegarono una variante di questo metodo per produrre, fotogramma per fotogramma, filmati della riflessione e della trasmissione di un pacchetto d’onda attraverso una barriera.

Un’altra procedura consiste nel far evolvere lo stato per effetto di ciascun termine dell’hamiltoniana in successione. L’energia potenziale è diagonale nella base delle posizioni e quella cinetica nella base delle quantità di moto. Nella rispettiva base ciascuna evoluzione moltiplica le ampiezze per fattori di fase, mentre la trasformata di Fourier consente di passare da una base all’altra. Se i due termini non commutano, la separazione introduce un errore che diminuisce al diminuire del passo $h$.

Nelle simulazioni quantistiche studiate da Stephen Wiesner e da Christof Zalka, la trasformata di Fourier descritta nel modulo 5 e le porte di fase agiscono sul registro che rappresenta lo stato. Per $m$ particelle in tre dimensioni, con $2^n$ punti per coordinata, la rappresentazione esplicita sulla griglia richiede $2^{3mn}$ ampiezze complesse, che si possono codificare in un registro di $3mn$ qubit. Per valutare il costo della simulazione occorre inoltre stabilire quante operazioni richiedano la preparazione dello stato, il calcolo delle fasi alla precisione voluta e la stima delle osservabili d’interesse.

## Problema: Interferenza e corrente nella riflessione di un’onda {#riflessa}

A sinistra di un ostacolo, la parte spaziale di uno stato stazionario è $\psi(x) = e^{ikx} + r\,e^{-ikx}$, dove il numero d’onda è positivo e $r$ è l’ampiezza complessa di riflessione. Si calcolino la densità e la corrente e si esprima il coefficiente di riflessione come rapporto fra i moduli delle correnti riflessa e incidente.

```svolgimento
Posto $r = |r|\,e^{i\gamma}$, il prodotto della funzione d’onda per la sua complessa coniugata dà

$$\rho = |\psi|^2 = 1 + |r|^2 + r\,e^{-2ikx} + r^*\,e^{2ikx} = 1 + |r|^2 + 2|r|\cos(2kx - \gamma).$$

Quando è presente l’onda riflessa, il termine di interferenza fa oscillare la densità con periodo spaziale $\pi/k$, pari a metà della lunghezza d’onda incidente.

Per calcolare la corrente si sostituisce la derivata $\psi' = ik\,(e^{ikx} - r\,e^{-ikx})$ nel prodotto che compare nella (8), ottenendo

$$\psi^*\psi' = ik\left(e^{-ikx} + r^*e^{ikx}\right)\left(e^{ikx} - r\,e^{-ikx}\right) = ik\left(1 - |r|^2 + r^*e^{2ikx} - r\,e^{-2ikx}\right).$$

Nella parentesi gli ultimi due termini sono l’uno l’opposto del complesso coniugato dell’altro. La loro somma è puramente immaginaria e, moltiplicata per $i$, dà un contributo reale che si elimina prendendo la parte immaginaria del prodotto. Dalla (8) segue quindi

$$j = \frac{\hbar k}{m}\left(1 - |r|^2\right).$$

Benché la densità vari da punto a punto, la corrente è uniforme, come richiede l’equazione di continuità per una densità indipendente dal tempo. Alla corrente positiva dell’onda incidente si somma quella negativa dell’onda riflessa. Il rapporto fra il modulo della seconda e quello della prima vale $|r|^2$ e misura la frazione del flusso incidente che viene riflessa. Quando $|r| = 1$, le due correnti si compensano e la densità presenta nodi equidistanti.
```

## Problema: Norma e fase nei metodi di Crank–Nicolson e di Eulero {#passo}

Per una matrice hamiltoniana hermitiana si confrontino il passo (14) e il passo di Eulero esplicito $\ket{\psi'} = (I - ihH/\hbar)\ket{\psi}$. Si determini come ciascun metodo modifica il modulo delle componenti nella base dell’energia e si confronti la fase introdotta dalla (14) con quella dell’evoluzione esatta.

```svolgimento
Si scelga come stato iniziale un autovettore normalizzato $\ket{\varphi}$ di $H$ con autovalore $E$. Posto $\alpha = hE/2\hbar$, che è reale, la (14) si riduce a un’equazione scalare per l’ampiezza finale, da cui

$$\ket{\psi'} = \frac{1 - i\alpha}{1 + i\alpha}\,\ket{\varphi}.$$

Poiché numeratore e denominatore sono complessi coniugati e il denominatore ha parte reale uguale a uno, il rapporto è sempre definito e ha modulo unitario. Il passo conserva quindi il modulo di ciascuna componente nella base ortonormale dell’energia e, per somma dei quadrati, la norma dello stato.

Confrontando la fase $-2\,\text{arctan}\,\alpha$ del rapporto con la fase esatta $-Eh/\hbar = -2\alpha$, si trova che per piccoli valori di $\alpha$ la differenza è circa $2\alpha^3/3$. Poiché l’errore dipende dall’energia, in una sovrapposizione di livelli distinti si alterano in generale le fasi relative. Le probabilità di misurare le singole energie restano esatte, mentre quelle di trovare la particella nei diversi punti della griglia possono cambiare per effetto dell’interferenza.

Il passo di Eulero moltiplica la stessa componente per $1 - 2i\alpha$, di modulo $\sqrt{1 + 4\alpha^2}$. Se $E$ è diverso da zero, dopo $N$ passi il modulo della componente è cresciuto di un fattore $(1 + 4\alpha^2)^{N/2}$. La norma dello stato aumenta dunque appena sia presente una componente di energia non nulla, anche quando il valore medio dell’energia è zero.
```

## Problema: Tempo di ortogonalizzazione di una sovrapposizione di due livelli {#velocita}

Per un’hamiltoniana indipendente dal tempo si prepari una sovrapposizione con uguali ampiezze di due autostati di energie $E_1$ ed $E_2$, in ordine crescente. Si calcoli il primo istante in cui lo stato diventa ortogonale a quello iniziale, si esprima il tempo trascorso in funzione dello scarto quadratico medio dell’energia e si discuta il limite che ne segue per una successione di transizioni fra stati ortogonali.

```svolgimento
Secondo la (10) lo stato all’istante considerato è $\ket{\psi(t)} = (e^{-iE_1t/\hbar}\ket{\varphi_1} + e^{-iE_2t/\hbar}\ket{\varphi_2})/\sqrt{2}$. Per l’ortonormalità degli autovettori, il prodotto scalare con lo stato iniziale si riduce a

$$\braket{\psi(0)}{\psi(t)} = \frac{e^{-iE_1t/\hbar} + e^{-iE_2t/\hbar}}{2}.$$

Raccogliendo la fase comune corrispondente all’energia media, si trova che il modulo del prodotto scalare è $|\cos((E_2 - E_1)t/2\hbar)|$. Il primo zero si ha quando l’argomento del coseno raggiunge $\pi/2$, ossia dopo un tempo

$$t = \frac{\pi\hbar}{E_2 - E_1}.$$

I due risultati possibili di una misura dell’energia sono equiprobabili e distano entrambi dalla media $(E_1 + E_2)/2$ di una quantità pari a $(E_2 - E_1)/2$. Questa distanza coincide con lo scarto quadratico medio $\Delta E$, per cui $t = \pi\hbar/2\Delta E$.

Nel 1945 Leonid Mandel’štam e Igor Tamm dimostrarono che, a parità di $\Delta E$, il tempo così calcolato è il minimo possibile per raggiungere uno stato ortogonale. Nel limite dimostrato da Norman Margolus e Lev Levitin nel 1998, al denominatore compare invece l’energia media misurata rispetto all’energia fondamentale. Se il più basso dei due livelli occupati è il fondamentale, tale differenza coincide con lo scarto quadratico medio e lo stato raggiunge entrambi i limiti.

Per un elettrone nella buca larga un nanometro studiata nella lezione 7, la separazione fra i primi due livelli è circa 1,13 elettronvolt e $t$ vale 1,8 femtosecondi. Indicando con E l’energia media rispetto al fondamentale, dal limite di Margolus e Levitin si ricava un massimo di $2E/\pi\hbar$ transizioni al secondo fra stati successivi ortogonali, circa $6 \cdot 10^{33}$ per un joule. Per applicare questa stima a un calcolatore occorre specificare quali operazioni conducano effettivamente a stati ortogonali.
```
