---
titolo: Onde e modi
obiettivo: Ricavare l’equazione delle onde, risolverla come somma di onde viaggianti e di modi stazionari, e distinguere la velocità di una cresta da quella di un pacchetto.
simbolo: onda
fonti: J. le Rond d’Alembert, Recherches sur la courbe que forme une corde tenduë mise en vibration, 1747 | D. Bernoulli, Réflexions et éclaircissemens sur les nouvelles vibrations des cordes, 1753 | W. R. Hamilton, Researches Respecting Vibration, Connected with the Theory of Light, 1839 | Lord Rayleigh, On Progressive Waves, 1877 | T. H. Havelock, The Propagation of Disturbances in Dispersive Media, 1914 | R. Courant, K. Friedrichs, H. Lewy, Über die partiellen Differenzengleichungen der mathematischen Physik, 1928 | K. Karplus, A. Strong, Digital Synthesis of Plucked-String and Drum Timbres, 1983 | G. F. Wheeler, W. P. Crummett, The Vibrating String Controversy, 1987 | Halliday, Resnick, Walker, §§16.1–16.7 | Lay, §6.8
---
Per specificare lo stato di una particella vincolata a una retta bastano due numeri, mentre per una corda vibrante occorre assegnare lo spostamento e la velocità di ogni suo punto. Nel 1747 Jean le Rond d’Alembert formulò l’equazione del moto della corda e ne espresse la soluzione come somma di due onde che si propagano in versi opposti. Pochi anni dopo Daniel Bernoulli propose una rappresentazione in termini di modi stazionari. La controversia sulla generalità di questa seconda rappresentazione, ricordata nella lezione 4 di Algebra, riguardava le condizioni di equivalenza fra le due soluzioni.

Entrambe le descrizioni si conservano nella meccanica quantistica, dove i modi stazionari diventano gli stati di energia definita, e i gruppi di onde che viaggiano rappresentano particelle in movimento. Quale sia la velocità di un gruppo, questione che gli studiosi dell’ottica avevano affrontato nell’Ottocento, divenne perciò un problema di primo piano quando Louis de Broglie associò un’onda all’elettrone.

## Il limite continuo di una catena di masse {#corda}

La lezione 7 di Algebra studia un filo teso che porta alcune perline di massa $m$ a distanza $a$. Se $\tau$ è la tensione e $u_j$ lo spostamento trasversale della perlina $j$, la legge di Newton per piccoli spostamenti è

$$m\,\frac{d^2u_j}{dt^2} = \frac{\tau}{a}\,(u_{j-1} - 2u_j + u_{j+1}).$$

Si facciano ora diminuire insieme la distanza e la massa, mantenendo costante la densità $\mu = m/a$. Gli spostamenti diventano i valori di una funzione $u(x, t)$ in punti sempre più vicini, e la differenza fra parentesi, divisa per $a^2$, tende alla derivata seconda rispetto a $x$. Dalla (1) si ottiene l’**equazione delle onde**

$$\frac{\partial^2u}{\partial t^2} = v^2\,\frac{\partial^2u}{\partial x^2}, \quad v = \sqrt{\frac{\tau}{\mu}}.$$

La stessa equazione descrive il suono in un tubo e il campo elettromagnetico nel vuoto, con un significato diverso di $u$ e di $v$. È lineare e omogenea, e le sue soluzioni formano uno spazio vettoriale.

## Onde viaggianti {#viaggianti}

Una forma qualsiasi $f$ che si sposti rigidamente verso destra con velocità $v$ è descritta da $u(x, t) = f(x - vt)$. Derivando due volte rispetto al tempo si ottiene $v^2f''$, e rispetto alla posizione $f''$: la (2) è soddisfatta, e lo stesso vale per una forma che si muova verso sinistra. La soluzione di d’Alembert è la somma delle due,

$$u(x, t) = f(x - vt) + g(x + vt),$$

