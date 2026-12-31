---
titolo: Spazi di funzioni
obiettivo: Interpretare una serie di funzioni come limite in norma e stabilire su quali stati siano definiti gli operatori di posizione e quantità di moto.
simbolo: spettro
fonti: F. Riesz, Sur les systèmes orthogonaux de fonctions, 1907 | E. Fischer, Sur la convergence en moyenne, 1907 | E. Schmidt, Über die Auflösung linearer Gleichungen mit unendlich vielen Unbekannten, 1908 | P. A. M. Dirac, The Physical Interpretation of the Quantum Dynamics, 1927 | J. von Neumann, Mathematische Begründung der Quantenmechanik, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | L. Schwartz, Théorie des distributions, 1950 | R. Bellman, Dynamic Programming, 1957 | F. Kronz, T. Lupher, Quantum Theory and Mathematical Rigor, Stanford Encyclopedia of Philosophy | Lay, §§4.1, 6.7
---
Nella lezione A.4 le somme parziali della serie di Fourier si ottenevano proiettando la funzione assegnata su sottospazi di dimensione finita via via maggiore. L’estensione di questo procedimento alle funzioni d’onda sulla retta richiede di precisare le condizioni di convergenza delle somme parziali e il senso in cui il limite rappresenta la funzione di partenza.

All’inizio del Novecento David Hilbert si servì delle successioni a quadrato sommabile nello studio delle equazioni integrali. Nel 1907 Frigyes Riesz ed Ernst Fischer dimostrarono indipendentemente che i termini di ciascuna di queste successioni sono i coefficienti di Fourier di una funzione a quadrato integrabile. L’anno seguente Erhard Schmidt introdusse nello spazio delle successioni le nozioni di lunghezza e di angolo.

Vent’anni più tardi, studiando il rapporto fra la meccanica delle matrici di Heisenberg e la meccanica ondulatoria di Schrödinger, John von Neumann interpretò successioni e funzioni come due rappresentazioni dei vettori di uno stesso spazio astratto.

## Ampiezze su una griglia e densità di probabilità {#lista}

Si divida un segmento di lunghezza $L$ in $N$ intervalli di uguale ampiezza $a = L/N$. In un modello discreto con una posizione per intervallo, lo stato della particella è rappresentato da $N$ ampiezze complesse $c_j$ e la probabilità di trovarla nell’intervallo di indice $j$ è $|c_j|^2$. Se si raddoppia $N$, la larghezza di ciascun intervallo si dimezza. Nelle regioni in cui la probabilità è distribuita quasi uniformemente, anche la probabilità di ciascun intervallo si riduce a circa la metà. Per descrivere il rapporto fra le due grandezze si introduce una funzione definita nei centri degli intervalli ponendo

$$c_j = \sqrt{a}\;\psi(x_j),$$

cosicché $|\psi(x)|^2$ rappresenti una **densità di probabilità**, ossia una probabilità per unità di lunghezza. Nel prodotto scalare di due vettori di ampiezze, le due radici quadrate della (1) danno il fattore $a$ che trasforma la somma sulle posizioni in una somma di Riemann. Per funzioni continue sul segmento, al crescere di $N$ si ottiene

$$\braket{\phi}{\psi} = \int \phi(x)^*\,\psi(x)\,dx.$$

```figura nome=gradini
Per ciascuna delle suddivisioni in 8, 16 e 64 intervalli, l’altezza di una colonna è la densità media nell’intervallo corrispondente. Moltiplicandola per la larghezza dell’intervallo si ritrova la probabilità di osservare la particella in quel tratto.
```

La (2) si estende alle funzioni misurabili su un intervallo o sull’intera retta per le quali l’integrale del quadrato del modulo è finito. Per la disuguaglianza di Cauchy e Schwarz, il prodotto di una di queste funzioni per la coniugata di un’altra è integrabile. Ne segue che anche la somma delle due funzioni è a quadrato integrabile, perché nello sviluppo del quadrato del suo modulo sono integrabili sia i due quadrati sia i termini misti.

