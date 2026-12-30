---
titolo: Prodotto scalare e proiezioni
obiettivo: Ricavare dal prodotto scalare la proiezione ortogonale, applicarla al metodo dei minimi quadrati e interpretare geometricamente la regola di Born.
simbolo: misura
fonti: A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes, 1805 | C. F. Gauss, Theoria motus corporum coelestium, 1809 | A.-L. Cauchy, Cours d’analyse, 1821 | V. Bunjakovskij, Sur quelques inégalités concernant les intégrales, 1859 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | Å. Björck, Solving Linear Least Squares Problems by Gram-Schmidt Orthogonalization, 1967 | G. Salton, A. Wong, C. S. Yang, A Vector Space Model for Automatic Indexing, 1975 | S. M. Stigler, Gauss and the Invention of Least Squares, 1981 | S. J. Leon, Å. Björck, W. Gander, Gram-Schmidt Orthogonalization: 100 Years and More, 2013 | Lay, §§6.1–6.4, 6.7 | Zee, pp. 22–23
---
Le osservazioni di una cometa raccolte nel corso di molte notti forniscono in genere più dati di quanti siano i parametri dell’orbita. Per effetto degli errori di misura, le posizioni calcolate a partire da una singola orbita difficilmente coincidono con tutte quelle osservate. Nel 1805 Adrien-Marie Legendre propose di scegliere i parametri che rendono minima la somma dei quadrati degli scarti. Quando nel 1809 Carl Friedrich Gauss pubblicò lo stesso metodo, dichiarò di servirsene fin dal 1795, dando origine a una controversia sulla priorità.

Quando il modello dipende linearmente dai parametri, il problema dei minimi quadrati ammette una formulazione geometrica. I vettori delle previsioni formano un sottospazio dello spazio dei dati e la somma dei quadrati degli scarti è il quadrato della distanza fra il vettore delle osservazioni e quello delle previsioni. La ricerca dei parametri si riduce così al calcolo della proiezione ortogonale del vettore delle osservazioni su quel sottospazio.

Nella regola di Born la stessa costruzione si applica a un vettore di componenti complesse. Per calcolare la lunghezza della sua proiezione occorre estendere al campo complesso la definizione di prodotto scalare.

## Il prodotto scalare complesso e la norma {#prodotto}

Nel piano reale il prodotto scalare $a_1b_1 + a_2b_2$ di due vettori è uguale al prodotto delle loro lunghezze per il coseno dell’angolo compreso. In particolare, il prodotto di un vettore per sé stesso è il quadrato della sua lunghezza. Applicando la stessa formula alle componenti complesse di $(1, i)$ si otterrebbe $1 + i^2 = 0$, ossia una lunghezza nulla per un vettore diverso da zero. Si coniugano perciò le componenti del primo vettore e si definisce

$$\braket{\phi}{\psi} = \sum_{k=1}^{n} \phi_k^*\,\psi_k,$$

dove l’asterisco indica la coniugazione complessa. Il prodotto $\braket{\psi}{\psi}$ è ora la somma dei quadrati dei moduli delle componenti e la sua radice quadrata è la **norma** o **lunghezza** $\Vert \psi\Vert $ del vettore. Dalla (1) si ricavano le proprietà che definiscono un prodotto scalare su uno spazio vettoriale complesso qualsiasi,

$$\braket{\phi}{\psi} = \braket{\psi}{\phi}^*, \quad \bra{\phi}(a\ket{\psi} + b\ket{\chi}) = a\braket{\phi}{\psi} + b\braket{\phi}{\chi}, \quad \braket{\psi}{\psi} \geq 0,$$

dove nell’ultima relazione l’uguaglianza vale soltanto per il vettore nullo. Si adotta qui la convenzione, abituale in fisica, della linearità nel secondo argomento. Dalla simmetria per coniugazione espressa dalla prima uguaglianza segue che, nel primo argomento, gli scalari si coniugano. Il prodotto scalare di $a\ket{\phi}$ con $\ket{\psi}$ è quindi $a^*\braket{\phi}{\psi}$.

