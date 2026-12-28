---
titolo: Indeterminazione e complementarità
obiettivo: Distinguere i significati del principio di Heisenberg e definire la complementarità di Bohr nella sua forma quantitativa.
simbolo: onda
fonti: W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | N. Bohr, The Quantum Postulate and the Recent Development of Atomic Theory, 1928 | H. P. Robertson, The Uncertainty Principle, 1929 | W. Heisenberg, Physics and Philosophy, 1958 | W. K. Wootters, W. H. Zurek, Complementarity in the Double-Slit Experiment, 1979 | B.-G. Englert, Fringe Visibility and Which-Way Information, 1996 | M. Ozawa, Universally Valid Reformulation of the Heisenberg Uncertainty Principle, 2003 | D. Howard, Who Invented the “Copenhagen Interpretation”?, 2004 | G. Bacciagaluppi, A. Valentini, Quantum Theory at the Crossroads, 2009 | P. Busch, P. Lahti, R. F. Werner, Proof of Heisenberg’s Error-Disturbance Relation, 2013 | J. Hilgevoord, J. Uffink, The Uncertainty Principle, Stanford Encyclopedia of Philosophy
---
Nel 1927 il significato sperimentale di alcune grandezze della meccanica quantistica era ancora controverso. Nel caso della posizione di un elettrone, per esempio, occorreva precisare le condizioni in cui fosse possibile determinarla e le conseguenze di tale operazione sulla misura della quantità di moto. Da questo problema presero avvio le riflessioni di Heisenberg sull’indeterminazione e quelle di Bohr sulla complementarità, che la storiografia successiva ha spesso riunito sotto il nome di interpretazione di Copenaghen.

## Il microscopio di Heisenberg {#microscopio}

Nell’articolo del marzo 1927 Heisenberg definisce il significato fisico della «posizione di un elettrone» mediante le operazioni necessarie a misurarla. Per localizzare l’elettrone con precisione $\Delta q$ occorre illuminarlo con luce di lunghezza d’onda dello stesso ordine. In base alla relazione di de Broglie, la diffusione del quanto di luce comporta allora una variazione incontrollabile della quantità di moto dell’elettrone dell’ordine di $h/\Delta q$. Ne segue

$$\Delta q\, \Delta p \sim h.$$

Heisenberg collegò la (1) alla non commutatività delle matrici, e ne trasse una conclusione sulla causalità. Nell’enunciato secondo cui, conosciuto il presente, si può calcolare il futuro, è falsa la premessa: il presente non si può conoscere in tutti i suoi elementi. L’argomento ha la stessa struttura di quello di Laplace, con la differenza che l’impedimento deriva ora dalle leggi.

Bohr sollevò obiezioni mentre l’articolo era in corso di stampa, e Heisenberg le riconobbe in un’aggiunta alle bozze. Il ragionamento del microscopio attribuiva l’indeterminazione alla discontinuità dell’urto; Bohr osservò che un urto di entità nota si potrebbe sottrarre, e che l’ignoranza dipende dall’apertura della lente, vale a dire dal carattere ondulatorio della luce che forma l’immagine. L’esperimento ideale richiede quindi entrambe le descrizioni, quella corpuscolare e quella ondulatoria.

## Dispersione, precisione della misura e disturbo {#significati}

Nello stesso anno Earle Kennard dimostrò, a partire dal formalismo, una relazione esatta, che Howard Robertson estese nel 1929 a ogni coppia di osservabili. Per la posizione e la quantità di moto essa è

$$\Delta q\, \Delta p \geq \frac{h}{4\pi},$$

dove $\Delta q$ e $\Delta p$ sono gli scarti quadratici medi. La lezione 5 di Meccanica dimostra la disuguaglianza, e il modulo 2 ne espone la forma relativa ai qubit.

```figura nome=pacchetto
Le distribuzioni della posizione e della quantità di moto si riferiscono a uno stato di minima indeterminazione, in unità tali che h/2π valga 1.
```

Nel teorema di Kennard la posizione e la quantità di moto si misurano su due gruppi distinti di sistemi preparati nello stesso stato. La (2) pone quindi un limite alle dispersioni delle due distribuzioni di esiti, anche quando ciascuna misura è eseguita con precisione arbitraria. Per confrontarla con la (1) conviene distinguere i tre enunciati che nella letteratura ricorrono sotto il nome di principio di indeterminazione.