Nello spazio $L^2$ si identificano due funzioni che coincidono quasi ovunque, ossia fuori di un insieme di misura nulla. Se si modifica il valore di una funzione in un solo punto, per esempio, l’integrale di $|\psi|^2$ su qualunque intervallo rimane invariato. Con questa identificazione la norma della differenza si annulla soltanto quando le due funzioni rappresentano lo stesso vettore.

Con $N$ intervalli lo spazio delle ampiezze ha dimensione $N$. Un registro di $n$ qubit permette di distinguere $N = 2^n$ intervalli, per cui con dieci qubit si ottiene una griglia di 1024 celle. Nel modello continuo si possono scegliere quanti intervalli disgiunti si vogliono. Le funzioni che valgono 1 su uno di essi e zero altrove sono ortogonali fra loro, il che esclude l’esistenza di una base finita.

## Convergenza in media quadratica e completezza {#convergenza}

La norma indotta dal prodotto scalare (2) permette di precisare il significato della somma di una serie di funzioni. Una successione di somme parziali $\psi_N$ converge in media quadratica a $\psi$ se

$$\int |\psi_N(x) - \psi(x)|^2\,dx \rightarrow 0,$$

ossia se la distanza fra la somma parziale e il limite tende a zero. La serie di seni della funzione costante uguale a 1, studiata nella lezione A.4, mostra quale libertà lasci questa definizione nei singoli punti. Agli estremi dell’intervallo ogni somma parziale vale zero e lo scarto dalla costante rimane uguale a 1, benché la (3) sia soddisfatta.

Se le funzioni $e_1, e_2, \ldots$ sono ortonormali, il teorema di Pitagora esprime il quadrato della norma di una somma parziale $\sum c_ne_n$ come somma dei corrispondenti $|c_n|^2$. Lo stesso calcolo si applica alla differenza di due somme parziali. Cancellati i termini comuni, alla distanza fra le due somme contribuiscono soltanto i coefficienti compresi fra i due indici, escluso il minore.

Se la serie dei quadrati dei moduli converge, la distanza fra due somme parziali si può rendere arbitrariamente piccola purché entrambi gli indici siano abbastanza grandi. Le somme parziali formano allora una **successione di Cauchy** e il teorema di Riesz e Fischer ne garantisce la convergenza in media quadratica. Si ha dunque

$$\sum_{n=1}^{\infty} |c_n|^2 < \infty \quad \Rightarrow \quad \psi = \sum_{n=1}^{\infty} c_n e_n \in L^2.$$

Uno spazio si dice **completo** se ogni sua successione di Cauchy converge a un elemento dello spazio. I troncamenti decimali di $\sqrt{2}$, per esempio, formano una successione di Cauchy che converge nei reali e non ha limite nei razionali. La dimostrazione della completezza dello spazio delle funzioni a quadrato integrabile, basata sull’integrale di Lebesgue, è omessa.

Uno **spazio di Hilbert** è uno spazio con prodotto scalare, completo rispetto alla norma che ne deriva. In dimensione finita basta osservare che le coordinate di una successione di Cauchy in una base ortonormale sono a loro volta successioni di Cauchy nei reali o nei complessi. I rispettivi limiti sono le coordinate del vettore limite.

Una successione ortonormale $e_n$ è una **base ortonormale** se il solo vettore ortogonale a tutti i suoi elementi è il vettore nullo. Si scelgano come coefficienti dello sviluppo di una funzione i suoi prodotti scalari con i vettori della base. Le somme parziali dei quadrati dei moduli dei coefficienti sono non decrescenti e, per il teorema di Pitagora, limitate superiormente dal quadrato della norma della funzione. La serie numerica converge dunque e, per la (4), converge in norma anche la serie di funzioni.