Nella notazione di Dirac, $\bra{\phi}$ indica la riga ottenuta trasponendo la colonna delle componenti e coniugandole. La (1) si legge quindi come il prodotto di una riga per una colonna.

Due vettori si dicono **ortogonali** quando il loro prodotto scalare è nullo. In tal caso, nello sviluppo del quadrato della norma di $\ket{\phi} + \ket{\psi}$ si annullano entrambi i termini misti e si ritrova il teorema di Pitagora,

$$\Vert \phi + \psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2.$$

Per due funzioni continue su un intervallo chiuso e limitato si può definire il prodotto scalare sostituendo la somma della (1) con l’integrale di $f(x)^*g(x)$ sull’intervallo. Quando si passa alle funzioni a quadrato integrabile occorre identificare le funzioni che differiscono solo su un insieme di misura nulla, come si vedrà nella lezione A.6.

## La proiezione ortogonale su una retta {#proiezione}

Fissato un vettore $\ket{e}$ di norma 1, i suoi multipli $c\ket{e}$ descrivono una retta. Per individuare il punto della retta più vicino a un vettore assegnato $\ket{\psi}$, si ponga $c_0 = \braket{e}{\psi}$ e si scomponga la differenza nella forma

$$\ket{\psi} - c\ket{e} = \left(\ket{\psi} - c_0\ket{e}\right) + (c_0 - c)\ket{e}.$$

Il primo addendo è ortogonale a $\ket{e}$, poiché $\braket{e}{\psi} - c_0\braket{e}{e} = 0$. Il secondo appartiene alla retta e il quadrato della sua norma è $|c_0 - c|^2$. Per il teorema di Pitagora il quadrato della distanza è la somma dei quadrati delle due norme. Al variare del punto sulla retta cambia soltanto il secondo termine, che si annulla per $c = c_0$. Il vettore corrispondente

$$P\ket{\psi} = \ket{e}\braket{e}{\psi}$$

si chiama **proiezione** ortogonale di $\ket{\psi}$ sulla retta generata da $\ket{e}$. La matrice $P = \ket{e}\bra{e}$ che associa a ogni vettore la sua proiezione si chiama **proiettore** ortogonale. Poiché lascia invariati i vettori della retta, una seconda applicazione conserva il risultato della prima, ossia $P^2 = P$.

```figura nome=proiezione
Il segmento tratteggiato congiunge il punto di coordinate 3 e 2 all’estremo del vettore in ambra. L’ascissa di questo estremo passa da 1,2 a 4,2 e infine a 3. Nell’ultima posizione il segmento è perpendicolare all’asse e la sua lunghezza è minima.
```

## La disuguaglianza di Cauchy e Schwarz {#cauchy}

Il vettore $\ket{\psi}$ è la somma della sua proiezione e del residuo che si ottiene nella (4) per $c = c_0$. Per il teorema di Pitagora, la differenza fra i quadrati delle norme del vettore e della proiezione è il quadrato della norma del residuo, da cui $\Vert \psi\Vert ^2 - |\braket{e}{\psi}|^2 \geq 0$. Scelto un vettore non nullo nella direzione della retta, si ponga $\ket{e} = \ket{\phi}/\Vert \phi\Vert $. Passando alle radici quadrate e moltiplicando per la norma del vettore scelto si ricava

$$|\braket{\phi}{\psi}| \leq \Vert \phi\Vert \,\Vert \psi\Vert ,$$

con uguaglianza se e solo se i vettori sono linearmente dipendenti. Infatti, quando il primo vettore è diverso da zero, l’uguaglianza richiede che il residuo si annulli e che il secondo vettore appartenga alla retta generata dal primo. Se il primo è nullo, entrambi i membri sono nulli.

