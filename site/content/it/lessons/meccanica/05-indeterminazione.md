---
titolo: Particella libera e indeterminazione
obiettivo: Determinare la dispersione di un pacchetto d’onda libero e dimostrare la relazione di indeterminazione per una coppia di osservabili.
simbolo: crescita
fonti: E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | C. G. Darwin, Free Motion in the Wave Mechanics, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | E. Wigner, On the Quantum Correction for Thermodynamic Equilibrium, 1932 | R. L. Hudson, When is the Wigner Quasi-Probability Density Non-Negative?, 1974 | H. Maassen, J. B. M. Uffink, Generalized Entropic Uncertainty Relations, 1988 | D. L. Donoho, P. B. Stark, Uncertainty Principles and Signal Recovery, 1989 | S. D. Bartlett, B. C. Sanders, S. L. Braunstein, K. Nemoto, Efficient Classical Simulation of Continuous Variable Quantum Information Processes, 2002 | O. Nairz, M. Arndt, A. Zeilinger, Experimental Verification of the Heisenberg Uncertainty Principle for Fullerene Molecules, 2002 | Halliday, Resnick, Walker, §38.7 | Haroche, Raimond, §2.1
---
Nel lavoro del 1927 in cui dimostrò la disuguaglianza di indeterminazione discussa nella settima lezione storica, Earle Kennard studiò l’evoluzione di un pacchetto d’onda sia nel moto libero sia in presenza di alcune semplici leggi di forza. Nello stesso anno Charles Galton Darwin giunse per il moto libero al medesimo risultato. Mentre il centro del pacchetto segue la traiettoria della particella classica, la sua larghezza cresce nel tempo senza limite.

Il calcolo viene svolto prima di enunciare il principio, e mostrerà che l’allargamento e la disuguaglianza hanno la stessa origine, e che la parte propriamente quantistica del fenomeno è diversa da quella che di solito viene sottolineata.

## L’evoluzione libera {#libera}

In assenza di forze gli autovettori della quantità di moto sono anche autovettori dell’energia, con $E = p^2/2m$. Conosciuta la trasformata $\hat{\psi}(p)$ dello stato iniziale, l’evoluzione si scrive

$$\psi(x, t) = \frac{1}{\sqrt{2\pi\hbar}}\int \hat{\psi}(p)\,e^{-ip^2t/2m\hbar}\,e^{ipx/\hbar}\,dp.$$

Ogni componente acquista una fase, e il modulo di $\hat{\psi}$ non cambia: la distribuzione delle quantità di moto è costante, come richiede l’assenza di forze. La distribuzione delle posizioni dipende invece dalle fasi relative, che ruotano con velocità proporzionali a $p^2$. Se le fasi crescessero in proporzione a $p$, come per la luce nel vuoto, l’onda si sposterebbe senza deformarsi.

Si prenda come stato iniziale una gaussiana di larghezza $\sigma$, con quantità di moto media $p_0$,

$$\psi(x, 0) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}\,e^{ip_0x/\hbar}.$$

La sua trasformata è una gaussiana centrata in $p_0$ con scarto quadratico medio $\Delta p = \hbar/2\sigma$, secondo il calcolo della lezione 4 di Algebra. L’integrale (1) contiene nell’esponente un polinomio di secondo grado in $p$, e si risolve completando il quadrato. La densità di probabilità resta gaussiana in ogni istante,

$$|\psi(x, t)|^2 = \frac{1}{\sqrt{2\pi}\,\Delta x(t)}\,e^{-(x - p_0t/m)^2/2\Delta x(t)^2}, \quad \Delta x(t) = \sqrt{\sigma^2 + \left(\frac{\hbar t}{2m\sigma}\right)^2}.$$

Il centro si muove con velocità $p_0/m$, che è la velocità di gruppo. La larghezza cresce dapprima lentamente, e per tempi lunghi in proporzione al tempo, con velocità $\hbar/2m\sigma$, cioè $\Delta p/m$. Un’onda inizialmente più stretta si allarga più in fretta, e finisce per superare quella che all’inizio era più larga.

```figura nome=allargamento
I due pacchetti si muovono con la stessa velocità media e hanno larghezze iniziali nel rapporto di 1 a 3.
```