ed è la più generale, perché con una scelta opportuna di $f$ e $g$ si soddisfano condizioni iniziali arbitrarie. Se per esempio la corda viene lasciata andare da ferma nella forma $u_0(x)$, si ha $f = g = u_0/2$: la deformazione si divide in due metà uguali che si allontanano.

In un estremo fisso, posto in $x = 0$, lo spostamento deve essere sempre nullo. La (3) impone allora $f(-vt) + g(vt) = 0$ per ogni $t$, cioè

$$g(s) = -f(-s).$$

L’onda riflessa ha la forma di quella incidente, rovesciata sia nel verso di propagazione sia nel segno. L’inversione del segno equivale a uno sfasamento di mezzo giro, e uno sfasamento analogo si incontrerà nella lezione 6, quando un’ampiezza quantistica viene riflessa da un gradino di potenziale.

```figura nome=viaggio
Le equazioni (3) e (4) descrivono la propagazione dell’impulso lungo la corda e la sua riflessione all’estremo fisso.
```

## Modi stazionari {#stazionari}

Una corda di lunghezza $L$ fissata a entrambi gli estremi rimanda indietro ogni onda, e dopo il tempo $2L/v$ la forma iniziale si ripresenta identica. Fra tutti i moti ve ne sono alcuni nei quali la forma non cambia affatto e ne varia soltanto l’ampiezza. Si ottengono sommando due onde sinusoidali uguali che viaggiano in versi opposti,

$$\frac{1}{2}\sin(kx - \omega t) + \frac{1}{2}\sin(kx + \omega t) = \sin kx\,\cos\omega t, \quad \omega = kv,$$

e soddisfano la condizione agli estremi se $k = n\pi/L$, con $n$ intero positivo. Le frequenze corrispondenti sono multiple della prima. Il moto generale di una corda lasciata andare da ferma si scrive, con i coefficienti di Fourier $b_n$ della forma iniziale,

$$u(x, t) = \sum_{n=1}^{\infty} b_n\,\sin\frac{n\pi x}{L}\,\cos\frac{n\pi vt}{L}.$$

Ogni termine evolve per conto proprio, e ricomporre la somma a un istante successivo richiede soltanto di aggiornare i coseni.

```figura nome=pizzico
Il moto della corda pizzicata a un terzo della sua lunghezza è rappresentato per mezzo periodo in assenza di attrito.
```

Il moto di una corda pizzicata è assai diverso da quello di una sinusoide. La forma triangolare perde la punta, che si divide in due spigoli diretti verso gli estremi, e fra di essi la corda si mantiene parallela a sé stessa. La (3) lo spiega senza calcoli, perché la somma di due triangoli traslati è composta di segmenti; la (6) produce lo stesso risultato mediante una somma di infiniti termini. La prima descrizione è vantaggiosa quando interessa la forma in un istante, la seconda quando interessano le frequenze.

## L’energia dei modi {#energia}

L’energia di un tratto di corda è la somma di quella cinetica, $\frac{1}{2}\mu(\partial u/\partial t)^2$ per unità di lunghezza, e di quella dovuta all’allungamento, $\frac{1}{2}\tau(\partial u/\partial x)^2$. Sostituendo la (6) e integrando, i prodotti fra modi diversi danno contributo nullo per l’ortogonalità delle sinusoidi, e si trova

$$E = \sum_{n=1}^{\infty} \frac{\mu L}{4}\,\omega_n^2\,b_n^2.$$

L’energia complessiva è la somma delle energie dei singoli modi, ciascuna costante nel tempo, sicché una corda equivale a una collezione di oscillatori armonici indipendenti, uno per ogni valore di $n$, e il suo stato si riduce all’elenco delle rispettive variabili complesse $a_n$ introdotte nella lezione precedente. Lo stesso argomento vale per il campo elettromagnetico in una cavità: Planck ne calcolò lo spettro attribuendo a ogni oscillatore un’energia media, e la teoria quantistica del campo assegna a ciascuno di essi livelli discreti, il cui numero d’ordine è il numero dei fotoni.

