---
titolo: Gradino e barriera
obiettivo: Calcolare la riflessione e la trasmissione di una particella che incontra un salto di potenziale, e ricavare la legge esponenziale dell’effetto tunnel.
simbolo: bivio
fonti: H. Geiger, J. M. Nuttall, The Ranges of the α Particles from Various Radioactive Substances and a Relation between Range and Period of Transformation, 1911 | F. Hund, Zur Deutung der Molekelspektren, 1927 | L. Nordheim, Zur Theorie der thermischen Emission und der Reflexion von Elektronen an Metallen, 1928 | R. H. Fowler, L. Nordheim, Electron Emission in Intense Electric Fields, 1928 | G. Gamow, Zur Quantentheorie des Atomkernes, 1928 | R. W. Gurney, E. U. Condon, Quantum Mechanics and Radioactive Disintegration, 1929 | D. Kahng, S. M. Sze, A Floating Gate and Its Application to Memory Devices, 1967 | G. Binnig, H. Rohrer, C. Gerber, E. Weibel, Tunneling through a Controllable Vacuum Gap, 1982 | T. Kadowaki, H. Nishimori, Quantum Annealing in the Transverse Ising Model, 1998 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | S. V. Isakov e altri, Understanding Quantum Tunneling through Quantum Monte Carlo Simulations, 2016 | L. D. Landau, E. M. Lifshitz, Quantum Mechanics, §25 | Halliday, Resnick, Walker, §§38.8, 38.9
---
Nel 1911 Hans Geiger e John Nuttall misero in relazione il tempo di dimezzamento delle sostanze radioattive con la distanza percorsa nell’aria dalle particelle α emesse. A energie delle particelle α comprese fra 4 e 9 megaelettronvolt corrispondono tempi di dimezzamento che, al crescere dell’energia, possono diminuire da miliardi di anni a una frazione di microsecondo. L’interpretazione della legge empirica presentava una difficoltà già a livello del singolo decadimento, poiché l’energia della particella risultava inferiore a quella necessaria per superare la barriera di potenziale che la separa dall’esterno del nucleo.

La spiegazione giunse nel 1928, da George Gamow e, indipendentemente, da Ronald Gurney ed Edward Condon. Essi applicarono l’equazione di Schrödinger a una particella racchiusa da una barriera, e trovarono che l’onda prosegue anche dove la particella classica non può arrivare. Friedrich Hund aveva già incontrato il fenomeno l’anno prima studiando le molecole, e Lothar Nordheim aveva calcolato la riflessione degli elettroni sulla superficie di un metallo. La lezione procede nello stesso ordine: dapprima un solo salto del potenziale, poi una barriera, infine le conseguenze che se ne traggono per i dispositivi e per il calcolo.

## Il gradino {#gradino}

Il potenziale sia nullo per $x < 0$ e uguale a $V_0$ per $x > 0$, e una particella di energia $E$ maggiore di $V_0$ provenga da sinistra. Dove il potenziale è costante gli stati stazionari sono sovrapposizioni di onde, con numeri d’onda

$$k_1 = \frac{\sqrt{2mE}}{\hbar}, \quad k_2 = \frac{\sqrt{2m(E - V_0)}}{\hbar}.$$

A sinistra vi sono l’onda incidente, alla quale si può assegnare ampiezza 1, e un’onda riflessa; a destra soltanto un’onda che si allontana:

$$\varphi(x) = e^{ik_1x} + r\,e^{-ik_1x} \text{ per } x < 0, \quad \varphi(x) = t\,e^{ik_2x} \text{ per } x > 0.$$

Le condizioni per $x = 0$ si leggono nell’equazione stessa. Poiché $V$ è finito, la derivata seconda di $\varphi$ è finita, sicché $\varphi$ e la sua derivata prima sono continue. Ne risultano le equazioni $1 + r = t$ e $k_1(1 - r) = k_2t$, già scritte nella lezione 2 per il nodo che congiunge due corde, con la stessa soluzione:

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

Le probabilità si ricavano dalla corrente della lezione 4, che in uno stato stazionario è la stessa in ogni punto. La corrente incidente è $\hbar k_1/m$, quella trasmessa $\hbar k_2|t|^2/m$, e i loro rapporti danno la **riflessione** $R$ e la **trasmissione** $T$:

