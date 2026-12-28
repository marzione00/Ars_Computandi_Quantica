---
titolo: Ottica e meccanica
obiettivo: Seguire l’analogia fra i raggi di luce e le traiettorie dei corpi, da Fermat a Hamilton, e riconoscervi il percorso che condusse all’equazione di Schrödinger.
simbolo: bivio
fonti: C. Huygens, Traité de la lumière, 1690 | P. L. M. de Maupertuis, Accord de différentes loix de la nature qui avoient jusqu’ici paru incompatibles, 1744 | L. Euler, Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes, 1744 | W. R. Hamilton, On a General Method of Expressing the Paths of Light, and of the Planets, by the Coefficients of a Characteristic Function, 1833 | L. de Broglie, Recherches sur la théorie des quanta, 1924 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | R. P. Feynman, Space-Time Approach to Non-Relativistic Quantum Mechanics, 1948 | E. W. Dijkstra, A Note on Two Problems in Connexion with Graphs, 1959 | J. N. Tsitsiklis, Efficient Algorithms for Globally Optimal Trajectories, 1995 | C. Joas, C. Lehner, The Classical Roots of Wave Mechanics, 2009 | Halliday, Resnick, Walker, §§33.5, 33.6, 35.1 | Zee, §III.3
---
In due scritti allegati a una lettera del 1º gennaio 1662, Pierre de Fermat ricavò la legge della rifrazione dall’ipotesi che il tempo di percorrenza del raggio luminoso fosse minimo. Nel 1744 Pierre Louis Moreau de Maupertuis propose per la meccanica un principio analogo, sostituendo al tempo una grandezza che chiamò azione. Negli anni Trenta dell’Ottocento William Rowan Hamilton precisò la corrispondenza matematica fra le traiettorie dei corpi e i raggi dell’ottica geometrica. Poiché quest’ultima si ottiene come approssimazione dell’ottica ondulatoria, nella seconda memoria del 1926 Erwin Schrödinger si propose di individuare una teoria ondulatoria che ammettesse la meccanica classica come approssimazione.

La lezione ripercorre l’argomento, e ne ricava le due relazioni che permetteranno, nella prossima, di scrivere l’equazione d’onda di una particella.

## Il principio di Fermat {#fermat}

Un raggio passa dal punto $A$, situato nell’aria a un’altezza $d_1$ sopra la superficie dell’acqua, al punto $B$, immerso a una profondità $d_2$ e posto a una distanza orizzontale $D$ dal primo. In un mezzo di **indice di rifrazione** $n$ la luce ha velocità $c/n$, e se il raggio attraversa la superficie a distanza $x$ dalla verticale di $A$ il tempo impiegato è

$$T(x) = \frac{n_1}{c}\sqrt{d_1^2 + x^2} + \frac{n_2}{c}\sqrt{d_2^2 + (D - x)^2}.$$

Annullando la derivata, e osservando che $x/\sqrt{d_1^2 + x^2}$ è il seno dell’angolo $\theta_1$ fra il raggio e la verticale, si trova la legge della rifrazione:

$$n_1\sin\theta_1 = n_2\sin\theta_2.$$

La derivata seconda di ciascun termine della (1) è positiva, e il punto trovato è perciò un minimo. Il percorso differisce dal segmento rettilineo, che è il più breve e non il più rapido, perché conviene allungare il tratto nel mezzo in cui la luce è più veloce.

```figura nome=rifrazione
Per ciascun percorso fra un punto nell’aria e uno nell’acqua si calcola il tempo di propagazione mediante la (1), esprimendo le distanze in metri.
```

Il principio suscitò un’obiezione che Fermat dovette affrontare subito: esso sembra attribuire alla luce la conoscenza anticipata di tutti i percorsi. In numerosi casi, inoltre, il tempo del percorso reale è un massimo o un punto di flesso, e l’enunciato corretto richiede soltanto che il tempo sia **stazionario**, cioè che una piccola deviazione lo modifichi di una quantità del secondo ordine. Entrambi i fatti trovano spiegazione nella teoria ondulatoria.

## I fronti d’onda {#fronti}