| Enunciato | Contenuto | Stato attuale |
|---|---|---|
| preparazione | nessuno stato ha entrambe le distribuzioni strette | teorema, dal 1927 |
| misura congiunta e disturbo | una misura precisa dell’una altera l’altra | teoremi diversi secondo la definizione di errore e di disturbo |
| definizione | le due grandezze non possiedono insieme valori precisi | dipende dall’interpretazione |

Il secondo enunciato, illustrato dall’esperimento del microscopio, dipende dalle definizioni di errore e di disturbo che Heisenberg aveva lasciato implicite nel 1927. Con le definizioni adottate da Masanao Ozawa nel 2003 il prodotto delle due grandezze può scendere sotto il limite della (2) e occorre una disuguaglianza più generale. Nel 2013 Paul Busch, Pekka Lahti e Reinhard Werner ottennero una disuguaglianza della forma originaria con definizioni diverse. Il terzo enunciato introduce invece un’ipotesi ulteriore, come mostra la teoria di de Broglie e Bohm, nella quale ogni particella possiede in ogni istante una posizione e una velocità determinate pur restando valida la (2).

## La complementarità {#complementarita}

Bohr presentò la propria concezione a Como nel settembre del 1927, in occasione del centenario della morte di Alessandro Volta, e la pubblicò l’anno seguente. Il suo punto di partenza riguarda il linguaggio: i risultati di un esperimento devono essere comunicati senza ambiguità, e per farlo si descrivono apparecchi e indicazioni con i concetti ordinari, perfezionati dalla fisica classica, i quali rimangono indispensabili anche dove la teoria classica è falsa.

Nella fisica atomica il loro uso è però soggetto a una condizione. L’interazione fra l’oggetto e l’apparecchio non si può rendere piccola a piacere né determinare separatamente, sicché il fenomeno comprende l’intera disposizione sperimentale, e le descrizioni che nella fisica classica si combinavano in una sola rappresentazione richiedono ora disposizioni che si escludono a vicenda. Bohr chiama **complementari** due descrizioni di questo genere, quando ciascuna è necessaria per esaurire le informazioni ottenibili e l’applicazione simultanea di entrambe è impossibile. A Como la coppia principale era formata dalla localizzazione nello spazio e nel tempo e dalla descrizione causale, fondata sulla conservazione dell’energia e della quantità di moto; dopo il 1935 Bohr insistette sulla posizione e sulla quantità di moto, ciascuna definita soltanto in presenza dell’apparecchio adatto.

Bohr non affermò che la coscienza dell’osservatore intervenga nei fenomeni, né parlò di riduzione del pacchetto d’onda; considerava la funzione $\psi$ uno strumento simbolico, privo di riferimento diretto. Heisenberg, al contrario, descrisse la misura come una transizione dal possibile all’attuale, e attribuì all’osservatore un ruolo maggiore. L’espressione *interpretazione di Copenaghen* comparve negli anni Cinquanta, e secondo lo storico Don Howard fu Heisenberg, in scritti del 1955 e del 1958, a presentare come una posizione unitaria ciò che era stato un insieme di opinioni divergenti. Il quinto congresso Solvay, tenuto a Bruxelles nell’ottobre del 1927 e ricordato come la vittoria di quella interpretazione, si concluse senza accordo: gli atti, studiati da Guido Bacciagaluppi e Antony Valentini, documentano tre programmi in discussione, quello di de Broglie, quello di Schrödinger e quello di Born e Heisenberg.

## Einstein e le due fenditure {#fenditure}

Nell’esperimento ideale discusso con Bohr a Bruxelles, Einstein propose di sospendere a molle uno schermo munito di una fenditura. Dal rinculo dello schermo al passaggio di una particella si sarebbe potuto dedurre verso quale delle due fenditure successive fosse diretta, pur conservando le frange di interferenza. Bohr osservò che, applicando la (2) allo schermo, la precisione necessaria per misurarne il rinculo comportava un’indeterminazione della sua posizione paragonabile alla distanza fra le frange, sufficiente a renderle indistinguibili.