$$R = \left(\frac{k_1 - k_2}{k_1 + k_2}\right)^2, \quad T = \frac{4k_1k_2}{(k_1 + k_2)^2}, \quad R + T = 1.$$

Il quadrato di $t$ da solo non è una probabilità, e può superare 1: al di là del gradino la particella è più lenta, vi si trattiene più a lungo, e la densità aumenta in proporzione.

Mentre una particella classica con energia sufficiente passerebbe sempre, una parte dell’onda torna indietro, il 2,9% se l’energia è doppia del gradino, e lo stesso accade quando il gradino è in discesa: se l’energia cinetica diventa nove volte maggiore, $k_2 = 3k_1$ e la riflessione è del 25%. La (4) presenta anche una difficoltà, perché dipende soltanto dal rapporto fra $E$ e $V_0$; la costante $\hbar$ si semplifica, e il limite classico sembra perduto.

La causa è l’ipotesi di un salto istantaneo, che è più ripido di qualunque lunghezza d’onda. Se il potenziale sale gradualmente, secondo la legge $V(x) = V_0/(1 + e^{-x/a})$, l’equazione si risolve ancora in modo esatto, con un calcolo che si trova nel trattato di Landau e Lifshitz, e la riflessione diventa

$$R = \left(\frac{\sinh \pi(k_1 - k_2)a}{\sinh \pi(k_1 + k_2)a}\right)^2.$$

Per $a$ molto piccolo si ritrova la (4), mentre per $a$ grande rispetto alla lunghezza d’onda $R$ decresce come $e^{-4\pi k_2a}$. Con un elettrone di 1,2 elettronvolt e un gradino di 1 elettronvolt la riflessione passa dal 17,7% del salto netto al 4,4% per $a = 0{,}1$ nanometri e allo 0,3% per $a = 0{,}2$. Una sfera che incontri un pendio percorre un numero enorme di lunghezze d’onda, e la riflessione scompare. È lo stesso criterio che nella lezione 3 separava l’ottica dei raggi da quella delle onde.

## Penetrazione nella regione classicamente proibita {#totale}

Se $E$ è minore di $V_0$ la seconda delle (1) dà un numero immaginario, $k_2 = i\kappa$, e le formule restano valide con

$$\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \quad r = \frac{k_1 - i\kappa}{k_1 + i\kappa}, \quad \varphi(x) = t\,e^{-\kappa x} \text{ per } x > 0.$$

Il numeratore e il denominatore di $r$ sono coniugati, $|r| = 1$, e la particella viene sempre riflessa, come vuole la meccanica classica. La funzione d’onda penetra tuttavia nella regione vietata per una distanza dell’ordine di $1/\kappa$, e la corrente vi è nulla, perché a meno di un fattore costante la funzione è reale. Per un elettrone al quale manchi un elettronvolt $1/\kappa$ vale circa 0,2 nanometri. Finché il gradino è illimitato questa coda non ha effetti sulla riflessione; ne avrà se la regione vietata termina.

```figura nome=gradino
Per un elettrone di energia pari a 1 elettronvolt incidente da sinistra, la densità di probabilità è calcolata per quattro altezze del gradino di potenziale raffigurato in grigio.
```

## La barriera {#barriera}

Sia ora $V = V_0$ soltanto fra $0$ e $b$, e nullo altrove. Per ottenere un procedimento che valga per qualunque successione di tratti con potenziale costante si osservi che in ciascuno di essi l’equazione è lineare e del secondo ordine, e che la coppia formata da $\varphi$ e $\varphi'$ all’inizio determina quella alla fine. Per un tratto di lunghezza $b$ in cui $E < V_0$ si trova

$$\pmatrix{\varphi(b) \\ \varphi'(b)} = M\pmatrix{\varphi(0) \\ \varphi'(0)}, \quad M = \pmatrix{\cosh\kappa b & \frac{1}{\kappa}\sinh\kappa b \\ \kappa\sinh\kappa b & \cosh\kappa b}.$$

È la **matrice di trasferimento**. Quando $E > V_0$ le funzioni iperboliche sono sostituite da quelle circolari, e per più tratti consecutivi si moltiplicano le rispettive matrici. Il determinante è 1 in ogni caso, il che equivale alla conservazione della corrente.