Per identificarne la somma basta osservarne la proiezione su un qualunque vettore della base. Dal momento in cui quel vettore compare nello sviluppo, tutte le somme parziali hanno su di esso la stessa proiezione della funzione iniziale. La proprietà si conserva al limite, per cui la differenza fra la funzione e la somma della serie è ortogonale a tutti gli elementi della base e deve essere nulla.

Si ottiene così una corrispondenza biunivoca fra gli elementi di $L^2$ e le successioni di coefficienti a quadrato sommabile. Passando al limite nelle identità valide per le somme finite si verifica che la corrispondenza conserva i prodotti scalari.

## Il dominio degli operatori di posizione e quantità di moto {#operatori}

Nella rappresentazione di posizione, la coordinata di una particella sulla retta e la sua quantità di moto sono descritte dagli operatori

$$(X\psi)(x) = x\,\psi(x), \quad (P\psi)(x) = -i\hbar\,\frac{d\psi}{dx}.$$

La forma dell’operatore $P$ è suggerita dalla relazione di de Broglie, poiché applicando l’espressione differenziale all’onda $e^{ikx}$ si ottiene l’onda stessa moltiplicata per $\hbar k$. Il fattore immaginario interviene anche nel confronto fra l’operatore e il suo aggiunto. Per due funzioni regolari, un’integrazione per parti fra $x_1$ e $x_2$ dà

$$\braket{\phi}{P\psi} - \braket{P\phi}{\psi} = -i\hbar\left[\phi^*\psi\right]_{x_1}^{x_2},$$

dove il secondo membro dipende soltanto dai valori al bordo. Se questo termine è nullo per ogni coppia di funzioni del dominio, l’operatore è **simmetrico**. La condizione ulteriore perché sia **autoaggiunto** è che il suo dominio coincida con quello dell’aggiunto. Il secondo problema illustra la distinzione.

Sulla retta, il dominio naturale della posizione è formato dalle funzioni a quadrato integrabile che restano tali dopo la moltiplicazione per la variabile. Per la quantità di moto si richiede che la funzione ammetta un rappresentante assolutamente continuo su ogni intervallo limitato e abbia derivata a quadrato integrabile. Per tali funzioni il termine al bordo si annulla all’infinito.

Per calcolare il commutatore su una funzione occorre che essa appartenga al dominio di entrambi gli operatori e che il risultato di ciascuna operazione appartenga al dominio dell’altra. Se la funzione è liscia e nulla fuori di un intervallo limitato, sia la derivazione sia la moltiplicazione per la variabile conservano queste proprietà. La regola di derivazione del prodotto dà allora

$$[X, P]\,\psi = -i\hbar\left(x\,\frac{d\psi}{dx} - \frac{d(x\psi)}{dx}\right) = i\hbar\,\psi.$$

La relazione di Born e Jordan vale dunque sulle funzioni appena indicate. Per il teorema di Wintner e Wielandt i due operatori non possono essere entrambi limitati e definiti su tutto lo spazio.

Per esempio, $x\psi(x)$ può non essere a quadrato integrabile anche quando $\psi$ ha norma 1. È il caso della funzione $1/\sqrt{\pi(1 + x^2)}$, esaminata nel primo problema. La distribuzione della posizione ha secondo momento infinito, per cui lo stato appartiene allo spazio di Hilbert e resta fuori dal dominio dell’operatore di posizione.

## Onde piane e delta di Dirac come autovettori generalizzati {#generalizzati}

Le onde piane $e^{ikx}$ soddisfano formalmente l’equazione $P\psi = \hbar k\psi$ per ogni numero d’onda reale $k$. Poiché $|e^{ikx}|^2$ è costante e uguale a 1, nessuna di queste onde appartiene a $L^2$ sulla retta. Anche l’operatore di posizione $X$ è privo di autovettori nello spazio di Hilbert. Infatti, un’autofunzione di autovalore $x_0$ dovrebbe annullarsi quasi ovunque al di fuori del punto $x_0$ e rappresenterebbe quindi il vettore nullo.

