---
titolo: L’ambiente e la decoerenza
obiettivo: Ricavare il contrasto delle frange dagli stati che l’ambiente assume lungo i due cammini e stabilire quando si può ripristinare l’interferenza.
simbolo: ambiente
slide: 281
fonti: H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | W. H. Zurek, Environment-Induced Superselection Rules, 1982 | M. Brune e altri, Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement, 1996 | Haroche, Raimond, §§2.5, 4.1, 7.5
---
Nell’esperimento delle due fenditure della lezione 1.1, il contrasto delle frange si riduce quando un rivelatore registra il passaggio della particella per una delle fenditure. Anche una molecola che urta la particella in volo può conservare, nello stato successivo all’urto, informazioni sul cammino. L’interferenza osservabile sullo schermo dipende quindi dalle correlazioni che si stabiliscono fra la particella e l’ambiente, anche in assenza di uno strumento di misura lungo i due percorsi.

Nel 1970 Heinz-Dieter Zeh studiò il ruolo di queste correlazioni nella perdita di interferenza fra stati macroscopicamente distinti di uno strumento di misura. Il suo lavoro e le ricerche di Wojciech Zurek a partire dal 1981 contribuirono allo sviluppo della teoria della **decoerenza**. Nel 1996 il gruppo di Serge Haroche seguì sperimentalmente la progressiva perdita di coerenza di una sovrapposizione di due stati del campo elettromagnetico in una cavità.

Nel calcolo quantistico la perdita di contrasto rende meno distinguibili le distribuzioni degli esiti che corrispondono a fasi relative diverse. Per calcolare l’entità di questo effetto si può rappresentare l’ambiente con un secondo qubit.

## Registrazione del cammino in un qubit ausiliario {#registro}

Si consideri l’interferometro della lezione 1.1 senza sfasamento fra i due cammini. Fra i divisori di fascio si accoppi il qubit di cammino a un secondo qubit, `e`, che rappresenta l’ambiente e si trova inizialmente nello stato zero. La porta CNOT, indicata nel programma con `cx`, inverte il qubit ambientale soltanto nella componente associata al cammino 1. Lo stato della coppia si trasforma quindi secondo la relazione

$$\frac{\ket{0} + \ket{1}}{\sqrt{2}}\ket{0} \mapsto \frac{\ket{0}\ket{0} + \ket{1}\ket{1}}{\sqrt{2}}.$$

Dopo la seconda porta H i due contributi all’uscita 0 sono $\ket{0}\ket{0}/2$ e $\ket{0}\ket{1}/2$. Benché corrispondano alla medesima uscita, i due vettori sono ortogonali perché lo sono gli stati dell’ambiente. Il quadrato della norma della loro somma è quindi la somma dei quadrati delle norme, pari a $1/4 + 1/4 = 1/2$. Per l’uscita 1 si ottiene lo stesso risultato, poiché il cambiamento di segno di uno dei contributi lascia inalterata l’ortogonalità.

```esempio vista=amplitudes
// Simula un interferometro in cui un qubit ausiliario registra il cammino.

// Il qubit q distingue i due cammini.
qubit q;
// Il qubit e rappresenta l’ambiente inizialmente nello stato 0.
qubit e;
// Il bit registra l’uscita dell’interferometro.
bit c;
// Il primo divisore assegna ampiezze uguali ai due cammini.
h q;
// La porta controllata associa ai due cammini stati ortogonali dell’ambiente.
cx q, e;
// Il secondo divisore agisce sul solo qubit di cammino.
h q;
// La misura dà 0 e 1 con uguale probabilità.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

Senza la porta controllata le due applicazioni di H riporterebbero il qubit all’uscita 0 con certezza. Nel circuito appena eseguito le uscite sono equiprobabili benché si misuri soltanto il qubit di cammino. L’interferenza scompare dalle statistiche di questa misura perché i due stati dell’ambiente sono ortogonali.

## Prodotto scalare degli stati dell’ambiente e contrasto delle frange {#traccia}

Si indichino con $\ket{e_0}$ e $\ket{e_1}$ gli stati normalizzati dell’ambiente associati rispettivamente ai cammini 0 e 1. Per includere il caso di una registrazione parziale si ammette che i due stati possano avere prodotto scalare diverso da zero. Se l’interazione conserva le probabilità dei cammini, lo stato complessivo subito prima dell’ultima porta H è

$$\frac{\ket{0}\ket{e_0} + \ket{1}\ket{e_1}}{\sqrt{2}},$$

La componente relativa all’uscita 0 dopo la ricombinazione è $(\ket{e_0} + \ket{e_1})/2$. Sviluppando il quadrato della norma di questo vettore si ottiene

$$P(0) = \frac{1 + \mathrm{Re}\braket{e_0}{e_1}}{2}.$$

Per stati ambientali ortogonali il prodotto scalare $\braket{e_0}{e_1}$ si annulla. Se invece i vettori coincidono, il prodotto vale uno e si ritrova con certezza l’uscita 0. Per misurare il **contrasto** delle frange si introduce uno sfasamento regolabile fra i cammini e si divide la differenza fra la probabilità massima e la minima per la loro somma.

Lo sfasamento moltiplica il prodotto scalare nella (3) per un fattore di modulo uno. Nel piano complesso il punto che rappresenta questo prodotto descrive quindi una circonferenza centrata nell’origine. I due valori estremi della parte reale sono uguali in modulo e opposti in segno. Per la (3) la somma delle probabilità estreme vale uno e la loro differenza è il raggio della circonferenza. Il contrasto coincide dunque con il modulo del prodotto scalare.

Nel programma una rotazione di 90° condizionata al cammino 1 rende il prodotto scalare fra gli stati ambientali reale e positivo, pari a $\cos 45° \approx 0{,}707$. Per calcolare la probabilità dell’uscita 0 in assenza di uno sfasamento aggiuntivo si somma uno a questo valore e si divide per due, ottenendo circa 0,854.

```esempio vista=spheres
// Una rotazione condizionata registra solo in parte il cammino.