A sinistra della barriera la coppia è $1 + r$ e $ik(1 - r)$, a destra $t$ e $ikt$, se con $t$ si indica l’ampiezza trasmessa nel punto $b$. Invertendo $M$ e sommando le due equazioni, dopo aver diviso la seconda per $ik$, si elimina $r$; il quadrato del modulo di $t$ è la trasmissione, poiché il numero d’onda è lo stesso dalle due parti:

$$T = \left[1 + \frac{V_0^2\,\sinh^2\kappa b}{4E(V_0 - E)}\right]^{-1}.$$

La probabilità è positiva per ogni spessore, sicché una particella con energia insufficiente a superare la barriera può trovarsi dall’altra parte, con la stessa energia di prima, fenomeno che ha ricevuto il nome di **effetto tunnel**. Quando $\kappa b$ è grande il seno iperbolico è uguale alla metà di $e^{\kappa b}$, e

$$T \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa b}.$$

| Spessore | Trasmissione, dalla (8) | Trasmissione, dalla (9) |
|---|---|---|
| 0,25 nm | 0,483 | 0,654 |
| 0,5 nm | 0,101 | 0,107 |
| 1 nm | 0,00285 | 0,00285 |
| 2 nm | 0,0000020 | 0,0000020 |

I valori riguardano un elettrone di mezzo elettronvolt davanti a una barriera di un elettronvolt. La massa compare nell’esponente sotto radice, e un protone nelle stesse condizioni attraverserebbe la barriera di un nanometro con probabilità dell’ordine di $10^{-134}$. Alle distanze e alle energie degli atomi l’effetto, che appartiene a ogni particella, è quindi rilevante soprattutto per gli elettroni; nei nuclei le energie sono milioni di volte maggiori e gli spessori decine di migliaia di volte minori, e anche una particella α può uscirne.

```figura nome=urto
La soluzione dell’equazione di Schrödinger descrive l’evoluzione della densità di probabilità di un pacchetto di energia media pari a mezzo elettronvolt in presenza di una barriera alta un elettronvolt e spessa un quarto di nanometro.
```

Al di sopra della barriera la trasmissione è di solito minore di 1, come per il gradino. Diventa completa quando lo spessore contiene un numero intero di mezze lunghezze d’onda, perché le onde riflesse dalle due facce si annullano: per la barriera di un nanometro la prima volta a 1,38 elettronvolt.

## Barriere di forma qualsiasi {#forma}

Una barriera di altezza variabile si può suddividere in tratti sottili, in ognuno dei quali il fattore dominante è l’esponenziale; gli esponenti si sommano, e

$$T \approx \exp\left(-2\int_{x_1}^{x_2} \frac{\sqrt{2m(V(x) - E)}}{\hbar}\,dx\right),$$

dove $x_1$ e $x_2$ delimitano la regione vietata. Il fattore che precede l’esponenziale viene trascurato, e la formula è attendibile quando l’esponente è grande. Con essa Gamow ricavò la legge di Geiger e Nuttall, secondo il calcolo svolto nel secondo esercizio.

La dipendenza esponenziale della corrente dalla distanza permette di misurare variazioni di altezza inferiori al diametro di un atomo. Fra una punta metallica e una superficie, separate da un vuoto sottile, gli elettroni passano per effetto tunnel, e la barriera è l’energia necessaria a estrarli dal metallo, fra 4 e 5 elettronvolt. Con 4,5 elettronvolt $\kappa$ vale 10,9 nm⁻¹, e ogni decimo di nanometro, meno del diametro di un atomo, divide la corrente per 8,8. Gerd Binnig, Heinrich Rohrer, Christoph Gerber ed Edmund Weibel osservarono la dipendenza esponenziale nel 1981, regolando la distanza con una precisione di due centesimi di nanometro, e su di essa costruirono il microscopio a effetto tunnel.

```figura nome=punta
Al passaggio della punta sopra una fila di atomi, l’altezza delle barre varia in proporzione alla corrente calcolata per una barriera di 4,5 elettronvolt.
```

## La barriera come operatore di diffusione {#porta}

