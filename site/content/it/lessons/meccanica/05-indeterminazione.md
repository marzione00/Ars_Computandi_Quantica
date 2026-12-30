---
titolo: Particella libera e indeterminazione
obiettivo: Calcolare la larghezza di un pacchetto gaussiano libero, dimostrare la disuguaglianza di Robertson e confrontare diverse misure dell’incertezza nella diffrazione e negli esperimenti su un qubit.
simbolo: crescita
fonti: E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | C. G. Darwin, Free Motion in the Wave Mechanics, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | E. Wigner, On the Quantum Correction for Thermodynamic Equilibrium, 1932 | R. L. Hudson, When is the Wigner Quasi-Probability Density Non-Negative?, 1974 | H. Maassen, J. B. M. Uffink, Generalized Entropic Uncertainty Relations, 1988 | D. L. Donoho, P. B. Stark, Uncertainty Principles and Signal Recovery, 1989 | S. D. Bartlett, B. C. Sanders, S. L. Braunstein, K. Nemoto, Efficient Classical Simulation of Continuous Variable Quantum Information Processes, 2002 | O. Nairz, M. Arndt, A. Zeilinger, Experimental Verification of the Heisenberg Uncertainty Principle for Fullerene Molecules, 2002 | Halliday, Resnick, Walker, §38.7 | Haroche, Raimond, §2.1
---
Per il teorema di Ehrenfest della lezione M.4, due particelle libere di uguale massa hanno la stessa posizione media a ogni istante se inizialmente coincidono sia le posizioni medie sia le quantità di moto medie. I due pacchetti d’onda possono tuttavia avere larghezze diverse attorno al centro comune. Per stabilire come varino nel tempo queste larghezze occorre conoscere la distribuzione iniziale delle quantità di moto e le fasi delle singole componenti.

Nel 1927 Earle Kennard studiò l’evoluzione di un pacchetto gaussiano nello stesso lavoro in cui dimostrò la relazione di indeterminazione fra posizione e quantità di moto, discussa nella lezione O.7. Per il moto libero Charles Galton Darwin giunse nello stesso anno alla medesima legge di allargamento. Quando la fase iniziale è lineare nella posizione, a una localizzazione iniziale più precisa corrisponde una maggiore dispersione delle velocità, che a tempi lunghi determina un allargamento più rapido.

## Evoluzione di un pacchetto gaussiano libero {#libera}

Se si sceglie come zero dell’energia il valore costante del potenziale, a ciascuna onda piana di quantità di moto assegnata corrisponde l’energia $E = p^2/2m$. Nello sviluppo della funzione d’onda iniziale, la trasformata di Fourier $\hat{\psi}(p)$ dà l’ampiezza di ciascuna componente. Moltiplicando ogni ampiezza per il fattore di fase della (9) della lezione precedente e integrando sulle quantità di moto si ottiene

$$\psi(x, t) = \frac{1}{\sqrt{2\pi\hbar}}\int \hat{\psi}(p)\,e^{-ip^2t/2m\hbar}\,e^{ipx/\hbar}\,dp.$$

Il fattore temporale della (1) ha modulo unitario, per cui lascia invariati il modulo di $\hat{\psi}$ e la distribuzione della quantità di moto. La deformazione del pacchetto dipende dalla fase che ogni componente accumula in proporzione a $p^2$. Se la fase fosse proporzionale a $p$, si potrebbe infatti incorporarla nell’esponenziale spaziale con una semplice traslazione dell’origine, che conserverebbe la forma del pacchetto.

Per seguire la deformazione di una gaussiana inizialmente centrata nell’origine, si indichino con $\sigma$ lo scarto quadratico medio della posizione e con $p_0$ la quantità di moto media. Si assuma come stato iniziale

$$\psi(x, 0) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}\,e^{ip_0x/\hbar}.$$

Come si è visto nella lezione A.4, anche la densità di probabilità della quantità di moto è gaussiana, con media $p_0$ e scarto quadratico medio $\Delta p = \hbar/2\sigma$. Inserendo la trasformata della (2) nella (1) e completando il quadrato in $p$ nell’esponente, si trova per la posizione la densità

$$|\psi(x, t)|^2 = \frac{1}{\sqrt{2\pi}\,\Delta x(t)}\,e^{-(x - p_0t/m)^2/2\Delta x(t)^2}, \quad \Delta x(t) = \sqrt{\sigma^2 + \left(\frac{\hbar t}{2m\sigma}\right)^2}.$$

