---
titolo: Ottica e meccanica
obiettivo: Confrontare i principi di Fermat e di Maupertuis e stabilire in quali condizioni la propagazione di un’onda si possa descrivere mediante raggi o traiettorie.
simbolo: bivio
fonti: C. Huygens, Traité de la lumière, 1690 | P. L. M. de Maupertuis, Accord de différentes loix de la nature qui avoient jusqu’ici paru incompatibles, 1744 | L. Euler, Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes, 1744 | W. R. Hamilton, On a General Method of Expressing the Paths of Light, and of the Planets, by the Coefficients of a Characteristic Function, 1833 | L. de Broglie, Recherches sur la théorie des quanta, 1924 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | R. P. Feynman, Space-Time Approach to Non-Relativistic Quantum Mechanics, 1948 | E. W. Dijkstra, A Note on Two Problems in Connexion with Graphs, 1959 | J. N. Tsitsiklis, Efficient Algorithms for Globally Optimal Trajectories, 1995 | C. Joas, C. Lehner, The Classical Roots of Wave Mechanics, 2009 | Halliday, Resnick, Walker, §§33.5, 33.6, 35.1 | Zee, §III.3
---
Un raggio luminoso che dall’aria entri obliquamente nell’acqua si avvicina alla normale alla superficie. Anche una particella devia verso la normale se, nel passaggio fra due regioni, una forza ne aumenta soltanto la componente normale della velocità. La luce rallenta entrando nell’acqua, mentre la particella accelera. Per confrontare i due moti occorre dunque distinguere la forma della traiettoria dalla legge con cui viene percorsa.

In due scritti allegati a una lettera del 1º gennaio 1662, Pierre de Fermat ricavò la legge della rifrazione cercando il percorso di durata minima fra due punti. Nel 1744 Pierre Louis Moreau de Maupertuis propose un principio analogo fondato su una grandezza che chiamò *azione*. Negli anni Trenta dell’Ottocento William Rowan Hamilton mostrò che la corrispondenza fra ottica geometrica e meccanica si estende alle equazioni che determinano i raggi e le traiettorie.

L’ottica geometrica descrive la propagazione della luce nel limite delle piccole lunghezze d’onda. Nella seconda memoria sulla meccanica ondulatoria, pubblicata nel 1926, Erwin Schrödinger esaminò la possibilità di ricavare in modo analogo la meccanica classica da una teoria ondulatoria della materia.

## Principio di Fermat e legge della rifrazione {#fermat}

Siano $A$ una sorgente posta nell’aria a un’altezza $d_1$ sopra la superficie piana dell’acqua e $B$ un punto a profondità $d_2$, a distanza orizzontale $D$ dalla sorgente. In un mezzo omogeneo e isotropo di **indice di rifrazione** $n$, trascurando la dispersione, la velocità della luce è $c/n$. Indicando con $x$ la distanza del punto di attraversamento dalla verticale di $A$, il tempo di percorrenza dei due segmenti è

$$T(x) = \frac{n_1}{c}\sqrt{d_1^2 + x^2} + \frac{n_2}{c}\sqrt{d_2^2 + (D - x)^2}.$$

Per determinare il minimo si annulla la derivata del tempo rispetto alla posizione del punto di attraversamento. Nel primo termine compare il rapporto $x/\sqrt{d_1^2 + x^2}$, pari al seno dell’angolo di incidenza $\theta_1$ misurato rispetto alla normale alla superficie. Nel secondo compare con segno opposto il seno dell’angolo di rifrazione. Si ottiene così la legge di Snell,

$$n_1\sin\theta_1 = n_2\sin\theta_2.$$

Poiché entrambi gli addendi della (1) hanno derivata seconda positiva, la soluzione è unica e corrisponde a un minimo. Rispetto al segmento che congiunge direttamente i due punti, il raggio percorre un tratto più lungo nell’aria e uno più breve nell’acqua. Il tempo risparmiato nell’acqua supera il tempo aggiuntivo trascorso nell’aria.

```figura nome=rifrazione
Per ciascuno dei tre punti di attraversamento la figura riporta il tempo calcolato con la (1), in nanosecondi. Il primo problema riprende le distanze della figura, espresse in metri.
```

Nelle ipotesi della (1), il prodotto del tempo di percorrenza per la velocità della luce nel vuoto è il *cammino ottico*. Il principio di Fermat richiede in generale che il cammino ottico sia **stazionario**, ossia che la sua variazione al primo ordine si annulli per ogni deformazione del percorso a estremi fissi. Questa condizione vale anche per raggi ai quali non corrisponde un minimo.

