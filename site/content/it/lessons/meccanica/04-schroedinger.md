---
titolo: L’equazione di Schrödinger
obiettivo: Formulare l’equazione di Schrödinger, dimostrare la conservazione della probabilità e ricavare le equazioni del moto dei valori medi.
simbolo: campo
fonti: E. Schrödinger, Quantisierung als Eigenwertproblem, Vierte Mitteilung, 1926 | M. Born, Quantenmechanik der Stoßvorgänge, 1926 | E. Madelung, Quantentheorie in hydrodynamischer Form, 1927 | P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | L. Mandelstam, I. Tamm, The Uncertainty Relation between Energy and Time in Non-relativistic Quantum Mechanics, 1945 | J. Crank, P. Nicolson, A Practical Method for Numerical Evaluation of Solutions of Partial Differential Equations of the Heat-Conduction Type, 1947 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | A. Goldberg, H. M. Schey, J. L. Schwartz, Computer-Generated Motion Pictures of One-Dimensional Quantum-Mechanical Transmission and Reflection Phenomena, 1967 | F. Bloch, Heisenberg and the Early Days of Quantum Mechanics, 1976 | C. Zalka, Simulating Quantum Systems on a Quantum Computer, 1998 | N. Margolus, L. B. Levitin, The Maximum Speed of Dynamical Evolution, 1998 | Halliday, Resnick, Walker, §§38.5, 38.6 | Haroche, Raimond, §2.1
---
Le relazioni di de Broglie associano a una particella libera una lunghezza d’onda e una frequenza. Per descrivere l’evoluzione dell’onda in presenza di una forza occorre specificare anche l’equazione del moto. Secondo il racconto di Felix Bloch, nel 1925 studente a Zurigo, Peter Debye sollevò la questione durante un seminario in cui Erwin Schrödinger esponeva la tesi di de Broglie. Poche settimane dopo, sempre secondo la testimonianza che Bloch rese a cinquant’anni di distanza, Schrödinger annunciò di avere trovato l’equazione.

L’equazione che comprende il tempo comparve nella quarta comunicazione, completata nel giugno del 1926. Schrödinger vi giunse per gradi, partendo da un’equazione reale del quarto ordine nelle coordinate, e adottò infine una forma più semplice, che richiede però l’unità immaginaria. Questa lezione segue una via più breve, ne enuncia le ipotesi e ne deduce le conseguenze generali, prima di ogni soluzione particolare.

## Dalle onde piane all’equazione di Schrödinger {#costruzione}

Un’onda che descriva una particella libera con quantità di moto $p$ ed energia $E$ ha, secondo le relazioni $p = \hbar k$ ed $E = \hbar\omega$, la forma

$$\psi(x, t) = e^{i(px - Et)/\hbar}.$$

Derivarla rispetto al tempo equivale a moltiplicarla per $-iE/\hbar$, e derivarla due volte rispetto alla posizione equivale a moltiplicarla per $-p^2/\hbar^2$. L’energia di una particella libera è $p^2/2m$, e la (1) soddisfa quindi un’equazione nella quale né $p$ né $E$ compaiono:

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}.$$

Essendo lineare, la (2) vale per ogni sovrapposizione di onde con quantità di moto diverse. In presenza di un’energia potenziale $V(x)$ si aggiunge il termine corrispondente, secondo l’espressione classica dell’energia:

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi.$$

Il passaggio dalla (2) alla (3) è un’ipotesi, resa plausibile dal fatto che dove $V$ è costante la (3) ammette onde con $p = \sqrt{2m(E - V)}$, come richiede l’analogia con l’ottica della lezione precedente. L’equazione non si dimostra a partire dalla meccanica classica, della quale è più generale, e la sua giustificazione consiste nell’accordo con gli esperimenti.

A differenza dell’equazione delle onde su una corda, essa è del primo ordine nel tempo, e di conseguenza la sola funzione $\psi$ all’istante iniziale determina tutto il seguito: essa è lo stato, nel senso definito all’inizio di questo libro. Da ciò dipende anche la presenza dell’unità immaginaria, poiché con un coefficiente reale la (2) sarebbe l’equazione che descrive la diffusione del calore, le cui soluzioni si smorzano, mentre con un coefficiente immaginario esse oscillano senza attenuarsi.