Mentre il centro si sposta con velocità costante, pari alla velocità di gruppo $p_0/m$, la larghezza cresce dapprima lentamente, poi quasi in proporzione al tempo. Quando il secondo termine sotto radice prevale sul primo, la velocità di allargamento si avvicina a $\hbar/2m\sigma$, ossia a $\Delta p/m$. Di due pacchetti di uguale massa preparati secondo la (2), quello inizialmente più stretto finisce per diventare il più largo.

```figura nome=allargamento
Le due densità hanno lo stesso centro e larghezze iniziali pari a 1 e a 3 nelle unità della figura. Le curve coincidono al tempo 6, dopo il quale il pacchetto inizialmente più stretto presenta un massimo più basso e una larghezza maggiore.
```

La varianza della posizione raddoppia quando i due termini sotto radice nella (3) si eguagliano. Il tempo necessario è proporzionale alla massa e al quadrato della larghezza iniziale. Per un elettrone localizzato inizialmente con uno scarto quadratico medio di un nanometro, in 17 femtosecondi lo scarto aumenta di un fattore $\sqrt{2}$ e dopo un picosecondo raggiunge 58 nanometri. Per il centro di massa di un granello di un microgrammo, con uno scarto iniziale di un micrometro, il raddoppio della varianza richiederebbe circa seicentomila anni di evoluzione libera.

## Dispersione delle velocità e funzione di Wigner {#classico_nuvola}

Espressa in termini degli scarti quadratici medi iniziali, la legge di allargamento (3) assume la forma

$$\Delta x(t)^2 = \Delta x(0)^2 + \frac{\Delta p^2}{m^2}\,t^2.$$

La stessa legge descrive un insieme di particelle classiche libere le cui posizioni e velocità iniziali siano indipendenti, con scarti quadratici medi $\Delta x(0)$ e $\Delta p/m$. Poiché la posizione al tempo $t$ è la somma di due variabili indipendenti, la posizione iniziale e il prodotto della velocità per il tempo trascorso, la sua varianza è la somma delle rispettive varianze. Se invece le particelle più lontane dal centro si muovono prevalentemente verso di esso, la distribuzione può dapprima restringersi.

La funzione $W(x, p)$ introdotta da Eugene Wigner nel 1932 permette di estendere il confronto alle distribuzioni nel piano delle fasi. Per uno stato puro, le sue *distribuzioni marginali* sono la densità $|\psi(x)|^2$, ottenuta integrando rispetto alla quantità di moto, e la densità $|\hat{\psi}(p)|^2$, ottenuta integrando rispetto alla posizione.

Per il pacchetto (2) la funzione di Wigner è una gaussiana positiva in due variabili. Durante il moto libero ciascun punto del piano si sposta orizzontalmente di un tratto proporzionale alla quantità di moto, secondo il flusso classico che, per il teorema di Liouville, conserva le aree.

```figura nome=nuvola
L’ellisse delimita una regione del piano delle fasi che si deforma a parità di area. I segmenti orizzontale e verticale misurano il doppio degli scarti quadratici medi della posizione e della quantità di moto, dei quali soltanto il primo cresce durante il moto.
```

Nella figura l’ellisse si inclina e la sua proiezione sull’asse delle posizioni si allunga, mentre quella sull’asse delle quantità di moto resta invariata. Il prodotto dei due scarti può dunque crescere anche se l’area dell’ellisse si conserva. In meccanica classica entrambi gli scarti iniziali possono essere piccoli a piacere. Per uno stato quantistico il loro prodotto ha un limite inferiore proporzionale a $\hbar$.

Per interpretare la funzione di Wigner come una densità di probabilità nel piano delle fasi occorre inoltre che sia ovunque non negativa. Nel 1974 Robin Hudson dimostrò che fra gli stati puri normalizzabili di una particella sulla retta solo quelli gaussiani soddisfano questa condizione.

## Disuguaglianza di Robertson per due osservabili {#robertson}

Nel 1929 Howard Robertson estese la disuguaglianza di Kennard a due osservabili qualunque. Per esprimere la dispersione dei risultati di misura si consideri un’osservabile $A$ di valore medio $\langle A\rangle$ nello stato normalizzato $\ket{\psi}$. Lo **scarto quadratico medio** dei risultati è

