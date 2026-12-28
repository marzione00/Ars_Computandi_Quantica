---
titolo: La realizzazione fisica dei qubit
obiettivo: Confrontare le realizzazioni fisiche di un qubit e determinare l’effetto della fase e della durata di un impulso sulla rotazione del vettore di Bloch.
simbolo: criostato
fonti: J. I. Cirac, P. Zoller, Quantum Computations with Cold Trapped Ions, 1995 | Y. Nakamura, Yu. A. Pashkin, J. S. Tsai, Coherent Control of Macroscopic Quantum States in a Single-Cooper-Pair Box, 1999 | D. P. DiVincenzo, The Physical Implementation of Quantum Computation, 2000 | Haroche, Raimond, §§3.3, 8.4, 8.6
---
Per realizzare una porta su un qubit occorre produrre una rotazione del vettore di Bloch attorno a un asse assegnato e di un angolo prestabilito. Nei sistemi a due livelli entrambi i parametri si possono regolare mediante un impulso elettromagnetico. L’accoppiamento che rende possibile il controllo espone però il qubit alle fluttuazioni del campo, che possono alterarne lo stato anche durante gli intervalli fra due operazioni.

## I cinque criteri di DiVincenzo per il calcolo quantistico {#requisiti}

Nel 1995 Ignacio Cirac e Peter Zoller proposero di usare come qubit gli stati interni di ioni confinati in una trappola e di sfruttarne il moto collettivo per accoppiare fra loro i qubit. Nello stesso anno il gruppo di David Wineland realizzò una porta a due qubit con un solo ione, codificando un qubit in due stati interni e l’altro in due stati del moto.

Il passaggio da una singola porta a un calcolatore richiede che si possano preparare, controllare e misurare registri di dimensioni crescenti. Nel 2000 David DiVincenzo formulò cinque criteri per valutare l’idoneità di un sistema fisico al calcolo quantistico.

1. Le proprietà fisiche di ciascun qubit devono essere note e il sistema deve consentire di aumentare il numero di qubit.
2. Deve essere possibile inizializzare il registro in uno stato noto, per esempio $\ket{0 \ldots 0}$.
3. I tempi di coerenza rilevanti per il calcolo devono essere molto più lunghi della durata delle porte.
4. Le operazioni disponibili devono formare un insieme universale di porte.
5. L’apparato di misura deve consentire la lettura dei singoli qubit.

Il terzo criterio riguarda due processi distinti. Il tempo di rilassamento $T_1$ caratterizza il ritorno delle popolazioni dei livelli all’equilibrio, che a temperatura sufficientemente bassa avviene soprattutto per decadimento dallo stato $\ket{1}$ allo stato $\ket{0}$. Il tempo di coerenza $T_2$ caratterizza invece l’attenuazione delle componenti trasversali del vettore di Bloch, dalle quali dipende il contrasto delle frange di interferenza.

Per un decadimento esponenziale, dopo un tempo caratteristico lo scostamento dall’equilibrio si riduce a circa il 37% del valore iniziale. Se una porta ha durata $\tau$, il rapporto $T_2/\tau$ indica quante volte la si può applicare nell’arco di un tempo di coerenza. Per stimare quante operazioni si possano eseguire entro un margine di errore assegnato occorre conoscere anche la precisione degli impulsi e le altre sorgenti di rumore.

## Controllo mediante impulsi risonanti {#rabi}

Il metodo di controllo si ricava dalla teoria della risonanza sviluppata da Isidor Rabi negli anni Trenta e discussa nella lezione 10 di Meccanica. Per due livelli separati dall’energia $\Delta E$, un campo oscillante di frequenza $\nu = \Delta E / h$ è in risonanza con la transizione. Nel riferimento rotante il vettore di Bloch ruota attorno a un asse del piano equatoriale con velocità angolare $\Omega$ proporzionale all’ampiezza del campo. Se il sistema parte dal livello inferiore e l’ampiezza dell’impulso è costante, trascurando il rumore si ottiene per la probabilità di eccitazione

$$P(1) = \sin^2\frac{\Omega t}{2}.$$

Per $\Omega t = \pi$ le popolazioni dei due livelli si scambiano e, se la fase dell’impulso seleziona l’asse x, la rotazione equivale alla porta X a meno di una fase globale. Con un impulso di durata dimezzata, per il quale $\Omega t = \pi/2$, si ottiene a partire dal livello inferiore una sovrapposizione con ampiezze di uguale modulo. Variando la fase dell’impulso si può ruotare l’asse nel piano equatoriale. Per realizzare una rotazione arbitraria della sfera è sufficiente comporre rotazioni attorno a due assi perpendicolari.

Nel programma l’impulso di inversione dura il 5% in più del tempo previsto. Il vettore di Bloch supera il polo sud di 9° e la probabilità di misurare il livello iniziale vale $\cos^2(1{,}05\,\pi/2) \approx 0{,}006$. Se si ripete l’impulso attorno allo stesso asse, gli scarti angolari si sommano. Dopo dieci impulsi lo scarto complessivo è di 90° e la misura dà i due esiti con uguale probabilità.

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

