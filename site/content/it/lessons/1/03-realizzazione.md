---
titolo: La realizzazione fisica dei qubit
obiettivo: Riconoscere i requisiti di un calcolatore quantistico e il modo in cui i dispositivi attuali li soddisfano.
simbolo: criostato
fonti: J. I. Cirac, P. Zoller, Quantum Computations with Cold Trapped Ions, 1995 | Y. Nakamura, Yu. A. Pashkin, J. S. Tsai, Coherent Control of Macroscopic Quantum States in a Single-Cooper-Pair Box, 1999 | D. P. DiVincenzo, The Physical Implementation of Quantum Computation, 2000 | Haroche, Raimond, §§3.3, 8.4, 8.6
---
La realizzazione fisica di un qubit richiede un controllo selettivo delle sue interazioni. L’accoppiamento con l’ambiente può compromettere la coerenza dello stato, mentre quello con gli apparati di controllo è necessario per preparare il qubit, eseguire le operazioni e misurarne l’esito. Le diverse tecnologie si possono confrontare in base alle soluzioni adottate per conciliare queste esigenze.

## Requisiti fisici di un qubit {#requisiti}

Le prime proposte concrete risalgono al 1995, quando Ignacio Cirac e Peter Zoller descrissero un calcolatore costituito da ioni sospesi in una trappola e comandati da impulsi laser; una porta logica fra due qubit fu realizzata nello stesso anno, con un singolo ione, dal gruppo di David Wineland. Nel 2000 David DiVincenzo raccolse in cinque criteri le condizioni che un dispositivo deve soddisfare:

1. un sistema estendibile, composto da qubit ben caratterizzati;
2. la possibilità di portare i qubit in uno stato iniziale noto, come $\ket{0 \ldots 0}$;
3. tempi di coerenza molto più lunghi della durata di una porta;
4. un insieme universale di porte;
5. una misura riferita a ciascun qubit.

Il terzo criterio si esprime mediante due tempi caratteristici: $T_1$, nel quale il qubit perde energia e passa da $\ket{1}$ a $\ket{0}$, e $T_2$, nel quale si perde la fase relativa. Se una porta dura $\tau$, il numero di operazioni che si possono eseguire prima che lo stato sia compromesso è dell’ordine di $T_2/\tau$, ed è questo rapporto, piuttosto che il valore dei singoli tempi, a misurare la qualità di una tecnologia.

## Controllo dello stato di un qubit {#rabi}

Il metodo con cui si realizzano le porte è comune a quasi tutti i dispositivi, e proviene dalla risonanza magnetica che Isidor Rabi mise a punto negli anni Trenta. Due livelli di energia separati da $\Delta E$ vengono illuminati con una radiazione di frequenza $\nu = \Delta E / h$. Finché la radiazione agisce, lo stato ruota sulla sfera di Bloch attorno a un asse orizzontale con velocità angolare $\Omega$ proporzionale all’intensità del campo, e la probabilità di trovare il sistema nel livello superiore, partendo da quello inferiore, oscilla secondo la legge

$$P(1) = \sin^2\frac{\Omega t}{2}.$$

La durata dell’impulso determina la porta: per $\Omega t = \pi$ si ottiene l’inversione completa del qubit, equivalente alla porta X, e per $\Omega t = \pi/2$ una sovrapposizione con ampiezze di uguale modulo. La fase della radiazione stabilisce la direzione dell’asse di rotazione, e la composizione di impulsi diversi produce qualunque porta su un qubit.

Quanta precisione sia richiesta si può valutare con il programma seguente, che rappresenta un impulso di inversione troppo lungo del 5% e mostra che il qubit resta nello stato iniziale con probabilità $\cos^2(1{,}05\,\pi/2) \approx 0{,}006$. Errori di questa entità, ripetuti per migliaia di porte, renderebbero il risultato inservibile, e motivano i codici di correzione del modulo 7.

```esempio vista=spheres
// Applica un impulso di inversione troppo lungo del 5 per cento.

// Il qubit si trova nel livello inferiore.
qubit q;
// Il bit conserva l’esito.
bit c;
// L’impulso ruota lo stato attorno all’asse x di un angolo superiore a 180 gradi.
rx(1.05 * pi) q;
// L’esito 0 rivela l’errore dell’impulso.
c = measure q;
```
```uscita
0 0.006156
1 0.993844
```

## Circuiti superconduttori {#superconduttori}