// Il qubit q rappresenta il cammino della particella.
qubit q;
// Il qubit e rappresenta l’ambiente.
qubit e;
// Il bit registra l’uscita dell’interferometro.
bit c;
// La porta H prepara una sovrapposizione uniforme dei due cammini.
h q;
// Nella componente associata al cammino 1, la porta controllata ruota di 90 gradi lo stato dell’ambiente.
cry(pi/2) q, e;
// La seconda porta H ricombina le ampiezze dei cammini.
h q;
// Per la (3) la misura dà 0 con probabilità prossima a 0,854.
c = measure q;
```
```uscita
0 0.853553
1 0.146447
```

Eseguendo il programma passo per passo si osserva nella scheda **Sfere** che subito dopo la porta controllata il vettore di Bloch del qubit di cammino ha lunghezza pari a circa 0,71. Il suo estremo è interno alla sfera perché lo stato del qubit, considerato separatamente, è misto e non ammette una rappresentazione mediante un unico vettore $\alpha\ket{0} + \beta\ket{1}$. La scheda **Legami** riporta l’entropia di ciascun qubit, pari in questo caso a circa 0,601 bit. Lo stato della coppia, descritto dalla (2), rimane puro.

## Perdita di coerenza per interazioni successive {#molte}

In un dispositivo fisico possono contribuire alla decoerenza gli urti con particelle esterne, l’interazione con la radiazione termica e le vibrazioni del materiale. Si supponga che il qubit interagisca in successione con $N$ particelle inizialmente indipendenti e che, per ciascun cammino, lo stato finale dell’ambiente sia il prodotto tensoriale dei rispettivi stati. Poiché il prodotto scalare fra due vettori di questa forma si fattorizza, per il contrasto si ottiene

$$v = \prod_{k=1}^{N} |\braket{e_0^{(k)}}{e_1^{(k)}}|.$$

Se a ogni incontro il contrasto si riduce dello stesso fattore, compreso strettamente fra zero e uno, il prodotto decresce esponenzialmente con il numero delle interazioni. Per incontri separati da intervalli di tempo uguali, il contrasto dopo ciascuna interazione segue la legge $v(t) = e^{-t/T_2}$, dove $T_2$ è il tempo di coerenza introdotto nella lezione precedente.

```figura nome=ambiente
La colonna indica la frazione di contrasto che rimane dopo le interazioni con l’ambiente. Ogni incontro moltiplica il contrasto per 0,75 e dopo otto incontri ne rimane circa il 10%.
```

Per un granello di polvere sospeso nell’aria, il numero di molecole e fotoni diffusi in un breve intervallo di tempo può essere molto grande. Se gli stati diffusi dipendono dalla posizione del granello, il prodotto della (4) può rendere trascurabile in quello stesso intervallo l’interferenza fra due posizioni distinte. La decoerenza spiega in quali condizioni l’interferenza diventi inaccessibile a chi osserva il solo sistema. Rimane aperta la questione, discussa nella parte sulle origini, di come interpretare il singolo esito di una misura.

## Simulazione classica di un circuito con decoerenza completa {#classico}

Un errore di inversione su un bit classico scambia i valori zero e uno. Nel modello della (2), invece, l’interazione con l’ambiente lascia invariate le probabilità dei due cammini e attenua la coerenza fra le componenti dello stato. L’effetto di questa attenuazione sulle probabilità di uscita si osserva dopo la ricombinazione.

Si supponga che, dopo ogni porta elementare, il registro perda completamente la coerenza nella base di calcolo. A ogni passo basta allora estrarre una configurazione secondo le probabilità di transizione dalla configurazione corrente. Se ciascuna porta agisce su un numero limitato di qubit e il campionamento richiede un numero costante di operazioni, il costo della simulazione di una singola esecuzione è proporzionale al numero di porte.

Questa simulazione si fonda sull’ipotesi che a ogni passo si perda tutta l’informazione sulle fasi relative. Per un circuito che conservi la coerenza, l’eventuale esistenza di una simulazione classica efficiente è una questione distinta. Come si vedrà nel modulo 4, resta aperto il problema di stabilire se le classi di complessità BPP e BQP siano diverse.

Se si ha accesso anche ai sistemi che hanno registrato il cammino, si può in linea di principio invertire l’evoluzione unitaria dell’intero sistema. Nell’esercizio basta agire sui due qubit della (1) per cancellare la registrazione conservando le ampiezze iniziali. Nel modulo 3 si userà questo procedimento per riportare allo stato iniziale i qubit ausiliari al termine di un calcolo.

## Esercizio: Ripristino dell’interferenza mediante una porta controllata {#cancellare}

Si aggiunga una porta che riporti l’ambiente nello stato iniziale e ripristini la sovrapposizione dei due cammini prima dell’ultima porta H. Si verifichi che la misura dia zero con certezza.

```inizio
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// Si inserisca qui la porta che annulla l’effetto della registrazione.

h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// La seconda applicazione della stessa porta riporta l’ambiente a 0 per entrambi i cammini.
cx q, e;
h q;
c = measure q;
```
```sbagliata
qubit q;
qubit e;
bit c;
h q;
cx q, e;
x e;
h q;
c = measure q;
```
```regola richiede="cx\s+q\s*,\s*e"
Si mantenga nel circuito la porta che registra il cammino.
```
```suggerimento
Si determini quale operazione inverte l’azione di `cx` su entrambi gli stati della base del qubit di controllo.
```
