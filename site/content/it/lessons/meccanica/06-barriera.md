---
titolo: Gradino di potenziale ed effetto tunnel
obiettivo: Ricavare i coefficienti di riflessione e di trasmissione dalle condizioni di raccordo e stabilire come la probabilità di attraversare una barriera dipenda dalla sua altezza e dal suo spessore.
simbolo: bivio
fonti: H. Geiger, J. M. Nuttall, The Ranges of the α Particles from Various Radioactive Substances and a Relation between Range and Period of Transformation, 1911 | F. Hund, Zur Deutung der Molekelspektren, 1927 | L. Nordheim, Zur Theorie der thermischen Emission und der Reflexion von Elektronen an Metallen, 1928 | R. H. Fowler, L. Nordheim, Electron Emission in Intense Electric Fields, 1928 | G. Gamow, Zur Quantentheorie des Atomkernes, 1928 | R. W. Gurney, E. U. Condon, Quantum Mechanics and Radioactive Disintegration, 1929 | D. Kahng, S. M. Sze, A Floating Gate and Its Application to Memory Devices, 1967 | G. Binnig, H. Rohrer, C. Gerber, E. Weibel, Tunneling through a Controllable Vacuum Gap, 1982 | T. Kadowaki, H. Nishimori, Quantum Annealing in the Transverse Ising Model, 1998 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | S. V. Isakov e altri, Understanding Quantum Tunneling through Quantum Monte Carlo Simulations, 2016 | L. D. Landau, E. M. Lifshitz, Quantum Mechanics, §25 | Halliday, Resnick, Walker, §§38.8, 38.9
---
Il tempo di dimezzamento del torio 232 è di circa quattordici miliardi di anni, quello del polonio 212 di una frazione di microsecondo. L’energia liberata nel secondo decadimento α è poco più del doppio di quella liberata nel primo. Già nel 1911 Hans Geiger e John Nuttall avevano messo in relazione la costante di decadimento di una sostanza radioattiva con il percorso delle particelle α nell’aria, dal quale si poteva risalire alla loro energia.

Per spiegare questa dipendenza occorreva capire come potesse uscire dal nucleo una particella di energia inferiore al massimo della barriera di potenziale. Nel 1928 George Gamow e, indipendentemente, Ronald Gurney ed Edward Condon mostrarono che l’equazione di Schrödinger ammette un’onda uscente anche in queste condizioni.

Per stabilire se oltre l’ostacolo possa fluire una corrente di probabilità, occorre precisare fin dove si estenda la regione classicamente proibita. Si confronteranno perciò un gradino di potenziale che si estende indefinitamente verso destra e una barriera della stessa altezza oltre la quale il potenziale torna al valore iniziale.

## Riflessione e trasmissione al gradino di potenziale {#gradino}

Una particella di massa costante proviene da sinistra e incontra un gradino di potenziale nell’origine. Se il potenziale è nullo per $x < 0$ e vale $V_0$ per $x > 0$, a un’energia $E$ superiore a $V_0$ corrispondono nelle due regioni i numeri d’onda

$$k_1 = \frac{\sqrt{2mE}}{\hbar}, \quad k_2 = \frac{\sqrt{2m(E - V_0)}}{\hbar}.$$

A sinistra si sovrappongono l’onda incidente, alla quale si assegna ampiezza unitaria, e l’onda riflessa. Poiché da destra non incide alcuna onda, oltre il gradino rimane soltanto l’onda trasmessa. Omettendo il fattore temporale comune si ha

$$\varphi(x) = e^{ik_1x} + r\,e^{-ik_1x} \text{ per } x < 0, \quad \varphi(x) = t\,e^{ik_2x} \text{ per } x > 0.$$