Augustin-Louis Cauchy dimostrò la disuguaglianza per le somme nel 1821 e Viktor Bunjakovskij per gli integrali nel 1859. Hermann Schwarz ritrovò in seguito il risultato per gli integrali. Per due vettori reali non nulli, la (6) garantisce che il rapporto fra il prodotto scalare e il prodotto delle norme è compreso fra $-1$ e 1. Si può quindi definire l’angolo fra i vettori come l’arcocoseno di tale rapporto. La lezione A.4 applicherà la stessa disuguaglianza alla relazione di indeterminazione per le onde.

## Basi ortonormali e procedimento di Gram e Schmidt {#ortonormali}

Una base si dice **ortonormale** se i suoi vettori hanno norma 1 e sono a due a due ortogonali. In una base di questo tipo si può calcolare ciascuna coordinata con un solo prodotto scalare. Moltiplicando entrambi i membri dell’uguaglianza $\ket{\psi} = \sum_k c_k\ket{e_k}$ a sinistra per $\bra{e_j}$, si annullano per ortogonalità tutti i termini con indice diverso da quello scelto. Si ottiene così la prima delle tre identità

$$c_j = \braket{e_j}{\psi}, \quad \sum_{k=1}^{n} \ket{e_k}\bra{e_k} = I, \quad \Vert \psi\Vert ^2 = \sum_{k=1}^{n} |c_k|^2.$$

Sostituendo la prima uguaglianza nello sviluppo del vettore si ricava la seconda, detta **relazione di completezza**. Essa esprime il fatto che le proiezioni sulle direzioni della base, sommate fra loro, restituiscono il vettore iniziale. La terza uguaglianza segue applicando il teorema di Pitagora alle $n$ proiezioni ortogonali. Per le serie di Fourier la corrispondente identità prende il nome da Marc-Antoine Parseval.

Per costruire una base ortonormale a partire da una base qualsiasi si usa il procedimento che prende il nome da Jørgen Pedersen Gram ed Erhard Schmidt. Una variante, ripresa alla fine della lezione, compare già nei calcoli di Pierre-Simon Laplace sui minimi quadrati. Dopo aver diviso il primo vettore per la sua norma, si sottrae al secondo la proiezione sulla direzione del primo e si normalizza il residuo. In generale, una volta costruiti i vettori ortonormali $\ket{e_1}, \ldots, \ket{e_{k-1}}$, si calcola

$$\ket{r_k} = \ket{b_k} - \sum_{j=1}^{k-1} \ket{e_j}\braket{e_j}{b_k}, \quad \ket{e_k} = \frac{\ket{r_k}}{\Vert r_k\Vert }.$$

Per ciascuna delle direzioni già costruite, la (8) sottrae esattamente la componente del nuovo vettore lungo quella direzione. Il residuo è quindi ortogonale ai vettori precedenti e ha norma positiva, altrimenti $\ket{b_k}$ sarebbe una combinazione dei vettori precedenti. Aggiungendo al residuo le componenti sottratte si ricostruisce il vettore di partenza. I primi $k$ vettori delle due basi generano dunque lo stesso sottospazio.

```figura nome=ortogonali
Il primo vettore, in azzurro, viene normalizzato. Dal secondo, in ambra, si sottrae la proiezione sulla prima direzione. Normalizzando il residuo si ottiene il secondo vettore della base ortonormale.
```

## Proiezione su un sottospazio e retta dei minimi quadrati {#vicino}

Sia $W$ un sottospazio con base ortonormale $\ket{e_1}, \ldots, \ket{e_m}$ e sia $P$ la somma dei proiettori sulle direzioni della base. Sottraendo a un vettore tutte le sue componenti lungo queste direzioni, si ottiene un residuo ortogonale all’intero sottospazio.

**Teorema.** Fra tutti i vettori di $W$, il più vicino a $\ket{\psi}$ è la proiezione $P\ket{\psi}$. Il residuo $\ket{\psi} - P\ket{\psi}$ è ortogonale a $W$ e questa condizione caratterizza univocamente la proiezione.

