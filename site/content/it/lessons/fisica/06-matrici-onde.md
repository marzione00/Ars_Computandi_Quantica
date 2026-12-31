---
titolo: Meccanica delle matrici e meccanica ondulatoria
obiettivo: Confrontare la meccanica delle matrici e la meccanica ondulatoria, precisando la portata della loro equivalenza matematica.
simbolo: matrice
fonti: W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | W. Pauli, Über das Wasserstoffspektrum vom Standpunkt der neuen Quantenmechanik, 1926 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | E. Schrödinger, Über das Verhältnis der Heisenberg-Born-Jordanschen Quantenmechanik zu der meinen, 1926 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | W. Heisenberg, Der Teil und das Ganze, 1969 | F. A. Muller, The Equivalence Myth of Quantum Mechanics, 1997 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | S. Perovic, Why Were Matrix Mechanics and Wave Mechanics Considered Equivalent?, 2008
---
Nella teoria di Bohr la differenza di energia fra due stati stazionari determina la frequenza della luce emessa nella transizione. Restava da spiegare come dedurre le energie ammesse e le intensità delle righe da principi comuni ai diversi sistemi atomici, senza introdurre regole di quantizzazione particolari per ciascuno.

Fra il 1925 e il 1926 Werner Heisenberg prese come punto di partenza le frequenze delle transizioni, mentre Erwin Schrödinger cercò un’equazione per le onde di materia. Entrambi i metodi davano gli stessi livelli di energia per l’atomo di idrogeno. Per stabilire fin dove si estendesse l’accordo occorreva confrontare le operazioni eseguite sulle matrici di Heisenberg con quelle eseguite sulle funzioni d’onda di Schrödinger.

## Le ampiezze di transizione e il prodotto di matrici {#heisenberg}

Le frequenze e le intensità delle righe si misurano con uno spettroscopio, mentre le orbite che l’elettrone descriverebbe attorno al nucleo nel modello di Bohr sfuggono all’osservazione diretta. Nel titolo dell’articolo del luglio 1925 Heisenberg indicò con il termine *Umdeutung*, «reinterpretazione», il proposito di conservare la forma delle equazioni del moto esprimendole mediante grandezze osservabili almeno in linea di principio.

Nella descrizione classica di un moto periodico, lo sviluppo della posizione dell’elettrone in una serie di oscillazioni armoniche associa un’ampiezza a ciascun multiplo della frequenza fondamentale. Poiché nella teoria di Bohr la frequenza $\nu(n, m)$ di una transizione dipende dagli stati iniziale e finale, Heisenberg associò un’ampiezza $q(n, m)$ a ciascuna coppia di stati. La posizione risultava così rappresentata da una tabella a due indici.

Per esprimere il quadrato di una coordinata nelle equazioni del moto occorreva dunque stabilire come moltiplicare due tabelle. Nel prodotto di due oscillazioni espresse mediante esponenziali complessi le frequenze si sommano. Nel caso delle transizioni atomiche la somma è regolata dalla legge di combinazione enunciata da Walther Ritz nel 1908,

$$\nu(n, m) = \nu(n, k) + \nu(k, m),$$

dove le frequenze si intendono con il loro segno. Alla frequenza della transizione da *n* a *m* contribuiscono dunque tutte le coppie di termini in cui l’indice finale del primo coincide con l’indice iniziale del secondo. Indicando con *k* questo indice comune e sommando su tutti i suoi valori, per il prodotto della posizione *q* e della quantità di moto *p* si ottiene

$$(qp)(n, m) = \sum_k q(n, k)\, p(k, m).$$

Max Born riconobbe nella (2) la regola di moltiplicazione delle matrici. Poiché si moltiplica una riga della prima matrice per una colonna della seconda, invertendo l’ordine dei fattori si può ottenere un risultato diverso. Nel settembre del 1925 Born e Pascual Jordan espressero la condizione di quantizzazione mediante la differenza fra i prodotti nei due ordini,

$$qp - pq = \frac{ih}{2\pi}\, I,$$

dove $I$ è la matrice identità e la differenza a primo membro è il **commutatore** della posizione e della quantità di moto. A Cambridge, Paul Dirac giunse indipendentemente alla (3) studiando l’analogia fra il commutatore e la parentesi di Poisson, mediante la quale si esprimono le equazioni del moto nella meccanica di Hamilton.