Si integri l’equazione di Schrödinger su un intervallo centrato in $x = 0$. L’integrale della derivata seconda è la differenza fra i valori della derivata prima agli estremi. Poiché $V$ è limitato, l’integrale del prodotto della funzione d’onda per la differenza fra potenziale ed energia tende a zero al restringersi dell’intervallo. La derivata prima di $\varphi$ ha dunque lo stesso limite da entrambi i lati. Anche $\varphi$ è continua, poiché un suo salto introdurrebbe nella derivata seconda una singolarità assente negli altri termini dell’equazione.

Le condizioni di raccordo $1 + r = t$ e $k_1(1 - r) = k_2t$ coincidono con quelle ricavate nel primo problema della lezione M.2 per la giunzione fra due corde tese. Risolvendo il sistema si ottiene

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

Dalla formula per la corrente della lezione M.4 si ricavano la corrente incidente $\hbar k_1/m$ e quella trasmessa $\hbar k_2|t|^2/m$. Rapportando alla corrente incidente i moduli delle correnti riflessa e trasmessa si ottengono rispettivamente il **coefficiente di riflessione** $R$ e il **coefficiente di trasmissione** $T$,

$$R = \left(\frac{k_1 - k_2}{k_1 + k_2}\right)^2, \quad T = \frac{4k_1k_2}{(k_1 + k_2)^2}, \quad R + T = 1.$$

Il quadrato del modulo di $t$ dà il rapporto fra la densità trasmessa e quella incidente. Per passare al rapporto fra le correnti occorre moltiplicarlo per il rapporto delle velocità, poiché ciascuna onda piana trasporta una corrente pari al prodotto della densità per la velocità. Sul gradino in salita la particella rallenta e la densità trasmessa può così superare quella incidente anche se una parte del flusso viene riflessa.

Quando l’energia è doppia dell’altezza del gradino, la frazione riflessa è circa il 2,9%. Per un gradino in discesa che moltiplica per nove l’energia cinetica, si ha $k_2 = 3k_1$ e un quarto del flusso incidente torna verso sinistra. Un’applicazione della (4), studiata da Lothar Nordheim nel 1928, riguarda la riflessione alla superficie di un metallo per elettroni di energia sufficiente a uscirne.

La (4) dipende soltanto dal rapporto fra $E$ e $V_0$. Poiché $\hbar$ si semplifica nel rapporto dei numeri d’onda, per un salto brusco la riflessione persiste anche nel limite di lunghezze d’onda arbitrariamente piccole.

Per un gradino a profilo continuo occorre confrontare le lunghezze d’onda con la distanza su cui varia il potenziale. Per il profilo $V(x) = V_0/(1 + e^{-x/a})$ la soluzione esatta, ricavata nel trattato di Landau e Lifshitz, dà

$$R = \left(\frac{\sinh \pi(k_1 - k_2)a}{\sinh \pi(k_1 + k_2)a}\right)^2.$$

Al tendere di $a$ a zero si ritrova la (4), mentre per $a$ grande rispetto a entrambe le lunghezze d’onda il coefficiente $R$ decresce come $e^{-4\pi k_2a}$. Per un elettrone di 1,2 elettronvolt e un gradino alto un elettronvolt, la frazione riflessa scende dal 17,7% del salto brusco al 4,4% per $a = 0{,}1$ nanometri e allo 0,3% per $a = 0{,}2$ nanometri. Come nel passaggio dall’ottica ondulatoria all’ottica geometrica della lezione M.3, è il rapporto fra le due scale di lunghezza a determinare la validità della descrizione classica.

## Riflessione totale e penetrazione dell’onda nel gradino {#totale}

Quando l’energia $E$ è positiva e inferiore a $V_0$, il secondo numero d’onda della (1) diventa immaginario, $k_2 = i\kappa$. A destra del gradino le due soluzioni indipendenti sono esponenziali reali. Escludendo quella che diverge all’infinito e imponendo le stesse condizioni di raccordo nell’origine, si ottiene

$$\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \quad r = \frac{k_1 - i\kappa}{k_1 + i\kappa}, \quad \varphi(x) = t\,e^{-\kappa x} \text{ per } x > 0.$$