Per ogni vettore $\ket{w}$ di $W$ si ha $\ket{\psi} - \ket{w} = (\ket{\psi} - P\ket{\psi}) + (P\ket{\psi} - \ket{w})$. Il primo addendo è ortogonale a ciascun vettore della base di $W$ e quindi anche al secondo addendo, che appartiene a $W$. Per il teorema di Pitagora il quadrato della distanza è la somma di una quantità fissa e del quadrato della norma del secondo addendo. Il minimo si raggiunge soltanto per $\ket{w} = P\ket{\psi}$.

Per provare l’unicità si supponga che due punti del sottospazio diano entrambi residui ortogonali al sottospazio stesso. La differenza fra i residui è ancora ortogonale al sottospazio, ma vi appartiene perché coincide, a meno del segno, con la differenza fra i due punti. È dunque ortogonale a sé stessa e ha norma nulla, per cui i due punti coincidono.

Si considerino ora quattro misure $y = (1, 2, 2, 4)$, eseguite agli istanti $x = 0, 1, 2, 3$. Si vuole approssimare l’andamento dei dati con una legge della forma $y = a + bx$. Alle quattro ascisse, i valori previsti dalla retta costituiscono il vettore $a\mathbf{u} + b\mathbf{x}$, dove $\mathbf{u} = (1, 1, 1, 1)$ e $\mathbf{x} = (0, 1, 2, 3)$. Al variare dei parametri $a$ e $b$ questo vettore descrive un piano nello spazio a quattro dimensioni.

La somma dei quadrati degli scarti verticali nel grafico delle misure è il quadrato della distanza fra il vettore dei dati e quello delle previsioni. Per il teorema appena dimostrato, il minimo si ottiene imponendo che il residuo sia ortogonale a entrambi i generatori del piano, $\mathbf{u}$ e $\mathbf{x}$. Annullando i due prodotti scalari si trovano le equazioni

$$4a + 6b = 9, \quad 6a + 14b = 18.$$

Il sistema ha per soluzione $a = 0{,}9$ e $b = 0{,}9$. Nei primi membri della (9) i coefficienti $4$ e $14$ sono i quadrati delle norme di $\mathbf{u}$ e $\mathbf{x}$, mentre $6$ è il loro prodotto scalare. I termini noti $9$ e $18$ sono i prodotti scalari dei due generatori con il vettore delle misure.

```figura nome=retta
I segmenti color ambra indicano gli scarti verticali fra le misure e le previsioni. La somma dei loro quadrati vale 4,75 per la retta orizzontale passante per la media, 1 per la retta che passa per tre dei quattro punti e 0,7 per la retta dei minimi quadrati.
```

## La regola di Born per una misura proiettiva {#misura}

Si consideri uno stato puro rappresentato da un vettore di norma 1 e una misura proiettiva con $n$ esiti, ciascuno associato a una direzione della base ortonormale $\ket{e_1}, \ldots, \ket{e_n}$. Nella formulazione moderna della regola proposta da Max Born nel 1926, la probabilità dell’esito $k$ è

$$p_k = |\braket{e_k}{\psi}|^2,$$

ossia il quadrato della norma della proiezione sulla direzione corrispondente. Attribuire a questo numero il significato di probabilità è il contenuto fisico della regola di Born. La normalizzazione segue dalla terza identità della (7). Qualunque sia la base ortonormale scelta per la misura, la somma delle probabilità coincide con il quadrato della norma dello stato iniziale e vale quindi 1.

Nel piano delle ampiezze reali, il programma prepara uno stato inclinato di 60° rispetto a $\ket{0}$ e calcola le probabilità per una base il cui primo vettore è inclinato di 15° rispetto allo stesso asse. La porta di rotazione attorno all’asse y richiede come parametro il doppio dell’angolo di rotazione nel piano delle ampiezze, come si vedrà nella lezione A.8.