La risposta salva la coerenza della teoria, e al tempo stesso ne estende l’applicazione a un corpo macroscopico, che secondo la dottrina di Bohr andrebbe descritto in termini classici. Il confine fra oggetto e apparecchio può dunque essere spostato, e la teoria non stabilisce dove collocarlo. Heisenberg lo chiamò taglio, *Schnitt*, e su questa indeterminatezza si concentrerà la critica successiva.

La versione attuale dell’argomento fa a meno degli urti. Se la particella lascia una traccia del cammino in un secondo sistema, i cui stati corrispondenti sono $\ket{m_0}$ e $\ket{m_1}$, il contrasto delle frange è ridotto al valore $V = |\braket{m_0}{m_1}|$, e la probabilità di identificare correttamente il cammino supera quella di una scelta casuale in proporzione a una quantità $D$, la **distinguibilità**. Le due grandezze soddisfano

$$D^2 + V^2 \leq 1,$$

con il segno di uguaglianza quando il secondo sistema si trova in uno stato puro.

```figura nome=dualita
Le tre diverse registrazioni del cammino permettono di confrontare la distinguibilità dei percorsi con il contrasto delle frange.
```

William Wootters e Wojciech Zurek ne diedero nel 1979 una prima versione quantitativa, e Daniel Greenberger e Allaine Yasin ottennero nel 1988 una disuguaglianza affine, che riguarda la possibilità di prevedere il cammino senza alcuna traccia; la forma (3) fu ottenuta nel 1995 da Gregg Jaeger, Abner Shimony e Lev Vaidman, e nel 1996 da Berthold-Georg Englert. Mentre il principio originario ammetteva soltanto i due casi estremi, la disuguaglianza comprende anche quelli intermedi.

Il programma ne verifica un caso, nel quale il qubit `q` rappresenta il cammino e il qubit `m` la traccia. Una rotazione controllata porta `m` da $\ket{0}$ a uno stato che ha con esso prodotto scalare 3/5; ci si attende $V = 3/5$ e $D = 4/5$.

```esempio vista=results
// Registra una traccia parziale del cammino e osserva quanto resta dell’interferenza.

// Il primo qubit rappresenta il cammino.
qubit q;
// Il secondo riceve la traccia.
qubit m;
// Il bit conserva l’uscita dell’interferometro.
bit c;
// Divide la particella fra i due cammini.
h q;
// Ruota la traccia soltanto sul secondo cammino; il coseno della metà dell’angolo è 3/5.
cry(1.854590436) q, m;
// Ricongiunge i cammini.
h q;
// Legge l’uscita: 0 ha probabilità (1 + 3/5)/2.
c = measure q;
```
```uscita
0 0.8
1 0.2
```

Senza traccia l’esito sarebbe sempre 0, con una traccia perfetta i due esiti sarebbero equiprobabili. La differenza fra le due probabilità è $V = 3/5$, e nessuno ha letto il qubit `m`. A distruggere le frange è sufficiente che la traccia esista, e la conoscenza da parte di un osservatore non svolge alcun ruolo.

## Il limite di risoluzione in tempo e frequenza {#classico}

La disuguaglianza (2) ha un antecedente nella teoria dei segnali. Un suono di durata $\Delta t$ occupa una banda di frequenze di larghezza almeno $1/(4\pi\Delta t)$, e nessuna registrazione breve possiede un’altezza precisa. La matematica è la stessa, quella della trasformata di Fourier, e la quantità di moto è legata alla frequenza spaziale dalla relazione $p = h/\lambda$. Il contenuto fisico è però differente, giacché l’ampiezza di un segnale classico si può misurare per intero in una sola registrazione, e la larghezza della banda ne descrive la forma, mentre per una particella ogni misura fornisce un solo punto della distribuzione, e la misura successiva sulla stessa particella parte da uno stato mutato. L’indeterminazione quantistica risulta dall’unione della relazione di Fourier con la regola di Born.

