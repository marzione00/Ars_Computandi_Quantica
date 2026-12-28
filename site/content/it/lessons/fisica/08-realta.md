---
titolo: Completezza e realtà
obiettivo: Individuare le ipotesi dei teoremi di Bell e di Kochen e Specker e discuterne le conseguenze per la completezza della teoria quantistica.
simbolo: legami
fonti: J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | N. Bohr, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | G. Hermann, Die naturphilosophischen Grundlagen der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | J. S. Bell, On the Problem of Hidden Variables in Quantum Mechanics, 1966 | S. Kochen, E. P. Specker, The Problem of Hidden Variables in Quantum Mechanics, 1967 | J. F. Clauser, M. A. Horne, A. Shimony, R. A. Holt, Proposed Experiment to Test Local Hidden-Variable Theories, 1969 | N. D. Mermin, Simple Unified Form for the Major No-Hidden-Variables Theorems, 1990 | B. Hensen e altri, Loophole-free Bell Inequality Violation Using Electron Spins Separated by 1.3 Kilometres, 2015 | S. Bravyi, D. Gosset, R. König, Quantum Advantage with Shallow Circuits, 2018
---
Nel 1935 Einstein, Podolsky e Rosen sostennero che alla descrizione quantistica di un sistema potessero sfuggire alcune proprietà fisiche determinate. La possibilità di sottoporre a verifica sperimentale una tesi di questo genere dipende dalle ipotesi che si formulano sulla relazione fra sistemi lontani. Il teorema di Bell consente di ricavarne vincoli quantitativi sulle correlazioni fra i risultati delle misure. Alla derivazione della disuguaglianza e alla sua simulazione è dedicato il modulo 2.

## L’argomento di Einstein, Podolsky e Rosen {#epr}

Albert Einstein, Boris Podolsky e Nathan Rosen esaminarono due sistemi che hanno interagito e si sono separati. Si consideri la versione proposta da David Bohm nel 1951, equivalente a una coppia di qubit nello stato

$$\ket{\Phi} = \frac{\ket{00} + \ket{11}}{\sqrt{2}} = \frac{\ket{++} + \ket{--}}{\sqrt{2}}.$$

Se si misura Z sul primo qubit si può prevedere con certezza l’esito di Z sul secondo; se si misura X sul primo, si può prevedere X sul secondo. L’argomento aggiunge due premesse. Secondo il **criterio di realtà**, quando si può prevedere con certezza il valore di una grandezza senza disturbare il sistema, a quella grandezza corrisponde un elemento della realtà. Secondo la **località**, una misura eseguita sul primo sistema non disturba il secondo, se i due sono distanti. Ne segue che entrambi i valori, quello di Z e quello di X, appartengono al secondo qubit; nessuno stato quantistico li assegna insieme, e la descrizione è pertanto incompleta.

La struttura logica dell’argomento viene spesso fraintesa, perché agli autori si attribuisce la tesi che la teoria sia falsa, o che la località sia violata, mentre essi assumono la correttezza delle previsioni e la località, e ne deducono l’incompletezza. Dalla stessa deduzione, invertita, si ricava che chi mantiene la completezza deve rinunciare alla località. Bohr rispose lo stesso anno contestando il significato dell’espressione «senza disturbare in alcun modo»: il secondo sistema non subisce un disturbo meccanico, ma la scelta della misura sul primo influisce sulle condizioni che definiscono i tipi di previsione possibili per il secondo. La risposta è coerente con la sua dottrina del fenomeno come totalità, e molti lettori, Bell compreso, l’hanno giudicata oscura.

## Il teorema di von Neumann {#von_neumann}

La maggioranza dei fisici riteneva la questione già chiusa, perché nel trattato del 1932 von Neumann aveva dimostrato che nessuna assegnazione di valori definiti può riprodurre le medie quantistiche. La dimostrazione è formalmente corretta, ma richiede, con un’ipotesi inaccettabile, che i valori rispettino le stesse relazioni lineari delle medie, anche per grandezze che non si possono misurare insieme. Per un qubit la somma $X + Z$ ha come possibili valori $\pm\sqrt{2}$, mentre $X$ e $Z$ valgono $\pm 1$: nessuna somma di due valori $\pm 1$ dà $\sqrt{2}$, e l’ipotesi è violata prima ancora di considerare le probabilità.

