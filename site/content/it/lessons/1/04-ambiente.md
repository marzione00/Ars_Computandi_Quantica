---
titolo: L’ambiente e la decoerenza
obiettivo: Ricavare il contrasto delle frange dagli stati che l’ambiente assume lungo i due cammini e stabilire quando si può ripristinare l’interferenza.
simbolo: ambiente
slide: 281
fonti: H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | W. H. Zurek, Environment-Induced Superselection Rules, 1982 | M. Brune e altri, Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement, 1996 | Haroche, Raimond, §§2.5, 4.1, 7.5
---
Nell’esperimento di 1.1 la distanza fra le fenditure e la lunghezza d’onda determinano la spaziatura delle frange. A parità di queste grandezze, il contrasto diminuisce al crescere dell’angolo fra i due stati del rivelatore. Quanto più questi stati sono distinguibili, tanto più precisa è l’informazione che si può ricavare sul cammino della particella. Anche una molecola che urta la particella in volo può conservare nello stato successivo all’urto informazioni sul cammino. L’interferenza osservabile sullo schermo dipende quindi dalle correlazioni fra la particella e l’ambiente anche in assenza di uno strumento di misura.

Nel 1970 Heinz-Dieter Zeh studiò il ruolo di queste correlazioni nella perdita di interferenza fra stati macroscopicamente distinti di uno strumento di misura. Il suo lavoro e le ricerche di Wojciech Zurek a partire dal 1981 contribuirono allo sviluppo della teoria della **decoerenza**. Nel 1996 il gruppo di Serge Haroche seguì sperimentalmente la progressiva perdita di coerenza di una sovrapposizione di due stati del campo elettromagnetico in una cavità.

Per studiare la perdita di contrasto basta inizialmente un modello in cui un solo qubit rappresenta l’ambiente. Si può così seguire l’evoluzione congiunta della particella e del rivelatore e calcolare le probabilità di uscita quando si osserva soltanto la particella.

## Registrazione del cammino in un qubit ausiliario {#registro}

Si consideri l’interferometro di 1.1 senza sfasamento fra i due cammini. Fra i divisori di fascio si accoppi il qubit di cammino `q` al qubit `e`, che rappresenta l’ambiente e si trova inizialmente nello stato zero. La porta CNOT, indicata nel programma con `cx`, inverte `e` soltanto nella componente associata al cammino 1. Scrivendo per primo lo stato del cammino e per secondo quello dell’ambiente, si ottiene

$$\frac{\ket{0} + \ket{1}}{\sqrt{2}}\ket{0} \mapsto \frac{\ket{0}\ket{0} + \ket{1}\ket{1}}{\sqrt{2}}.$$

Dopo la seconda porta H i due contributi all’uscita 0 sono $\ket{0}\ket{0}/2$ e $\ket{0}\ket{1}/2$. Anche se il primo fattore è comune, i due vettori sono ortogonali perché lo sono i rispettivi stati dell’ambiente. Nel quadrato della norma della somma si annullano dunque i termini misti e rimane $1/4 + 1/4 = 1/2$. All’uscita 1 uno dei contributi cambia segno, ma i due vettori rimangono ortogonali e la probabilità è ancora un mezzo.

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

Si esegua ora il programma omettendo l’istruzione `cx q, e;`. Le due applicazioni successive di H riportano allora `q` nello stato iniziale e la particella raggiunge con certezza l’uscita 0. Reinserendo la porta controllata si ritrovano le due uscite equiprobabili. In entrambe le prove la misura riguarda il solo qubit di cammino. Perché venga meno l’interferenza è sufficiente che ai due cammini corrispondano stati ortogonali del qubit ambientale.

## Contrasto delle frange e distinguibilità dei cammini {#traccia}

Si indichino con $\ket{e_0}$ e $\ket{e_1}$ gli stati normalizzati dell’ambiente associati rispettivamente ai cammini 0 e 1. Quando il loro prodotto scalare è diverso da zero, una misura dell’ambiente non consente di distinguere con certezza i due cammini. Se l’interazione ne lascia invariate le probabilità, subito prima dell’ultima porta H lo stato complessivo è

$$\frac{\ket{0}\ket{e_0} + \ket{1}\ket{e_1}}{\sqrt{2}},$$

da cui, applicando la (3) di 1.1 al solo qubit di cammino, si ricava per l’uscita 0 il vettore ambientale $(\ket{e_0} + \ket{e_1})/2$. Nel quadrato della sua norma i due termini diagonali contribuiscono ciascuno per un quarto. I termini misti sono complessi coniugati e la loro somma dà metà della parte reale del prodotto scalare. Si ottiene quindi

$$P(0) = \frac{1 + \mathrm{Re}\braket{e_0}{e_1}}{2}.$$

Se gli stati ambientali sono ortogonali, il prodotto scalare $\braket{e_0}{e_1}$ si annulla e si ritrova il risultato del primo programma. Se i due vettori coincidono, il prodotto vale uno e la particella raggiunge con certezza l’uscita 0.

Per misurare il **contrasto** delle frange si varia lo sfasamento fra i cammini e si registrano il massimo e il minimo della probabilità di rivelazione a una stessa uscita. Il contrasto è il rapporto fra la differenza di questi due valori e la loro somma.

Lo sfasamento moltiplica il prodotto scalare nella (3) per un fattore di modulo uno. Nel piano complesso il punto che rappresenta il prodotto descrive quindi una circonferenza centrata nell’origine. La parte reale assume il valore massimo all’estremo destro del diametro orizzontale e il minimo all’estremo sinistro. Sostituendo nella (3) il raggio della circonferenza e il suo opposto si trovano due probabilità la cui somma vale uno e la cui differenza è pari al raggio. Il contrasto coincide dunque con il modulo del prodotto scalare.

