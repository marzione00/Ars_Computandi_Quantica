---
titolo: La realizzazione fisica dei qubit
obiettivo: Confrontare le realizzazioni fisiche di un qubit e determinare l’effetto della fase e della durata di un impulso sulla rotazione del vettore di Bloch.
simbolo: criostato
fonti: J. I. Cirac, P. Zoller, Quantum Computations with Cold Trapped Ions, 1995 | Y. Nakamura, Yu. A. Pashkin, J. S. Tsai, Coherent Control of Macroscopic Quantum States in a Single-Cooper-Pair Box, 1999 | D. P. DiVincenzo, The Physical Implementation of Quantum Computation, 2000 | Haroche, Raimond, §§3.3, 8.4, 8.6
---
Per realizzare una porta su un qubit occorre far ruotare il vettore di Bloch di un angolo prestabilito attorno a un asse assegnato. In molti sistemi a due livelli, a parità di intensità del campo, si regolano l’angolo e l’asse della rotazione mediante la durata e la fase di un impulso elettromagnetico. Lo stesso accoppiamento che permette di controllare il qubit lo espone alle fluttuazioni del campo anche fra un impulso e il successivo.

## I cinque criteri di DiVincenzo per il calcolo quantistico {#requisiti}

Nel 1995 Ignacio Cirac e Peter Zoller proposero di codificare ciascun qubit in due stati interni di uno ione confinato in una trappola e di accoppiare fra loro gli ioni mediante il moto collettivo. Nello stesso anno il gruppo di David Wineland realizzò una porta a due qubit con un solo ione. In quell’esperimento due stati interni dello ione rappresentavano il primo qubit e due stati del suo moto il secondo.

La possibilità di realizzare una singola porta lascia aperto il problema di come preparare, controllare e misurare registri di dimensioni crescenti. Nel 2000 David DiVincenzo formulò cinque criteri per valutare l’idoneità di un sistema fisico al calcolo quantistico.

1. Le proprietà fisiche di ciascun qubit devono essere note e il sistema deve consentire di aumentare il numero di qubit.
2. Deve essere possibile inizializzare il registro in uno stato noto, per esempio $\ket{0 \ldots 0}$.
3. I tempi di coerenza rilevanti per il calcolo devono essere molto più lunghi della durata delle porte.
4. Le operazioni disponibili devono formare un insieme universale di porte.
5. L’apparato di misura deve consentire la lettura dei singoli qubit.

Per applicare il terzo criterio si distinguono due tempi caratteristici. Il tempo di rilassamento $T_1$ descrive il ritorno delle popolazioni all’equilibrio, che a temperatura sufficientemente bassa avviene soprattutto per decadimento dal livello $\ket{1}$ al livello $\ket{0}$. Il tempo di coerenza $T_2$ descrive l’attenuazione delle componenti trasversali del vettore di Bloch, dalle quali dipende il contrasto delle frange di interferenza.

Per una legge di decadimento esponenziale, dopo un tempo caratteristico resta circa il 37% del valore iniziale. Nel primo caso questa frazione si riferisce allo scostamento delle popolazioni dall’equilibrio, nel secondo al modulo della componente trasversale.

Se la porta ha durata $\tau$, il rapporto $T_2/\tau$ indica quante applicazioni consecutive si possono eseguire in un tempo di coerenza. Per stimare quante operazioni si possano eseguire entro un margine di errore assegnato occorre conoscere anche la precisione degli impulsi e le altre sorgenti di rumore.

## Asse e angolo di rotazione per un impulso risonante {#rabi}

Secondo la teoria della risonanza sviluppata da Isidor Rabi negli anni Trenta e discussa in M.10, per due livelli separati dall’energia $\Delta E$ la frequenza di risonanza è $\nu = \Delta E / h$. Nel riferimento solidale con il campo rotante, il vettore di Bloch ruota attorno a un asse del piano equatoriale con velocità angolare $\Omega$ proporzionale all’ampiezza del campo. Se il sistema parte dal livello inferiore e l’impulso risonante ha ampiezza costante, dalla (8) di M.10 si ricava, in assenza di rumore, la probabilità di eccitazione