La rapidità della dispersione dipende sensibilmente dalla massa della particella. Per un elettrone localizzato entro un nanometro, la larghezza del pacchetto aumenta di un fattore $\sqrt{2}$ in 17 femtosecondi, e dopo un picosecondo raggiunge 58 nanometri. Per un granello di un microgrammo, localizzato entro un micrometro, lo stesso aumento richiederebbe circa seicentomila anni.

## Confronto con una distribuzione classica nello spazio delle fasi {#classico_nuvola}

La (3) si può scrivere nella forma

$$\Delta x(t)^2 = \Delta x(0)^2 + \frac{\Delta p^2}{m^2}\,t^2.$$

Si consideri ora una nuvola di particelle classiche, con posizioni e velocità iniziali estratte a caso, e indipendenti, da due distribuzioni con scarti $\Delta x(0)$ e $\Delta p/m$. Ciascuna si muove di moto uniforme, e la posizione al tempo $t$ è la somma di due quantità indipendenti; la varianza della somma è la somma delle varianze, vale a dire la (4). L’allargamento di un’onda gaussiana è identico a quello di una nuvola i cui elementi abbiano velocità diverse.

La corrispondenza si estende all’intero piano delle fasi. Eugene Wigner associò nel 1932 a ogni stato quantistico una funzione $W(x, p)$ che ha come distribuzioni marginali $|\psi(x)|^2$ e $|\hat{\psi}(p)|^2$. Per uno stato gaussiano essa è una gaussiana in due variabili, positiva, e durante il moto libero viene trasportata dal flusso classico: ogni punto si sposta orizzontalmente in proporzione alla propria quantità di moto, e l’area si conserva, come stabilisce il teorema di Liouville.

```figura nome=nuvola
I due segmenti misurano le dispersioni in posizione e in quantità di moto del pacchetto, del quale si segue l’evoluzione nel piano delle fasi.
```

Le due teorie differiscono invece per l’area che uno stato può occupare. Una nuvola classica può essere ristretta a piacere, e in linea di principio ridotta a un solo punto, mentre quella quantistica ha un’area minima, dell’ordine di $\hbar$. Per stati diversi dai gaussiani, inoltre, la funzione di Wigner assume valori negativi, e nessuna nuvola di particelle la può rappresentare. Robin Hudson dimostrò nel 1974 che fra gli stati descritti da una funzione d’onda le gaussiane sono le sole eccezioni.

## La disuguaglianza generale {#robertson}

Howard Robertson estese nel 1929 il risultato di Kennard a due grandezze qualsiasi. Sia $A$ un operatore hermitiano, e si indichi con $\langle A\rangle$ il suo valore medio nello stato $\ket{\psi}$. Lo **scarto quadratico medio** è

$$\Delta A = \Vert (A - \langle A\rangle)\,\psi\Vert,$$

la lunghezza del vettore che si ottiene applicando ad $\ket{\psi}$ l’operatore privato della media. È zero se e soltanto se lo stato è un autovettore di $A$.

**Teorema.** Per ogni stato e per ogni coppia di operatori hermitiani $A$ e $B$,

$$\Delta A\,\Delta B \geq \frac{1}{2}\left|\bra{\psi}[A, B]\ket{\psi}\right|.$$

Si ponga $\ket{f} = (A - \langle A\rangle)\ket{\psi}$ e $\ket{g} = (B - \langle B\rangle)\ket{\psi}$. Per la disuguaglianza di Cauchy il prodotto degli scarti è maggiore o uguale a $|\braket{f}{g}|$, e il modulo di un numero complesso è maggiore o uguale al valore assoluto della sua parte immaginaria, che è $(\braket{f}{g} - \braket{g}{f})/2i$. Sviluppando i due prodotti scalari, i termini che contengono i valori medi si cancellano, e la differenza $\braket{f}{g} - \braket{g}{f}$ risulta uguale al valore medio del commutatore. Si ottiene la (6).

Per la posizione e la quantità di moto il commutatore è $i\hbar$, il secondo membro è indipendente dallo stato, e

$$\Delta x\,\Delta p \geq \frac{\hbar}{2}.$$

L’uguaglianza vale per le gaussiane, come era stato trovato per le onde. Nel moto libero essa si verifica soltanto all’istante iniziale: in seguito $\Delta x$ cresce, $\Delta p$ resta costante e il prodotto aumenta.