```esempio vista=results
// Il circuito calcola le probabilità di una misura in una base ruotata di 15°.

// Lo stato iniziale del qubit coincide con il primo vettore della base di calcolo.
qubit q;
// Il parametro di 120° produce una rotazione di 60° nel piano delle ampiezze reali.
ry(2 * pi/3) q;
// La rotazione di −15° porta la prima direzione di misura sull’asse dello stato zero.
ry(-pi/6) q;
```
```uscita
0 1/2
1 1/2
```

La seconda rotazione sottrae 15° ai 60° della preparazione. Il vettore risultante forma un angolo di 45° con ciascun asse, per cui le proiezioni hanno uguale lunghezza e la regola di Born assegna a ciascun esito probabilità un mezzo.

Per distinguere con certezza due stati puri in una sola prova, gli esiti possibili per l’uno devono essere esclusi per l’altro. In una base di misura con questa proprietà, per ogni indice almeno una delle due componenti è nulla. Il prodotto scalare della (1) si annulla quindi termine per termine. Viceversa, se i vettori sono ortogonali, si può completare la coppia a una base ortonormale e distinguere gli stati mediante la misura corrispondente. Il modulo 7 esamina le conseguenze di questo vincolo per la comunicazione quantistica.

## Il confronto fra vettori nella ricerca documentale e nella misura quantistica {#classico}

Nel modello di ricerca documentale proposto nel 1975 da Gerard Salton, A. Wong e C. S. Yang, a ciascun termine dell’indice corrisponde una coordinata. Un documento e una richiesta si rappresentano mediante vettori reali le cui componenti esprimono il peso dei termini. Per vettori non nulli, dividendo il prodotto scalare per il prodotto delle norme si ottiene il coseno dell’angolo compreso, un indice di somiglianza che resta invariato se si moltiplicano tutti i pesi di un documento per lo stesso fattore positivo.

Per due vettori reali di cui si conoscano tutte le componenti, il calcolo diretto del prodotto scalare richiede $n$ moltiplicazioni seguite dalla somma dei prodotti. Se invece si sa preparare ripetutamente uno stato quantistico e misurare la proiezione sulla direzione di un secondo stato, la frequenza dell’esito corrispondente stima $|\braket{\phi}{\psi}|^2$. Per prove indipendenti l’errore standard della frequenza decresce come l’inverso della radice quadrata del numero di prove.

Anche se la singola misura richiedesse un numero di operazioni molto inferiore a $n$, il confronto dei costi dovrebbe includere le ripetizioni necessarie per raggiungere la precisione voluta, la preparazione dello stato e la realizzazione della misura.

La precisione interviene anche nella costruzione della base con la (8). Se un vettore è quasi contenuto nel sottospazio già generato, il residuo si ottiene sottraendo vettori molto vicini e gli errori di arrotondamento possono comprometterne l’ortogonalità. Nel 1967 Åke Björck studiò la variante modificata del procedimento di Gram e Schmidt, nella quale ogni nuova proiezione si calcola sul residuo aggiornato dopo la sottrazione precedente. Le due versioni sono equivalenti in aritmetica esatta, mentre in virgola mobile la variante modificata conserva in genere meglio l’ortogonalità.

## Problema: Proiezione su un piano nello spazio complesso {#base_complessa}

Si costruisca con il procedimento di Gram e Schmidt una base ortonormale del piano generato da $\ket{b_1} = (1, i, 0)$ e $\ket{b_2} = (1, 0, 1)$. Si determini quindi il punto del piano più vicino a $(0, 0, 1)$.