Secondo Christiaan Huygens la luce avanza per fronti, e il raggio è la direzione perpendicolare a essi. Quando un’onda passa in un altro mezzo la frequenza resta invariata, giacché ogni punto della superficie oscilla con il ritmo imposto dall’onda che arriva, e cambia la lunghezza d’onda, che è proporzionale alla velocità. Lungo la superficie di separazione le creste dei due lati devono coincidere in ogni istante, e il numero di creste per unità di lunghezza deve quindi essere lo stesso:

$$k_1\sin\theta_1 = k_2\sin\theta_2.$$

Poiché $k = n\omega/c$, è la (2). La legge esprime la conservazione della componente del numero d’onda parallela alla superficie, conseguenza dell’invarianza per traslazione in quella direzione, secondo il principio esposto nella lezione 4 di Algebra.

```figura nome=fronti
Nel passaggio dall’aria all’acqua la distanza fra due fronti d’onda successivi si riduce nel rapporto di 4 a 3.
```

## Interferenza e stazionarietà del cammino ottico {#stazionario}

L’onda che giunge in $B$ è la somma dei contributi di tutti i percorsi, e ciascuno ha una fase proporzionale al tempo impiegato, uguale a $\omega T$. Trascurando le differenze di intensità, l’ampiezza complessiva è

$$A = \sum_{j} e^{i\omega T_j}.$$

Ogni addendo è una freccia di lunghezza 1, e la somma si ottiene disponendole una di seguito all’altra. Lontano dal percorso di tempo stazionario $T$ varia rapidamente da un percorso al successivo, le frecce ruotano di molti gradi a ogni passo e la spezzata si avvolge su sé stessa, dando un contributo trascurabile. Vicino a esso la variazione è del secondo ordine, le frecce hanno quasi la stessa direzione e si sommano. L’ampiezza proviene in pratica dai percorsi il cui tempo differisce da quello stazionario per meno di mezzo periodo dell’oscillazione.

```figura nome=cammini
Fra i 121 percorsi che contribuiscono alla somma (4) e attraversano la superficie in punti equidistanti, quelli in ambra sono i più vicini al percorso di tempo minimo.
```

Ogni percorso dà quindi il proprio contributo, e il raggio è la regione nella quale i contributi si rinforzano, sicché l’ipotesi di una scelta anticipata diventa superflua. La regione si assottiglia al diminuire del periodo, e l’ottica geometrica ne è il limite. Richard Feynman estese il ragionamento agli elettroni in un lavoro del 1948, fondando una formulazione della meccanica quantistica nella quale l’ampiezza di un processo è la somma, su tutte le storie possibili, di frecce la cui fase è l’azione divisa per $\hbar$. La somma sui cammini di un circuito quantistico, che il modulo 1 introdurrà, ne è la versione discreta.

## Analogia fra rifrazione e moto di una particella {#maupertuis}

Si consideri ora una particella di energia $E$ che passi da una regione in cui l’energia potenziale è $V_1$ a una in cui è $V_2$, separate da una superficie piana. La forza agisce soltanto in direzione perpendicolare alla superficie, e la componente parallela della quantità di moto si conserva. Poiché il modulo della quantità di moto è $p = \sqrt{2m(E - V)}$,

$$p_1\sin\theta_1 = p_2\sin\theta_2.$$

La (5) ha la forma della (2), con la quantità di moto al posto dell’indice di rifrazione. Come la (2) si ricava rendendo stazionario il tempo, che è la somma dei prodotti $n\,ds$ divisa per $c$, la (5) si ricava rendendo stazionaria la somma

$$W = \int p\,ds = \int \sqrt{2m(E - V)}\,ds$$

fra tutti i percorsi di energia assegnata che uniscono i due punti. È il principio di Maupertuis, al quale Leonhard Euler diede nello stesso 1744 una forma matematica rigorosa. L’analogia si estende ai mezzi nei quali $n$ varia con continuità: la traiettoria di un corpo soggetto a un’energia potenziale $V$ coincide con quella di un raggio in un mezzo il cui indice sia proporzionale a $\sqrt{E - V}$. L’ottica elettronica, sulla quale si fondano i microscopi elettronici, è un’applicazione letterale di questo enunciato.