$$\Delta A = \Vert (A - \langle A\rangle)\,\psi\Vert,$$

ossia la norma del vettore ottenuto applicando a $\ket{\psi}$ la differenza fra l’operatore e il suo valore medio moltiplicato per l’identità. Questa norma si annulla se e solo se lo stato è un autovettore di $A$.

**Teorema.** Date due osservabili $A$ e $B$, per ogni stato normalizzato in cui siano definiti i prodotti dei due operatori in entrambi gli ordini e gli scarti siano finiti, vale la disuguaglianza

$$\Delta A\,\Delta B \geq \frac{1}{2}\left|\bra{\psi}[A, B]\ket{\psi}\right|.$$

Si introducano i vettori $\ket{f} = (A - \langle A\rangle)\ket{\psi}$ e $\ket{g} = (B - \langle B\rangle)\ket{\psi}$, le cui norme coincidono per la (5) con i due scarti. Per la disuguaglianza di Cauchy il prodotto degli scarti è almeno pari a $|\braket{f}{g}|$. Per ottenere una stima in termini del commutatore basta ora osservare che il modulo di un numero complesso è almeno pari al valore assoluto della sua parte immaginaria. Nel caso del prodotto scalare la parte immaginaria vale $(\braket{f}{g} - \braket{g}{f})/2i$.

Sviluppando la differenza $\braket{f}{g} - \braket{g}{f}$ si elidono tutti i termini che contengono i valori medi delle singole osservabili. Rimane il valore medio del commutatore, il cui modulo, diviso per due, dà il secondo membro della (6).

Poiché il commutatore della posizione e della quantità di moto è $i\hbar$ volte l’identità, per queste due osservabili si ottiene un limite inferiore indipendente dallo stato,

$$\Delta x\,\Delta p \geq \frac{\hbar}{2}.$$

Il pacchetto (2) realizza l’uguaglianza soltanto all’istante iniziale, poiché durante il moto libero $\Delta x$ cresce e $\Delta p$ rimane costante, benché la densità della posizione conservi la forma gaussiana.

Le dispersioni $\Delta A$ e $\Delta B$ si riferiscono alla medesima preparazione e si possono stimare misurando $A$ su un insieme di copie dello stato e $B$ su un secondo insieme preparato nelle stesse condizioni. La (6) vale quindi anche quando ciascun esemplare viene misurato una sola volta con uno strumento ideale. L’effetto di una misura sui risultati di una misura successiva è oggetto delle relazioni sul disturbo discusse in Origini.

## Diffrazione da una fenditura e larghezza del massimo centrale {#fenditura}

Per un’onda piana che incide perpendicolarmente su una fenditura di larghezza $a$, il modello di apertura ideale assegna all’onda trasmessa un’ampiezza costante su un intervallo di lunghezza $a$ e nulla al di fuori. A grande distanza l’intensità è proporzionale al quadrato del modulo della trasformata di Fourier di questo profilo. Se la fenditura è larga almeno una lunghezza d’onda, il primo minimo si trova all’angolo dato da

$$\sin\theta = \frac{\lambda}{a}.$$

Poiché il modulo della quantità di moto è $h/\lambda$, al primo minimo la componente trasversale vale $h/a$. Il prodotto della larghezza dell’apertura per la semilarghezza del massimo centrale, espressa in unità di quantità di moto, è dunque $h$. Nel 2002 Olaf Nairz, Markus Arndt e Anton Zeilinger fecero passare attraverso una fenditura regolabile un fascio di molecole di fullerene, ciascuna composta di settanta atomi di carbonio. Le molecole provenivano da un forno a 900 kelvin e, al restringersi della fenditura, il fascio si allargava nella misura prevista dalla diffrazione.

```figura nome=fenditura
In ascissa è riportato il seno dell’angolo di diffrazione e ogni intensità è divisa per il proprio valore massimo. Riducendo la larghezza della fenditura da 8 a 4 e poi a 2 lunghezze d’onda, il primo minimo si sposta da circa 7° a 14° e infine a 30°.
```

La distanza fra il centro della figura di diffrazione e il primo minimo misura la semilarghezza del massimo centrale. Nel calcolo dello scarto quadratico medio interviene invece l’intera distribuzione e il contributo di ciascun valore è pesato con il quadrato della distanza dalla media. Per un’apertura ideale a bordi netti le code della distribuzione della quantità di moto trasversale decadono così lentamente che il momento secondo diverge, benché la semilarghezza resti finita.