Per descrivere una posizione determinata, Paul Dirac introdusse il simbolo $\delta(x - x_0)$, la cui azione su una funzione di prova è definita dalla relazione

$$\int \delta(x - x_0)\,f(x)\,dx = f(x_0).$$

Nessuna funzione ordinaria localmente integrabile verifica la (8) per tutte le funzioni di prova. Von Neumann formulò la teoria della misura senza ricorrere alla delta, alla quale Laurent Schwartz diede in seguito un significato rigoroso nella teoria delle distribuzioni. In questa teoria la delta è il funzionale che valuta nel punto prescritto ogni funzione di prova.

Si consideri per esempio una funzione non negativa di integrale unitario, nulla fuori di un intervallo di larghezza $\varepsilon$ centrato in $x_0$. Il suo integrale contro una funzione continua $f$ è una media ponderata dei valori di $f$ nell’intervallo e tende a $f(x_0)$ quando $\varepsilon$ tende a zero.

```figura nome=picco
Le gaussiane hanno area unitaria e deviazioni standard pari a 0,2, 0,1 e 0,05. Le medie della funzione in ambra, rappresentata su una scala diversa, si avvicinano al valore 1/2 che la funzione assume nel centro comune delle gaussiane.
```

Nella notazione di Dirac, $\ket{x_0}$ indica l’autovettore generalizzato di posizione la cui rappresentazione è la delta centrata nel punto assegnato. Le relazioni che in dimensione finita esprimono le coordinate, la completezza e l’ortogonalità della base assumono la forma

$$\psi(x) = \braket{x}{\psi}, \quad \int \ket{x}\bra{x}\,dx = I, \quad \braket{x}{x'} = \delta(x - x').$$

L’ultima uguaglianza si interpreta nel senso della (8), sotto il segno d’integrale. Nella rappresentazione di posizione, gli autovettori generalizzati della quantità di moto hanno invece la forma

$$\braket{x}{p} = \frac{1}{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar},$$

dove il fattore di normalizzazione è scelto in modo che le relazioni (9) valgano anche per la quantità di moto. Per passare dalla trasformata di Fourier di $\psi$ alla funzione d’onda nella rappresentazione della quantità di moto, si valuta la trasformata nel numero d’onda corrispondente e si divide il risultato per la radice quadrata della costante di Planck ridotta. Il fattore compensa il cambiamento della variabile di integrazione e conserva la norma. Gli autovettori generalizzati $\ket{x_0}$ e $\ket{p}$ permettono così di sviluppare gli stati fisici pur senza appartenere allo spazio degli stati normalizzabili.

## La probabilità di rivelare la particella in un intervallo {#misura}

Un rivelatore che segnala la presenza della particella fra $x_1$ e $x_2$ distingue due esiti, secondo che la posizione cada nell’intervallo oppure fuori di esso. Il proiettore ortogonale $\Pi$ relativo al primo esito conserva la funzione d’onda nell’intervallo e la annulla altrove. Per uno stato normalizzato, la regola di Born assegna a questo esito la probabilità

$$\bra{\psi}\Pi\ket{\psi} = \int_{x_1}^{x_2} |\psi(x)|^2\,dx.$$

Se una misura proiettiva ideale segnala la presenza della particella nell’intervallo, lo stato successivo si ottiene dividendo $\Pi\ket{\psi}$ per la sua norma. Quando la funzione iniziale è liscia e diversa da zero alle due estremità, la proiezione introduce due salti. Ne risultano componenti della trasformata di Fourier che decrescono lentamente al crescere del modulo della quantità di moto.

```figura nome=intervallo
Le linee tratteggiate delimitano l’intervallo fra 0,1 e 0,4. L’area sotto la curva in ambra compresa fra queste linee dà la probabilità di rivelazione. L’ultima curva mostra la funzione d’onda normalizzata dopo una rivelazione in quell’intervallo.
```