## Giunzione Josephson e temperatura di esercizio {#superconduttori}

In un circuito lineare costituito da un induttore e da un condensatore, la quantizzazione dell’energia dà luogo a livelli equidistanti. Un segnale risonante con la prima transizione può quindi eccitare anche le successive. Per selezionare due livelli si può introdurre una giunzione Josephson, nella quale coppie di elettroni passano per effetto tunnel attraverso una sottile barriera isolante fra due superconduttori. Come si è visto nella lezione 8 di Meccanica, la dipendenza non lineare della corrente dalla differenza di fase fra i due superconduttori rende diverse le frequenze delle transizioni.

Nel 1984 e nel 1985 John Clarke, Michel Devoret e John Martinis osservarono in circuiti di questo tipo l’effetto tunnel macroscopico e la quantizzazione dei livelli di energia, risultati per i quali ricevettero il premio Nobel per la fisica nel 2025. Nel 1999 Yasunobu Nakamura e collaboratori controllarono con brevi impulsi di tensione l’evoluzione coerente fra due stati di carica di un elettrodo superconduttore.

Per comprendere le condizioni termiche in cui opera il circuito si consideri un modo del campo elettromagnetico di frequenza $\nu$ in risonanza con il qubit. All’equilibrio termico, la legge di Planck dà per il numero medio di fotoni in quel modo

$$\bar{n} = \frac{1}{e^{h\nu / kT} - 1},$$

Per un modo di frequenza pari a 5 gigahertz si hanno in media circa 1 250 fotoni a 300 kelvin. Raffreddando il sistema a 100 millikelvin il numero medio scende a 0,10 e a 15 millikelvin è inferiore a un milionesimo. Per limitare l’eccitazione termica del qubit si colloca il processore sullo stadio più freddo di un refrigeratore a diluizione e si attenua il rumore che i cavi trasmettono dagli stadi a temperatura più alta.

```figura nome=criostato
Il cavo che trasporta l’impulso a microonde attraversa gli stadi del refrigeratore fino al processore. Le temperature indicate sono valori di riferimento e dipendono dalla configurazione dell’apparato.
```

## Stati di base e tecniche di controllo a confronto {#altre}

| Sistema fisico | Stati di base | Mezzi di controllo | Proprietà favorevoli | Vincoli sperimentali |
|---|---|---|---|---|
| Circuiti superconduttori | primi due livelli di un circuito anarmonico | impulsi a microonde | porte a un qubit in decine di nanosecondi | raffreddamento, cablaggio e durata della coerenza |
| Ioni intrappolati | due stati interni di uno ione | laser o microonde | lunghi tempi di coerenza | durata delle porte a due qubit e controllo del moto collettivo |
| Atomi neutri | due stati interni di un atomo | laser | possibilità di riconfigurare la disposizione degli atomi | perdita di atomi e tempi di lettura |
| Fotoni | due polarizzazioni ortogonali o due cammini | elementi ottici | trasmissione a distanza | perdite e debole interazione fra fotoni |
| Spin in semiconduttori | due proiezioni dello spin di un elettrone | campi elettrici e magnetici | dimensioni ridotte | variabilità dei parametri fra dispositivi |

La stessa sequenza di porte logiche può richiedere operazioni fisiche diverse secondo la tecnologia impiegata. Per confrontare i tempi di esecuzione occorre tradurre il circuito nelle porte disponibili su ciascun dispositivo e tenere conto di quali coppie di qubit si possano accoppiare direttamente.

## Ripristino dei segnali classici e correzione degli errori quantistici {#classico}

Nei circuiti digitali due intervalli di tensione rappresentano i valori logici zero e uno. Finché le fluttuazioni della tensione restano entro i margini di tolleranza, la porta successiva riconosce il valore logico e produce in uscita un segnale prossimo al valore nominale. Per gli errori che alterano il valore logico, John von Neumann studiò nelle lezioni del 1952 l’uso della ridondanza e della decisione a maggioranza, mostrando come ottenere calcoli affidabili da componenti soggetti a errori sufficientemente rari e indipendenti.

Per applicare la stessa procedura a un qubit in una sovrapposizione arbitraria bisognerebbe poterlo copiare fedelmente e confrontare le copie. Il teorema di non clonazione, dimostrato nel modulo 7, esclude che una sola operazione possa duplicare qualunque stato ignoto. Inoltre una misura nella base di calcolo cancellerebbe l’informazione sulla fase relativa.

Nei codici quantistici si distribuisce lo stato di un qubit logico fra più qubit fisici e si misurano osservabili che permettono di riconoscere gli errori conservando la sovrapposizione codificata. I teoremi di soglia stabiliscono sotto quali ipotesi sul rumore e sulle operazioni disponibili si possa ridurre la probabilità di errore logico aumentando le risorse destinate alla correzione.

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
Nella (1) l’angolo di rotazione è $\Omega t$. Per soddisfare la condizione $\sin^2(\Omega t / 2) = 1/4$ basta scegliere un angolo il cui semiangolo abbia seno pari a 1/2.
```