## Entropia dei risultati di misura in due basi di un qubit {#qubit}

Per le matrici di Pauli la relazione di commutazione $[X, Z] = -2iY$ consente di scrivere la (6) nella forma $\Delta X\,\Delta Z \geq |\langle Y\rangle|$, il cui secondo membro si annulla per ogni stato con ampiezze reali nella base ordinaria. Nello stato $\ket{0}$, ad esempio, si ha $\Delta Z = 0$ e la disuguaglianza non pone alcun vincolo sullo scarto della misura di $X$, i cui due esiti sono equiprobabili.

Per esprimere il vincolo che lega le due distribuzioni si può misurare l’incertezza con l’entropia di Shannon dei risultati, espressa in bit. Per le misure di uno stesso stato in due basi ortonormali $\ket{a_j}$ e $\ket{b_k}$, Hans Maassen e Jos Uffink dimostrarono nel 1988 la disuguaglianza

$$H(A) + H(B) \geq -2\log_2 \max_{j,k} |\braket{a_j}{b_k}|.$$

Poiché tutti i prodotti scalari fra i vettori della base di $Z$ e quelli della base di $X$ hanno modulo $1/\sqrt{2}$, la somma delle entropie è almeno un bit. Se una delle due misure ha esito certo, l’altra deve avere entropia pari a un bit, il massimo per due risultati possibili.

Si consideri ora lo stato che nel piano delle ampiezze reali forma un angolo di 22,5° sia con $\ket{0}$ sia con $\ket{+}$. In entrambe le basi la probabilità del primo esito è $\cos^2 22{,}5°$, circa 0,854, e quella del secondo è circa 0,146. A questa distribuzione corrisponde un’entropia di circa 0,60 bit per ciascuna misura. La somma supera dunque di circa 0,20 bit il limite inferiore.

```esempio vista=results
// Il circuito prepara due copie indipendenti dello stesso stato e le misura in basi diverse.

// Il qubit a sarà misurato nella base ordinaria.
qubit a;
// Il qubit b sarà misurato nella base degli stati + e −.
qubit b;
// La rotazione di π/4 sulla sfera di Bloch porta il vettore delle ampiezze a 22,5° dallo stato 0.
ry(pi/4) a;
// La stessa rotazione prepara la seconda copia.
ry(pi/4) b;
// La porta di Hadamard associa lo stato + al risultato 0 e lo stato − al risultato 1.
h b;
```
```uscita
00 0.7285533906
01 0.125
10 0.125
11 0.0214466094
```

Nelle due basi, le stesse della prima lezione del modulo 7, il risultato 0 corrisponde rispettivamente allo stato 0 e allo stato +. Poiché le due copie sono indipendenti, il programma assegna alla coppia 00 una probabilità pari al prodotto delle due probabilità marginali, circa 0,729. Per ritrovare nella tabella la probabilità di ottenere zero su una sola copia si sommino le righe 00 e 01 per la cifra di sinistra, 00 e 10 per quella di destra.

Nell’esperimento sull’elettrone libero si può seguire nel tempo lo scarto fra il prodotto delle due incertezze e il limite inferiore della (7). Fissato il numero d’onda medio, si confrontino dopo 100 femtosecondi due pacchetti larghi inizialmente uno e due nanometri. La (3) prevede che a quell’istante il primo sia già più largo del secondo. Si verifichi la previsione e si ripeta poi la prova variando il solo numero d’onda medio per stabilire come ne dipendano il moto del centro e l’allargamento del pacchetto.

```esperimento nome=pacchetto
```

## Simulazione di stati gaussiani e dispersione dei segnali discreti {#classico}

Per un sistema con molte coordinate, i valori medi delle posizioni e delle quantità di moto e la matrice delle loro covarianze determinano interamente una funzione di Wigner gaussiana. Il numero di elementi della matrice cresce come il quadrato del numero di coordinate. Se l’hamiltoniana è al più quadratica, l’evoluzione conserva la forma gaussiana e si può seguire aggiornando i valori medi e le covarianze.

Nel 2002 Stephen Bartlett e i suoi collaboratori dimostrarono che questo procedimento consente una simulazione classica efficiente per preparazioni, trasformazioni e misure gaussiane. La simulazione della dispersione del pacchetto libero rientra in questo risultato, analogo per le variabili continue al teorema di Gottesman e Knill sui circuiti di Clifford.