Poiché il numeratore e il denominatore di $r$ sono complessi coniugati, $|r| = 1$ e la riflessione è totale. A destra del gradino la densità è diversa da zero, mentre la corrente si annulla perché la funzione d’onda è reale a meno di un fattore costante.

Sulla lunghezza di penetrazione $1/\kappa$ il modulo dell’onda scende a circa il 37% del valore al bordo, mentre alla densità, che ne è il quadrato, basta metà della distanza per ridursi nella stessa proporzione. Se l’altezza del gradino supera di un elettronvolt l’energia di un elettrone, $1/\kappa$ vale circa 0,2 nanometri.

```figura nome=gradino
La linea tratteggiata indica l’energia dell’elettrone, fissata a un elettronvolt. Al crescere dell’altezza del gradino grigio da 0 a 0,5 e a 0,9 elettronvolt si accentuano le oscillazioni della densità in blu a sinistra dell’origine. A 1,25 elettronvolt compaiono nodi a sinistra e una coda esponenziale a destra.
```

## Matrice di trasferimento ed effetto tunnel nella barriera rettangolare {#barriera}

Si ponga ora $V = V_0$ fra $0$ e $b$ e si assuma nullo il potenziale altrove. Per energie inferiori all’altezza della barriera, anche la soluzione esponenziale crescente resta finita in tutto l’intervallo. Occorrono in generale entrambe le soluzioni per raccordare l’onda alle due facce della barriera.

Per ciascun esponenziale preso separatamente la corrente è nulla. Per calcolarla nella sovrapposizione si moltiplichi la funzione d’onda coniugata per la derivata della funzione d’onda, come in M.4. I termini misti possono dare un contributo immaginario anche se i due esponenziali sono reali. A parità dei moduli dei coefficienti, la corrente dipende dunque dalla loro fase relativa.

Poiché l’equazione è del secondo ordine, i valori di $\varphi$ e di $\varphi'$ all’ingresso determinano entrambi i valori all’uscita. Per uno spessore $b$ e un’energia $E < V_0$, esprimendo la soluzione mediante il coseno e il seno iperbolici si ricava

$$\pmatrix{\varphi(b) \\ \varphi'(b)} = M\pmatrix{\varphi(0) \\ \varphi'(0)}, \quad M = \pmatrix{\cosh\kappa b & \frac{1}{\kappa}\sinh\kappa b \\ \kappa\sinh\kappa b & \cosh\kappa b}.$$

La **matrice di trasferimento** della (7) collega i dati ai due estremi della barriera. Per $E > V_0$ la soluzione interna è oscillante e si esprime mediante il coseno e il seno ordinari. Alla soglia, quando l’energia coincide con l’altezza della barriera, la derivata seconda si annulla e la funzione è lineare. Nei tre casi la matrice è reale e ha determinante uno, proprietà che garantiscono la conservazione della corrente.

Sia k il numero d’onda comune alle due regioni esterne. La funzione e la sua derivata valgono $1 + r$ e $ik(1 - r)$ sulla faccia sinistra, $t$ e $ikt$ sulla faccia destra, dove $t$ indica l’ampiezza trasmessa nel punto $b$.

Si applichi l’inversa di $M$ ai dati sulla faccia destra e si divida la seconda equazione per $ik$. Sommando le due equazioni si elimina $r$ e si determina il coefficiente dell’onda trasmessa. Poiché nelle due regioni esterne le velocità coincidono, il quadrato del modulo di $t$ dà direttamente il coefficiente di trasmissione,

$$T = \left[1 + \frac{V_0^2\,\sinh^2\kappa b}{4E(V_0 - E)}\right]^{-1}.$$

La (8) assegna una probabilità positiva di trasmissione per ogni spessore finito della barriera. Il passaggio nella regione di destra, a energia invariata e inferiore all’altezza della barriera, prende il nome di **effetto tunnel**. Quando $\kappa b$ è molto maggiore di uno, il seno iperbolico si può approssimare con la metà di $e^{\kappa b}$ e la (8) si riduce a