Fra i due casi vi è tuttavia una differenza che ne impedisce l’identificazione: una particella attratta dal secondo mezzo vi acquista velocità, mentre la luce, piegandosi nello stesso senso, rallenta. La seconda lezione della parte storica ha riferito come Léon Foucault, misurando nel 1850 la velocità della luce nell’acqua, abbia tratto da questa differenza un argomento contro i corpuscoli di Newton.

## La funzione caratteristica {#hamilton}

Hamilton considerò l’insieme delle traiettorie che partono da un punto con la stessa energia, e la funzione $W(\mathbf{r})$ che associa a ogni punto raggiunto il valore della (6). Le superfici sulle quali $W$ è costante sono ovunque perpendicolari alle traiettorie, e la quantità di moto è il gradiente di $W$. Sostituendo nell’espressione dell’energia si ottiene

$$\frac{|\nabla W|^2}{2m} + V(\mathbf{r}) = E.$$

È l’equazione di Hamilton e Jacobi, nella forma relativa a un’energia fissata. Carl Gustav Jacob Jacobi mostrò che dalla conoscenza di $W$ si ricava il moto, e che un sistema di equazioni differenziali ordinarie equivale così a una sola equazione alle derivate parziali.

Per un’onda luminosa di pulsazione $\omega$ si scriva l’ampiezza nella forma $e^{i\varphi(\mathbf{r})}$. Se la lunghezza d’onda è molto minore delle distanze su cui l’indice varia, la fase soddisfa

$$|\nabla\varphi| = \frac{n(\mathbf{r})\,\omega}{c},$$

e i raggi sono le linee perpendicolari alle superfici di fase costante. Le due equazioni sono la stessa, e il confronto si può riassumere in una tabella.

| Ottica | Meccanica |
|---|---|
| raggio | traiettoria |
| fronte d’onda, $\varphi$ costante | superficie con $W$ costante |
| numero d’onda $k = n\omega/c$ | quantità di moto $p = \sqrt{2m(E - V)}$ |
| principio di Fermat | principio di Maupertuis |
| ottica ondulatoria | ? |

## La fase dell’onda associata a una particella {#onde}

L’ultima riga suggerisce che le traiettorie siano i raggi di un’onda la cui fase è proporzionale a $W$. La costante di proporzionalità deve avere le dimensioni di un’azione, e l’ipotesi avanzata da Louis de Broglie nel 1924, a partire da considerazioni relativistiche, la identifica con $\hbar$:

$$p = \hbar k, \quad E = \hbar\omega.$$

Le due relazioni eliminano anche la difficoltà sulle velocità, giacché la velocità di fase dell’onda è $\omega/k = E/p$, e diminuisce dove $p$ aumenta, come per la luce. La velocità di gruppo è invece

$$v_g = \frac{d\omega}{dk} = \frac{dE}{dp} = \frac{p}{m},$$

ed è quella della particella. Le due teorie della rifrazione, che nel 1850 apparivano incompatibili, si riferiscono a due velocità diverse della stessa onda.

Schrödinger, che conosceva la teoria di Hamilton da studi precedenti, ne fece il fondamento della seconda memoria sulla meccanica ondulatoria. Christian Joas e Christoph Lehner, che ne hanno esaminato i quaderni, ritengono che egli abbia compreso pienamente la portata dell’analogia soltanto durante la stesura di quel lavoro, dopo avere già trovato l’equazione per altra via. L’argomento non costituisce però una dimostrazione, perché esistono molte equazioni d’onda che hanno la (7) come limite per piccole lunghezze d’onda, e la scelta della più semplice fu confermata dal confronto con gli spettri atomici.

Il limite è valido quando la lunghezza d’onda è piccola rispetto alle distanze su cui l’energia potenziale varia. Un elettrone di 100 elettronvolt ha una lunghezza d’onda di 0,12 nanometri: in un tubo a raggi catodici segue una traiettoria, in un cristallo, dove gli atomi distano qualche decimo di nanometro, produce figure di diffrazione. Una palla da tennis lanciata a trenta metri al secondo ha una lunghezza d’onda di circa $4 \cdot 10^{-34}$ metri, e nessun esperimento concepibile ne rivelerebbe la natura ondulatoria.