```figura nome=elica
Nella rappresentazione spaziale della funzione d’onda le componenti verticale e orizzontale corrispondono rispettivamente alla parte reale e a quella immaginaria, mentre la curva in ambra descrive la densità di probabilità.
```

## L’equazione in presenza di un potenziale {#generale}

Il secondo membro della (3) si ottiene dalla funzione di Hamilton $p^2/2m + V(x)$ sostituendo la quantità di moto con l’operatore $P = -i\hbar\,d/dx$ della lezione 6 di Algebra. Indicando con $H$ l’operatore risultante si ha

$$i\hbar\,\frac{d}{dt}\ket{\psi} = H\ket{\psi},$$

e in questa forma l’equazione vale per qualunque sistema, con un numero qualsiasi di particelle o con un insieme finito di stati. Cambia soltanto l’operatore hermitiano $H$, che specifica il sistema come la funzione di Hamilton lo specificava nella teoria classica.

Il caso più semplice è una particella che possa trovarsi in due sole posizioni, separate da una barriera attraversabile. Se le due hanno la stessa energia, scelta come zero, e se $-J$ è l’elemento di matrice che le collega, la (4) è il sistema

$$i\hbar\,\frac{d\psi_0}{dt} = -J\psi_1, \quad i\hbar\,\frac{d\psi_1}{dt} = -J\psi_0.$$

Sommando e sottraendo le due equazioni si trova che $\psi_0 + \psi_1$ e $\psi_0 - \psi_1$ evolvono separatamente, con fattori $e^{iJt/\hbar}$ ed $e^{-iJt/\hbar}$. Se all’inizio la particella è nella posizione 0 si ottiene

$$\psi_0(t) = \cos\frac{Jt}{\hbar}, \quad \psi_1(t) = i\,\sin\frac{Jt}{\hbar}.$$

La probabilità di occupazione delle due posizioni oscilla periodicamente. Per riprodurre la stessa evoluzione su un qubit si applica la porta `rx` con un angolo pari a $-2Jt/\hbar$, scegliendo come istante finale della simulazione quello in cui $Jt/\hbar$ vale un sesto di $\pi$.

```esempio vista=spheres
// Segue per un tempo fissato una particella che può trovarsi in due posizioni.

// Lo stato 0 indica la prima posizione, lo stato 1 la seconda.
qubit q;
// Applica l’evoluzione per un tempo pari a un sesto di π, in unità di ħ/J.
rx(-pi/3) q;
```
```uscita
0 3/4
1 1/4
```

## La conservazione della probabilità {#probabilita}

La somma delle probabilità deve restare uguale a 1 per qualunque stato. Dalla (4) e dalla sua aggiunta si ricava

$$\frac{d}{dt}\braket{\psi}{\psi} = \frac{1}{i\hbar}\left(\bra{\psi}H\ket{\psi} - \bra{\psi}H^\dagger\ket{\psi}\right) = 0,$$

dove l’ultima uguaglianza richiede che $H$ sia hermitiano. La stessa ipotesi che rende reali i valori dell’energia garantisce dunque la conservazione, e per il risultato ottenuto nella lezione 3 di Algebra implica che l’evoluzione sia unitaria.

Per una particella su una retta vale un enunciato più preciso, che riguarda ogni regione dello spazio. Sia $\rho = |\psi|^2$ la densità di probabilità. Derivando rispetto al tempo e servendosi della (3), i termini con $V$ si cancellano, perché $V$ è reale, e i rimanenti si riuniscono in una derivata rispetto alla posizione:

$$\frac{\partial\rho}{\partial t} + \frac{\partial j}{\partial x} = 0, \quad j = \frac{\hbar}{m}\,\text{Im}\left(\psi^*\,\frac{\partial\psi}{\partial x}\right).$$

Se si integra fra $x_1$ e $x_2$ la (8), nella quale $j$ si chiama **corrente di probabilità**, si vede che la probabilità contenuta nell’intervallo aumenta di quanto entra da un estremo e diminuisce di quanto esce dall’altro. La probabilità si sposta quindi con continuità, come la massa in un fluido, e non può scomparire in un luogo e ricomparire in uno lontano. Per l’onda (1) la corrente è $p/m$ volte la densità, il prodotto della densità per la velocità, mentre per una funzione reale è nulla.

```figura nome=corrente
La sovrapposizione dei due livelli più bassi di una particella confinata fra due pareti dà luogo a una densità di probabilità e a una corrente variabili nel tempo.
```