## Continuità della fase alla superficie di separazione {#fronti}

Nella costruzione di Christiaan Huygens si segue la propagazione dei fronti d’onda, ai quali i raggi sono perpendicolari nei mezzi isotropi. Per un’onda piana monocromatica incidente su una superficie piana immobile, la fase dell’onda trasmessa deve raccordarsi con quella dell’onda incidente in ogni punto della superficie e in ogni istante.

Le due onde hanno quindi la stessa frequenza. La distanza fra i fronti successivi cambia con la velocità di propagazione, mentre la distanza fra le loro intersezioni con la superficie è comune alle due onde. Proiettando i vettori d’onda lungo la superficie nel piano d’incidenza si trova

$$k_1\sin\theta_1 = k_2\sin\theta_2.$$

Poiché $k = n\omega/c$, la (3) coincide con la legge di Snell. Si conserva dunque la componente del vettore d’onda parallela alla superficie, lungo la quale le proprietà del sistema sono invarianti per traslazione.

```figura nome=fronti
Nell’acqua la distanza fra fronti successivi, misurata lungo la direzione di propagazione, è pari a tre quarti di quella nell’aria. L’inclinazione dei fronti cambia in modo che le loro intersezioni con la superficie coincidano.
```

## Interferenza e approssimazione di fase stazionaria {#stazionario}

Per stimare l’ampiezza dell’onda che raggiunge $B$ si possono sommare i contributi provenienti da piccole porzioni della superficie di separazione. A ciascun punto di attraversamento corrisponde un percorso formato da due segmenti e, a meno di una fase comune, uno sfasamento $\omega T$. Nel modello della figura si campionano i punti a intervalli regolari e si assegnano ai contributi ampiezze di uguale modulo, scelto come unità. Si calcola così la somma

$$A = \sum_{j} e^{i\omega T_j}.$$

Se si dispongono in successione i vettori unitari che rappresentano gli addendi nel piano complesso, la risultante congiunge l’origine del primo con l’estremo dell’ultimo. Dove il tempo $T$ varia rapidamente con il punto di attraversamento, le direzioni dei vettori coprono un giro completo in un breve intervallo e i contributi tendono a compensarsi.

In prossimità del minimo della (1) la variazione del tempo è quadratica nello spostamento e i contributi dei percorsi vicini si sommano quasi in fase. Per stimare l’estensione di questa regione si confronta il ritardo rispetto al minimo con metà del periodo dell’onda.

```figura nome=cammini
Ai 121 punti di attraversamento equidistanti corrispondono altrettanti vettori unitari. Il tratto in ambra comprende quelli che differiscono in fase dal contributo di tempo minimo per meno di mezzo giro. Per rendere visibili le variazioni di fase si è scelta una lunghezza d’onda molto maggiore di quella della luce visibile.
```

Al diminuire della lunghezza d’onda, a geometria fissata, si restringe l’intervallo dei punti di attraversamento nei quali la fase varia poco rispetto al valore stazionario. Nel limite dell’ottica geometrica la direzione di propagazione si ricava dalla sola condizione di stazionarietà.

Nella formulazione della meccanica quantistica pubblicata nel 1948 da Richard Feynman, all’ampiezza di transizione fra due punti in un intervallo di tempo assegnato contribuiscono i diversi cammini che li congiungono. La fase di ciascun contributo è l’azione lungo il cammino divisa per $\hbar$. Nel modulo 1 si incontrerà una somma discreta di ampiezze, in cui i cammini sono individuati dagli stati intermedi di un circuito.

## Principio di Maupertuis e rifrazione di una traiettoria {#maupertuis}

Si consideri una particella di energia $E$ che attraversi la superficie piana fra due regioni di energia potenziale costante, rispettivamente $V_1$ e $V_2$, entrambe accessibili. Poiché la forza è normale alla superficie, la componente tangenziale della quantità di moto si conserva. Indicando con $p = \sqrt{2m(E - V)}$ il modulo della quantità di moto e misurando gli angoli rispetto alla normale, si ha

$$p_1\sin\theta_1 = p_2\sin\theta_2.$$