$$T \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa b}.$$

| Spessore della barriera | Trasmissione esatta (8) | Approssimazione (9) |
|---|---|---|
| 0,25 nm | 0,483 | 0,654 |
| 0,5 nm | 0,101 | 0,107 |
| 1 nm | 0,00285 | 0,00285 |
| 2 nm | 0,0000020 | 0,0000020 |

Per un elettrone di 0,5 elettronvolt e una barriera alta un elettronvolt, le due colonne coincidono entro le cifre riportate a partire da uno spessore di un nanometro. Il valore assoluto dell’esponente cresce con la radice quadrata della massa, per cui un protone di uguale energia attraversa quello stesso nanometro con probabilità dell’ordine di $10^{-134}$. Nel decadimento α le distanze si riducono a poche decine di femtometri e le energie salgono ai megaelettronvolt.

```figura nome=urto
La barriera in ambra è alta un elettronvolt e spessa 0,25 nanometri, come nella prima riga della tabella. Il pacchetto incidente ha energia media prossima a 0,5 elettronvolt e comprende componenti di energia diversa. Dopo 40 femtosecondi le aree sotto i due profili ormai separati danno le probabilità di riflessione e di trasmissione dell’intero pacchetto.
```

Al di sopra della barriera, la trasmissione è completa ogni volta che lo spessore contiene un numero intero di mezze lunghezze d’onda interne e le onde riflesse dalle due interfacce si annullano per interferenza. Per la barriera alta un elettronvolt e spessa un nanometro la prima risonanza si ha a circa 1,38 elettronvolt.

## Approssimazione semiclassica e microscopio a effetto tunnel {#forma}

Per una barriera di profilo variabile, il tasso di attenuazione dell’ampiezza dipende dalla posizione. Nell’approssimazione semiclassica si integra il tasso locale lungo la regione classicamente proibita e si raddoppia l’esponente per passare dall’ampiezza alla probabilità. Al solo ordine esponenziale si ottiene

$$T \approx \exp\left(-2\int_{x_1}^{x_2} \frac{\sqrt{2m(V(x) - E)}}{\hbar}\,dx\right),$$

dove $x_1$ e $x_2$ delimitano la regione in cui il potenziale supera l’energia. Trascurando il prefattore si stima il logaritmo della trasmissione quando l’integrale è grande e il potenziale varia lentamente sulla lunghezza di penetrazione locale, salvo in prossimità dei punti di inversione. Il secondo problema applica questa stima al decadimento α.

Fra la punta metallica del microscopio a effetto tunnel e il campione, un sottile strato di vuoto costituisce una barriera di altezza prossima al lavoro di estrazione del metallo. Per 4,5 elettronvolt si ha $\kappa$ pari a 10,9 nm⁻¹. A bassa tensione costante, un aumento della distanza di un decimo di nanometro riduce quindi la corrente di un fattore 8,8. Nel lavoro pubblicato nel 1982, Gerd Binnig, Heinrich Rohrer, Christoph Gerber ed E. Weibel misurarono la dipendenza esponenziale della corrente dalla distanza con una risoluzione di circa due centesimi di nanometro.

```figura nome=punta
Nei primi tre fotogrammi la distanza della punta dalla superficie diminuisce da 0,7 a 0,5 nanometri e l’altezza delle barre in ambra indica la corrente. Durante la scansione lungo la fila di atomi, il regolatore varia invece la quota della punta per mantenere costante la corrente e la linea ne traccia il percorso.
```

## Matrice di diffusione e interferenza fra urti successivi {#porta}

La **matrice di diffusione** trasforma le ampiezze delle onde incidenti da sinistra e da destra in quelle delle onde uscenti sui due lati. Per una barriera simmetrica, se le fasi si misurano a partire dalle rispettive facce, lo scambio dei due lati lascia invariate le ampiezze di riflessione e trasmissione. Si ha dunque