```figura nome=ordine
Le colonne indicano gli elementi diagonali di qp − pq, in unità di ih/2π, quando si conservano i primi quattro, sei oppure otto livelli dell’oscillatore. L’ultima colonna, rivolta verso il basso, compensa la somma di tutte le precedenti.
```

Quando si conservano soltanto quattro livelli dell’oscillatore, nelle unità della figura i primi tre elementi diagonali del commutatore valgono uno, come richiede la (3). Il quarto vale meno tre e porta a zero la somma degli elementi diagonali, detta *traccia*.

La cancellazione si spiega con una proprietà di tutte le matrici quadrate finite dello stesso ordine. La traccia di $AB$ è uguale a quella di $BA$, perché le due somme contengono gli stessi prodotti con gli indici scambiati. Di conseguenza il commutatore ha traccia nulla, mentre il secondo membro della (3) ha traccia diversa da zero. In un registro finito di qubit la posizione e la quantità di moto di una particella si possono quindi rappresentare soltanto in modo approssimato.

Per osservare come l’ordine delle operazioni influisca sul risultato di un calcolo, si considerino le matrici di Pauli X e Z, per le quali $XZ = -ZX$. Nella sequenza Z, X, Z, X lo scambio delle due operazioni centrali introduce un fattore meno uno e accosta le porte uguali. Poiché ciascuna porta applicata due volte dà l’identità, il prodotto iniziale è l’opposto dell’identità.

Se si applicassero le quattro porte al solo qubit bersaglio, il segno comune a tutte le ampiezze sarebbe inosservabile. Nel programma la prima porta H prepara in una sovrapposizione di 0 e 1 un secondo qubit che controlla l’intera sequenza. Nella componente in cui il controllo vale 0 il bersaglio rimane inalterato, mentre in quella in cui vale 1 ritorna allo stato iniziale con il segno opposto.

L’ultima porta H fa interferire le due componenti del controllo. L’ampiezza dell’esito 0 si annulla e si misura 1 con certezza. Se X e Z commutassero, le due componenti conserverebbero lo stesso segno e la misura darebbe sempre 0.

```esempio vista=interference
// Il circuito rivela il segno relativo introdotto dal prodotto delle quattro porte controllate.

// Il qubit a controlla l’applicazione delle quattro porte.
qubit a;
// Il circuito usa come bersaglio il qubit q, inizialmente nello stato 0.
qubit q;
// Il bit c registra il risultato della misura di a.
bit c;
// La prima porta H prepara le due componenti del controllo con la stessa ampiezza.
h a;
// La porta Z agisce su q nella componente in cui a vale 1.
cz a, q;
// La porta X scambia 0 e 1 nella stessa componente.
cx a, q;
// La seconda porta Z cambia il segno della componente in cui entrambi i qubit valgono 1.
cz a, q;
// La seconda porta X riporta q a 0 e conserva il segno acquisito.
cx a, q;
// Dopo la porta H le ampiezze che contribuirebbero all’esito 0 si annullano.
h a;
// La misura del controllo restituisce 1 con certezza.
c = measure a;
```
```uscita
1 1
```

Nel lavoro del gennaio 1926 sullo spettro dell’idrogeno, Wolfgang Pauli mostrò come ricavare le energie degli stati stazionari dalla meccanica delle matrici senza assegnare un’orbita all’elettrone.

## L’equazione di Schrödinger e gli stati stazionari {#schroedinger}

Sempre nel gennaio del 1926 Schrödinger inviò agli *Annalen der Physik* la prima delle quattro memorie sulla quantizzazione come problema agli autovalori. Riprese l’analogia di Hamilton fra meccanica e ottica alla luce dell’ipotesi di de Broglie. Come l’ottica dei raggi approssima l’ottica ondulatoria nel limite delle piccole lunghezze d’onda, così la meccanica classica avrebbe potuto approssimare una teoria delle onde di materia.

Nella prima memoria, pubblicata in marzo, Schrödinger cercò i valori dell’energia per i quali l’equazione d’onda dell’atomo di idrogeno ammette soluzioni fisicamente accettabili. Nella quarta, inviata in giugno, introdusse l’equazione che descrive l’evoluzione temporale della funzione d’onda e che in notazione moderna si scrive

$$\frac{ih}{2\pi}\,\frac{\partial \psi}{\partial t} = H\psi,$$