La filosofa e matematica Grete Hermann individuò il punto debole nel 1935, in uno scritto che ebbe scarsa circolazione. Nel 1952 Bohm pubblicò una teoria esplicita, sviluppo di quella proposta da de Broglie nel 1927, nella quale le particelle hanno posizioni determinate e le previsioni coincidono con quelle ordinarie. Esisteva dunque un esempio di ciò che si riteneva dimostrato impossibile, ma esso ricevette poca attenzione. Bell raccontò di essere stato indotto da quel lavoro a chiedersi quali proprietà una teoria di questo genere debba avere, e la risposta occupò due articoli: uno, sulle dimostrazioni di impossibilità, scritto per primo e pubblicato nel 1966; l’altro, sulla località, apparso nel 1964.

Se ne ricava una cautela di metodo: una dimostrazione stabilisce che certe premesse conducono a una conclusione, e il suo significato fisico risiede per intero nelle premesse.

## Il quadrato di Mermin e Peres {#contestualita}

Si può chiedere meno di quanto chiedesse von Neumann: che i valori rispettino le relazioni fra grandezze misurabili insieme. Simon Kochen ed Ernst Specker dimostrarono nel 1967 che anche questa richiesta è impossibile, impiegando 117 direzioni nello spazio tridimensionale. Una versione molto più breve, dovuta ad Asher Peres e a David Mermin nel 1990, si serve di nove osservabili di due qubit.

```figura nome=quadrato
Per una delle 512 assegnazioni di valori alle nove osservabili si confrontano i prodotti ottenuti lungo ciascuna riga e ciascuna colonna.
```

Le tre osservabili di ogni riga e di ogni colonna commutano, e si possono quindi misurare insieme. Il prodotto delle matrici di ogni riga è l’identità, e lo stesso vale per le prime due colonne. Nella terza si ha

$$XX \cdot ZZ \cdot YY = -I,$$

come si verifica dalla relazione $XZ = -iY$, che compare due volte. Si supponga che ogni osservabile possieda un valore $\pm 1$ indipendente dalle altre con cui viene misurata. Il prodotto dei nove valori, calcolato riga per riga, è $+1$; calcolato colonna per colonna è $-1$. La contraddizione dimostra che l’assegnazione non esiste, e non dipende dallo stato in cui il sistema si trova.

Il programma misura le tre osservabili della terza colonna, ciascuna su un qubit ausiliario, a partire dallo stato $\ket{0}\ket{+}$. Un esito 0 indica il valore $+1$, un esito 1 il valore $-1$. Ciascuna è casuale, e in ogni esecuzione il numero degli esiti 1 è dispari.

```esempio vista=results
// Misura le tre osservabili della terza colonna del quadrato: XX, ZZ e YY.

// I due qubit su cui le osservabili sono definite.
qubit[2] q;
// Tre qubit ausiliari, uno per ogni osservabile.
qubit[3] a;
// Gli esiti compaiono nell’ordine XX, ZZ, YY.
bit[3] c;
// Prepara il secondo qubit nello stato più; il primo resta 0.
h q[0];
// Porta l’asse x dei due qubit sull’asse z.
h q;
// Trasferisce al primo ausiliario la parità del primo qubit.
cx q[1], a[2];
// Aggiunge quella del secondo: l’ausiliario contiene il valore di XX.
cx q[0], a[2];
// Riporta i due qubit alla base di partenza.
h q;
// Comincia a calcolare la parità ZZ.
cx q[1], a[1];
// Completa la parità ZZ nel secondo ausiliario.
cx q[0], a[1];
// Porta l’asse y sull’asse x.
sdg q;
// Porta l’asse x sull’asse z.
h q;
// Comincia a calcolare la parità YY.
cx q[1], a[0];
// Completa la parità YY nel terzo ausiliario.
cx q[0], a[0];
// Legge le tre parità: il numero degli esiti 1 è sempre dispari.
c = measure a;
```
```uscita
001 1/4
010 1/4
100 1/4
111 1/4
```

Il teorema non esclude che il valore di un’osservabile dipenda dal **contesto**, cioè dalle altre grandezze misurate con essa. La teoria di Bohm è contestuale in questo senso: l’esito di una misura di spin dipende anche dalla disposizione dell’apparecchio. Bell notò che la richiesta di indipendenza dal contesto non ha una giustificazione evidente, dal momento che misurare grandezze diverse richiede apparecchi diversi, e che per renderla obbligatoria serve una ragione fisica, quale può essere la distanza.