## Gli stati stazionari {#stazionari}

Si cerchino le soluzioni della (4) nelle quali la dipendenza dal tempo si separa dal resto, $\ket{\psi(t)} = f(t)\ket{\varphi}$. Sostituendo si trova che $\ket{\varphi}$ deve essere un autovettore di $H$:

$$H\ket{\varphi} = E\ket{\varphi}, \quad \ket{\psi(t)} = e^{-iEt/\hbar}\ket{\varphi}.$$

Il fattore ha modulo 1 ed è comune a tutte le componenti. È dunque una fase globale, e nessuna probabilità, di nessuna misura, varia nel tempo: da questo deriva il nome di **stato stazionario**. L’orbita che secondo Bohr l’elettrone percorreva senza irradiare è sostituita, nella nuova teoria, da uno stato nel quale ogni probabilità è costante.

Se gli autovettori $\ket{\varphi_n}$ formano una base, l’evoluzione di qualunque stato è nota. Si calcolano le coordinate iniziali $c_n = \braket{\varphi_n}{\psi(0)}$, e

$$\ket{\psi(t)} = \sum_n c_n\,e^{-iE_nt/\hbar}\,\ket{\varphi_n}.$$

Ciò che cambia sono le fasi relative, che ruotano con pulsazioni $(E_n - E_m)/\hbar$. Le probabilità $|c_n|^2$ dei valori dell’energia sono costanti, e l’energia media si conserva. Il problema della dinamica è così ricondotto a quello degli autovalori, che le lezioni seguenti risolveranno in alcuni casi.

## Il moto dei valori medi {#ehrenfest}

Il valore medio di una grandezza $A$ è $\bra{\psi}A\ket{\psi}$. Derivandolo rispetto al tempo con la (4) si ottiene

$$\frac{d}{dt}\bra{\psi}A\ket{\psi} = \frac{1}{i\hbar}\,\bra{\psi}[A, H]\ket{\psi}.$$

Nella meccanica classica la derivata di una grandezza è la sua parentesi di Poisson con $H$, e la (11) ne è la traduzione secondo la regola di Dirac, dalla quale segue che una grandezza che commuti con l’hamiltoniana si conserva. Per la posizione e la quantità di moto, usando $[X, P] = i\hbar$ e le regole del commutatore, si trova

$$\frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \quad \frac{d\langle P\rangle}{dt} = -\langle V'(X)\rangle.$$

Il risultato fu pubblicato da Paul Ehrenfest nel 1927 in una nota di due pagine e mezzo. Le due equazioni hanno la stessa forma di quelle di Hamilton, con la differenza che nella seconda compare la media della forza, in luogo della forza calcolata nella posizione media. Le due quantità coincidono se $V'$ è una funzione lineare di $x$, vale a dire per la particella libera, per una forza uniforme e per l’oscillatore armonico. In questi tre casi il centro dell’onda segue esattamente la legge classica. Negli altri la segue con buona approssimazione finché l’onda è molto più stretta della distanza su cui la forza varia.

```figura nome=caduta
Il moto del pacchetto d’onda soggetto a una forza uniforme si confronta con quello della sfera, che segue la legge classica del moto uniformemente accelerato.
```

## Il limite classico dell’equazione di Schrödinger {#limite}

La tabella della lezione precedente si può ora completare, e si può verificare in quale senso la meccanica classica sia contenuta nella (3). Si scriva la funzione d’onda mediante il modulo e la fase, $\psi = \sqrt{\rho}\,e^{iS/\hbar}$. Separando la parte reale e quella immaginaria della (3) si ottengono due equazioni. Una è la (8), con una corrente uguale a $\rho$ moltiplicata per la velocità $\frac{1}{m}\,\partial S/\partial x$. L’altra è

$$\frac{\partial S}{\partial t} + \frac{1}{2m}\left(\frac{\partial S}{\partial x}\right)^2 + V - \frac{\hbar^2}{2m}\,\frac{1}{\sqrt{\rho}}\,\frac{\partial^2\sqrt{\rho}}{\partial x^2} = 0.$$