## La dispersione {#dispersione}

Che nell’equazione (2) ogni onda sinusoidale viaggi con la stessa velocità è una conseguenza dell’approssimazione continua. Cercando nella (1) una soluzione della forma $e^{i(kja - \omega t)}$ e indicando con $\omega_0$ la quantità $\sqrt{\tau/ma}$, si ottiene la **relazione di dispersione**

$$\omega(k) = 2\omega_0\left|\sin\frac{ka}{2}\right|.$$

Per lunghezze d’onda molto maggiori di $a$ il seno si confonde con il proprio argomento, e si ha $\omega = \omega_0ak = vk$. Quando la lunghezza d’onda diventa confrontabile con la distanza fra le perline la pulsazione cresce più lentamente di $k$, e non supera mai $2\omega_0$. Ogni mezzo reale possiede una propria relazione $\omega(k)$. Per le onde sulla superficie dell’acqua profonda è $\omega = \sqrt{gk}$, per la luce nel vetro la deviazione dalla proporzionalità produce i colori del prisma, e per un elettrone libero la lezione 4 troverà $\omega = \hbar k^2/2m$.

## Velocità di fase e velocità di gruppo {#gruppo}

La cresta di un’onda sinusoidale si sposta con la **velocità di fase** $\omega/k$. Un’onda di questo tipo è però estesa a tutto lo spazio e identica in ogni punto, e non può trasportare un segnale né rappresentare un oggetto localizzato, per il quale occorre sovrapporre onde con numeri d’onda diversi. Il caso più semplice è la somma di due onde uguali con numeri d’onda $k \pm \kappa$ e pulsazioni $\omega \pm \epsilon$:

$$\cos[(k + \kappa)x - (\omega + \epsilon)t] + \cos[(k - \kappa)x - (\omega - \epsilon)t] = 2\cos(\kappa x - \epsilon t)\,\cos(kx - \omega t).$$

Il secondo fattore è un’oscillazione rapida che avanza con la velocità di fase. Il primo la racchiude in un profilo più lento, che avanza con velocità $\epsilon/\kappa$. Per un gruppo composto di molte onde con numeri d’onda vicini a $k$ il rapporto diventa la derivata

$$v_g = \frac{d\omega}{dk},$$

la **velocità di gruppo**. Per giustificarla si scriva il gruppo come un integrale di onde $e^{i(kx - \omega(k)t)}$ con ampiezze concentrate intorno a $k_0$, e si sviluppi la pulsazione al primo ordine, $\omega(k) \approx \omega_0 + v_g(k - k_0)$. L’integrale si riduce al prodotto dell’onda con numero d’onda $k_0$ per una funzione della sola combinazione $x - v_gt$, che si sposta quindi senza deformarsi. I termini del secondo ordine, trascurati in questo calcolo, provocano un allargamento graduale, che la lezione 5 esaminerà per l’elettrone.

```figura nome=gruppo
La sfera segue la cresta di un’onda in acqua profonda, dove la velocità di fase è doppia rispetto alla velocità di gruppo.
```

Nel suo studio sulla velocità di gruppo Hamilton trattò la propagazione di un gruppo in un mezzo dispersivo nel 1839, e ne pubblicò soltanto brevi riassunti, che rimasero senza seguito. George Gabriel Stokes assegnò la questione come tema d’esame a Cambridge nel 1876, Lord Rayleigh ne sviluppò la teoria a partire dal 1877, e il lavoro di Hamilton tornò alla luce nel 1914, quando Thomas Havelock lo segnalò in una monografia.

Per una particella libera la relazione $\omega = \hbar k^2/2m$ fornisce una velocità di gruppo $\hbar k/m$, doppia di quella di fase. Poiché la quantità di moto è $\hbar k$, la velocità di gruppo coincide con quella della particella classica, e l’altra è priva di significato diretto. Il risultato è una delle ragioni per le quali l’idea di de Broglie apparve plausibile.