$$P(1) = \sin^2\frac{\Omega t}{2}.$$

Per $\Omega t = \pi$ il vettore di Bloch compie mezzo giro e le popolazioni dei due livelli si scambiano. Se la fase dell’impulso seleziona l’asse x, la rotazione equivale alla porta X a meno di una fase globale. Dimezzando la durata a parità di ampiezza si ha $\Omega t = \pi/2$. Dal polo nord il vettore raggiunge così l’equatore, dove a ogni punto corrisponde una sovrapposizione con ampiezze di uguale modulo.

A durata e ampiezza fissate, variando la fase dell’impulso si cambia l’orientamento dell’asse nel piano equatoriale. Per realizzare una rotazione arbitraria della sfera è sufficiente comporre rotazioni attorno a due assi perpendicolari.

Nel programma l’impulso di inversione dura il 5% in più del previsto. Il vettore di Bloch supera perciò il polo sud di 9° e la probabilità di misurare il livello iniziale vale $\cos^2(1{,}05\,\pi/2) \approx 0{,}006$.

Si esegua poi una sequenza di dieci impulsi identici aggiungendo altre nove istruzioni `rx(1.05 * pi) q;` prima della misura. Poiché le rotazioni avvengono attorno allo stesso asse, gli scarti angolari si sommano. Ai cinque giri completi previsti si aggiungono 90° e il vettore termina sull’equatore, dove i due esiti sono equiprobabili.

```esempio vista=spheres
// Simula un impulso di inversione la cui durata supera del 5 per cento quella prevista.

// Il qubit parte dal livello di energia inferiore.
qubit q;
// Il bit registra il livello osservato.
bit c;
// La rotazione attorno all’asse x è di 189 gradi.
rx(1.05 * pi) q;
// L’esito 0 segnala che l’inversione non è riuscita.
c = measure q;
```
```uscita
0 0.006156
1 0.993844
```

## Giunzione Josephson e raffreddamento del circuito {#superconduttori}

In un circuito lineare costituito da un induttore e da un condensatore la quantizzazione dell’energia dà livelli equidistanti. Un segnale risonante con la prima transizione può quindi eccitare anche le successive. Per separare le frequenze di transizione si introduce una giunzione Josephson, nella quale coppie di elettroni passano per effetto tunnel attraverso una sottile barriera isolante fra due superconduttori. La corrente attraverso la giunzione dipende in modo non lineare dalla differenza di fase fra i due superconduttori. Come si è visto in M.8, ne risultano intervalli di energia diversi fra livelli consecutivi.

Nel 1984 e nel 1985 John Clarke, Michel Devoret e John Martinis osservarono in circuiti di questo tipo l’effetto tunnel macroscopico e la quantizzazione dei livelli di energia, risultati per i quali ricevettero il premio Nobel per la fisica nel 2025. Nel 1999 Yasunobu Nakamura e collaboratori controllarono con brevi impulsi di tensione l’evoluzione coerente fra due stati di carica di un elettrodo superconduttore.

Nel circuito superconduttore la temperatura di esercizio influisce sul numero di fotoni presenti in un modo del campo elettromagnetico di frequenza $\nu$ in risonanza con il qubit. All’equilibrio termico, la legge di Planck dà per il numero medio di fotoni in quel modo

$$\bar{n} = \frac{1}{e^{h\nu / kT} - 1},$$

dove all’esponente compare il rapporto fra l’energia di un fotone e l’energia termica. A temperatura ambiente, per esempio a 300 kelvin, un modo di frequenza pari a 5 gigahertz contiene in media circa 1 250 fotoni. Raffreddando il circuito a 100 millikelvin, il numero medio scende a 0,10 e a 15 millikelvin è inferiore a un milionesimo. Per limitare l’eccitazione termica del qubit si colloca il processore sullo stadio più freddo di un refrigeratore a diluizione e si attenua lungo i cavi il rumore proveniente dagli stadi a temperatura più alta.