```svolgimento
Poiché il quadrato della norma di $\ket{b_1}$ vale $1 + |i|^2 = 2$, normalizzando il primo vettore si ottiene $\ket{e_1} = (1, i, 0)/\sqrt{2}$. Per calcolare la componente del secondo vettore lungo questa direzione si esegue il prodotto scalare

$$\braket{e_1}{b_2} = \frac{1 \cdot 1 + (-i) \cdot 0 + 0 \cdot 1}{\sqrt{2}} = \frac{1}{\sqrt{2}},$$

in cui la coniugazione cambia il segno della seconda componente del primo vettore. Sottraendo la proiezione dal secondo vettore si ottiene il residuo

$$\ket{r_2} = (1, 0, 1) - \frac{1}{2}(1, i, 0) = \left(\frac{1}{2}, -\frac{i}{2}, 1\right),$$

che ha norma al quadrato $1/4 + 1/4 + 1 = 3/2$. L’ortogonalità al primo vettore si verifica calcolando il prodotto scalare $1 \cdot \frac{1}{2} + (-i)(-\frac{i}{2}) = \frac{1}{2} + \frac{i^2}{2} = 0$. Dividendo il residuo per la sua norma si ottiene dunque $\ket{e_2} = \sqrt{2/3}\,(1/2, -i/2, 1)$.

Il punto del piano più vicino a $\ket{\psi} = (0, 0, 1)$ si trova sommando le proiezioni sulle due direzioni ortonormali. Poiché $\braket{e_1}{\psi} = 0$ e $\braket{e_2}{\psi} = \sqrt{2/3}$, contribuisce soltanto la seconda proiezione e si ha

$$P\ket{\psi} = \frac{2}{3}\left(\frac{1}{2}, -\frac{i}{2}, 1\right) = \left(\frac{1}{3}, -\frac{i}{3}, \frac{2}{3}\right).$$

Il residuo $(-1/3, i/3, 1/3)$ è ortogonale a entrambi i generatori iniziali. Calcolando il prodotto scalare di $\ket{b_1}$ con il residuo si ottiene $-\frac{1}{3} + (-i)\frac{i}{3} = -\frac{1}{3} + \frac{1}{3} = 0$ e ripetendo il calcolo per $\ket{b_2}$ si trova $-\frac{1}{3} + \frac{1}{3} = 0$. Il quadrato della distanza minima è dunque $3 \cdot \frac{1}{9} = \frac{1}{3}$. Sommandolo al quadrato della norma della proiezione, pari a $2/3$, si ritrova il quadrato della norma del vettore iniziale, che vale 1.
```

## Problema: Approssimazione del valore assoluto con un polinomio di secondo grado {#parabola}

Fra i polinomi reali della forma $a + bx^2$ si determini quello che rende minimo l’integrale di $(|x| - a - bx^2)^2$ sull’intervallo fra $-1$ e 1.

```svolgimento
Assumendo come prodotto scalare di due funzioni reali l’integrale del loro prodotto fra $-1$ e 1, il minimo si ottiene proiettando $|x|$ sul piano generato dalle funzioni 1 e $x^2$. Il residuo deve essere ortogonale a entrambe.

Per scrivere i prodotti scalari occorrono gli integrali fra $-1$ e 1 delle funzioni $1$, $x^2$, $x^4$, $|x|$ e $|x|\,x^2$. Poiché sono tutte pari, si può integrare fra zero e uno e raddoppiare il risultato. Si trovano rispettivamente $2$, $2/3$, $2/5$, $1$ e $1/2$. Annullando i prodotti scalari del residuo con i due generatori si ottengono le equazioni

$$2a + \frac{2}{3}b = 1, \quad \frac{2}{3}a + \frac{2}{5}b = \frac{1}{2}.$$

Dalla prima equazione si ricava $a = \frac{1}{2} - \frac{b}{3}$. Sostituendo nella seconda si trova $\frac{1}{3} - \frac{2b}{9} + \frac{2b}{5} = \frac{1}{2}$, ossia $\frac{8b}{45} = \frac{1}{6}$. I due coefficienti valgono quindi

$$b = \frac{15}{16}, \quad a = \frac{3}{16}.$$

Per valutare l’errore dell’approssimazione $(3 + 15x^2)/16$ si applica il teorema di Pitagora. Dal quadrato della norma di $|x|$, pari a $2/3$, si sottrae quello della proiezione. Poiché il residuo è ortogonale alla proiezione, il quadrato della norma di quest’ultima coincide con il suo prodotto scalare con $|x|$ e vale $a \cdot 1 + b \cdot \frac{1}{2} = \frac{3}{16} + \frac{15}{32} = \frac{21}{32}$. L’integrale minimo dell’errore al quadrato è dunque $\frac{64 - 63}{96} = \frac{1}{96}$, circa l’1,6% del quadrato della norma di $|x|$.

La costruzione della proiezione richiede soltanto gli integrali dei prodotti della funzione con i due generatori, una volta noti i prodotti scalari fra questi ultimi. Si può dunque approssimare $|x|$ ai minimi quadrati sull’intero intervallo, benché la funzione non sia derivabile nell’origine e non ammetta in quel punto uno sviluppo in serie di Taylor.
```

