---
titolo: Spazi di funzioni
obiettivo: Estendere alle funzioni i concetti di norma, base e operatore e precisare il significato degli autovettori generalizzati di posizione e quantità di moto.
simbolo: spettro
fonti: F. Riesz, Sur les systèmes orthogonaux de fonctions, 1907 | E. Fischer, Sur la convergence en moyenne, 1907 | E. Schmidt, Über die Auflösung linearer Gleichungen mit unendlich vielen Unbekannten, 1908 | P. A. M. Dirac, The Physical Interpretation of the Quantum Dynamics, 1927 | J. von Neumann, Mathematische Begründung der Quantenmechanik, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | L. Schwartz, Théorie des distributions, 1950 | R. Bellman, Dynamic Programming, 1957 | F. Kronz, T. Lupher, Quantum Theory and Mathematical Rigor, Stanford Encyclopedia of Philosophy | Lay, §§4.1, 6.7
---
All’inizio del Novecento, nello studio delle equazioni integrali, David Hilbert si servì di successioni infinite di numeri a quadrato sommabile. Nel 1907 Frigyes Riesz ed Ernst Fischer dimostrarono indipendentemente che ogni successione di questo tipo si può interpretare come l’insieme ordinato dei coefficienti di Fourier di una funzione a quadrato integrabile. L’anno seguente Erhard Schmidt introdusse nello spazio delle successioni le nozioni di lunghezza e di angolo. Vent’anni più tardi John von Neumann si avvalse dell’equivalenza fra i due spazi per spiegare l’accordo fra la meccanica delle matrici di Heisenberg e la meccanica ondulatoria di Schrödinger, che rappresentano mediante successioni e funzioni gli elementi di uno stesso spazio astratto, lo spazio di Hilbert.

Lo stato di una particella che può trovarsi in qualunque punto di una retta richiede uno spazio di questo tipo. La lezione ne presenta le proprietà necessarie, e indica con precisione i punti in cui l’analogia con i vettori di dimensione finita si interrompe.

## Dai vettori alle funzioni {#lista}

Si divida un segmento di lunghezza $L$ in $N$ intervalli uguali, di ampiezza $a = L/N$. Se una particella può occupare soltanto questi intervalli il suo stato è una lista di $N$ ampiezze $c_j$, e la probabilità di trovarla nell’intervallo $j$ è $|c_j|^2$. Raddoppiando $N$ le probabilità si dimezzano all’incirca, mentre il loro rapporto con l’ampiezza dell’intervallo si mantiene. Conviene allora porre

$$c_j = \sqrt{a}\;\psi(x_j),$$

cosicché $|\psi(x)|^2$ sia una **densità di probabilità**, cioè una probabilità per unità di lunghezza. Il prodotto scalare di due liste diventa una somma di termini moltiplicati per $a$, e quando $N$ cresce tende all’integrale

$$\braket{\phi}{\psi} = \int \phi(x)^*\,\psi(x)\,dx.$$

```figura nome=gradini
Nelle tre rappresentazioni dello stesso stato con 8, 16 e 64 ampiezze, l’altezza di ciascuna colonna è il rapporto fra la probabilità dell’intervallo e la sua larghezza.
```

Lo spazio $L^2$ è formato dalle funzioni per le quali l’integrale di $|\psi|^2$ è finito. La disuguaglianza di Cauchy assicura che la somma di due di esse appartenga ancora allo spazio, e che il loro prodotto scalare esista. Rispetto alle liste vi è una sola differenza formale: una funzione diversa da zero in un punto isolato ha lunghezza nulla, e affinché valga la condizione che soltanto il vettore nullo abbia lunghezza zero si conviene di considerare uguali due funzioni che differiscano in un insieme privo di lunghezza. La fisica non ne risente, perché nessuna misura determina la densità di probabilità in un solo punto.

La (1) chiarisce anche il significato della dimensione, che per ogni $N$ è uguale a $N$ e che il passaggio al limite rende infinita, sebbene la particella resti una sola. Con $n$ qubit si dispone di $N = 2^n$ intervalli, e dieci qubit bastano a descrivere una posizione con una precisione di un millesimo del segmento.

## La convergenza e la completezza {#convergenza}