## Le basi di posizione e di Fourier su un registro finito {#registro}

Un registro di $n$ qubit rappresenta $N = 2^n$ posizioni su una griglia periodica. Le onde discrete della lezione A.4 formano una base ortonormale nella quale l’indice di ciascuna onda specifica il numero di giri di fase lungo la griglia.

Nel programma le porte H preparano una sovrapposizione uniforme di otto posizioni. Le tre porte di fase introducono fra posizioni consecutive uno sfasamento di tre ottavi di giro, lasciando invariate le probabilità. Su un periodo della griglia la fase compie quindi tre giri. La trasformata quantistica inversa identifica l’onda di indice 3 e alla lettura si ottiene con certezza la stringa 011. Per risalire dall’indice alla quantità di moto occorre conoscere anche la lunghezza dell’intervallo.

```esempio vista=amplitudes
// Il circuito identifica l’indice di un’onda sulla griglia periodica.

// I tre qubit codificano le otto posizioni della griglia.
qubit[3] q;
// Le porte H assegnano la stessa ampiezza a ciascuna posizione.
h q;
// La cifra di peso 1 contribuisce alla fase con tre ottavi di giro.
p(2 * pi * 3/8) q[0];
// La cifra di peso 2 contribuisce con sei ottavi di giro.
p(2 * pi * 6/8) q[1];
// La cifra di peso 4 contribuisce con un giro e mezzo.
p(2 * pi * 12/8) q[2];
// Lo scambio fra le cifre estreme avvia la trasformata inversa.
swap q[0], q[2];
// La porta H determina la cifra meno significativa dell’indice dell’onda.
h q[0];
// La fase controllata sottrae alla seconda cifra il contributo della prima.
cp(-pi/2) q[0], q[1];
// La porta H determina la seconda cifra dell’indice.
h q[1];
// Dalla fase della terza cifra si sottrae il contributo della prima.
cp(-pi/4) q[0], q[2];
// La seconda porta controllata sottrae il contributo della seconda cifra.
cp(-pi/2) q[1], q[2];
// La porta H determina la cifra più significativa dell’indice.
h q[2];
```
```uscita
011 1
```

Su un registro finito il commutatore delle matrici che rappresentano $X$ e $P$ ha traccia nulla e non può quindi coincidere con $i\hbar I$. Per approssimare il moto sulla retta occorre scegliere l’intervallo abbastanza esteso da rendere trascurabili gli effetti dei bordi e il passo abbastanza piccolo da rappresentare i numeri d’onda rilevanti, che devono restare ben al di sotto del limite $\pi/a$. Si può controllare l’approssimazione ampliando l’intervallo e riducendo il passo separatamente.

## La proiezione su un sottospazio e il metodo di Galërkin {#classico}

Il teorema della lezione A.3 permette di approssimare una funzione nota mediante la sua proiezione ortogonale su un sottospazio di dimensione finita. Se invece la funzione è data implicitamente da un’equazione differenziale, in generale non se ne possono calcolare direttamente le proiezioni. Si può però sostituire nell’equazione la funzione approssimante e calcolare la differenza fra i due membri, detta residuo dell’equazione.

Nel metodo pubblicato nel 1915 da Boris Galërkin, preceduto da un procedimento affine di Ivan Bubnov, si impone l’ortogonalità del residuo a ciascun elemento della base scelta, ottenendo un sistema di equazioni per i coefficienti dell’approssimazione. Nel metodo degli elementi finiti si usano spesso a questo scopo funzioni polinomiali a tratti, ciascuna diversa da zero soltanto in una piccola regione.

Per una griglia con cento intervalli lungo ciascun asse occorrono cento valori in una dimensione, un milione in tre dimensioni e mille miliardi in sei. Richard Bellman chiamò *maledizione della dimensione* la crescita esponenziale del numero di valori al crescere del numero di variabili.