Nel confronto fra la (5) e la (2), il modulo della quantità di moto ha la stessa funzione dell’indice di rifrazione. In ottica si rende stazionario il tempo di percorrenza, dato dall’integrale di $n\,ds$ diviso per $c$. In meccanica si tengono fissi gli estremi e l’energia e si rende stazionaria l’*azione ridotta*

$$W = \int p\,ds = \int \sqrt{2m(E - V)}\,ds$$

rispetto alle variazioni del percorso. Nel caso di due regioni uniformi l’integrale si riduce alla somma delle lunghezze dei due segmenti, ciascuna moltiplicata per il valore della quantità di moto nella regione corrispondente. Derivando rispetto alla posizione del punto di attraversamento si ritrova la (5).

La (6) esprime in notazione moderna il principio di Maupertuis per una particella in un potenziale indipendente dal tempo. Nel 1744 anche Leonhard Euler studiò il problema delle traiettorie mediante il calcolo delle variazioni. La corrispondenza con l’ottica si estende al caso in cui l’indice $n$ vari con continuità. A energia fissata, nelle regioni accessibili a una particella soggetta al potenziale $V$, la traiettoria coincide con un raggio in un mezzo di indice proporzionale a $\sqrt{E - V}$. Questa proprietà permette, per esempio, di studiare l’azione delle lenti elettrostatiche sui fasci di elettroni.

L’analogia riguarda la geometria dei percorsi. A un aumento della quantità di moto corrisponde un aumento della velocità della particella, mentre a un aumento dell’indice di rifrazione corrisponde una diminuzione della velocità della luce. Come si è visto nella seconda lezione di Origini, la misura della velocità della luce nell’acqua eseguita da Léon Foucault nel 1850 permise di distinguere le previsioni della teoria ondulatoria da quelle della teoria corpuscolare di Newton.

## Funzione caratteristica di Hamilton ed equazione dell’iconale {#hamilton}

Per una famiglia di traiettorie che partono dallo stesso punto con energia assegnata, la **funzione caratteristica** $W(\mathbf{r})$ di Hamilton associa al punto di arrivo il valore dell’integrale (6) lungo la traiettoria. Dove più traiettorie raggiungono lo stesso punto, si considera separatamente ciascun ramo regolare della funzione.

Se si sposta di poco il punto di arrivo, la variazione al primo ordine di $W$ è data dal prodotto scalare fra la quantità di moto finale e lo spostamento. Per il principio di Maupertuis, infatti, la variazione a estremi fissi è nulla al primo ordine e rimane il solo contributo dell’estremità mobile. Il gradiente di $W$ coincide dunque con la quantità di moto ed è normale alle superfici di livello. Sostituendolo nell’espressione dell’energia si ottiene

$$\frac{|\nabla W|^2}{2m} + V(\mathbf{r}) = E.$$

La (7) è l’**equazione di Hamilton–Jacobi** a energia fissata. Carl Gustav Jacob Jacobi mostrò come ricavare le traiettorie da una famiglia di soluzioni dipendente da un numero sufficiente di parametri indipendenti. Già il gradiente di una singola soluzione $W$ determina localmente il campo delle quantità di moto.

Per un’onda luminosa monocromatica di pulsazione $\omega$ si scriva il fattore di fase spaziale nella forma $e^{i\varphi(\mathbf{r})}$. Quando l’indice di rifrazione varia poco su distanze dell’ordine della lunghezza d’onda, il modulo del gradiente della fase coincide, in prima approssimazione, con il numero d’onda locale. Si ottiene l’*equazione dell’iconale* per la fase,

$$|\nabla\varphi| = \frac{n(\mathbf{r})\,\omega}{c},$$

e i raggi sono ortogonali alle superfici di fase costante. In entrambe le equazioni, (7) e (8), il modulo del gradiente è assegnato in funzione della posizione. La tabella riassume la corrispondenza e ne indica l’estensione alla descrizione ondulatoria.

| Ottica | Meccanica |
|---|---|
| Raggio luminoso | Traiettoria di una particella |
| Fronte d’onda a fase $\varphi$ costante | Superficie ad azione ridotta $W$ costante |
| Numero d’onda $k = n\omega/c$ | Modulo della quantità di moto $p = \sqrt{2m(E - V)}$ |
| Principio di Fermat | Principio di Maupertuis |
| Ottica ondulatoria | Meccanica ondulatoria |

## Relazioni di de Broglie e limite della meccanica classica {#onde}