## Cammini minimi su reti e propagazione dei fronti d’onda {#classico}

Un problema analogo, la ricerca del percorso di costo minimo in una rete, è fra quelli classici dell’informatica, e l’algoritmo pubblicato da Edsger Dijkstra nel 1959 procede come un fronte di Huygens. A partire dall’origine esso mantiene l’insieme dei nodi già raggiunti e, a ogni passo, vi aggiunge quello che può essere raggiunto nel tempo minore; il tempo di arrivo di ciascun nodo è così determinato una volta per tutte, e il percorso si ricostruisce risalendo all’indietro. L’elenco dei tempi di arrivo è la versione discreta della funzione $W$.

```figura nome=arrivi
Il calcolo dei tempi di arrivo sulla griglia ammette spostamenti diagonali e tiene conto della riduzione della velocità a un terzo nella regione di destra.
```

Su una griglia i percorsi sono costretti a seguire otto direzioni, e il risultato si avvicina soltanto in parte alla legge della rifrazione. John Tsitsiklis nel 1995, e poco dopo James Sethian, modificarono il procedimento in modo che risolva direttamente la (8), con lo stesso ordine dei calcoli; i metodi che ne derivano servono alla sismologia, alla robotica e alla fabbricazione dei circuiti.

I due procedimenti differiscono però nel modo di trattare i percorsi sfavorevoli, che Dijkstra esclude, perché il minimo di un insieme si trova eliminando candidati, mentre in un’onda tutti i percorsi contribuiscono, e quelli sfavorevoli si annullano per interferenza. Il calcolo quantistico segue il secondo schema: un algoritmo dispone le fasi in modo che i contributi dei risultati errati si annullino, e la difficoltà consiste nel realizzare questa disposizione senza conoscere in anticipo la risposta.

## Problema: Un raggio nell’acqua {#raggio}

Un punto luminoso si trova un metro sopra la superficie dell’acqua, e un osservatore un metro sotto, a una distanza orizzontale di 1,5 metri. L’indice dell’acqua è 4/3. Si calcoli il punto in cui il raggio attraversa la superficie, e il tempo risparmiato rispetto al segmento rettilineo.

```svolgimento
Si deve risolvere l’equazione

$$\frac{x}{\sqrt{1 + x^2}} = \frac{4}{3}\,\frac{1{,}5 - x}{\sqrt{1 + (1{,}5 - x)^2}}.$$

Il primo membro cresce con $x$ e il secondo diminuisce, sicché la soluzione è unica e si trova per tentativi. Per $x = 0{,}9$ i due membri valgono 0,669 e 0,686, per $x = 0{,}92$ valgono 0,677 e 0,669. Un’interpolazione dà $x \approx 0{,}914$ metri.

Gli angoli sono $\theta_1 = 42{,}4°$ e $\theta_2 = 30{,}4°$, e si controlla che $\sin\theta_1/\sin\theta_2 = 0{,}6745/0{,}5059 = 1{,}333$.

Il tempo, misurato dalla lunghezza che la luce percorrerebbe nel vuoto, è

$$cT = \sqrt{1 + 0{,}914^2} + \frac{4}{3}\sqrt{1 + 0{,}586^2} = 2{,}9002 \text{ metri}.$$

Per il segmento rettilineo, che attraversa la superficie a 0,75 metri, si ha $cT = \frac{7}{3} \cdot 1{,}25 = 2{,}9167$ metri. La differenza è di 1,65 centimetri, cioè 0,055 nanosecondi su 9,7.

La differenza relativa è inferiore allo 0,6%, sebbene il punto di attraversamento si sia spostato di 16 centimetri. È la proprietà di un punto stazionario: uno spostamento finito modifica poco il tempo. Rispetto al periodo della luce, circa due milionesimi di nanosecondo, la differenza è invece enorme, e i percorsi intorno al segmento rettilineo si annullano per interferenza.
```

## Problema: Traiettoria parabolica in un campo gravitazionale uniforme {#parabola_raggio}