Negli spazi di dimensione infinita occorre stabilire quando una somma con infiniti termini rappresenti un vettore. Si dice che le funzioni $\psi_N$ convergono a $\psi$ se

$$\int |\psi_N(x) - \psi(x)|^2\,dx \rightarrow 0,$$

vale a dire se la distanza fra i vettori tende a zero. È una nozione diversa dalla convergenza punto per punto, come si è visto per la serie di Fourier di una funzione costante, le cui somme parziali convergono nel senso della (3) e conservano vicino agli estremi un errore finito.

Sia ora $e_1, e_2, \ldots$ una successione ortonormale. Per il teorema di Pitagora la lunghezza di una somma parziale $\sum c_ne_n$ è determinata dalla somma dei $|c_n|^2$, e se quest’ultima converge le somme parziali si avvicinano fra loro indefinitamente. Il teorema di Riesz e Fischer afferma che esse si avvicinano allora a un elemento dello spazio:

$$\sum_{n=1}^{\infty} |c_n|^2 < \infty \quad \Rightarrow \quad \psi = \sum_{n=1}^{\infty} c_n e_n \in L^2.$$

La proprietà si chiama **completezza**, e corrisponde a quella che distingue i numeri reali dai razionali, fra i quali una successione può avvicinarsi a $\sqrt{2}$ senza trovarvi un limite. La dimostrazione richiede l’integrale di Lebesgue, introdotto pochi anni prima, e si trova nei trattati di analisi. Uno spazio con prodotto scalare e completo si dice **spazio di Hilbert**, e gli spazi di dimensione finita ne sono un caso particolare.

Se la successione $e_n$ è anche una base, nel senso che nessun vettore diverso da zero è ortogonale a tutti i suoi elementi, a ogni funzione corrisponde una sola successione di coefficienti e viceversa, e i prodotti scalari si conservano. Le funzioni di $L^2$ e le successioni con somma dei quadrati finita sono pertanto due descrizioni dello stesso spazio, come due sistemi di coordinate nel piano.

## Posizione e quantità di moto {#operatori}

Due operatori descrivono una particella su una retta. Il primo moltiplica la funzione per la variabile, il secondo la deriva:

$$(X\psi)(x) = x\,\psi(x), \quad (P\psi)(x) = -i\hbar\,\frac{d\psi}{dx}.$$

La forma di $P$ è suggerita dalla relazione di de Broglie, poiché l’onda $e^{ikx}$ viene moltiplicata per $\hbar k$. L’unità immaginaria è necessaria affinché l’operatore sia hermitiano. Integrando per parti fra due punti $x_1$ e $x_2$ si trova infatti

$$\braket{\phi}{P\psi} - \braket{P\phi}{\psi} = -i\hbar\left[\phi^*\psi\right]_{x_1}^{x_2},$$

e la differenza è nulla se le funzioni si annullano agli estremi, oppure all’infinito quando l’intervallo è l’intera retta. In dimensione finita l’essere hermitiana è una proprietà della tabella dei coefficienti; qui dipende anche dalle condizioni imposte alle funzioni, e il secondo esercizio mostra che condizioni diverse conducono a operatori diversi.

Il commutatore si calcola applicandolo a una funzione, come per i polinomi della lezione precedente:

$$[X, P]\,\psi = -i\hbar\left(x\,\frac{d\psi}{dx} - \frac{d(x\psi)}{dx}\right) = i\hbar\,\psi.$$

La relazione di Born e Jordan è dunque soddisfatta. Ne deriva, per il teorema di Wintner e Wielandt, che almeno uno dei due operatori deve essere illimitato, e in effetti $x\psi(x)$ può avere lunghezza infinita anche quando $\psi$ ha lunghezza 1. La funzione $1/\sqrt{\pi(1 + x^2)}$ ne è un esempio: descrive uno stato ammissibile, nel quale la posizione ha una distribuzione di probabilità ben definita e un valore quadratico medio infinito. Un operatore di questo tipo è definito soltanto su una parte dello spazio, e ogni enunciato che lo riguardi deve specificare su quale.

## Autovettori generalizzati {#generalizzati}