Se si assume come fase spaziale il rapporto fra $W$ e una costante con le dimensioni di un’azione, i fronti dell’onda associata alla particella coincidono con le superfici di livello della funzione caratteristica. Nella tesi del 1924 Louis de Broglie identificò la costante con $\hbar$ sulla base di considerazioni relativistiche. Dalla relazione fra fase e azione e da quella di Planck fra energia e frequenza si ottiene

$$p = \hbar k, \quad E = \hbar\omega.$$

Per un’onda di materia monocromatica la velocità di fase vale $\omega/k = E/p$. Fissata l’energia a un valore positivo, la velocità di fase diminuisce all’aumentare della quantità di moto $p$. Per calcolare la velocità di gruppo occorre invece considerare un intervallo di energie a potenziale fissato. Dalla (9) e dalla relazione non relativistica fra energia e quantità di moto si ricava

$$v_g = \frac{d\omega}{dk} = \frac{dE}{dp} = \frac{p}{m},$$

che coincide con la velocità della particella. Si spiega così come, entrando in una regione di energia potenziale più bassa, una particella possa accelerare mentre le superfici di fase costante dell’onda associata avanzano più lentamente.

Nella seconda memoria sulla meccanica ondulatoria Schrödinger usò l’analogia di Hamilton per imporre un vincolo all’equazione d’onda. Nel limite delle piccole lunghezze d’onda la fase doveva riprodurre le traiettorie della meccanica classica. Dall’esame dei quaderni di Schrödinger, Christian Joas e Christoph Lehner hanno concluso che egli comprese appieno questa funzione dell’analogia mentre preparava la seconda memoria, dopo aver già ottenuto la sua equazione. Il solo accordo con la (7) nel limite classico lascia aperta la scelta fra più equazioni d’onda. Un controllo indipendente venne dal confronto dei livelli di energia calcolati con gli spettri atomici.

Per valutare l’applicabilità dell’approssimazione si confronta la lunghezza d’onda locale con la distanza su cui varia sensibilmente la quantità di moto. Un elettrone con energia cinetica di 100 elettronvolt ha una lunghezza d’onda di circa 0,12 nanometri. La descrizione mediante traiettorie è adeguata nei campi lentamente variabili di un tubo a raggi catodici. In un cristallo, invece, le distanze interatomiche sono dell’ordine di qualche decimo di nanometro e si osserva la diffrazione degli elettroni. Per una palla da tennis che viaggi a trenta metri al secondo la lunghezza d’onda è circa $4 \cdot 10^{-34}$ metri, trascurabile rispetto alle dimensioni degli ostacoli che si incontrano nel moto ordinario.

## Tempi di primo arrivo su una griglia e algoritmo di Dijkstra {#classico}

In un grafo con tempi di percorrenza non negativi sugli archi, l’algoritmo di Edsger Dijkstra del 1959 calcola i tempi minimi di arrivo a partire da una sorgente. Inizialmente assegna tempo zero alla sorgente e tempo infinito agli altri nodi. A ogni passo rende definitivo il minore dei tempi provvisori e aggiorna quelli dei nodi adiacenti se il passaggio per il nodo appena scelto li riduce.

Poiché i costi sono non negativi, nessun percorso attraverso i nodi ancora da esaminare può migliorare il tempo appena reso definitivo. Registrando il predecessore a ogni aggiornamento si può ricostruire un cammino minimo a ritroso dalla destinazione. La funzione dei tempi di primo arrivo è l’analogo discreto del tempo ottico e svolge un ruolo simile a quello della funzione caratteristica $W$.

```figura nome=arrivi
L’altezza di ciascuna colonna indica il tempo minimo per raggiungere la casella di base. Sono ammessi anche passi diagonali. Nella parte destra della griglia la velocità si riduce a un terzo e il percorso di durata minima attraversa la regione lenta con una direzione più vicina alla normale.
```

Infittendo la griglia della figura senza aumentare le otto direzioni ammesse si può conservare un errore nell’angolo di rifrazione. I metodi proposti da John Tsitsiklis nel 1995 e da James Sethian nel 1996 approssimano l’equazione dell’iconale per il tempo di primo arrivo, che si ottiene dalla (8) dividendo la fase per la pulsazione. L’aggiornamento basato su più punti vicini permette di rappresentare anche direzioni intermedie. Su griglie a connettività limitata l’impiego di una coda di priorità mantiene il costo computazionale dello stesso ordine di quello dell’algoritmo di Dijkstra.