Senza l’ultimo termine sarebbe l’equazione di Hamilton e Jacobi, e la fase $S$ la funzione caratteristica di Hamilton. Il termine aggiuntivo è trascurabile dove il modulo varia lentamente rispetto alla lunghezza d’onda, e diventa essenziale dove l’onda ha un nodo, un bordo netto o frange di interferenza. Erwin Madelung propose la riscrittura nell’autunno del 1926, interpretandola come il moto di un fluido; David Bohm la riprese nel 1952, considerando l’ultimo termine un potenziale che agisce su una particella dotata di traiettoria. La lettura di Bohm è stata discussa nella nona lezione della parte storica; le previsioni restano, per entrambe, quelle della (3).

## Integrazione numerica e conservazione della norma {#classico}

Per integrare la (4) con un calcolatore si divide il tempo in passi di durata $h$. Il procedimento più immediato, che calcola il nuovo stato aggiungendo al vecchio la derivata moltiplicata per $h$, aumenta la lunghezza del vettore a ogni passo, e fallisce per la stessa ragione per cui falliva con l’oscillatore classico. La formula che John Crank e Phyllis Nicolson proposero nel 1947 per l’equazione del calore usa la media dello stato all’inizio e alla fine del passo:

$$\left(I + \frac{ih}{2\hbar}H\right)\ket{\psi'} = \left(I - \frac{ih}{2\hbar}H\right)\ket{\psi}.$$

La trasformazione da $\ket{\psi}$ a $\ket{\psi'}$ è esattamente unitaria, come mostra il secondo esercizio. Abraham Goldberg, Harry Schey e Judah Schwartz se ne servirono in sostanza nel 1967 per produrre, fotografando un fotogramma alla volta lo schermo di un calcolatore, i primi filmati dell’urto di un’onda contro una barriera.

Un secondo metodo alterna i due termini dell’energia. Quello potenziale è diagonale nella base delle posizioni e quello cinetico nella base delle quantità di moto, sicché per ciascuno l’evoluzione si riduce a moltiplicare ogni coordinata per una fase, e fra l’uno e l’altro si passa con una trasformata di Fourier. L’errore dipende dal commutatore dei due termini e diminuisce con $h$. Un calcolatore quantistico può seguire lo stesso schema, come mostrarono Stephen Wiesner nel 1996 e Christof Zalka in un lavoro pubblicato nel 1998: le ampiezze sono conservate in un registro, la trasformata è quella del modulo 5 e le fasi si realizzano con porte. Per $m$ particelle con $2^n$ intervalli per coordinata un calcolatore classico deve aggiornare $2^{3mn}$ ampiezze, mentre il registro contiene $3mn$ qubit e il numero delle porte cresce come un polinomio. In questo consiste il vantaggio che Richard Feynman aveva previsto nel 1981, e per il quale la simulazione della materia è considerata una delle applicazioni principali di queste macchine.

## Problema: La corrente di un’onda riflessa {#riflessa}

Davanti a un ostacolo la funzione d’onda di una particella è $\psi(x) = e^{ikx} + r\,e^{-ikx}$, con $r$ complesso. Si calcolino la densità e la corrente, e si dimostri che la corrente è la differenza fra quella incidente e quella riflessa.

```svolgimento
Si scriva $r = |r|\,e^{i\gamma}$. La densità è

$$\rho = |\psi|^2 = 1 + |r|^2 + r\,e^{-2ikx} + r^*\,e^{2ikx} = 1 + |r|^2 + 2|r|\cos(2kx - \gamma).$$

Essa oscilla nello spazio con periodo $\pi/k$, metà della lunghezza d’onda, per l’interferenza fra le due onde.

La derivata è $\psi' = ik\,(e^{ikx} - r\,e^{-ikx})$, e

$$\psi^*\psi' = ik\left(e^{-ikx} + r^*e^{ikx}\right)\left(e^{ikx} - r\,e^{-ikx}\right) = ik\left(1 - |r|^2 + r^*e^{2ikx} - r\,e^{-2ikx}\right).$$

Gli ultimi due termini sono uno l’opposto del coniugato dell’altro, e la loro somma è un numero immaginario; moltiplicata per $i$ diventa reale, e scompare dalla parte immaginaria. Resta

$$j = \frac{\hbar k}{m}\left(1 - |r|^2\right).$$

La corrente è la stessa in ogni posizione, come richiede la (8) per uno stato stazionario, nel quale la densità è costante nel tempo. Il primo termine è la corrente dell’onda incidente, il secondo quella dell’onda riflessa cambiata di segno. Il quadrato $|r|^2$ è dunque la probabilità che la particella venga riflessa. Se $|r| = 1$ la corrente è nulla e la densità si annulla in punti equidistanti: l’onda è stazionaria, come quella di una corda davanti a un estremo fisso.
```

## Problema: Unitarietà dello schema di integrazione {#passo}

Si dimostri che il metodo della (14) conserva la lunghezza dello stato, e che il metodo che pone $\ket{\psi'} = (I - ihH/\hbar)\ket{\psi}$ la aumenta sempre, a meno che lo stato abbia energia nulla.

```svolgimento
Sia $\ket{\varphi}$ un autovettore di $H$ con autovalore $E$, e si ponga $\alpha = hE/2\hbar$, che è un numero reale. La (14) dà

$$\ket{\psi'} = \frac{1 - i\alpha}{1 + i\alpha}\,\ket{\varphi}.$$

Il numeratore e il denominatore sono coniugati, hanno lo stesso modulo, e il loro rapporto ha modulo 1. Ogni coordinata nella base degli autovettori conserva perciò il proprio modulo, e la somma dei quadrati è invariata. Il denominatore non si annulla mai, e il sistema lineare ha sempre soluzione.

La fase del rapporto è $-2\,\text{arctan}\,\alpha$, mentre quella esatta è $-Eh/\hbar = -2\alpha$. Per $\alpha$ piccolo la differenza è circa $2\alpha^3/3$: il metodo altera leggermente la velocità di rotazione delle fasi, e lascia intatte le probabilità.

Con il secondo metodo la coordinata viene moltiplicata per $1 - 2i\alpha$, il cui modulo è $\sqrt{1 + 4\alpha^2}$, maggiore di 1 se $E$ è diverso da zero. Dopo $N$ passi la lunghezza è cresciuta di un fattore $(1 + 4\alpha^2)^{N/2}$, e le componenti con energia più alta crescono più rapidamente delle altre. Su una griglia fitta l’energia cinetica massima è molto grande, e l’errore diventa visibile dopo pochi passi.
```

## Problema: Tempo minimo di evoluzione verso uno stato ortogonale {#velocita}

Un sistema si trova nella sovrapposizione con uguali ampiezze di due livelli di energia $E_1$ ed $E_2$. Si calcoli dopo quanto tempo raggiunge uno stato ortogonale a quello iniziale. Si esprima il risultato mediante lo scarto quadratico medio dell’energia, e se ne valuti la conseguenza per un calcolatore.

```svolgimento
Lo stato è $\ket{\psi(t)} = (e^{-iE_1t/\hbar}\ket{\varphi_1} + e^{-iE_2t/\hbar}\ket{\varphi_2})/\sqrt{2}$, e il prodotto scalare con quello iniziale è

$$\braket{\psi(0)}{\psi(t)} = \frac{e^{-iE_1t/\hbar} + e^{-iE_2t/\hbar}}{2}.$$

Il modulo è $|\cos((E_2 - E_1)t/2\hbar)|$. Si annulla per la prima volta quando l’argomento è $\pi/2$, cioè dopo il tempo

$$t = \frac{\pi\hbar}{E_2 - E_1}.$$

L’energia media è $(E_1 + E_2)/2$, i due valori possibili ne distano $(E_2 - E_1)/2$, e questo è lo scarto quadratico medio $\Delta E$. Si ha quindi $t = \pi\hbar/2\Delta E$.

Leonid Mandel’štam e Igor Tamm dimostrarono nel 1945 che nessuno stato con lo stesso $\Delta E$ può essere più rapido. Norman Margolus e Lev Levitin trovarono nel 1998 un limite analogo, nel quale lo scarto è sostituito dalla differenza fra l’energia media e quella del livello inferiore; nello stato considerato le due quantità coincidono, e i due limiti sono raggiunti insieme.

Per un elettrone nella buca larga un nanometro della lezione 7 la differenza fra i primi due livelli è 1,13 elettronvolt, e $t$ è 1,8 femtosecondi. Poiché un passo di calcolo deve condurre a uno stato distinguibile dal precedente, un dispositivo che disponga di un joule può eseguire al più $2E/\pi\hbar$ passi al secondo, circa $6 \cdot 10^{33}$. I processori attuali ne sono lontani di molti ordini di grandezza, e sono limitati dal calore che producono.
```