$$S = \pmatrix{r & t \\ t & r}, \quad |r|^2 + |t|^2 = 1, \quad r^*t + t^*r = 0.$$

Le due condizioni esprimono la conservazione del flusso per qualunque coppia di onde incidenti, ossia l’unitarietà della matrice. La seconda impone che il prodotto di $t$ per il complesso coniugato di $r$ abbia parte reale nulla. Se entrambe le ampiezze sono diverse da zero, l’onda trasmessa è dunque in anticipo o in ritardo di un quarto di giro sull’onda riflessa. A meno di una fase comune, la matrice si può quindi scrivere nella forma

$$S = \pmatrix{\cos\frac{\theta}{2} & -i\sin\frac{\theta}{2} \\ -i\sin\frac{\theta}{2} & \cos\frac{\theta}{2}}, \quad T = \sin^2\frac{\theta}{2}.$$

La porta `rx` del laboratorio realizza la trasformazione (12). Si scelga $\theta = \pi/3$, che dà una probabilità di trasmissione di un quarto. Il segno dell’angolo dipende dalla convenzione di fase per i due lati e lascia invariate le probabilità dell’esperimento. Dopo il primo urto, in assenza di misure intermedie, due pareti equidistanti rimandano le onde verso la barriera aggiungendo a entrambe la stessa fase. Il programma calcola la probabilità di trovare a destra, dopo il secondo urto, un elettrone inizialmente a sinistra.

```esempio vista=spheres
// Il circuito simula due urti successivi contro una barriera simmetrica.

// Gli stati 0 e 1 rappresentano rispettivamente il lato sinistro e quello destro.
qubit lato;
// Il primo urto trasmette un quarto del flusso incidente.
rx(pi/3) lato;
// Al secondo urto le due onde di ritorno interferiscono sulla barriera.
rx(pi/3) lato;
```
```uscita
0 1/4
1 3/4
```

Due percorsi conducono l’elettrone a destra dopo il secondo urto. Nel primo la trasmissione precede la riflessione, nel secondo la segue. Per urti indipendenti, con probabilità di trasmissione $1/4$, si sommerebbero le probabilità dei percorsi ottenendo $2 \cdot \frac{1}{4} \cdot \frac{3}{4} = 3/8$.

Nel circuito i due percorsi contribuiscono con lo stesso prodotto delle ampiezze di riflessione e di trasmissione. La somma dei contributi ha dunque modulo doppio rispetto a ciascun addendo. Elevando al quadrato si ottiene per l’esito 1 una probabilità quattro volte quella del singolo percorso, ossia 3/4.

Dopo $n$ urti coerenti gli angoli si sommano e la probabilità di trovarsi a destra vale $\sin^2(n\theta/2)$. Finché l’angolo complessivo rimane piccolo, la probabilità cresce come $n^2T$, mentre per urti indipendenti cresce come $nT$. Per piccole trasmissioni, il numero di urti necessario per avvicinarsi al primo massimo è proporzionale a $1/\sqrt{T}$. Per la (9) ne deriva il fattore $e^{\kappa b}$ che si ritroverà nel tempo di passaggio fra due buche nella lezione M.7.

Nell’esperimento si fissi l’energia a 0,190 elettronvolt e si confronti la trasmissione attraverso una barriera spessa 0,5 nanometri con quella attraverso due barriere uguali separate da un nanometro. Si osservi nel grafico superiore come cambia la densità fra le due barriere. Per stimare dal grafico inferiore la larghezza della risonanza si aumenti e poi si riduca l’energia di 0,005 elettronvolt rispetto al valore iniziale.

```esperimento nome=barriera
```

## Costo del calcolo della trasmissione e ricottura quantistica {#classico}

Per calcolare la trasmissione a un’energia assegnata attraverso $N$ tratti di potenziale costante si compongono $N$ matrici di ordine due, a partire dal tratto d’ingresso. Il numero di operazioni aritmetiche è proporzionale a $N$, sebbene per barriere molto spesse la presenza di esponenziali crescenti e decrescenti possa richiedere maggiore precisione numerica.