```figura nome=criostato
L’impulso a microonde percorre il cavo che collega l’elettronica di controllo, a temperatura ambiente, al processore. Gli attenuatori a 4 kelvin e a 100 millikelvin riducono il rumore termico trasmesso lungo il cavo. Le temperature dei singoli stadi sono indicative e dipendono dalla configurazione del refrigeratore.
```

## Stati di base e tecniche di controllo a confronto {#altre}

| Sistema fisico | Stati di base | Mezzi di controllo | Proprietà favorevoli | Vincoli sperimentali |
|---|---|---|---|---|
| Circuiti superconduttori | primi due livelli di un circuito anarmonico | impulsi a microonde | porte a un qubit in decine di nanosecondi | raffreddamento, cablaggio e durata della coerenza |
| Ioni intrappolati | due stati interni di uno ione | laser o microonde | lunghi tempi di coerenza | durata delle porte a due qubit e controllo del moto collettivo |
| Atomi neutri | due stati interni di un atomo | laser | possibilità di riconfigurare la disposizione degli atomi | perdita di atomi e tempi di lettura |
| Fotoni | due polarizzazioni ortogonali o due cammini | elementi ottici | trasmissione a distanza | perdite e debole interazione fra fotoni |
| Spin in semiconduttori | due proiezioni dello spin di un elettrone | campi elettrici e magnetici | dimensioni ridotte | variabilità dei parametri fra dispositivi |

Per confrontare i tempi di esecuzione di uno stesso circuito occorre tradurlo nelle porte disponibili su ciascun dispositivo. Il numero di operazioni richieste dipende anche da quali coppie di qubit si possano accoppiare direttamente.

## Ripristino dei segnali classici e correzione degli errori quantistici {#classico}

Nei circuiti digitali due intervalli di tensione rappresentano i valori logici zero e uno. Finché le fluttuazioni della tensione restano entro i margini di tolleranza, la porta successiva riconosce il valore logico e produce in uscita un segnale prossimo al valore nominale. Per gli errori che alterano il valore logico, John von Neumann studiò nelle lezioni del 1952 l’uso della ridondanza e della decisione a maggioranza, mostrando come ottenere calcoli affidabili da componenti soggetti a errori sufficientemente rari e indipendenti.

L’applicazione diretta del voto a maggioranza a un qubit in una sovrapposizione arbitraria richiederebbe più copie fedeli dello stato. Il teorema di non clonazione, dimostrato nel modulo 7, esclude però che un unico procedimento possa duplicare fedelmente qualunque stato ignoto. Inoltre, misurando i singoli qubit nella base di calcolo si perderebbe l’informazione sulla fase relativa.

Nei codici quantistici lo stato di un qubit logico è distribuito fra più qubit fisici. Si misurano allora osservabili, come la parità studiata in M.9, i cui esiti permettono di individuare gli errori senza distinguere le componenti della sovrapposizione codificata. I teoremi di soglia precisano sotto quali ipotesi sul rumore e sulle operazioni disponibili si possa ridurre la probabilità di errore logico aumentando le risorse destinate alla correzione.

## Esercizio: Probabilità di eccitazione e angolo di rotazione {#impulso}

Per un qubit inizialmente nel livello inferiore si determini un angolo di rotazione attorno all’asse x che dia probabilità 1/4 di misurare il livello superiore.

```inizio
qubit q;
bit c;
// Si modifichi l’angolo della rotazione attorno all’asse x.
rx(pi) q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// Per una rotazione di 60 gradi il seno del semiangolo vale 1/2 e il suo quadrato vale 1/4.
rx(pi/3) q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
rx(pi/4) q;
c = measure q;
```
```suggerimento
Nella (1) $\Omega t$ è l’angolo di rotazione del vettore di Bloch. La condizione $\sin^2(\Omega t / 2) = 1/4$ è soddisfatta se il seno del semiangolo vale 1/2. Nell’istruzione `rx` si inserisce il doppio di questo angolo, espresso in radianti.
```