La parte spaziale della funzione d’onda di $m$ elettroni dipende da $3m$ coordinate. Per rappresentare le posizioni in un registro quantistico bastano $3mn$ qubit se si suddivide ciascun asse in $2^n$ intervalli. A risoluzione fissata il numero di qubit cresce quindi linearmente con $m$. Al costo della simulazione contribuiscono anche la preparazione dello stato e le misure necessarie per stimare la grandezza cercata.

## Problema: Integrabilità delle potenze e dominio della posizione {#potenze}

Si determinino i valori reali di $s$ per i quali $x^{-s}$ appartiene a $L^2$ fra 0 e 1, fra 1 e l’infinito e sull’intera semiretta positiva. Si verifichi poi che sulla retta $\psi(x) = 1/\sqrt{\pi(1 + x^2)}$ ha norma 1 e che $x\psi$ non è a quadrato integrabile.

```svolgimento
Per calcolare il quadrato della norma si integra la funzione $x^{-2s}$, che per $2s \neq 1$ ammette la primitiva $x^{1-2s}/(1 - 2s)$.

Fra 0 e 1 si ha convergenza se la primitiva ha limite finito nell’origine, cioè se $1 - 2s > 0$, ossia $s < 1/2$. Fra 1 e l’infinito la primitiva deve avere limite finito all’infinito, il che richiede $s > 1/2$. Nel caso limite $s = 1/2$ la primitiva è il logaritmo, che diverge sia nell’origine sia all’infinito. Poiché le due condizioni di convergenza sono incompatibili, nessuna di queste potenze appartiene a $L^2$ sull’intera semiretta positiva.

Per la funzione d’onda assegnata, il calcolo del quadrato della norma sulla retta dà

$$\int_{-\infty}^{\infty} \frac{dx}{\pi(1 + x^2)} = \frac{1}{\pi}\left[\text{arctan}\,x\right]_{-\infty}^{\infty} = 1.$$

Perché $x\psi$ sia a quadrato integrabile deve convergere l’integrale di $x^2/\pi(1 + x^2)$. Poiché l’integrando tende a $1/\pi$ per valori arbitrariamente grandi del modulo della variabile, l’integrale diverge.

La normalizzazione di $\psi$ garantisce che l’integrale della densità di probabilità su tutta la retta sia 1. Per calcolare il secondo momento della posizione occorre però moltiplicare la densità per il quadrato della posizione prima di integrarla, e questa operazione dà proprio l’integrale divergente appena esaminato.
```

## Problema: Condizioni al bordo e spettro della quantità di moto {#scatola_p}

Si consideri l’operatore $P$ sull’intervallo fra 0 e $L$, con dominio formato dalle funzioni assolutamente continue con derivata a quadrato integrabile che soddisfano la condizione $\psi(L) = e^{i\theta}\psi(0)$, per $\theta$ reale fissato. Se ne determinino gli autovalori e si dimostri che sostituendo alla condizione precedente il vincolo $\psi(0) = \psi(L) = 0$ si ottiene un operatore privo di autovettori.