Dalla dimostrazione si ricava il significato esatto della (6). Le due grandezze $\Delta A$ e $\Delta B$ sono proprietà dello stesso stato, e si determinano su due gruppi separati di copie, misurando $A$ sul primo e $B$ sul secondo. Nessuna misura ne disturba un’altra, e la precisione degli strumenti non interviene. Le relazioni che riguardano il disturbo sono teoremi differenti, dei quali ha trattato la parte storica.

## Una fenditura {#fenditura}

La relazione si osserva nel modo più diretto nella diffrazione. Uno schermo con una fenditura larga $a$ lascia passare soltanto la parte dell’onda che vi incide, e localizza la particella, nella direzione trasversale, entro la distanza $a$. L’intensità a grande distanza è il quadrato della trasformata di Fourier di una funzione costante sull’intervallo, e si annulla per la prima volta nella direzione

$$\sin\theta = \frac{\lambda}{a}.$$

Poiché la quantità di moto è $h/\lambda$, la sua componente trasversale in quella direzione è $h/a$, e il prodotto della larghezza della fenditura per la semilarghezza del massimo centrale è $h$. Olaf Nairz, Markus Arndt e Anton Zeilinger verificarono la relazione nel 2002 con molecole di fullerene composte di settanta atomi di carbonio, che uscivano da un forno a 900 kelvin e attraversavano una fenditura regolabile: restringendola, il fascio si allargava nella proporzione prevista.

```figura nome=fenditura
Le curve di intensità della radiazione diffratta, normalizzate ciascuna al proprio massimo, corrispondono a fenditure larghe 8, 4 e 2 lunghezze d’onda.
```

Per una fenditura con bordi netti lo scarto quadratico medio della quantità di moto è tuttavia infinito, perché la trasformata di una funzione con salti decresce troppo lentamente, e la (7) è soddisfatta senza fornire alcuna informazione utile. La semilarghezza del massimo centrale è una misura diversa della dispersione, più vicina a ciò che si osserva. La scelta della misura non è dunque indifferente, e ha suggerito forme alternative della relazione.

## Indeterminazione per i qubit {#qubit}

Per le matrici di Pauli il commutatore è $[X, Z] = -2iY$, e la (6) diventa $\Delta X\,\Delta Z \geq |\langle Y\rangle|$. Il secondo membro dipende ora dallo stato, e per gli stati con ampiezze reali è nullo. In $\ket{0}$, per esempio, $\Delta Z = 0$ e la disuguaglianza si riduce a un’ovvietà, sebbene il risultato di una misura di $X$ sia del tutto incerto.

Hans Maassen e Jos Uffink proposero nel 1988 una relazione priva di questo difetto, nella quale l’incertezza è misurata dall’entropia di Shannon dei risultati. Per due basi ortonormali $\ket{a_j}$ e $\ket{b_k}$ vale

$$H(A) + H(B) \geq -2\log_2 \max_{j,k} |\braket{a_j}{b_k}|.$$

Per le basi di $Z$ e di $X$ tutti i prodotti scalari hanno modulo $1/\sqrt{2}$, e il secondo membro è un bit, qualunque sia lo stato. Chi conosce con certezza il risultato in una base ignora dunque completamente quello nell’altra, ma si possono anche distribuire le due incertezze. Lo stato che forma con $\ket{0}$ e con $\ket{+}$ lo stesso angolo, 22,5°, dà nelle due basi il risultato più probabile con frequenza $\cos^2 22{,}5°$, circa 0,854, e la somma delle entropie è 1,20 bit.

```esempio vista=results
// Misura due copie dello stesso stato in due basi incompatibili.

// La prima copia sarà letta nella base ordinaria.
qubit a;
// La seconda sarà letta nella base degli stati + e −.
qubit b;
// Porta la prima copia a metà fra lo stato 0 e lo stato +.
ry(pi/4) a;
// Prepara la seconda copia nello stesso modo.
ry(pi/4) b;
// Trasforma la base degli stati + e − in quella ordinaria.
h b;
```
```uscita
00 0.7285533906
01 0.125
10 0.125
11 0.0214466094
```