La barriera agisce su due stati, la particella a sinistra e quella a destra. Se è simmetrica, un urto trasforma le ampiezze delle due onde in arrivo in quelle delle due onde in uscita secondo la matrice

$$S = \pmatrix{r & t \\ t & r}, \quad |r|^2 + |t|^2 = 1, \quad r^*t + t^*r = 0.$$

Le due condizioni esprimono l’unitarietà, e la seconda impone che il rapporto fra $t$ e $r$ sia immaginario, e quindi, a meno di una fase comune e del verso della rotazione,

$$S = \pmatrix{\cos\frac{\theta}{2} & -i\sin\frac{\theta}{2} \\ -i\sin\frac{\theta}{2} & \cos\frac{\theta}{2}}, \quad T = \sin^2\frac{\theta}{2}.$$

È la porta `rx` del laboratorio. Si supponga che due pareti simmetriche rimandino l’elettrone contro la barriera, e che questa trasmetta un quarto delle volte, cioè $\theta = \pi/3$. Il programma calcola la probabilità di trovarlo a destra dopo due urti.

```esempio vista=spheres
// Fa urtare due volte un elettrone contro una barriera che lo trasmette una volta su quattro.

// Lo stato 0 indica il lato sinistro, lo stato 1 il lato destro.
qubit lato;
// Descrive il primo urto.
rx(pi/3) lato;
// Descrive il secondo, dopo che l’elettrone è stato rimandato indietro.
rx(pi/3) lato;
```
```uscita
0 1/4
1 3/4
```

Per una pallina che a ogni urto passasse a caso con probabilità $1/4$ il risultato sarebbe $2 \cdot \frac{1}{4} \cdot \frac{3}{4} = 3/8$. Le due storie che conducono a destra, passare al primo urto oppure al secondo, hanno la stessa ampiezza, e sommandosi raddoppiano. Dopo $n$ urti la probabilità è $\sin^2(n\theta/2)$. Con una trasmissione piccola essa cresce come $n^2T$, mentre quella classica cresce come $nT$, e la particella passa interamente dall’altra parte in un numero di urti proporzionale a $1/\sqrt{T}$. La doppia buca della lezione 7 è questo sistema, e il tempo di passaggio vi conterrà $e^{\kappa b}$ e non il suo quadrato.

L’esperimento calcola lo stato stazionario per una o due barriere, con la matrice di trasferimento.

```esperimento nome=barriera
```

## Calcolo numerico della trasmissione con matrici di trasferimento {#classico}

La trasmissione attraverso $N$ tratti richiede il prodotto di $N$ matrici di ordine 2, e un programma la calcola in un tempo proporzionale a $N$. In una dimensione, e per una particella, il tunnel è quindi un fenomeno che un calcolatore classico simula senza difficoltà.

Esso è stato proposto anche come procedimento di calcolo. Molti problemi consistono nel cercare il minimo di una funzione di $n$ bit, che si può immaginare come un’energia potenziale con numerose valli. L’algoritmo classico detto ricottura simulata supera una barriera di altezza $V_0$ con probabilità $e^{-V_0/k\Theta}$, dove $\Theta$ è una temperatura fittizia che diminuisce lentamente. Tadashi Kadowaki e Hidetoshi Nishimori studiarono nel 1998 un procedimento nel quale il passaggio avviene per effetto tunnel, la **ricottura quantistica**. Poiché l’esponente della (9) contiene la radice dell’altezza e lo spessore, il metodo è favorito dalle barriere alte e sottili, e sfavorito da quelle basse e larghe.

Ciò non implica che la ricottura quantistica sia superiore a tutti gli algoritmi classici. Sergei Isakov e i suoi collaboratori confrontarono nel 2016 il tempo di attraversamento con quello impiegato da una simulazione classica di tipo Monte Carlo, che segue le storie possibili del sistema. Nel caso esaminato i due tempi crescono allo stesso modo con le dimensioni del problema. L’effetto tunnel non basta perciò a stabilire una superiorità, che per questa classe di macchine resta da dimostrare caso per caso.

## Problema: Una barriera simmetrica {#simmetrica}