Le onde $e^{ikx}$ soddisfano $P\psi = \hbar k\psi$ per ogni valore reale di $k$. L’integrale di $|e^{ikx}|^2$ sulla retta è però infinito, e nessuna di esse appartiene a $L^2$. Per la posizione la situazione è ancora più singolare: un autovettore di $X$ con autovalore $x_0$ dovrebbe annullarsi in tutti i punti tranne $x_0$, e avrebbe quindi lunghezza zero.

Dirac trattò i due casi introducendo un simbolo $\delta(x - x_0)$, definito dall’effetto che produce sotto il segno di integrale:

$$\int \delta(x - x_0)\,f(x)\,dx = f(x_0).$$

Nessuna funzione possiede questa proprietà, e von Neumann, che la giudicò contraddittoria, costruì la propria versione della teoria in modo da farne a meno. Laurent Schwartz, fra il 1945 e il 1950, diede al simbolo un significato rigoroso considerandolo una regola che associa un numero a ogni funzione regolare. Per i calcoli è sufficiente un’interpretazione più elementare. Si prenda una funzione positiva con integrale uguale a 1, concentrata in un intervallo di larghezza $\varepsilon$ intorno a $x_0$: il suo integrale con una funzione continua $f$ è una media dei valori di $f$ in quell’intervallo, e tende a $f(x_0)$ quando $\varepsilon$ tende a zero. La (8) riassume il risultato del passaggio al limite, da eseguire alla fine del calcolo.

```figura nome=picco
Tre gaussiane di area unitaria e larghezza decrescente assegnano un peso sempre maggiore ai valori prossimi al centro, dove la funzione in ambra, tracciata su un’altra scala, vale 1/2.
```

Con questa convenzione si scrive $\ket{x_0}$ per l’autovettore generalizzato della posizione, e la funzione d’onda diventa l’insieme delle sue coordinate in una base continua:

$$\psi(x) = \braket{x}{\psi}, \quad \int \ket{x}\bra{x}\,dx = I, \quad \braket{x}{x'} = \delta(x - x').$$

Gli autovettori generalizzati della quantità di moto hanno, nella stessa base, le coordinate

$$\braket{x}{p} = \frac{1}{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar},$$

dove il fattore è scelto in modo che anche per essi valgano le relazioni (9). La funzione $\psi$ e la sua trasformata di Fourier sono così le coordinate dello stesso vettore in due basi, e l’uguaglianza di Parseval esprime il fatto che la lunghezza non dipende dalla base. Uno stato fisico è sempre una sovrapposizione di questi elementi estesa a un intervallo, e nessun apparecchio prepara una particella in $\ket{x_0}$ o in $\ket{p}$.

## La misura di una posizione {#misura}

La probabilità di trovare la particella fra $x_1$ e $x_2$ è il quadrato della lunghezza di una proiezione, come per un numero finito di risultati. Il proiettore $\Pi$ conserva la funzione nell’intervallo e la annulla altrove:

$$\bra{\psi}\Pi\ket{\psi} = \int_{x_1}^{x_2} |\psi(x)|^2\,dx.$$

Dopo un rivelatore che abbia segnalato la presenza nell’intervallo lo stato è $\Pi\ket{\psi}$, diviso per la propria lunghezza. La funzione presenta allora due salti, e la sua trasformata, come quella di ogni funzione con salti, decresce lentamente, sicché la localizzazione della particella ne ha allargato la distribuzione delle quantità di moto.

```figura nome=intervallo
La probabilità di rivelare la particella nell’intervallo si ricava dalla funzione d’onda iniziale, mentre lo stato successivo dipende dall’esito della misura.
```

## Discretizzazione della posizione su un registro di qubit {#registro}

Su un registro di $n$ qubit la posizione assume $N = 2^n$ valori, e gli autovettori della quantità di moto sono le onde della lezione 4, questa volta di lunghezza 1. La trasformata di Fourier quantistica porta dall’una all’altra base. Il programma prepara su tre qubit l’onda che compie tre giri lungo il registro, nella quale tutte le otto posizioni sono equiprobabili, e applica la trasformata inversa: la quantità di moto risulta determinata, e vale 3.