Ciascuno dei due risultati è 0 con probabilità 0,854, e il primo valore della tabella ne è il quadrato. La dimostrazione della sicurezza della crittografia quantistica, nel modulo 7, si fonda su disuguaglianze di questo tipo, poiché a ogni informazione che un intruso ottiene in una base corrisponde un’incertezza nell’altra.

L’esperimento segue un pacchetto libero e permette di sceglierne la larghezza iniziale e la quantità di moto.

```esperimento nome=pacchetto
```

## Simulazione degli stati gaussiani e indeterminazione discreta {#classico}

Le osservazioni sulla funzione di Wigner hanno una conseguenza per il calcolo. Se tutti gli stati sono gaussiani e le hamiltoniane sono al più quadratiche nelle posizioni e nelle quantità di moto, un programma classico può estrarre i punti di una nuvola, spostarli secondo le leggi classiche e riprodurre la statistica di ogni misura dello stesso tipo. Stephen Bartlett e i suoi collaboratori dimostrarono nel 2002 che la simulazione è efficiente per qualunque numero di particelle. Si tratta dell’analogo, per le variabili continue, del teorema di Gottesman e Knill sui circuiti composti di porte H, S e CNOT. Un vantaggio di calcolo richiede quindi stati con funzione di Wigner negativa, e non può derivare dal solo allargamento dei pacchetti né dall’indeterminazione.

La disuguaglianza ha un corrispettivo discreto, utile nell’elaborazione dei segnali. David Donoho e Philip Stark dimostrarono nel 1989 che se una successione di $N$ numeri ha $N_f$ elementi diversi da zero, e la sua trasformata discreta ne ha $N_{\hat{f}}$, allora

$$N_f\,N_{\hat{f}} \geq N.$$

Un segnale con pochi valori diversi da zero ha perciò una trasformata estesa, e se una parte della trasformata va perduta è spesso possibile ricostruirla, perché due segnali con pochi valori differiscono per un segnale che ne ha ancora pochi. L’uguaglianza vale per le successioni periodiche uguali a zero tranne che in un punto per periodo. Di questo tipo sono gli stati che l’algoritmo di Shor produce, la cui trasformata è perciò concentrata in un numero di punti uguale al periodo.

## Problema: Localizzazione ottimale di un elettrone libero {#localizzazione}

Si vuole che un elettrone libero risulti localizzato nel modo migliore possibile un nanosecondo dopo la preparazione. Si determini la larghezza iniziale più conveniente e quella finale.

```svolgimento
Dalla (3) della lezione, il quadrato della larghezza al tempo $t$ è

$$\Delta x(t)^2 = \sigma^2 + \frac{\hbar^2t^2}{4m^2\sigma^2}.$$

È la somma di due termini positivi il cui prodotto, $\hbar^2t^2/4m^2$, non dipende da $\sigma$. La somma è minima quando i due termini sono uguali, cioè per

$$\sigma^2 = \frac{\hbar t}{2m}, \quad \Delta x(t)^2 = \frac{\hbar t}{m}.$$

Con $t = 10^{-9}$ secondi e la massa dell’elettrone, $\hbar/m = 1{,}158 \cdot 10^{-4}$ metri quadrati al secondo. Si ottiene $\sigma = 241$ nanometri e una larghezza finale di 340 nanometri.

Preparare un’onda più stretta peggiora il risultato. Con $\sigma = 1$ nanometro la larghezza dopo un nanosecondo sarebbe di 58 micrometri, centosettanta volte maggiore di quella ottima.

La quantità $\sqrt{\hbar t/m}$ limita la precisione con cui si può prevedere la posizione di un corpo libero conoscendone una misura precedente. Nei rivelatori di onde gravitazionali, dove si confrontano posizioni di specchi pesanti decine di chilogrammi, essa costituisce un limite di cui il progetto deve tenere conto.
```

## Problema: Stabilità dell’atomo e indeterminazione {#atomi}

Si dimostri che l’energia media di un oscillatore armonico non può essere inferiore a $\hbar\omega/2$. Si stimi poi il raggio dell’atomo di idrogeno, supponendo che un elettrone confinato entro la distanza $r$ dal nucleo abbia una quantità di moto dell’ordine di $\hbar/r$.