Nel secondo programma l’ambiente rimane nello stato iniziale lungo il cammino 0. Lungo il cammino 1 la porta `cry` ruota di 90° il vettore di Bloch dell’ambiente. Per la (2) di 1.2, l’angolo fra i vettori di stato è quindi di 45° e il loro prodotto scalare vale $\cos 45° \approx 0{,}707$.

Il circuito riproduce così la regolazione a 45° del rivelatore nell’esperimento delle fenditure. Il contrasto è circa 0,707, mentre la (3) dà per l’uscita 0, in assenza di uno sfasamento aggiuntivo, una probabilità di circa 0,854.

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

Nella scheda **Sfere** si torni all’inizio con «Da capo» e si eseguano con «Passo» le prime due porte. Subito dopo la rotazione controllata il vettore di Bloch del qubit di cammino ha lunghezza pari al contrasto appena calcolato, circa 0,71. Il suo estremo è interno alla sfera. Lo stato del qubit considerato separatamente è dunque misto e non si può rappresentare con un unico vettore $\alpha\ket{0} + \beta\ket{1}$.

Prima della ricombinazione, la scheda **Legami** riporta per ciascun qubit un’entropia di circa 0,601 bit. Lo stato della coppia, descritto dalla (2), rimane puro.

## Perdita di coerenza per interazioni successive {#molte}

In un dispositivo fisico possono contribuire alla decoerenza gli urti con particelle esterne, l’interazione con la radiazione termica e le vibrazioni del materiale. Si supponga che il qubit interagisca in successione con $N$ particelle inizialmente indipendenti e che, per ciascun cammino, lo stato finale dell’ambiente sia il prodotto tensoriale dei rispettivi stati. Poiché il prodotto scalare fra due vettori di questa forma si fattorizza, per il contrasto si ottiene

$$v = \prod_{k=1}^{N} |\braket{e_0^{(k)}}{e_1^{(k)}}|.$$

Se ogni incontro moltiplica il contrasto per lo stesso fattore, strettamente compreso fra zero e uno, la (4) si riduce a una potenza di quel fattore. Quando gli incontri si susseguono a intervalli regolari, il loro numero è proporzionale al tempo trascorso. Agli istanti immediatamente successivi a ciascun incontro il contrasto segue dunque la legge $v(t) = e^{-t/T_2}$, dove $T_2$ è il tempo di coerenza introdotto in 1.3.

```figura nome=ambiente
La colonna indica la frazione di contrasto che rimane dopo le interazioni con l’ambiente. Ogni incontro moltiplica il contrasto per 0,75 e dopo otto incontri ne rimane circa il 10%.
```

Un granello di polvere sospeso nell’aria diffonde in breve tempo un gran numero di molecole e di fotoni. Se gli stati delle particelle diffuse dipendono dalla posizione del granello, anche una modesta riduzione del contrasto a ogni incontro può rendere trascurabile, per la (4), l’interferenza fra due posizioni distinte. La decoerenza spiega in quali condizioni l’interferenza diventi inaccessibile a chi osserva il solo granello. L’interpretazione del singolo esito di una misura rimane una questione aperta, discussa nella parte sulle origini.

## Simulazione classica di un circuito con decoerenza completa {#classico}

Un errore di inversione su un bit classico scambia i valori zero e uno. Nel modello della (2), invece, l’interazione con l’ambiente lascia invariate le probabilità dei due cammini e attenua la coerenza fra le componenti dello stato. L’effetto di questa attenuazione sulle probabilità di uscita si osserva dopo la ricombinazione.

Si supponga che dopo ogni porta elementare il registro perda completamente la coerenza nella base di calcolo. Per prevedere gli esiti della porta successiva bastano allora le probabilità delle configurazioni di base. Si può simulare una singola esecuzione estraendo a ogni passo una nuova configurazione secondo le probabilità di transizione da quella corrente. Se ciascuna porta agisce su un numero limitato di qubit e il campionamento richiede un numero costante di operazioni per passo, il costo è proporzionale al numero di porte.

Se fra due porte successive si conserva la coerenza, i contributi che provengono da configurazioni diverse possono interferire. In tal caso omettere i termini di interferenza altera in generale le probabilità. La possibilità di simulare efficientemente un circuito coerente con altri metodi va esaminata a parte. Come si vedrà nel modulo 4, resta aperto il problema di stabilire se le classi di complessità BPP e BQP siano diverse.

Nel primo programma la registrazione del cammino è ancora accessibile perché l’ambiente è costituito da un unico qubit sul quale si può intervenire. Invertendo l’interazione fra i due qubit prima della ricombinazione si ripristina la sovrapposizione iniziale. Nel modulo 3 lo stesso procedimento servirà a riportare allo stato di partenza i qubit ausiliari al termine di un calcolo.

## Esercizio: Ripristino dell’interferenza mediante una porta controllata {#cancellare}

Si conservi la prima porta `cx` e si aggiunga, prima dell’ultima porta H, una sola porta che riporti l’ambiente nello stato iniziale per entrambi i cammini. Si verifichi che la misura dia zero con certezza.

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
Si segua l’azione di `cx` sui due termini della (1). Si cerchi una porta che lasci invariato il primo termine e riporti a zero il qubit ambientale nel secondo.
```