## Simulazione delle onde mediante modi normali e differenze finite {#classico}

Alle due rappresentazioni del moto della corda corrispondono algoritmi con costi diversi. Il metodo dei modi normali determina i coefficienti mediante la trasformata di Fourier, li moltiplica per i rispettivi fattori cosinusoidali e ricostruisce il profilo della corda in un istante assegnato con un numero di operazioni proporzionale a $N\log N$. Il metodo basato sulla (3) utilizza una memoria circolare di $2N$ celle nella quale lo scorrimento dei valori, con inversione di segno agli estremi, richiede a ogni passo il solo aggiornamento di un indice. Nel 1983 Kevin Karplus e Alex Strong impiegarono un procedimento di questo tipo per sintetizzare il suono in tempo reale con i microprocessori dell’epoca, simulando lo smorzamento mediante una media fra celle adiacenti.

Un terzo programma sostituisce le derivate con differenze, e calcola il valore in un punto al tempo successivo dai valori nel punto stesso e nei due adiacenti. Richard Courant, Kurt Friedrichs e Hans Lewy dimostrarono nel 1928 che un procedimento siffatto può convergere soltanto se in un passo di durata $h$ l’onda percorre una distanza non superiore a quella fra due punti, $vh \leq a$. La ragione è che il valore esatto dipende dai dati contenuti in un intervallo di ampiezza $2vt$, sicché un programma che consulti un intervallo minore trascura una parte dei dati necessari. Una limitazione simile vale per un circuito quantistico composto di porte fra qubit adiacenti, nel quale dopo $d$ strati una misura può dipendere soltanto dai qubit che distano al più $d$ posti.

## Problema: Riflessione e trasmissione alla giunzione fra due corde {#giunzione}

Una corda di densità $\mu_1$ è annodata nell’origine a una di densità $\mu_2$, con la stessa tensione. Un’onda di ampiezza 1 giunge dalla prima. Si calcolino le ampiezze dell’onda riflessa e di quella trasmessa, e si verifichi la conservazione dell’energia.

```svolgimento
La pulsazione $\omega$ è la stessa nelle due corde, perché il nodo si muove con una sola frequenza. I numeri d’onda sono $k_1 = \omega/v_1$ e $k_2 = \omega/v_2$. Si usino onde complesse e si ometta il fattore comune $e^{-i\omega t}$:

$$u = e^{ik_1x} + r\,e^{-ik_1x} \text{ per } x < 0, \quad u = t\,e^{ik_2x} \text{ per } x > 0.$$

Nel nodo lo spostamento è lo stesso dalle due parti, e anche la derivata deve essere continua: la forza trasversale è la tensione moltiplicata per la pendenza, e una differenza finita, agendo su un nodo privo di massa, produrrebbe un’accelerazione infinita. Le due condizioni sono

$$1 + r = t, \quad k_1(1 - r) = k_2t,$$

e hanno per soluzione

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

L’energia trasportata nell’unità di tempo da un’onda di ampiezza $A$ è proporzionale a $\mu v\omega^2|A|^2$. Poiché $\mu v = \tau/v = \tau k/\omega$, a parità di tensione e di pulsazione essa è proporzionale a $k|A|^2$. Si calcoli

$$k_1r^2 + k_2t^2 = \frac{k_1(k_1 - k_2)^2 + 4k_1^2k_2}{(k_1 + k_2)^2} = \frac{k_1(k_1 + k_2)^2}{(k_1 + k_2)^2} = k_1,$$

che è l’energia incidente.

Se la seconda corda è molto più pesante, $k_2$ cresce e $r$ tende a $-1$, e il nodo si comporta come un estremo fisso; se le corde sono uguali la riflessione scompare. Le stesse due condizioni, continuità della funzione e della derivata, si imporranno alla funzione d’onda di un elettrone che incontra un gradino di potenziale, e daranno le stesse formule.
```