Un sasso di massa $m$ si muove nel campo di gravità con energia $E$. Si ricavi la forma della traiettoria dalla sola (5), applicata a strati orizzontali sottilissimi, senza usare l’equazione del moto.

```svolgimento
In uno strato all’altezza $y$ la quantità di moto ha modulo $p(y) = \sqrt{2m(E - mgy)}$. Le superfici di separazione sono orizzontali, e la (5) afferma che $p\sin\theta$, con $\theta$ misurato dalla verticale, ha lo stesso valore in tutti gli strati. Si indichi con $P$ questo valore. Nel punto più alto la traiettoria è orizzontale, $\sin\theta = 1$, e quindi $P$ è la quantità di moto in quel punto.

La pendenza della curva è $dy/dx = \cos\theta/\sin\theta$, e il suo quadrato è

$$\left(\frac{dy}{dx}\right)^2 = \frac{1}{\sin^2\theta} - 1 = \frac{p(y)^2 - P^2}{P^2} = \frac{2m(E - mgy) - P^2}{P^2}.$$

Si indichi con $y_0$ l’altezza alla quale il numeratore si annulla, e si ponga $s = y_0 - y$. Allora

$$\frac{ds}{dx} = \frac{\sqrt{2m^2g}}{P}\,\sqrt{s},$$

e la soluzione che vale zero nel punto più alto, di ascissa $x_0$, è

$$y = y_0 - \frac{m^2g}{2P^2}\,(x - x_0)^2.$$

La traiettoria è una parabola, per la quale, ponendo $P = mv_x$, si riconosce l’espressione consueta $g(x - x_0)^2/2v_x^2$.

Il tempo non compare in alcun passaggio, poiché il principio di Maupertuis determina la forma della traiettoria e lascia indeterminata la legge oraria. Un raggio di luce descriverebbe la stessa curva in un mezzo il cui indice diminuisse verso l’alto come $\sqrt{E - mgy}$; l’aria sopra una strada rovente, che ha l’indice minore in basso, curva i raggi nel verso opposto e produce i miraggi.
```

## Problema: Estensione trasversale dei cammini che interferiscono {#spessore}

Fra una sorgente e un rivelatore distanti $L$ si considerino i percorsi composti di due segmenti che si incontrano a metà strada, a distanza $d$ dalla linea retta. Si stimi il valore di $d$ oltre il quale i contributi si annullano, e lo si calcoli per la luce verde, per un elettrone di 100 elettronvolt e per una palla da tennis, con $L$ uguale a un metro.

```svolgimento
La lunghezza del percorso è $2\sqrt{(L/2)^2 + d^2}$. Per $d$ molto minore di $L$ la radice si sviluppa al primo ordine, e la differenza rispetto alla linea retta è

$$\delta = 2\sqrt{\frac{L^2}{4} + d^2} - L \approx \frac{2d^2}{L}.$$

La differenza di fase è $2\pi\delta/\lambda$, e raggiunge mezzo giro quando $\delta = \lambda/2$, cioè per

$$d = \frac{\sqrt{\lambda L}}{2}.$$

I percorsi con deviazioni maggiori hanno fasi che variano sempre più rapidamente con $d$, e si annullano a vicenda.

Per la luce verde, con $\lambda = 0{,}5$ micrometri, si trova $d \approx 0{,}35$ millimetri. Per l’elettrone, con $\lambda = 0{,}123$ nanometri, $d \approx 5{,}5$ micrometri. Per la palla, con massa di 57 grammi e velocità di 30 metri al secondo, $\lambda = h/mv = 3{,}9 \cdot 10^{-34}$ metri e $d \approx 10^{-17}$ metri, circa un centesimo del raggio di un protone.

Lo spessore cresce come la radice della lunghezza d’onda e della distanza. Ne segue che la nozione di traiettoria è sempre approssimata, e che per un corpo macroscopico l’approssimazione è di gran lunga migliore di qualunque misura. Se si interpone un ostacolo che lascia passare soltanto una fenditura più stretta di $d$, la cancellazione dei percorsi laterali diventa incompleta e l’onda si allarga: è la diffrazione.
```