Nella ricottura simulata si associa a ciascuna configurazione di $n$ bit un’energia pari al valore della funzione da minimizzare. Se una modifica proposta aumenta l’energia di $V_0$, la regola di Metropolis la accetta con probabilità $e^{-V_0/k\Theta}$, dove $\Theta$ è una temperatura fittizia che diminuisce nel corso del calcolo. Accettare aumenti di energia consente al sistema di uscire da un minimo locale.

Nel 1998 Tadashi Kadowaki e Hidetoshi Nishimori studiarono un procedimento di **ricottura quantistica** in cui un campo trasverso induce transizioni fra configurazioni. Per il passaggio fra due minimi si può esaminare, nel caso unidimensionale, l’effetto dello spessore della barriera. Secondo la (9), a parità di altezza la probabilità di attraversamento per effetto tunnel diminuisce esponenzialmente al crescere dello spessore.

Il costo della ricottura quantistica dipende anche dalla dinamica collettiva dei bit. Nel 2016 Sergei Isakov e collaboratori esaminarono il passaggio fra i due stati fondamentali di un ferromagnete di Ising. Nel loro modello, il tempo caratteristico del passaggio incoerente per effetto tunnel e quello di una simulazione Monte Carlo su un calcolatore classico avevano la stessa dipendenza asintotica dalle dimensioni del sistema.

## Problema: Unitarietà della matrice di diffusione e primo massimo di trasmissione {#simmetrica}

Si dimostri che le condizioni (11) equivalgono all’unitarietà di $S$. Per un’energia inferiore all’altezza della barriera rettangolare si verifichi mediante la (7) che il rapporto $r/t$ è puramente immaginario. Per $T = 0{,}00285$ si determini a quale numero intero di urti corrisponde il primo massimo della probabilità di trovare la particella a destra.

```svolgimento
Le righe di $S$, ossia i vettori $(r, t)$ e $(t, r)$, formano una base ortonormale se e solo se $|r|^2 + |t|^2 = 1$ e $r^*t + t^*r = 0$. Il primo membro della seconda uguaglianza è la somma di $r^*t$ e del suo complesso coniugato, ossia il doppio della parte reale di $r^*t$. L’ortogonalità impone quindi che $r^*t$ sia puramente immaginario. Per una trasmissione non nulla la stessa proprietà vale per $r/t$, che si può scrivere come $rt^*/|t|^2$.

Si indichino con $C$ e $S_h$ il coseno e il seno iperbolici di $\kappa b$. Poiché la matrice di trasferimento ha determinante uno e i due elementi diagonali coincidono, per invertire $M$ basta cambiare segno agli elementi fuori diagonale. Applicando l’inversa ai dati sulla faccia destra della barriera e dividendo la seconda equazione per il prodotto dell’unità immaginaria e del numero d’onda esterno, si ottiene

$$1 + r = t\left(C - \frac{ik}{\kappa}S_h\right), \quad 1 - r = t\left(C + \frac{i\kappa}{k}S_h\right).$$

Dividendo per l’ampiezza trasmessa la semisomma e la semidifferenza delle due equazioni si ottiene

$$\frac{1}{t} = C + \frac{i}{2}\left(\frac{\kappa}{k} - \frac{k}{\kappa}\right)S_h, \quad \frac{r}{t} = -\frac{i}{2}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)S_h.$$

Il secondo membro dell’ultima uguaglianza è puramente immaginario e il quadrato del suo modulo vale $R/T$. Per la conservazione della corrente si ha $1/T = 1 + R/T$, da cui si ricava la (8) mediante l’identità

$$\frac{1}{4}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)^2 = \frac{(\kappa^2 + k^2)^2}{4k^2\kappa^2} = \frac{V_0^2}{4E(V_0 - E)}.$$

Con $T = 0{,}00285$ si trova $\theta/2 = \text{arcsin}\sqrt{T} = 0{,}0534$ radianti. Considerata come funzione continua del numero di urti, $\sin^2(n\theta/2)$ raggiunge il primo massimo quando $n\theta/2$ vale $\pi/2$, ossia dopo circa 29,41 urti. Fra i due interi adiacenti, $n = 29$ dà la probabilità maggiore, circa 0,9995. Per urti indipendenti la probabilità di trovarsi a destra dopo gli stessi 29 urti sarebbe $(1 - (1 - 2T)^{29})/2$, circa 0,076.

Il numero di urti coerenti necessario per ottenere una probabilità di passaggio apprezzabile cresce quindi come $1/\sqrt{T}$ al diminuire della trasmissione, mentre per urti indipendenti cresce come $1/T$. Nel modulo 6 si ritroverà la stessa dipendenza dalla probabilità iniziale nella descrizione geometrica dell’amplificazione di ampiezza.
```