Nel calcolo del primo arrivo si conserva il minore dei tempi per ciascun nodo. Nella (4) si sommano invece contributi complessi che possono rafforzarsi o compensarsi a seconda della fase relativa. Anche in un circuito quantistico i contributi associati a uno stesso esito interferiscono, poiché la probabilità è il modulo quadrato della somma delle ampiezze.

## Problema: Punto di rifrazione e tempo di percorrenza fra aria e acqua {#raggio}

Una sorgente puntiforme si trova un metro sopra la superficie dell’acqua e un osservatore un metro sotto, a una distanza orizzontale di 1,5 metri dalla sorgente. Assumendo per l’aria indice di rifrazione unitario e per l’acqua indice 4/3, si determini il punto in cui il raggio attraversa la superficie e si calcoli la differenza di durata rispetto al percorso rettilineo.

```svolgimento
Si scelga il metro come unità di lunghezza. Esprimendo i seni degli angoli nella (2) in funzione dell’ascissa del punto di attraversamento, misurata a partire dalla verticale della sorgente, si ottiene

$$\frac{x}{\sqrt{1 + x^2}} = \frac{4}{3}\,\frac{1{,}5 - x}{\sqrt{1 + (1{,}5 - x)^2}}.$$

Nell’intervallo fra le verticali della sorgente e dell’osservatore il primo membro cresce con $x$ e il secondo decresce. Per $x = 0{,}9$ i due membri valgono rispettivamente 0,669 e 0,686, mentre per $x = 0{,}92$ valgono 0,677 e 0,669. L’unica soluzione è quindi compresa fra queste due ascisse. Interpolando la differenza fra i due membri si ricava $x \approx 0{,}914$ metri.

Usando per l’ascissa il valore più preciso di 0,91357 metri si ottengono $\theta_1 = 42{,}4°$ e $\theta_2 = 30{,}4°$. Il rapporto dei seni vale $\sin\theta_1/\sin\theta_2 = 0{,}6745/0{,}5059 = 1{,}333$, in accordo con la (2).

Il confronto fra i tempi si può eseguire sui cammini ottici. Per il raggio rifratto la (1) dà

$$cT = \sqrt{1 + 0{,}914^2} + \frac{4}{3}\sqrt{1 + 0{,}586^2} = 2{,}9002 \text{ metri}.$$

Il segmento rettilineo attraversa la superficie a 0,75 metri dalla verticale della sorgente e ha due tratti di uguale lunghezza. In questo caso $cT = \frac{7}{3} \cdot 1{,}25 = 2{,}9167$ metri. Alla differenza di 1,65 centimetri fra i due cammini ottici corrisponde una differenza di tempo di circa 0,055 nanosecondi su 9,7.

Lo spostamento del punto di attraversamento è di circa 16 centimetri e la variazione relativa del tempo è inferiore allo 0,6%. La piccola variazione è coerente con l’annullarsi della derivata prima nel punto di minimo. Per valutare l’interferenza occorre però confrontare il ritardo con il periodo della luce visibile, dell’ordine di due milionesimi di nanosecondo. Nell’intorno dell’intersezione del segmento rettilineo con la superficie, dove la derivata del tempo è diversa da zero, bastano spostamenti molto piccoli perché la fase vari di un giro completo.
```

## Problema: Traiettoria di un proiettile dal principio di Maupertuis {#parabola_raggio}

Un proiettile di massa $m$ ed energia $E$ si muove in un campo gravitazionale uniforme con componente orizzontale della velocità diversa da zero. Si approssimi il potenziale con una successione di gradini orizzontali e, applicando la (5) nel limite di strati di spessore infinitesimo, si determini la traiettoria.