```svolgimento
Se entrambe le funzioni del prodotto scalare soddisfano la prima condizione, la differenza dei valori al bordo nella (6) è

$$\phi(L)^*\psi(L) - \phi(0)^*\psi(0) = (e^{-i\theta}e^{i\theta} - 1)\,\phi(0)^*\psi(0) = 0,$$

per cui l’operatore è simmetrico per ogni $\theta$. L’equazione agli autovalori $-i\hbar\psi' = p\psi$ ammette le soluzioni $\psi(x) = Ae^{ipx/\hbar}$. Per una soluzione non nulla la condizione al bordo si riduce a $e^{ipL/\hbar} = e^{i\theta}$ e gli autovalori sono pertanto

$$p_n = \frac{\hbar\,(2\pi n + \theta)}{L}, \quad n = 0, \pm 1, \pm 2, \ldots$$

Ponendo $|A|^2 = 1/L$ si normalizzano le autofunzioni. Nel prodotto scalare di due di esse il fattore di fase comune si cancella e, se gli indici sono diversi, resta da integrare un esponenziale che compie un numero intero di giri. Le autofunzioni sono dunque ortogonali. Lo spettro cambia al variare di $\theta$ e si ripete dopo un giro completo. Per una particella carica su un anello attraversato da un flusso magnetico si può scegliere una rappresentazione in cui $\theta$ è proporzionale al flusso.

Nel secondo caso l’equazione differenziale ha ancora soluzioni esponenziali. Il valore nell’origine coincide con la costante moltiplicativa, quindi la condizione di annullamento nel primo estremo impone già che la soluzione sia identicamente nulla.

Per confrontare i domini si usa il risultato, qui assunto senza dimostrazione, che le funzioni del dominio dell’aggiunto sono assolutamente continue e hanno derivata a quadrato integrabile. Dalla (6) si ricavano allora le condizioni che la prima funzione deve soddisfare affinché il termine al bordo si annulli per ogni scelta della seconda nel dominio assegnato.

Quando i valori agli estremi sono legati dalla condizione di fase, il valore iniziale della seconda funzione rimane arbitrario. Il suo coefficiente nel termine al bordo deve quindi annullarsi, il che impone alla prima funzione la medesima condizione di fase. I due domini coincidono e si ha **autoaggiunzione**. Se invece la seconda funzione è nulla a entrambi gli estremi, il termine al bordo si annulla qualunque sia la prima funzione. Il dominio dell’aggiunto è in questo caso più ampio.

Per la particella confinata fra due pareti, l’equazione dell’energia contiene una derivata seconda e ammette soluzioni non nulle che si annullano a entrambi gli estremi. La lezione M.7 ne ricaverà i livelli energetici.
```

## Problema: L’identità di Parseval e la somma degli inversi dei quadrati {#basilea}

Si calcolino i coefficienti di Fourier di $f(x) = x$ nella base ortonormale dei seni $\sqrt{2}\,\sin n\pi x$ sull’intervallo fra 0 e 1. Si applichi poi l’identità di Parseval per sommare gli inversi dei quadrati degli interi positivi.

```svolgimento
Per calcolare il prodotto scalare con ciascun elemento della base si integra per parti, derivando il fattore lineare e integrando il seno. Si ottiene

$$c_n = \sqrt{2}\int_0^1 x\,\sin n\pi x\,dx = \sqrt{2}\left(-\frac{\cos n\pi}{n\pi} + \int_0^1 \frac{\cos n\pi x}{n\pi}\,dx\right) = \frac{\sqrt{2}\,(-1)^{n+1}}{n\pi}.$$

Nell’ultimo passaggio si è usato il fatto che l’integrale del coseno è nullo perché la sua primitiva, proporzionale al seno, si annulla a entrambi gli estremi.

Il quadrato della norma di $f$ è l’integrale di $x^2$ fra 0 e 1 e vale $1/3$. Uguagliandolo alla somma dei quadrati dei moduli dei coefficienti si ricava

$$\frac{1}{3} = \sum_{n=1}^{\infty} \frac{2}{n^2\pi^2}, \quad \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.$$

Arrotondando alla terza cifra decimale si trova 1,550 per la somma dei primi dieci termini e 1,645 per la somma dell’intera serie.

In questo esempio $f$ vale 1 per $x = 1$, dove tutte le somme parziali della serie di seni si annullano. La differenza in un punto lascia invariata la norma e l’identità di Parseval si applica perché lo sviluppo converge in media quadratica. La somma che Euler aveva calcolato nel Settecento per altra via si ricava così dalla completezza della base dei seni e dal teorema di Pitagora.
```