dove $H$ è l’operatore hamiltoniano, che rappresenta l’energia del sistema. Quando l’hamiltoniana è indipendente dal tempo, a ogni suo autovalore corrisponde almeno uno stato stazionario, nel quale la funzione d’onda acquista nel corso dell’evoluzione soltanto un fattore di fase.

Si consideri, per esempio, una particella di massa *m* libera di muoversi in un intervallo di lunghezza $L$ delimitato da pareti impenetrabili. Poiché la parte spaziale della funzione d’onda deve annullarsi a entrambi gli estremi, nella lunghezza dell’intervallo deve essere contenuto un numero intero positivo di semilunghezze d’onda. Dalla relazione di de Broglie e dall’espressione dell’energia cinetica si ricavano allora i livelli

$$E_n = \frac{n^2 h^2}{8 m L^2}.$$

```figura nome=scatola
Fra le pareti si dispongono una, due e tre semionde. Le energie corrispondenti valgono 1, 4 e 9 in unità dell’energia dello stato fondamentale. Nell’ultimo caso alla funzione d’onda in blu si sovrappone in ambra il quadrato del suo modulo.
```

Schrödinger propose inizialmente di interpretare $|\psi|^2$, moltiplicato per la carica dell’elettrone, come una densità di carica nello spazio ordinario. Restava allora da spiegare come un pacchetto d’onde che si allarga durante la propagazione libera potesse dar luogo a una rivelazione localizzata.

Per due particelle la funzione d’onda dipende dalle sei coordinate che ne specificano la configurazione e per $n$ particelle ne richiede $3n$. Solo in casi particolari si può scriverla come prodotto di funzioni d’onda individuali definite nello spazio ordinario. Per descrivere l’inseparabilità dello stato composto Schrödinger introdusse nel 1935 il termine *entanglement*.

## La regola di Born per la diffusione di una particella {#born}

Nel giugno del 1926 Max Born applicò l’equazione di Schrödinger alla diffusione di una particella da parte di un atomo. A grande distanza dall’atomo la soluzione assegna un’ampiezza a un insieme continuo di direzioni. In ciascuna prova si registra invece un unico evento, localizzato in uno dei rivelatori.

Born cercò il significato delle ampiezze nelle frequenze relative con cui si attivano i diversi rivelatori quando si ripete l’esperimento nelle stesse condizioni. In una nota aggiunta durante la correzione delle bozze precisò che la probabilità è proporzionale al quadrato del modulo dell’ampiezza, secondo la regola che nel modulo 1 si applica alla misura di un qubit.

La funzione d’onda evolve in modo deterministico, ma dalla conoscenza dello stato iniziale si ricava soltanto la distribuzione degli esiti dell’urto. La differenza rispetto alle distribuzioni classiche della lezione O.3 emerge quando più processi indistinguibili contribuiscono allo stesso esito. Poiché in tal caso si sommano le ampiezze prima di calcolare il quadrato del modulo, nella probabilità compaiono termini di interferenza.

Born si dichiarò incline a rinunciare al determinismo per i singoli processi atomici, precisando che in questo giudizio intervenivano anche considerazioni filosofiche. Rimaneva aperta la possibilità che una descrizione più dettagliata di quella fornita dalla funzione d’onda consentisse di prevedere l’esito di ciascun urto.

## La dimostrazione di Schrödinger e l’equivalenza delle due meccaniche {#equivalenza}

Nel marzo del 1926 Schrödinger mostrò come ricavare le matrici di Heisenberg dalle soluzioni dell’equazione d’onda. Per esporre la costruzione in termini moderni si scelga una base ortonormale completa di funzioni $\psi_n$. Applicando un operatore alla prima funzione e sviluppando il risultato nella stessa base, si ottengono i coefficienti che formano la prima colonna della matrice dell’operatore. A ciascuna delle altre funzioni corrisponde nello stesso modo una colonna. Se si applicano due operatori in successione, i coefficienti si combinano secondo la regola di moltiplicazione (2).

Carl Eckart e Pauli giunsero indipendentemente a risultati analoghi. La costruzione consentiva di confrontare le previsioni delle due meccaniche per gli stati stazionari, ma sulla portata della dimostrazione gli storici hanno espresso giudizi diversi.