```esempio vista=amplitudes
// Prepara uno stato con quantità di moto definita e la legge.

// Il registro rappresenta otto posizioni.
qubit[3] q;
// Rende equiprobabili le otto posizioni.
h q;
// Assegna la fase di tre ottavi di giro alla cifra di valore 1.
p(2 * pi * 3/8) q[0];
// Assegna una fase doppia alla cifra di valore 2.
p(2 * pi * 6/8) q[1];
// Assegna una fase quadrupla alla cifra di valore 4, cioè un giro e mezzo.
p(2 * pi * 12/8) q[2];
// Comincia la trasformata inversa con lo scambio delle cifre.
swap q[0], q[2];
// Elabora la prima cifra.
h q[0];
// Sottrae la fase dovuta alla cifra già elaborata.
cp(-pi/2) q[0], q[1];
// Elabora la seconda cifra.
h q[1];
// Sottrae la fase dovuta alla prima cifra.
cp(-pi/4) q[0], q[2];
// Sottrae la fase dovuta alla seconda.
cp(-pi/2) q[1], q[2];
// Elabora la terza cifra.
h q[2];
```
```uscita
011 1
```

Il commutatore delle matrici corrispondenti a $X$ e a $P$ su questo registro ha traccia nulla e differisce quindi da $i\hbar I$. La differenza è trascurabile per gli stati che si annullano agli estremi dell’intervallo e contengono soltanto numeri d’onda piccoli rispetto a $\pi/a$, e per gli altri il registro cessa di rappresentare una particella su una retta.

## Approssimazione numerica in spazi di dimensione finita {#classico}

Un calcolatore classico tratta una funzione sostituendo allo spazio infinito un sottospazio di dimensione finita e cercando in esso l’elemento migliore. Il teorema della lezione 3 garantisce che la proiezione è la scelta ottima rispetto alla distanza (3). Il metodo che Boris Galërkin pubblicò nel 1915, preceduto da un procedimento affine di Ivan Bubnov, applica l’idea alle equazioni differenziali richiedendo che l’errore sia ortogonale al sottospazio; il metodo degli elementi finiti, con il quale si progettano ponti e automobili, ne è lo sviluppo.

La difficoltà sorge quando le variabili sono molte, perché con cento intervalli per coordinata una funzione di una variabile richiede 100 numeri, una di tre variabili un milione, una di sei variabili mille miliardi, una crescita che Richard Bellman chiamò maledizione della dimensione. La funzione d’onda di $m$ elettroni dipende da $3m$ coordinate, e la chimica quantistica classica può trattarla soltanto cercando approssimazioni di forma particolare. Un registro quantistico impiega $3mn$ qubit per la stessa griglia con $2^n$ intervalli, un numero che cresce in proporzione a $m$. Restano le difficoltà già ricordate a proposito della trasformata: preparare lo stato iniziale, e ricavare da un numero limitato di letture la grandezza che interessa.

## Problema: Integrabilità delle funzioni di potenza {#potenze}

Si stabilisca per quali valori di $s$ la funzione $x^{-s}$ appartenga a $L^2$ sull’intervallo fra 0 e 1, sulla semiretta fra 1 e l’infinito, e sull’intera semiretta positiva. Si verifichi che $\psi(x) = 1/\sqrt{\pi(1 + x^2)}$ ha lunghezza 1 sulla retta e che $x\psi$ ha lunghezza infinita.

```svolgimento
Il quadrato della funzione è $x^{-2s}$, e per $2s \neq 1$ una primitiva è $x^{1-2s}/(1 - 2s)$.

Fra 0 e 1 l’integrale è finito se la primitiva ha limite finito nell’origine, cioè se $1 - 2s > 0$, ossia $s < 1/2$. Fra 1 e l’infinito è finito se la primitiva tende a zero, cioè se $s > 1/2$. Per $s = 1/2$ la primitiva è il logaritmo, che diverge da entrambe le parti. Nessuna potenza appartiene quindi a $L^2$ sull’intera semiretta: una funzione può essere troppo grande vicino all’origine oppure diminuire troppo lentamente, e per una potenza almeno una delle due circostanze si verifica sempre.

Per la seconda parte,

$$\int_{-\infty}^{\infty} \frac{dx}{\pi(1 + x^2)} = \frac{1}{\pi}\left[\text{arctan}\,x\right]_{-\infty}^{\infty} = 1.$$

Il quadrato della lunghezza di $x\psi$ è invece l’integrale di $x^2/\pi(1 + x^2)$, il cui integrando tende a $1/\pi$ all’infinito, e diverge.

Lo stato descritto da $\psi$ è ammissibile: se si misurasse la posizione di molte particelle preparate in questo modo, la frequenza con cui essa cade in un intervallo sarebbe quella prevista, e la media dei quadrati dei valori trovati crescerebbe senza stabilizzarsi all’aumentare del numero delle prove.
```