## Le ipotesi di Bell {#bell}

Si considerino due laboratori lontani, nei quali vengono scelte le misure $a$ e $b$ e ottenuti gli esiti $A$ e $B$. Sia $\lambda$ l’insieme di tutte le circostanze passate che possono influire sugli esiti, qualunque sia la loro natura. La prima delle due ipotesi di Bell, detta di **località**, stabilisce che, fissato $\lambda$, l’esito in un laboratorio è indipendente dalla scelta e dall’esito nell’altro:

$$P(A, B \mid a, b, \lambda) = P(A \mid a, \lambda)\, P(B \mid b, \lambda).$$

La seconda, l’**indipendenza delle scelte**, afferma che $\lambda$ non è correlato con $a$ e $b$. Dalle due segue che è compresa fra $-2$ e $2$ la combinazione $S$ di quattro medie che il modulo 2 definirà, relative a due scelte di $a$ e a due di $b$.

```figura nome=piani
Il confronto fra i sedici valori di S ottenuti fissando in anticipo gli esiti e quello di una coppia di Bell evidenzia la violazione della disuguaglianza.
```

Il determinismo è assente dall’elenco, poiché la (3) ammette esiti casuali; il ragionamento della figura vale per loro in quanto ogni strategia casuale è una mescolanza di piani determinati. L’opinione frequente che gli esperimenti obblighino a scegliere fra località e *realismo* è perciò imprecisa. Chi la difende chiama realismo l’esistenza di valori prestabiliti; altri, seguendo Bell, osservano che nella (3) quei valori non sono assunti, e che nell’argomento del 1935 essi venivano dedotti dalla località. La questione se fra le premesse vi sia una tesi separata sulla realtà è tuttora controversa, e chi legge un’affermazione di questo tipo deve chiedere quale definizione vi sia sottintesa.

## Le verifiche sperimentali delle disuguaglianze di Bell {#esperimenti}

John Clauser, Michael Horne, Abner Shimony e Richard Holt diedero nel 1969 alla disuguaglianza una forma adatta al laboratorio. Stuart Freedman e Clauser ne riferirono una violazione nel 1972; Alain Aspect e i suoi collaboratori, nel 1982, cambiarono le direzioni di misura durante il volo dei fotoni. Restavano aperte due obiezioni: se una parte dei fotoni sfugge ai rivelatori, il campione osservato potrebbe non essere rappresentativo, e se le stazioni sono troppo vicine, un segnale potrebbe collegarle. Nel 2015 tre gruppi le superarono entrambe, ciascuno in un solo esperimento. Quello di Delft, con spin di elettroni in due diamanti a 1,3 chilometri di distanza, ottenne $S = 2{,}42 \pm 0{,}20$ su 245 prove. Il premio Nobel del 2022 fu assegnato ad Aspect, Clauser e Anton Zeilinger.

I dati escludono la congiunzione delle due ipotesi, e la logica di Duhem ricorda che la scelta fra di esse è ulteriore. Si può abbandonare la località nella forma (3), conservando l’impossibilità di trasmettere segnali, che le previsioni quantistiche garantiscono. Si può supporre che le scelte delle misure siano correlate con lo stato delle particelle per effetto di un passato comune, posizione detta superdeterminismo; i suoi critici osservano che un’ipotesi simile, ammessa in generale, renderebbe inutile ogni esperimento. Si può negare, come fa l’interpretazione di Everett, il presupposto implicito che ogni misura abbia un solo esito.

A questo proposito Shimony ha parlato di metafisica sperimentale, espressione appropriata entro un limite, giacché l’esperimento restringe l’insieme delle concezioni del mondo ammissibili, e non ne seleziona una.

## Il quadrato di Mermin e Peres come problema di soddisfacibilità {#classico}