L’informazione classica si può leggere e copiare senza alterarla, e nessun principio impedisce a chi intercetta un messaggio di farlo senza lasciare traccia. Il protocollo BB84, esposto nel modulo 7, converte la complementarità in uno strumento: un bit scritto nella base $\{\ket{0}, \ket{1}\}$ oppure nella base $\{\ket{+}, \ket{-}\}$ non può essere letto da chi ignori la base senza produrre errori nell’altra. La limitazione enunciata nel 1927 acquistò così, quasi sessant’anni più tardi, la funzione di una garanzia. Il cifrario perfetto di Shannon richiedeva una chiave segreta distribuita in anticipo, e la fisica quantistica offre un modo per verificare che la distribuzione sia rimasta segreta.

## Domanda: Disturbo della misura e indeterminazione dello stato {#disturbo}

Secondo una diffusa spiegazione del principio di indeterminazione, l’osservazione della particella ne perturberebbe il moto. Se ne valuti la pertinenza rispetto all’esperimento del microscopio e alla disuguaglianza di Kennard.

```risposta
La spiegazione riproduce il ragionamento originale di Heisenberg, e riguarda il secondo dei tre enunciati. Essa è tuttavia incompleta per due motivi, il primo dei quali è che un urto di entità conosciuta si potrebbe correggere con il calcolo, cosicché occorre spiegare perché esso sia incontrollabile, e la spiegazione rimanda al carattere ondulatorio della luce impiegata.

Il secondo motivo, più importante, è l’idea implicita che prima dell’urto la particella possedesse una posizione e una quantità di moto precise, alterate poi dallo strumento. La disuguaglianza di Kennard vale invece per misure eseguite su copie diverse, nelle quali nessuna misura può averne disturbata un’altra, e la dispersione è quindi una proprietà dello stato preparato.

Il programma della lezione offre un terzo argomento: la traccia registrata nel qubit `m` cancella in parte le frange senza alcuno scambio di quantità di moto.
```

## Domanda: Il ruolo dei concetti classici nella teoria di Bohr {#concetti}

Bohr riteneva necessario descrivere gli apparecchi in termini classici. Si dica se l’esistenza di calcolatori quantistici, che comprendono centinaia di qubit controllati, confuti la sua tesi.

```risposta
Se la tesi significasse che ogni oggetto grande segue la fisica classica, essa sarebbe confutata dagli esperimenti di interferenza con molecole di migliaia di atomi e dai circuiti superconduttori, visibili a occhio nudo. Bohr stesso, nella risposta a Einstein, aveva applicato la relazione di indeterminazione a uno schermo macroscopico.

La tesi riguarda però la comunicazione dei risultati, e sotto questo aspetto il calcolo quantistico non fa eccezione: esso termina con una stringa di bit, che si può copiare, trasmettere e confrontare con quella di un altro laboratorio, e la preparazione del circuito è descritta da un programma, che è a sua volta un testo classico. In questo senso ogni impiego del calcolatore conferma l’osservazione di Bohr.

Resta senza risposta la domanda su quale condizione fisica renda un sistema adatto a fungere da apparecchio. La tesi indica dove il linguaggio classico è necessario, e non spiega perché in quel punto esso sia applicabile.
```

## Domanda: La pluralità delle posizioni della scuola di Copenaghen {#bandiera}

Si spieghi quale differenza produca, nella valutazione di una critica alla interpretazione di Copenaghen, sapere che l’espressione risale agli anni Cinquanta.

```risposta
Chi critica l’interpretazione di Copenaghen attribuisce di solito a essa tre tesi: la completezza dello stato, la riduzione istantanea dovuta alla misura, il ruolo dell’osservatore. Le tre tesi risalgono tuttavia ad autori diversi. La riduzione fu formulata in modo esplicito da von Neumann e accolta da Heisenberg, e Bohr non ne parlava; il riferimento alla coscienza appartiene a Fritz London, a Edmond Bauer e, per un periodo, a Eugene Wigner.

Una critica diretta contro la posizione composita può quindi essere valida senza colpire alcuno degli autori ai quali viene rivolta. Per valutarla occorre riformularla come critica a una tesi determinata.

Il nome collettivo ebbe inoltre un effetto sulla discussione, perché presentò come dottrina stabilita, e avallata dai fondatori, un insieme di opinioni in contrasto. Le alternative proposte da David Bohm e da Hugh Everett furono giudicate per confronto con un’ortodossia che nel 1927 non esisteva.
```