## Problema: La quantità di moto in una scatola {#scatola_p}

Si consideri l’operatore $P$ sulle funzioni definite fra 0 e $L$. Si trovino gli autovalori quando le funzioni soddisfano la condizione $\psi(L) = e^{i\theta}\psi(0)$, con $\theta$ reale fissato. Si dimostri che con la condizione $\psi(0) = \psi(L) = 0$ l’operatore non ha alcun autovettore.

```svolgimento
Nel primo caso il termine agli estremi della (6) è

$$\phi(L)^*\psi(L) - \phi(0)^*\psi(0) = (e^{-i\theta}e^{i\theta} - 1)\,\phi(0)^*\psi(0) = 0,$$

e l’operatore è hermitiano per ogni $\theta$. L’equazione $-i\hbar\psi' = p\psi$ ha le soluzioni $\psi(x) = Ae^{ipx/\hbar}$, e la condizione impone $e^{ipL/\hbar} = e^{i\theta}$, cioè

$$p_n = \frac{\hbar\,(2\pi n + \theta)}{L}, \quad n = 0, \pm 1, \pm 2, \ldots$$

Gli autovalori sono reali, gli autovettori normalizzati con $|A|^2 = 1/L$ sono ortogonali fra loro. A valori diversi di $\theta$ corrispondono spettri diversi, sebbene la formula dell’operatore sia la stessa. Una particella che si muova su un anello attraversato da un flusso magnetico realizza queste condizioni, con $\theta$ proporzionale al flusso.

Nel secondo caso le soluzioni dell’equazione sono ancora esponenziali, il cui modulo è costante. Se si annullano in un estremo si annullano dovunque, sicché nessun vettore diverso da zero soddisfa l’equazione, e una base di autovettori manca benché il termine agli estremi sia nullo.

Una particella fra due pareti ha dunque livelli di energia determinati, che la lezione 7 di Meccanica calcolerà, e in nessuno di essi la quantità di moto ha un valore definito. In dimensione finita ogni matrice hermitiana possiede una base di autovettori; in dimensione infinita occorre una condizione più forte, detta **autoaggiunzione**, che la prima delle due scelte soddisfa e la seconda no.
```

## Problema: La somma degli inversi dei quadrati {#basilea}

Si calcolino i coefficienti di $f(x) = x$ nella base delle sinusoidi $\sqrt{2}\,\sin n\pi x$ fra 0 e 1. Confrontando le lunghezze, si ricavi la somma degli inversi dei quadrati degli interi positivi.

```svolgimento
Integrando per parti,

$$c_n = \sqrt{2}\int_0^1 x\,\sin n\pi x\,dx = \sqrt{2}\left(-\frac{\cos n\pi}{n\pi} + \int_0^1 \frac{\cos n\pi x}{n\pi}\,dx\right) = \frac{\sqrt{2}\,(-1)^{n+1}}{n\pi}.$$

L’ultimo integrale è nullo, perché il coseno compie un numero intero di mezze oscillazioni.

Il quadrato della lunghezza di $f$ è l’integrale di $x^2$, cioè $1/3$. Poiché le sinusoidi sono una base, esso è uguale alla somma dei quadrati dei coefficienti:

$$\frac{1}{3} = \sum_{n=1}^{\infty} \frac{2}{n^2\pi^2}, \quad \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.$$

I primi dieci termini danno 1,550, contro il valore esatto 1,645.

La funzione $f$ vale 1 per $x = 1$, mentre tutte le sinusoidi vi si annullano. L’uguaglianza delle lunghezze sussiste ugualmente, perché la convergenza nel senso della distanza ignora ciò che accade in un punto isolato. Euler trovò la somma nel Settecento per altra via, e il calcolo con le proiezioni ne fa un’applicazione del teorema di Pitagora in infinite dimensioni.
```