## Problema: Barriera coulombiana e tempi di dimezzamento nel decadimento α {#alfa}

All’esterno del nucleo l’energia potenziale della particella α è $V(x) = 2Ze^2/4\pi\varepsilon_0x$, dove $Z$ è il numero di protoni del nucleo residuo. Si stimi con la (10) la probabilità di attraversamento della barriera per il polonio 212 e il torio 232. Si confrontino i tempi di dimezzamento così ottenuti con i valori sperimentali, rispettivamente $2{,}9 \cdot 10^{-7}$ e $4{,}4 \cdot 10^{17}$ secondi.

```svolgimento
Nel modello adottato la regione classicamente proibita si estende dalla distanza di contatto $x_1$ fra i centri dei due frammenti al punto di inversione esterno $x_2$, determinato dalla condizione $V(x_2) = E$. Scrivendo il potenziale nella forma $V(x) = Ex_2/x$ e raccogliendo i fattori costanti nella (10), resta da valutare l’integrale

$$\int_{x_1}^{x_2}\sqrt{\frac{x_2}{x} - 1}\;dx = x_2\left(u_1 - \sin u_1\cos u_1\right), \quad \cos^2 u_1 = \frac{x_1}{x_2},$$

dove la sostituzione $x = x_2\cos^2 u$ trasforma la radice in $\tan u$. Al crescere della distanza fra i frammenti l’angolo decresce fino a zero. Invertendo gli estremi si integra quindi da zero all’angolo di contatto con elemento di integrazione positivo $2x_2\sin u\cos u\,du$. Il prodotto per la tangente riduce l’integrando a una costante moltiplicata per il quadrato del seno. Il valore assoluto dell’esponente della (10) è quindi

$$2G = \frac{2x_2\sqrt{2mE}}{\hbar}\left(u_1 - \sin u_1\cos u_1\right).$$

Per la distanza di contatto si adotta la stima $x_1 = 1{,}2\,(A^{1/3} + 4^{1/3})$ femtometri, dove $A$ è il numero di massa del nucleo residuo, mentre $m$ indica la massa ridotta della particella α e del nucleo residuo. Le energie disponibili per il moto relativo sono 8,95 megaelettronvolt per il polonio e 4,08 per il torio. I nuclei residui hanno rispettivamente 82 e 88 protoni.

| Nucleo | $x_1$ | $x_2$ | $2G$ | $e^{-2G}$ |
|---|---|---|---|---|
| Polonio 212 | 9,0 fm | 26,4 fm | 32,3 | $9 \cdot 10^{-15}$ |
| Torio 232 | 9,2 fm | 62,1 fm | 89,1 | $2 \cdot 10^{-39}$ |

Assumendo per il moto interno un tempo di percorrenza $2x_1/v$, con $v = \sqrt{2E/m}$, si stimano circa $10^{21}$ tentativi di uscita al secondo. Il prodotto della frequenza dei tentativi per la probabilità $e^{-2G}$ dà la costante di decadimento. Dividendo $\ln 2$ per questa costante si ricavano i tempi di dimezzamento, circa $6 \cdot 10^{-8}$ secondi per il polonio e $5 \cdot 10^{17}$ secondi per il torio.

Il modello sottostima di un fattore prossimo a cinque il tempo di dimezzamento del polonio e riproduce quello del torio con uno scarto inferiore al 15%. L’accordo dipende dalla distanza di contatto assunta nel calcolo. Portando da 1,2 a 1,3 femtometri il coefficiente nella stima del raggio, i tempi si riducono di un fattore 13 per il polonio e 22 per il torio.

La dipendenza principale dall’energia si ricava osservando che, quando $x_1$ è molto minore di $x_2$, il primo termine dell’esponente è $2G \approx \pi x_2\sqrt{2mE}/\hbar$. Poiché il punto di inversione esterno è proporzionale alla carica del nucleo residuo e inversamente proporzionale all’energia, il termine dominante nel logaritmo del tempo di dimezzamento è proporzionale a $Z/\sqrt{E}$, secondo la forma moderna della legge di Geiger e Nuttall.
```