Si dimostri che le condizioni della (11) equivalgono all’unitarietà di $S$, e si verifichi con la matrice di trasferimento che per la barriera della lezione il rapporto $r/t$ è immaginario. Si calcoli poi dopo quanti urti la particella ha maggiore probabilità di trovarsi dall’altra parte, se $T = 0{,}00285$.

```svolgimento
Le righe della matrice $S$ sono i vettori $(r, t)$ e $(t, r)$. La matrice è unitaria se ciascuna ha lunghezza 1 e se le due sono ortogonali, cioè se $|r|^2 + |t|^2 = 1$ e $r^*t + t^*r = 0$. Il primo membro della seconda condizione è la somma di $r^*t$ e del suo coniugato, vale a dire il doppio della parte reale di $r^*t$. Esso si annulla quando $r^*t$ è immaginario, e tale è allora anche il rapporto $r/t$, uguale a $rt^*/|t|^2$.

Per la barriera si scrivano $C$ e $S_h$ per il coseno e il seno iperbolico di $\kappa b$. L’inversa di $M$ si ottiene cambiando segno ai due elementi fuori dalla diagonale, perché il determinante è 1. Applicandola alla coppia di destra,

$$1 + r = t\left(C - \frac{ik}{\kappa}S_h\right), \quad 1 - r = t\left(C + \frac{i\kappa}{k}S_h\right).$$

Sommando e sottraendo,

$$\frac{1}{t} = C + \frac{i}{2}\left(\frac{\kappa}{k} - \frac{k}{\kappa}\right)S_h, \quad \frac{r}{t} = -\frac{i}{2}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)S_h.$$

Il secondo rapporto è immaginario, come richiesto, e il suo modulo quadrato è $R/T$; poiché $1/T = 1 + R/T$ si ritrova la (8) della lezione, con

$$\frac{1}{4}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)^2 = \frac{(\kappa^2 + k^2)^2}{4k^2\kappa^2} = \frac{V_0^2}{4E(V_0 - E)}.$$

Con $T = 0{,}00285$ si ha $\theta/2 = \text{arcsin}\sqrt{T} = 0{,}0534$ radianti. La probabilità $\sin^2(n\theta/2)$ è massima quando $n\theta/2$ è vicino a $\pi/2$, cioè per $n = 29$, e vale più di 0,999. Con le probabilità classiche, dopo 29 urti la pallina sarebbe a destra con probabilità $(1 - (1 - 2T)^{29})/2$, circa 0,076.

La coppia $1/\sqrt{T}$ e $1/T$ si presenterà di nuovo nel modulo 6, dove l’algoritmo di Grover aumenta un’ampiezza piccola con rotazioni successive dello stesso angolo, e ottiene per la medesima ragione lo stesso risparmio.
```

## Problema: Decadimento alfa per effetto tunnel {#alfa}

Fuori dal nucleo l’energia potenziale di una particella α è $V(x) = 2Ze^2/4\pi\varepsilon_0x$, dove $Z$ è il numero di protoni del nucleo residuo. Si calcoli l’esponente della (10) per il polonio 212 e per il torio 232, e si confrontino i tempi di dimezzamento con quelli misurati, $2{,}9 \cdot 10^{-7}$ e $4{,}4 \cdot 10^{17}$ secondi.