Un’altra misura della dispersione, adatta ai segnali discreti, si basa sul *supporto* di una successione, ossia sull’insieme degli indici dei campioni non nulli. Per una successione non identicamente nulla di $N$ numeri si indichino con $N_f$ la cardinalità del suo supporto e con $N_{\hat{f}}$ quella del supporto della trasformata discreta di Fourier. La disuguaglianza di David Donoho e Philip Stark del 1989 stabilisce che

$$N_f\,N_{\hat{f}} \geq N.$$

Se un solo campione è diverso da zero, tutti i coefficienti della trasformata discreta sono dunque non nulli. A una successione costante diversa da zero corrisponde invece un solo coefficiente non nullo, quello a frequenza zero. Nell’ultimo problema si esamina un caso intermedio in cui il prodotto raggiunge ancora il limite inferiore.

## Problema: Larghezza finale minima per pacchetti gaussiani a fase iniziale lineare {#localizzazione}

Fra i pacchetti gaussiani della forma (2) con la stessa quantità di moto media si cerchi quello che, per un elettrone libero, rende minimo lo scarto quadratico medio della posizione dopo un nanosecondo. Si calcolino la larghezza iniziale di questo pacchetto e la sua larghezza finale.

```svolgimento
Per un pacchetto della famiglia (2), dalla (3) si ricava la varianza della posizione all’istante $t$,

$$\Delta x(t)^2 = \sigma^2 + \frac{\hbar^2t^2}{4m^2\sigma^2}.$$

Poiché il prodotto dei due addendi positivi, pari a $\hbar^2t^2/4m^2$, è indipendente da $\sigma$, la disuguaglianza fra media aritmetica e media geometrica garantisce che la somma sia minima quando gli addendi coincidono. Uguagliandoli si ottiene

$$\sigma^2 = \frac{\hbar t}{2m}, \quad \Delta x(t)^2 = \frac{\hbar t}{m}.$$

Per $t = 10^{-9}$ secondi e per la massa dell’elettrone, con $\hbar/m = 1{,}158 \cdot 10^{-4}$ metri quadrati al secondo, si ottengono $\sigma = 241$ nanometri e una larghezza finale di circa 340 nanometri.

Se si riduce la larghezza iniziale a $\sigma = 1$ nanometro, l’aumento della dispersione delle velocità porta la larghezza finale a 58 micrometri, circa centosettanta volte il minimo appena calcolato.

Il minimo $\sqrt{\hbar t/m}$ dipende dalla scelta della famiglia (2), nella quale posizione e quantità di moto hanno covarianza iniziale nulla. Una fase iniziale quadratica nella posizione può introdurre una covarianza negativa e produrre un restringimento del pacchetto durante la prima parte del moto. In tal caso alla (4) si aggiunge un termine lineare nel tempo che può ridurre la larghezza finale al di sotto del minimo calcolato.
```

## Problema: Energia minima dell’oscillatore e stima del raggio dell’idrogeno {#atomi}

Si dimostri che per un oscillatore armonico l’energia media è almeno pari a $\hbar\omega/2$. Per l’atomo di idrogeno si stimi poi la dimensione caratteristica dello stato fondamentale assumendo che, se l’elettrone è localizzato entro una distanza dell’ordine di $r$ dal nucleo, la sua quantità di moto sia dell’ordine di $\hbar/r$.