```svolgimento
Per l’oscillatore i valori medi di $P^2$ e di $X^2$ sono maggiori o uguali a $\Delta p^2$ e a $\Delta x^2$, dai quali differiscono per i quadrati delle medie. Quindi

$$\langle H\rangle \geq \frac{\Delta p^2}{2m} + \frac{m\omega^2\Delta x^2}{2} \geq \omega\,\Delta x\,\Delta p \geq \frac{\hbar\omega}{2}.$$

Il secondo passaggio usa la disuguaglianza $a^2 + b^2 \geq 2ab$, il terzo la relazione di indeterminazione. L’uguaglianza richiede che lo stato sia una gaussiana centrata nell’origine, con $\Delta x^2 = \hbar/2m\omega$. Il ragionamento è rigoroso, e la lezione 8 mostrerà che il valore minimo viene raggiunto.

Per l’atomo si dispone soltanto di una stima. L’energia di un elettrone alla distanza $r$ dal nucleo è, con l’ipotesi enunciata,

$$E(r) = \frac{\hbar^2}{2mr^2} - \frac{e^2}{4\pi\varepsilon_0r}.$$

Al diminuire di $r$ il secondo termine favorisce l’avvicinamento, e il primo, che cresce più rapidamente, lo impedisce. La derivata si annulla per

$$r = \frac{4\pi\varepsilon_0\hbar^2}{me^2} = 0{,}0529 \text{ nanometri}, \quad E = -\frac{\hbar^2}{2mr^2} = -13{,}6 \text{ elettronvolt}.$$

I due valori coincidono con il raggio di Bohr e con l’energia dello stato fondamentale, ma la coincidenza numerica dipende dall’avere scelto esattamente $\hbar/r$ come scarto della quantità di moto, e soltanto l’ordine di grandezza è significativo. Il contenuto fisico è invece indipendente dalla scelta: un elettrone classico potrebbe perdere energia senza limite avvicinandosi al nucleo, mentre qui l’energia possiede un minimo, e la materia ha una dimensione determinata da $\hbar$.
```

## Problema: Supporto di una successione e della sua trasformata discreta {#pochi}

Si dimostri la (10) usando la disuguaglianza di Cauchy, e si verifichi l’uguaglianza per la successione che vale 1 nei multipli di $r$ e 0 altrove, dove $r$ è un divisore di $N$.

```svolgimento
Sia $M$ il più grande dei moduli $|\hat{f}_y|$. Dalla definizione della trasformata, il modulo di una somma non supera la somma dei moduli:

$$M \leq \frac{1}{\sqrt{N}}\sum_x |f_x|.$$

La somma contiene $N_f$ termini diversi da zero. Scrivendola come prodotto scalare fra la lista dei moduli e una lista che vale 1 negli stessi posti, la disuguaglianza di Cauchy dà

$$\sum_x |f_x| \leq \sqrt{N_f}\,\Vert f\Vert.$$

La lunghezza di $f$ è uguale a quella della trasformata, che ha $N_{\hat{f}}$ termini non nulli, ciascuno con modulo al più $M$. Pertanto $\Vert f\Vert = \Vert\hat{f}\Vert \leq \sqrt{N_{\hat{f}}}\,M$. Riunendo le tre disuguaglianze,

$$M \leq \sqrt{\frac{N_f\,N_{\hat{f}}}{N}}\;M,$$

e poiché $M$ è positivo per una successione non nulla, $N_f\,N_{\hat{f}} \geq N$.

La successione che vale 1 nei multipli di $r$ ha $N/r$ elementi diversi da zero. La coordinata $\hat{f}_y$ è proporzionale alla somma di $e^{-2\pi i ryj/N}$ per $j$ da 0 a $N/r - 1$, cioè alla somma delle potenze di una radice dell’unità di ordine $N/r$. Essa è nulla a meno che $y$ sia un multiplo di $N/r$, e i multipli di $N/r$ minori di $N$ sono $r$. Il prodotto è $(N/r) \cdot r = N$.

Il numero dei massimi della trasformata è dunque uguale al periodo, e la loro distanza è $N/r$. Traslando la successione i moduli non cambiano, come ha mostrato la lezione 4 di Algebra. La lettura di uno qualunque dei massimi fornisce un multiplo di $N/r$, da cui si risale a $r$.
```