## Problema: L’identità di polarizzazione e le matrici che conservano la norma {#lunghezze}

Si ricavino la parte reale e la parte immaginaria del prodotto scalare di due vettori a partire dalle norme di loro combinazioni lineari. Si dimostri quindi che una matrice quadrata complessa che conserva la norma di ogni vettore è unitaria.

```svolgimento
Scelto uno scalare $c$ di modulo unitario, si sviluppi il quadrato della norma di $\ket{\phi} + c\ket{\psi}$ mediante le proprietà (2). Si ottiene

$$\Vert \phi + c\psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2 + c\braket{\phi}{\psi} + c^*\braket{\psi}{\phi}.$$

Gli ultimi due termini sono l’uno il coniugato dell’altro e la loro somma è il doppio della parte reale di $c\braket{\phi}{\psi}$. Sottraendo all’uguaglianza ottenuta per $c = 1$ quella ottenuta per $c = -1$, si eliminano i quadrati delle norme dei due vettori e si ricava

$$\text{Re}\,\braket{\phi}{\psi} = \frac{\Vert \phi + \psi\Vert ^2 - \Vert \phi - \psi\Vert ^2}{4}.$$

Per $c = -i$, la parte reale di $-i\braket{\phi}{\psi}$ coincide con la parte immaginaria di $\braket{\phi}{\psi}$. Sottraendo anche in questo caso le espressioni corrispondenti a due coefficienti opposti si trova

$$\text{Im}\,\braket{\phi}{\psi} = \frac{\Vert \phi - i\psi\Vert ^2 - \Vert \phi + i\psi\Vert ^2}{4}.$$

Le due uguaglianze costituiscono l’identità di polarizzazione in forma complessa. Per determinare il prodotto scalare bastano quindi le norme delle quattro combinazioni indicate.

Sia $U$ una matrice quadrata tale che $\Vert U\psi\Vert  = \Vert \psi\Vert $ per ogni $\ket{\psi}$. Per la linearità di $U$ e per l’ipotesi sulla norma, il vettore $U\ket{\phi} + cU\ket{\psi} = U(\ket{\phi} + c\ket{\psi})$ ha la stessa norma di $\ket{\phi} + c\ket{\psi}$. Applicando le due uguaglianze precedenti ai vettori trasformati si ritrovano dunque le stesse parti reale e immaginaria del prodotto scalare iniziale, ossia $\bra{\phi}U^\dagger U\ket{\psi} = \braket{\phi}{\psi}$ per ogni coppia di vettori.

Scegliendo come argomenti tutte le coppie di vettori della base canonica si ottiene, elemento per elemento, $U^\dagger U = I$. Poiché la matrice è quadrata, questa condizione ne dimostra l’unitarietà.

In uno spazio degli stati di dimensione finita, un’evoluzione lineare che conserva la norma di tutti i vettori e agisce sullo stesso spazio è pertanto unitaria. Conserva anche i prodotti scalari e quindi l’ortogonalità fra stati distinguibili con certezza.
```