In un metallo superconduttore la corrente circola senza resistenza, e un circuito composto da un condensatore e da un induttore possiede livelli di energia discreti, come un atomo. I livelli di un circuito lineare sono però equidistanti, e la radiazione che promuove il primo al secondo promuoverebbe anche il secondo al terzo. L’effetto previsto nel 1962 da Brian Josephson, il passaggio di coppie di elettroni attraverso un sottile strato isolante, fornisce l’elemento non lineare che rende diverse le distanze fra i livelli e permette di isolarne due. Negli anni Ottanta John Clarke, Michel Devoret e John Martinis dimostrarono che un circuito visibile a occhio nudo segue in queste condizioni le leggi quantistiche, risultato premiato con il Nobel nel 2025, e nel 1999 Yasunobu Nakamura e i suoi collaboratori osservarono le oscillazioni (1) in un dispositivo di questo tipo.

La frequenza di lavoro, circa 5 gigahertz, richiede temperature molto basse, poiché a temperatura ambiente la radiazione termica produrrebbe continuamente transizioni fra i due livelli. Il numero medio di fotoni termici alla frequenza $\nu$, secondo la legge di Planck, è

$$\bar{n} = \frac{1}{e^{h\nu / kT} - 1},$$

e scende sotto un milionesimo a 15 millikelvin, ragione per la quale il processore è collocato sul piano più freddo di un refrigeratore a diluizione.

```figura nome=criostato
Le temperature indicate per i diversi stadi del refrigeratore a diluizione sono valori di riferimento e variano secondo la configurazione dell’apparecchio.
```

## Altre realizzazioni {#altre}

| Tecnologia | I due stati | Comando | Punto di forza | Difficoltà principale |
|---|---|---|---|---|
| Circuiti superconduttori | livelli di un circuito con giunzioni Josephson | impulsi a microonde | porte molto rapide, decine di nanosecondi | coerenza breve, raffreddamento, cablaggio |
| Ioni intrappolati | livelli interni di uno ione | laser o microonde | coerenza lunga, qubit identici fra loro | porte lente, trappole estese |
| Atomi neutri | livelli interni di un atomo trattenuto dalla luce | laser | molti qubit in disposizioni variabili | perdita di atomi, velocità di lettura |
| Fotoni | polarizzazione o cammino | elementi ottici | trasmissione a distanza | interazione debole fra fotoni, perdite |
| Spin in semiconduttori | orientazione dello spin di un elettrone | campi elettrici e magnetici | dimensioni ridotte | uniformità dei dispositivi |

La varietà delle soluzioni indica che nessuna tecnologia ha finora prevalso, e il modello a circuiti adottato in questo libro è comune a tutte, benché ciascuna disponga di un proprio insieme di porte elementari nel quale il programma deve essere tradotto.

## Stabilità dei bit classici e coerenza dei qubit {#classico}

Un bit di un calcolatore elettronico è rappresentato da una grandezza macroscopica, la carica o la tensione di un nodo, alla quale contribuisce un gran numero di elettroni. Ogni porta riceve in ingresso un segnale imperfetto e ne restituisce uno ripristinato, riportandolo al valore nominale più vicino, e gli errori non si accumulano. John von Neumann, nelle lezioni tenute nel 1952, dimostrò inoltre che un calcolo affidabile si può ottenere da componenti che sbagliano con una probabilità sufficientemente piccola, replicando i segnali e decidendo a maggioranza.

Nessuno dei due rimedi si trasferisce direttamente ai qubit, perché il ripristino richiede di conoscere il segnale, e la lettura di un qubit ne distrugge la sovrapposizione, mentre la replica è vietata dal teorema che verrà dimostrato nel modulo 7, secondo il quale uno stato quantistico ignoto non può essere copiato. La scoperta, avvenuta fra il 1995 e il 1998, che la correzione degli errori è nondimeno possibile anche per gli stati quantistici, purché la probabilità di errore di ciascuna porta sia inferiore a una soglia, ha trasformato la costruzione di un calcolatore quantistico in un problema di ingegneria.

## Esercizio: Probabilità di eccitazione in funzione dell’impulso {#impulso}

Si determini l’angolo dell’impulso che porta il qubit nel livello superiore con probabilità 1/4.

```inizio
qubit q;
bit c;
// L’angolo dell’impulso.
rx(pi) q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// Per la (1) il seno di metà dell’angolo deve valere 1/2: l’angolo è di 60 gradi.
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
Nella (1) il prodotto $\Omega t$ è l’angolo della rotazione, e deve risultare $\sin^2(\Omega t / 2) = 1/4$.
```