Nel 1997 Fred Muller ha contestato la tesi secondo cui Schrödinger avrebbe dimostrato già nel 1926 la piena equivalenza matematica delle due teorie. La costruzione inversa, dalle matrici alle funzioni d’onda, rimaneva incompleta e nella meccanica delle matrici dell’epoca mancava un concetto di stato in evoluzione paragonabile a quello della meccanica ondulatoria. Secondo Muller, per stabilire l’equivalenza occorse riformulare entrambe le teorie nel linguaggio degli spazi di Hilbert, a cui John von Neumann diede una trattazione sistematica nel 1932.

Slobodan Perovic ha proposto di giudicare la dimostrazione in rapporto al problema che si intendeva risolvere nel 1926. Nella sua lettura, Schrödinger riuscì a spiegare perché i due procedimenti concordassero nella descrizione degli stati stazionari del modello di Bohr.

L’accordo fra i livelli di energia calcolati per l’idrogeno costituisce quindi un risultato più circoscritto dell’equivalenza matematica fra le due formulazioni. Anche una corrispondenza completa fra i rispettivi stati e osservabili lascerebbe aperta la questione del significato fisico della funzione d’onda.

## Il criterio di osservabilità e le traiettorie degli elettroni {#visualizzazione}

Alla meccanica delle matrici Schrödinger rimproverava la mancanza di *Anschaulichkeit*, ossia della possibilità di rappresentare intuitivamente un processo nello spazio e nel tempo. Mentre Schrödinger sperava di ricondurre le transizioni fra stati stazionari all’evoluzione continua delle onde, Heisenberg ne considerava essenziale la discontinuità ed espresse in una lettera a Pauli forti riserve sull’interpretazione fisica della meccanica ondulatoria.

Nelle memorie pubblicate nel 1969 Heisenberg fa risalire alla primavera del 1926 una discussione con Einstein a Berlino sul criterio di osservabilità. Secondo il suo racconto, Heisenberg aveva invocato come precedente l’abbandono del tempo assoluto nella relatività. Einstein gli avrebbe obiettato che per stabilire quali grandezze si possano osservare occorre già disporre di una teoria.

In una fotografia scattata in una camera a nebbia, per esempio, si distingue una successione di goccioline. Per riconoscervi la traccia di un elettrone occorre sapere come una particella carica ionizzi il gas lungo il percorso e come la ionizzazione favorisca la condensazione del vapore.

Heisenberg attribuì al ricordo di quella conversazione la scelta di affrontare, all’inizio del 1927, il problema della precisione con cui la meccanica quantistica consente di determinare insieme posizione e quantità di moto.

## Rappresentazioni equivalenti e costo della simulazione {#classico}

Come si è visto nel modulo 0, anche in teoria della calcolabilità l’equivalenza si stabilisce rispetto a una proprietà determinata. Nel 1936 Alonzo Church descriveva il calcolo mediante la riscrittura di espressioni simboliche, Alan Turing mediante le operazioni di una macchina su un nastro. Nello stesso anno Emil Post propose un ulteriore modello di esecuzione per istruzioni. Questi modelli sono equivalenti in senso *estensionale*, poiché permettono di calcolare le stesse funzioni. Kurt Gödel, pur avendo espresso riserve sulle prime definizioni di calcolabilità, trovò particolarmente convincente l’analisi di Turing delle operazioni elementari di chi esegue un calcolo.

Nel calcolo quantistico due metodi di simulazione che prevedono le stesse probabilità per gli esiti di un circuito possono differire considerevolmente per il tempo e la memoria richiesti. Nella rappresentazione di Schrödinger le porte trasformano lo stato del registro, la cui descrizione esplicita richiede $2^n$ ampiezze per *n* qubit. Nella rappresentazione di Heisenberg si tiene fisso lo stato iniziale e si descrive l’evoluzione degli osservabili.

Si consideri un registro preparato nella base di calcolo sul quale si eseguano soltanto porte H, S e CNOT e misure nella stessa base. Per il teorema di Daniel Gottesman ed Emanuel Knill, esposto da Gottesman nel 1998, la simulazione classica di un circuito di questo tipo richiede un tempo polinomiale. Il metodo si fonda su una proprietà comune alle tre porte, ciascuna delle quali trasforma per coniugazione un prodotto di matrici di Pauli in un prodotto dello stesso tipo, a meno del segno.