```svolgimento
Alla quota $y$ la quantità di moto ha modulo $p(y) = \sqrt{2m(E - mgy)}$. Poiché le superfici di separazione sono orizzontali, la (5) esprime la conservazione della componente orizzontale $p\sin\theta$, con $\theta$ misurato dalla verticale. Si orienti l’asse orizzontale nel verso del moto, in modo che il valore costante $P$ di questa componente sia positivo. Al vertice della traiettoria si ha $\sin\theta = 1$ e il modulo della quantità di moto coincide con $P$.

Sul ramo ascendente la pendenza della traiettoria vale $dy/dx = \cos\theta/\sin\theta$. Elevando al quadrato si ottiene una relazione che vale su entrambi i rami,

$$\left(\frac{dy}{dx}\right)^2 = \frac{1}{\sin^2\theta} - 1 = \frac{p(y)^2 - P^2}{P^2} = \frac{2m(E - mgy) - P^2}{P^2}.$$

La quota $y_0$ del vertice è quella per cui si annulla il numeratore. Introducendo la distanza verticale $s = y_0 - y$ dal vertice e scegliendo il segno positivo sul ramo discendente si ottiene

$$\frac{ds}{dx} = \frac{\sqrt{2m^2g}}{P}\,\sqrt{s},$$

Sul ramo discendente la distanza verticale è positiva e si possono separare le variabili dividendo per la sua radice quadrata. Integrando e imponendo che tale distanza si annulli all’ascissa $x_0$ del vertice si trova

$$y = y_0 - \frac{m^2g}{2P^2}\,(x - x_0)^2.$$

Sul ramo ascendente la derivata della distanza verticale ha segno opposto e l’integrazione dà il ramo della stessa parabola a sinistra del vertice. Ponendo $P = mv_x$ si ritrova per la distanza verticale l’espressione consueta $g(x - x_0)^2/2v_x^2$.

La condizione di stazionarietà dell’azione ridotta determina la forma della traiettoria. Per stabilire quando il proiettile raggiunge ciascun punto occorre ricavare anche la velocità. In ottica si ottiene la stessa parabola se l’indice di rifrazione è proporzionale a $\sqrt{E - mgy}$. Sopra una strada molto calda l’indice dell’aria è minore vicino al suolo, per cui i raggi si incurvano nel verso opposto. Questa deviazione è all’origine dei miraggi inferiori.
```

## Problema: Raggio della prima zona di Fresnel {#spessore}

Una sorgente e un rivelatore si trovano a distanza $L$ in un mezzo omogeneo. Si considerino i percorsi formati da due segmenti congiunti nel piano mediano a distanza $d$ dall’asse che unisce i due punti. Si determini il valore di $d$ per cui la differenza di fase rispetto al cammino diretto raggiunge mezzo giro. Per $L$ pari a un metro si confrontino i risultati per la luce verde, un elettrone con energia cinetica di 100 elettronvolt e una palla da tennis di 57 grammi in moto a 30 metri al secondo.

```svolgimento
Per simmetria i due segmenti hanno la stessa lunghezza e il percorso complessivo misura $2\sqrt{(L/2)^2 + d^2}$. Quando $d$ è molto minore di $L$, il primo termine non nullo nello sviluppo della differenza di lunghezza rispetto al percorso diretto è quadratico nella distanza dall’asse,

$$\delta = 2\sqrt{\frac{L^2}{4} + d^2} - L \approx \frac{2d^2}{L}.$$

Alla differenza di lunghezza corrisponde uno sfasamento $2\pi\delta/\lambda$, che raggiunge mezzo giro quando $\delta = \lambda/2$. Sostituendo nella (16) si ricava

$$d = \frac{\sqrt{\lambda L}}{2}.$$

Questo valore è il raggio della *prima zona di Fresnel* nel piano mediano. All’esterno del disco così individuato la fase varia sempre più rapidamente con $d$. Le zone successive, delimitate da ulteriori incrementi di fase di mezzo giro, danno contributi che tendono a compensarsi. Il bordo del disco fornisce dunque una scala trasversale caratteristica, senza imporre un limite netto ai cammini che contribuiscono all’ampiezza.

Per la luce verde di lunghezza d’onda $\lambda = 0{,}5$ micrometri si ottiene $d \approx 0{,}35$ millimetri. Per l’elettrone, con $\lambda = 0{,}123$ nanometri, il raggio scende a $d \approx 5{,}5$ micrometri. Alla palla da tennis corrisponde una lunghezza d’onda di de Broglie $\lambda = h/mv = 3{,}9 \cdot 10^{-34}$ metri, da cui $d \approx 10^{-17}$ metri, circa un centesimo del raggio di un protone.

Fissata la distanza fra sorgente e rivelatore, il raggio della prima zona di Fresnel cresce come la radice quadrata della lunghezza d’onda. Nel caso della palla da tennis il valore ottenuto è trascurabile anche rispetto alle dimensioni di un nucleo atomico. Per la luce e per gli elettroni si possono invece realizzare fenditure di larghezza confrontabile con $d$ o minore. Limitando in questo modo i contributi che giungono al rivelatore, si modifica la distribuzione dell’intensità sullo schermo e si osserva la diffrazione.
```