## Problema: Trasmissione attraverso l’isolante di una memoria a porta flottante {#memoria}

In una memoria a porta flottante la carica di un conduttore isolato modifica la tensione di soglia del transistore, permettendo di distinguere i due valori di un bit. Si consideri un isolante spesso 8 nanometri nel quale la barriera superi di 3,1 elettronvolt l’energia dell’elettrone. Si stimi con la (10) la trasmissione in assenza di tensione e quando una differenza di potenziale di 9,6 volt cade uniformemente sull’isolante. Si adotti per il calcolo la massa dell’elettrone libero.

```svolgimento
In assenza di tensione il profilo è rettangolare e la costante di attenuazione vale $\kappa_0 = 5{,}123 \cdot \sqrt{3{,}1} = 9{,}02$ nm⁻¹. Il valore assoluto dell’esponente è quindi $2 \cdot 9{,}02 \cdot 8 = 144$ e la probabilità di trasmissione è dell’ordine di $10^{-63}$.

Quando si applica la tensione con la polarità che favorisce il passaggio, il campo esercita sull’elettrone una forza costante di modulo $f$ pari a 1,2 elettronvolt per nanometro. Misurata rispetto all’energia dell’elettrone, la barriera ha ora il profilo lineare $V_0 - fx$ e termina nel punto $x = V_0/f$, a circa 2,6 nanometri dall’ingresso. Per questa barriera triangolare il valore assoluto dell’esponente nella (10) è

$$2\int_0^{V_0/f} \frac{\sqrt{2m(V_0 - fx)}}{\hbar}\,dx = \frac{4}{3}\,\frac{\kappa_0V_0}{f}.$$

Sostituendo i dati si ottiene $\frac{4}{3} \cdot 9{,}02 \cdot 3{,}1/1{,}2 = 31$, cui corrisponde una probabilità di attraversamento di circa $3 \cdot 10^{-14}$. Rispetto alla barriera rettangolare, l’aumento è di un fattore dell’ordine di $10^{49}$.

Per una frequenza di $10^{15}$ tentativi al secondo, il tempo medio di attesa per il passaggio di un elettrone sarebbe di circa tre centesimi di secondo a tensione applicata e dell’ordine di $10^{48}$ secondi in assenza di tensione. La forte dipendenza della corrente dal campo elettrico, studiata nel 1928 da Ralph Fowler e Lothar Nordheim per l’emissione da un metallo, permette di modificare la carica della porta durante la scrittura e di conservarla a tensione rimossa.

Nel dispositivo a porta flottante proposto da Dawon Kahng e Simon Sze nel 1967, la durata della memorizzazione dipende dalle proprietà dell’isolante. La massa efficace dell’elettrone può differire da quella usata nel calcolo e i difetti del materiale possono offrire stati intermedi al passaggio della carica. I tempi stimati per un singolo elettrone illustrano perciò la sensibilità al campo senza fornire una previsione della durata dei dati in una memoria reale.
```