## Problema: Velocità di fase e di gruppo in tre mezzi {#mezzi}

Si calcolino le velocità di fase e di gruppo per la catena di perline con $ka = \pi/2$ e con $ka = \pi$, per le onde del mare aperto con lunghezza d’onda di 100 metri, e per una relazione della forma $\omega = Ck^2$.

```svolgimento
Per la catena la velocità di fase è $2\omega_0\sin(ka/2)/k$, e quella di gruppo, derivando la (8), è $\omega_0a\cos(ka/2)$. Con $v = \omega_0a$:

| $ka$ | Velocità di fase | Velocità di gruppo |
|---|---|---|
| vicino a $0$ | $v$ | $v$ |
| $\pi/2$ | $0{,}900\,v$ | $0{,}707\,v$ |
| $\pi$ | $0{,}637\,v$ | $0$ |

Per $ka = \pi$ perline vicine oscillano in versi opposti, l’onda è stazionaria, e un gruppo formato intorno a questo numero d’onda resta fermo.

Per l’acqua profonda $\omega = \sqrt{gk}$, e

$$\frac{\omega}{k} = \sqrt{\frac{g}{k}}, \quad \frac{d\omega}{dk} = \frac{1}{2}\sqrt{\frac{g}{k}}.$$

Con $k = 2\pi/100$ per metro e $g = 9{,}81$ metri al secondo quadrato, la velocità di fase è 12,5 metri al secondo e quella di gruppo 6,2. Chi osserva un treno di onde al largo vede le creste nascere dietro il gruppo, attraversarlo e svanire sul davanti. L’energia, e con essa la mareggiata, giunge a riva con la velocità minore.

Se $\omega = Ck^2$, la velocità di fase è $Ck$ e quella di gruppo $2Ck$: il profilo sorpassa le creste. È il caso dell’elettrone libero, con $C = \hbar/2m$.
```

## Problema: L’energia di una corda pizzicata {#energia_corda}

Una corda viene tirata nel punto medio di una quantità $h$ piccola rispetto a $L$ e lasciata andare. Si calcoli l’energia iniziale e si mostri che è uguale alla somma delle energie dei modi. Si determini quale parte appartenga al primo.

```svolgimento
All’inizio la corda è ferma e l’energia è dovuta al solo allungamento. La pendenza vale $2h/L$ nella prima metà e $-2h/L$ nella seconda, e quindi

$$E = \frac{\tau}{2}\int_0^L\left(\frac{\partial u}{\partial x}\right)^2dx = \frac{\tau}{2}\,\frac{4h^2}{L^2}\,L = \frac{2\tau h^2}{L}.$$

I coefficienti di Fourier, calcolati nella lezione 4 di Algebra, sono $b_n = 8h/(\pi^2n^2)$ in valore assoluto per $n$ dispari, e zero per $n$ pari. Le pulsazioni sono $\omega_n = n\pi v/L$, con $v^2 = \tau/\mu$. L’energia del modo $n$ è

$$E_n = \frac{\mu L}{4}\,\frac{n^2\pi^2\tau}{\mu L^2}\,\frac{64h^2}{\pi^4n^4} = \frac{16\,\tau h^2}{\pi^2L}\,\frac{1}{n^2}.$$

La somma degli inversi dei quadrati degli interi dispari è $\pi^2/8$, e si ottiene

$$\sum_{n} E_n = \frac{16\,\tau h^2}{\pi^2L}\,\frac{\pi^2}{8} = \frac{2\tau h^2}{L},$$

in accordo con il calcolo diretto. La parte del primo modo è $8/\pi^2$, circa l’81%, e quella del terzo il 9%.

Il risultato è un caso della relazione di Parseval, applicata alla derivata di $u$. In meccanica quantistica la stessa somma darà l’energia media di uno stato composto di più livelli, con le probabilità al posto dei quadrati dei coefficienti.
```