L’impossibilità di riempire il quadrato si traduce in un problema di soddisfacibilità, nel senso del modulo 0. Si scriva ogni valore come $(-1)^{x}$, con $x$ un bit; le sei condizioni diventano sei equazioni lineari modulo 2 in nove incognite, e la loro somma è $0 = 1$. Il sistema è insoddisfacibile, e l’eliminazione di Gauss lo accerta in tempo polinomiale. La meccanica quantistica offre una soluzione in un senso differente: ogni equazione, verificata da sola con una misura, risulta soddisfatta, e nessuna assegnazione le soddisfa tutte. Un sistema di equazioni può quindi essere coerente in ogni parte che si possa misurare e incoerente considerato nel suo insieme.

Da questi teoremi si ricavano anche vantaggi di calcolo. Due giocatori separati, ai quali un arbitro chieda rispettivamente una riga e una colonna del quadrato, possono vincere sempre se condividono due coppie di Bell, mentre con strategie classiche la probabilità massima è 8/9. Sergey Bravyi, David Gosset e Robert König hanno impiegato nel 2018 un’idea affine per dimostrare che circuiti quantistici di profondità costante risolvono un problema che nessun circuito classico di profondità costante, con porte di un numero limitato di ingressi, può risolvere. Il risultato è uno dei rari vantaggi quantistici dimostrati senza ipotesi di complessità, e discende da una domanda sul significato della teoria.

## Domanda: Località e realismo nelle ipotesi di Bell {#localita_realismo}

Si valuti l’affermazione secondo cui gli esperimenti di Bell dimostrerebbero che la realtà dipende dall’osservazione. Si precisino le ipotesi che i risultati sperimentali consentono di escludere congiuntamente.

```risposta
Gli esperimenti hanno misurato quattro medie e trovato una combinazione maggiore di 2. Se ne deduce che almeno una delle ipotesi da cui segue il limite è falsa: la fattorizzazione delle probabilità, l’indipendenza delle scelte, l’unicità degli esiti.

Nessuna di esse coincide con l’esistenza di una realtà indipendente dall’osservazione. La teoria di de Broglie e Bohm ammette particelle con posizioni determinate in ogni istante, viola la prima ipotesi ed è compatibile con tutti i dati. Le teorie del collasso e quella di Everett descrivono anch’esse un mondo che esiste indipendentemente dagli osservatori.

Una formulazione corretta è che i risultati sono incompatibili con ogni teoria nella quale gli esiti dipendano soltanto da circostanze locali e le scelte delle misure ne siano indipendenti. Essa è meno sorprendente di quella del giornale, ma comprende tutto ciò che è stato dimostrato.
```

## Domanda: Correlazioni classiche e variabili preesistenti {#guanti}

Una persona trova nella valigia un solo guanto, il destro, e sa subito che a casa ha lasciato il sinistro. Si dica perché la correlazione fra i qubit di una coppia di Bell sia diversa.

```risposta
Per una sola domanda la correlazione è la stessa. Se si misura sempre Z su entrambi i qubit, gli esiti si spiegano supponendo che il valore fosse fissato alla partenza, come per i guanti.

La differenza emerge quando le domande possibili sono almeno due per parte. I guanti dispongono di un piano che stabilisce la risposta a ogni domanda, e i piani di quattro risposte danno per $S$ soltanto i valori 2 e −2. Le medie misurate superano 2, e nessuna distribuzione di piani le riproduce.

L’argomento del 1935 conduceva correttamente alla conclusione che, se vale la località, i qubit devono comportarsi come guanti, conclusione dalla quale Bell ricavò conseguenze verificabili, che l’esperimento ha smentito.
```

## Domanda: Contestualità e separazione spaziale {#contesto}

Si spieghi perché la dipendenza dal contesto sia più facile da accettare quando le osservabili appartengono allo stesso laboratorio.

```risposta
Per misurare XX insieme a XI e IX serve un apparecchio, per misurarla insieme a ZZ e YY un altro. Se la misura è un’interazione che contribuisce a produrre l’esito, è comprensibile che apparecchi diversi possano provocare esiti diversi. Si abbandona in tal caso soltanto l’idea che l’apparecchio registri una proprietà già posseduta.

Quando le due osservabili si trovano in laboratori lontani il contesto è stabilito altrove. La dipendenza dal contesto richiede allora che la scelta compiuta in un luogo influisca sull’esito nell’altro, in contrasto con la località. Il teorema di Bell si può leggere in questo modo come un caso particolare, nel quale l’indipendenza dal contesto è motivata dalla distanza e soggetta a verifica.
```