```svolgimento
Le medie di $P^2$ e di $X^2$ si ottengono sommando alle rispettive varianze $\Delta p^2$ e $\Delta x^2$ i quadrati delle medie della quantità di moto e della posizione. Omettendo dall’energia media dell’oscillatore i due contributi non negativi dovuti ai quadrati delle medie si ottiene la prima delle disuguaglianze

$$\langle H\rangle \geq \frac{\Delta p^2}{2m} + \frac{m\omega^2\Delta x^2}{2} \geq \omega\,\Delta x\,\Delta p \geq \frac{\hbar\omega}{2}.$$

La seconda disuguaglianza segue da $a^2 + b^2 \geq 2ab$ e l’ultima dalla (7). Per avere uguaglianza in tutti i passaggi devono annullarsi le medie della posizione e della quantità di moto e devono coincidere i contributi cinetico e potenziale. La gaussiana reale centrata nell’origine con $\Delta x^2 = \hbar/2m\omega$ soddisfa queste condizioni e realizza l’uguaglianza nella (7). Nella lezione M.8 si ritroverà questo stato risolvendo l’equazione dell’oscillatore.

Indicata con $r$ la distanza caratteristica dell’elettrone dal nucleo di idrogeno, si sommi all’energia potenziale coulombiana la stima dell’energia cinetica ricavata dall’ipotesi sulla quantità di moto. Ne risulta l’espressione

$$E(r) = \frac{\hbar^2}{2mr^2} - \frac{e^2}{4\pi\varepsilon_0r}.$$

Al diminuire di $r$, l’energia cinetica cresce in proporzione all’inverso del quadrato della distanza, più rapidamente del modulo dell’energia potenziale, per cui la somma ha un minimo a distanza finita. Annullando la derivata e sostituendo il valore trovato nell’espressione dell’energia si ricava

$$r = \frac{4\pi\varepsilon_0\hbar^2}{me^2} = 0{,}0529 \text{ nanometri}, \quad E = -\frac{\hbar^2}{2mr^2} = -13{,}6 \text{ elettronvolt}.$$

I valori numerici coincidono con il raggio di Bohr e con l’energia fondamentale dell’idrogeno nell’approssimazione del nucleo fisso. Poiché un diverso coefficiente nella stima $\hbar/r$ per la quantità di moto modificherebbe entrambi i valori, il calcolo determina soltanto l’ordine di grandezza della lunghezza e dell’energia caratteristiche in funzione di $\hbar$, della massa e della carica dell’elettrone.
```

## Problema: Disuguaglianza di Donoho e Stark per la trasformata discreta di Fourier {#pochi}

Si dimostri la (10) mediante la disuguaglianza di Cauchy. Si verifichi poi che il limite inferiore è raggiunto dalla successione che vale uno in corrispondenza dei multipli di $r$ e zero altrove, con $r$ divisore positivo di $N$.

```svolgimento
Sia $M$ il massimo dei moduli $|\hat{f}_y|$ dei coefficienti di Fourier. Con la normalizzazione unitaria della trasformata discreta, la disuguaglianza triangolare dà

$$M \leq \frac{1}{\sqrt{N}}\sum_x |f_x|.$$

Ristretta ai $N_f$ indici del supporto, la somma coincide con il prodotto scalare fra il vettore dei moduli e il vettore che ha tutte le componenti uguali a uno. Poiché la norma di quest’ultimo è la radice quadrata del numero delle componenti, dalla disuguaglianza di Cauchy segue

$$\sum_x |f_x| \leq \sqrt{N_f}\,\Vert f\Vert.$$

Per l’identità di Parseval la norma di $f$ coincide con quella della trasformata. Poiché quest’ultima ha $N_{\hat{f}}$ coefficienti non nulli, ciascuno di modulo al più $M$, si ha $\Vert f\Vert = \Vert\hat{f}\Vert \leq \sqrt{N_{\hat{f}}}\,M$. Sostituendo queste stime nella prima disuguaglianza si ottiene

$$M \leq \sqrt{\frac{N_f\,N_{\hat{f}}}{N}}\;M,$$

da cui, dividendo per $M$ e passando ai quadrati, segue $N_f\,N_{\hat{f}} \geq N$. La divisione è lecita perché la successione non è identicamente nulla e la trasformata è invertibile.

Per la successione indicata nel problema, i multipli di $r$ fra gli indici sono $N/r$. Il coefficiente $\hat{f}_y$ è proporzionale alla somma degli esponenziali $e^{-2\pi i ryj/N}$ con $j$ compreso fra zero e $N/r - 1$. Si tratta di una progressione geometrica la cui ragione è una radice $N/r$-esima dell’unità. La somma si annulla salvo quando la ragione vale uno, ossia quando $y$ è multiplo di $N/r$. Fra gli indici a partire da zero, i multipli di $N/r$ inferiori a $N$ sono $r$. Il prodotto delle cardinalità dei due supporti vale dunque $(N/r) \cdot r = N$.

La distanza fra due indici consecutivi del supporto della trasformata è $N/r$. Una traslazione circolare della successione modifica soltanto le fasi dei coefficienti di Fourier, come si è visto nella lezione A.4. Anche per la successione traslata le cardinalità dei due supporti rimangono quindi $N/r$ e $r$.
```