Per specificare lo stato bastano allora $n$ prodotti indipendenti che lasciano invariato il vettore di stato. Per ciascun prodotto occorrono $2n + 1$ bit, poiché due bit per qubit identificano la matrice fra I, X, Y e Z e un solo bit indica il segno complessivo. Fra gli stati così descritti figurano anche le coppie di Bell, esempio di come l’entanglement massimo fra due qubit sia compatibile con una simulazione efficiente.

## Domanda: Osservabilità delle ampiezze e fase globale {#osservabili}

Si esamini la richiesta di Heisenberg di fondare la teoria su grandezze osservabili. Si confrontino le informazioni sulla funzione d’onda $\psi$ che si possono ricavare da una singola misura con quelle ottenibili da misure diverse su sistemi preparati nello stesso stato.

```risposta
Una singola rivelazione localizza la particella, mentre ripetendo la misura di posizione su altri esemplari si può stimare la densità di probabilità. Questa distribuzione permette di risalire al modulo della funzione d’onda e lascia indeterminata la fase. Anche per le ampiezze di transizione $q(n, m)$, la misura dell’intensità di una singola riga spettrale dà accesso al modulo, a parità delle altre condizioni.

Gli esperimenti di interferenza permettono di risalire alle fasi relative. Con un insieme sufficiente di misure su copie preparate allo stesso modo si può ricostruire lo stato puro con precisione crescente. Rimane arbitraria una fase comune a tutte le ampiezze, poiché nessuna scelta della misura permette di distinguerla.

Se si richiedesse che ogni simbolo della teoria rappresentasse il risultato di una singola misura, si dovrebbe escludere la funzione d’onda. Un criterio meno restrittivo consiste nell’identificare due descrizioni quando ogni esperimento possibile dà le stesse probabilità per entrambe. È in questo senso che due vettori diversi soltanto per una fase globale rappresentano lo stesso stato.
```

## Domanda: L’equivalenza delle due meccaniche nella dimostrazione del 1926 {#due_o_una}

Un manuale attribuisce a Schrödinger la dimostrazione, nel 1926, dell’identità fra meccanica delle matrici e meccanica ondulatoria. Si riformuli il passo precisando il risultato della costruzione di Schrödinger e il punto sul quale divergono le letture di Muller e Perovic.

```risposta
Nel marzo del 1926 Schrödinger mostrò come ottenere, dalle funzioni d’onda degli stati stazionari, matrici che soddisfano la regola di moltiplicazione di Heisenberg, Born e Jordan. La costruzione spiegava perché si potessero ritrovare con il calcolo ondulatorio i risultati ottenuti con le matrici per lo spettro dell’idrogeno.

Secondo Perovic, questo accordo rispondeva alla questione che i fisici cercavano di risolvere. Muller osserva che per parlare di identità delle teorie occorrerebbe giustificare anche il passaggio inverso e precisare la corrispondenza fra i rispettivi concetti di stato. La formulazione comune oggi adottata deve molto ai lavori successivi di Dirac, Jordan e von Neumann.
```

## Domanda: La rappresentazione geometrica di un registro di qubit {#comprensione}

Si discuta l’esigenza di una rappresentazione intuitiva dei fenomeni, avanzata da Schrödinger, confrontando due costruzioni geometriche per un registro di $n$ qubit. Si esaminino la rappresentazione di ciascun qubit sulla sfera di Bloch e quella delle iterazioni dell’algoritmo di Grover in un piano.

```risposta
Mentre lo stato di un singolo qubit si può rappresentare nella sfera di Bloch, lo stato puro di un registro di $n$ qubit è descritto da un vettore in uno spazio complesso di $2^n$ dimensioni. Rappresentando separatamente i qubit del registro si perdono le correlazioni fra loro. Per ciascuno dei quattro stati di Bell, per esempio, entrambi i qubit presi singolarmente sono rappresentati dal centro della sfera.

Nell’algoritmo di Grover, se vi sono sia soluzioni sia casi sfavorevoli, le rispettive sovrapposizioni uniformi individuano un piano. A partire dalla sovrapposizione uniforme di tutti gli ingressi, ogni iterazione agisce come una rotazione in questo piano. Se si prosegue oltre il primo massimo, la rotazione può allontanare lo stato dalla direzione delle soluzioni e ridurre la probabilità di successo.

Il piano di Grover rappresenta una proprietà dell’evoluzione di tutto il registro che le immagini dei singoli qubit non conservano. La possibilità di una descrizione geometrica dipende dunque anche dal problema che si vuole esaminare.
```