```svolgimento
La regione vietata comincia sulla superficie del nucleo, a distanza $x_1$ dal centro, e termina nel punto $x_2$ in cui $V(x_2) = E$. Poiché $V(x) = Ex_2/x$, l’integrale è

$$\int_{x_1}^{x_2}\sqrt{\frac{x_2}{x} - 1}\;dx = x_2\left(u_1 - \sin u_1\cos u_1\right), \quad \cos^2 u_1 = \frac{x_1}{x_2},$$

come si trova con la sostituzione $x = x_2\cos^2 u$, che trasforma la radice in $\tan u$ e il differenziale in $2x_2\sin u\cos u\,du$. L’esponente vale quindi

$$2G = \frac{2x_2\sqrt{2mE}}{\hbar}\left(u_1 - \sin u_1\cos u_1\right).$$

Per il raggio si usa la stima $x_1 = 1{,}2\,(A^{1/3} + 4^{1/3})$ femtometri, con $A$ uguale al numero di massa del nucleo residuo, e $m$ è la massa ridotta. Le energie sono 8,95 megaelettronvolt per il polonio e 4,08 per il torio.

| Nucleo | $x_1$ | $x_2$ | $2G$ | $e^{-2G}$ |
|---|---|---|---|---|
| Polonio 212 | 9,0 fm | 26,4 fm | 32,3 | $9 \cdot 10^{-15}$ |
| Torio 232 | 9,2 fm | 62,1 fm | 89,1 | $2 \cdot 10^{-39}$ |

La particella percorre il nucleo in un tempo $2x_1/v$, con $v = \sqrt{2E/m}$, e urta la superficie circa $10^{21}$ volte al secondo. Moltiplicando la frequenza per $e^{-2G}$ si ha la probabilità di uscita nell’unità di tempo, e dividendo $\ln 2$ per questa il tempo di dimezzamento: $6 \cdot 10^{-8}$ secondi per il polonio e $5 \cdot 10^{17}$ per il torio.

Il calcolo riproduce una differenza di ventiquattro ordini di grandezza partendo da energie che stanno fra loro come 2,2 a 1. L’accordo dei singoli valori non va sopravvalutato, perché l’esponenziale amplifica ogni incertezza: portando la costante del raggio da 1,2 a 1,3 femtometri i due tempi diminuiscono di un fattore compreso fra 10 e 25. La fiducia nel modello proviene dalla dipendenza dall’energia, che per $x_1$ molto minore di $x_2$ è $2G \approx \pi x_2\sqrt{2mE}/\hbar$, proporzionale a $Z/\sqrt{E}$. È la forma moderna della legge di Geiger e Nuttall.
```

## Problema: L’effetto tunnel nelle memorie a stato solido {#memoria}

Nelle memorie a stato solido un bit è rappresentato dagli elettroni contenuti in una piccola zona di conduttore circondata da un isolante. Si consideri uno strato di 8 nanometri con una barriera di 3,1 elettronvolt. Si calcoli la probabilità che un elettrone lo attraversi quando non è applicata alcuna tensione, e quando una tensione di 9,6 volt inclina la barriera. Per semplicità si usi la massa dell’elettrone libero.

```svolgimento
Senza tensione la barriera è rettangolare. Con $\kappa_0 = 5{,}123 \cdot \sqrt{3{,}1} = 9{,}02$ nm⁻¹ l’esponente è $2 \cdot 9{,}02 \cdot 8 = 144$, e l’esponenziale vale circa $10^{-63}$.

La tensione produce una forza costante $f$, di 1,2 elettronvolt per nanometro, e l’energia potenziale nell’isolante diventa $V_0 - fx$, misurata dall’energia dell’elettrone. La regione vietata termina per $x = V_0/f$, uguale a 2,6 nanometri, e ha forma triangolare. Dalla (10)

$$2\int_0^{V_0/f} \frac{\sqrt{2m(V_0 - fx)}}{\hbar}\,dx = \frac{4}{3}\,\frac{\kappa_0V_0}{f}.$$

L’esponente è $\frac{4}{3} \cdot 9{,}02 \cdot 3{,}1/1{,}2 = 31$, e l’esponenziale circa $3 \cdot 10^{-14}$. La tensione ha moltiplicato la probabilità per $10^{49}$.

Se ogni elettrone urtasse la parete $10^{15}$ volte al secondo, l’attesa media sarebbe di qualche centesimo di secondo nel secondo caso e di $10^{48}$ secondi nel primo. Una differenza di tensione che un circuito fornisce facilmente separa così la scrittura dalla conservazione. La relazione fra corrente e campo elettrico fu trovata da Ralph Fowler e Lothar Nordheim nel 1928, studiando gli elettroni estratti dai metalli, e Dawon Kahng e Simon Sze descrissero nel 1967 la prima memoria fondata su questo principio.

I valori ottenuti hanno carattere indicativo, perché nell’isolante l’elettrone si comporta come se avesse una massa minore, il che aumenta le probabilità, e nella pratica la durata dei dati è limitata dai difetti del materiale, che offrono passaggi intermedi. Resta vero che un dispositivo impiegato per conservare informazione classica dipende, a ogni scrittura, da un fenomeno privo di spiegazione classica.
```
