## Macchina di Turing {#macchina-di-turing}
rinvii: 0/01-decisione#macchina | 0/02-automi#gerarchia | 4/01-oracoli#fisica
vedi: arresto | church-turing | automa

Nel modello che Alan Turing propose nel 1936, la memoria della macchina consiste in un nastro suddiviso in celle, ciascuna delle quali può contenere un simbolo. La macchina dispone di un numero finito di stati interni. A ogni passo lo stato corrente e il simbolo letto dalla testina individuano una riga della tabella di istruzioni, che specifica quale simbolo scrivere, come spostare la testina e in quale stato passare. Una macchina universale può simulare qualunque altra macchina di Turing se sul nastro ne trova la descrizione insieme ai dati d’ingresso.

```figura nome=macchina momento=3
Nello stato A la testina scorre verso destra fino alla prima cella vuota dopo 1011. Tornando a sinistra nello stato B, sostituisce i due 1 finali con due 0, quindi scrive 1 al posto del primo 0 che incontra e si arresta nello stato F. Sul nastro si legge 1100.
```

## Problema dell’arresto {#arresto}
rinvii: 0/01-decisione#arresto
vedi: macchina-di-turing | riduzione

Il problema dell’arresto consiste nello stabilire se una macchina di Turing termini il calcolo su un ingresso assegnato. Supponiamo di disporre di un algoritmo che lo decida per ogni coppia di macchina e ingresso. Una macchina D potrebbe allora chiamare questo algoritmo con due copie della descrizione di una macchina M, la prima per identificare M e la seconda come ingresso. Programmiamo D perché si arresti esattamente quando l’algoritmo prevede che M continui indefinitamente. Sulla propria descrizione D si arresterebbe se e soltanto se non si arrestasse. Da questa contraddizione segue che il problema è indecidibile.

```figura nome=diagonale momento=4
Sulla diagonale si legge per ciascuna macchina se, ricevuta la propria descrizione, termina il calcolo (T) o continua indefinitamente (C). Scambiando T e C si ottiene la riga di D, che nella prima colonna differisce dalla prima riga, nella seconda dalla seconda e così via.
```

## Tesi di Church–Turing {#church-turing}
rinvii: 0/01-decisione#tesi | 4/01-oracoli#fisica | 8/04-conclusione#tesi
vedi: macchina-di-turing | bqp

Secondo la tesi di Church–Turing, ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Dalle definizioni dei modelli di Church e di Turing si può dimostrare che entrambi individuano la stessa classe di funzioni. La tesi identifica questa classe con quella descritta dalla nozione intuitiva di procedimento effettivo. Nella formulazione estesa interviene anche il costo del calcolo, poiché si richiede che una macchina di Turing probabilistica possa simulare ogni calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione.

```figura nome=storia momento=4
La cronologia accosta i due modelli di calcolabilità proposti da Church e da Turing nel 1936 alla macchina quantistica universale descritta da Deutsch nel 1985.
```

## Linguaggio formale {#linguaggio}
rinvii: 0/02-automi#linguaggi | 0/02-automi#gerarchia
vedi: automa | macchina-di-turing

Un linguaggio formale è un insieme di parole costruite con i simboli di un alfabeto fissato, dove per parola si intende una sequenza finita di simboli, eventualmente vuota. Una volta codificati gli ingressi di un problema di decisione, le parole che corrispondono alle risposte affermative formano un linguaggio. Decidere il problema equivale a riconoscere le parole di quel linguaggio, come avviene quando si stabilisce se una stringa binaria contenga un numero dispari di cifre 1.

```figura nome=linguaggi momento=3
Dai linguaggi regolari, riconosciuti dagli automi finiti, si passa nella gerarchia di Chomsky ai linguaggi liberi dal contesto, riconosciuti dagli automi a pila non deterministici. Per verificare che le parentesi siano bilanciate, la pila conserva quelle aperte in attesa di chiusura.
```

## Automa finito {#automa}
rinvii: 0/02-automi#automi
vedi: linguaggio | macchina-di-turing

Un automa finito legge una parola da sinistra a destra, un simbolo alla volta. Dei simboli già letti conserva soltanto l’informazione rappresentata dallo stato corrente, che appartiene a un insieme finito. In un automa deterministico, a ciascuna coppia di stato e simbolo corrisponde un solo stato successivo. La parola è accettata se, esauriti i simboli, l’automa si trova in uno degli stati di accettazione. I linguaggi riconosciuti dagli automi finiti si chiamano regolari.

```figura nome=automa momento=4
Ciascuno dei tre stati indica il resto della divisione per 3 del numero letto fino a quel punto. Dopo le prime tre cifre di 10010 l’automa si trova nello stato 1, perché 100 in base due vale 4.
```

## Macchina non deterministica, probabilistica, quantistica {#nondeterminismo}
rinvii: 0/02-automi#nondeterminismo | 0/04-complessita#caso
vedi: bpp | interferenza | p-np

In una macchina non deterministica basta che uno dei cammini di calcolo conduca all’accettazione perché l’ingresso sia accettato. Per una macchina probabilistica, la probabilità di accettazione si ottiene sommando le probabilità dei cammini favorevoli. Nel calcolo quantistico, i cammini indistinguibili che conducono allo stesso stato di base contribuiscono ciascuno con un’ampiezza complessa. Il quadrato del modulo della loro somma dà la probabilità di osservare quello stato. Sommando le probabilità degli esiti favorevoli si ottiene la probabilità di accettazione.

```figura nome=percorsi momento=3
Due dei quattro cammini conducono all’esito 1. Le loro ampiezze hanno lo stesso modulo e segno opposto, per cui la probabilità di osservare 1 è nulla e la misura dà 0 con certezza.
```

## Riduzione {#riduzione}
rinvii: 0/01-decisione#arresto | 0/04-complessita#np | 5/04-rsa#fattori
vedi: arresto | p-np | shor

Una riduzione molti a uno da un problema di decisione A a un problema di decisione B è una trasformazione calcolabile che associa a ogni istanza di A un’istanza di B con la stessa risposta. Se si dispone di un algoritmo per B, basta applicarlo all’istanza così ottenuta per decidere A. Quando A è indecidibile, la costruzione di una tale riduzione dimostra perciò che anche B è indecidibile. Nello studio della complessità si prescrive inoltre un limite al tempo o allo spazio richiesto dalla trasformazione.

```figura nome=riduzione momento=2
Il traduttore converte l’istanza di A in un’istanza di B. Poiché la trasformazione conserva la risposta, il sì o il no restituito dal solutore di B vale anche per l’istanza iniziale.
```

## Circuito booleano {#circuito-booleano}
rinvii: 0/03-circuiti#porte
vedi: circuito | universale

Un circuito booleano è una rete di porte logiche priva di cicli, nella quale ciascuna porta calcola una funzione dei bit che riceve in ingresso. Con sole porte NAND si può realizzare qualunque funzione booleana di un numero fissato di variabili. Poiché il numero di ingressi di un circuito è fisso, per trattare parole di lunghezza arbitraria occorre una famiglia di circuiti, uno per ciascuna lunghezza. La famiglia è uniforme se un unico algoritmo, data la lunghezza, produce la descrizione del circuito corrispondente entro i limiti di risorse prescritti.

```figura nome=sommatore momento=4
Quando entrambi gli ingressi del semisommatore valgono 1, la porta XOR dà 0 per la cifra delle unità e la porta AND dà 1 per il riporto. Leggendo il riporto seguito dalla cifra delle unità si ottiene la somma binaria 10.
```

## Principio di Landauer {#landauer}
rinvii: 0/03-circuiti#landauer
vedi: reversibile | entropia

L’azzeramento di un bit riduce l’entropia della memoria, poiché a due possibili valori iniziali corrisponde un unico valore finale. L’entropia dell’ambiente deve aumentare almeno di quanto diminuisce quella della memoria. Secondo il principio formulato da Rolf Landauer nel 1961, se i due valori iniziali sono equiprobabili, il calore ceduto in media all’ambiente durante la cancellazione è almeno $kT\ln 2$, dove $k$ è la costante di Boltzmann e $T$ la temperatura assoluta dell’ambiente.

```figura nome=cancellazione momento=3
La posizione della particella a sinistra o a destra del setto rappresenta rispettivamente 0 o 1. Rimosso il setto, il pistone comprime il gas a temperatura costante fino a confinare la particella nella metà sinistra, qualunque fosse il valore iniziale del bit.
```

## Calcolo reversibile {#reversibile}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#forma
vedi: landauer | toffoli | ausiliario

Un calcolo è reversibile se ogni configurazione raggiunta nel corso dell’esecuzione determina univocamente la precedente. Nel 1973 Charles Bennett dimostrò come simulare in modo reversibile un calcolo classico. Conservando i risultati intermedi, si può copiare il risultato finale e poi ripercorrere a ritroso il calcolo per ripristinare la memoria di lavoro. In un circuito quantistico, finché sono disponibili gli ingressi necessari, si può ripristinare un registro ausiliario percorrendo a ritroso la sequenza di porte unitarie che ne ha calcolato il contenuto e applicando l’inversa di ciascuna porta.

```circuito
// Le porte di Toffoli hanno gli stessi controlli e lo stesso bersaglio.

// Il primo controllo parte dallo stato zero.
qubit a;
// Anche il secondo controllo parte da zero.
qubit b;
// Il bersaglio conserva il risultato intermedio.
qubit r;
// La prima Toffoli inverte r se a e b valgono entrambi uno.
ccx a, b, r;
// La seconda ripristina il valore iniziale di r.
ccx a, b, r;
---
Con entrambi i controlli a zero, le due porte di Toffoli lasciano invariato il bersaglio. Se nel laboratorio si inserisce una X su ciascun controllo subito dopo le dichiarazioni dei qubit, le due Toffoli producono in successione i passaggi da 110 a 111 e da 111 a 110.
```

## Costo di un algoritmo {#costo}
rinvii: 0/04-complessita#tempo
vedi: p-np | vantaggio

Il costo di un algoritmo dipende dal modello di calcolo e dalla risorsa che si misura. Per valutare il tempo di esecuzione nel caso peggiore si conta il numero di operazioni elementari su ciascun ingresso di lunghezza $n$ e si prende il massimo. Dire che il costo è $O(g(n))$ significa che, da una certa lunghezza in poi, esso non supera il prodotto di g(n) per una costante positiva indipendente dalla lunghezza. La stessa notazione si usa per la memoria occupata.

```figura nome=crescita momento=4
Quando la lunghezza dell’ingresso passa da quattro a otto, il costo lineare raddoppia da 4 a 8 operazioni, quello quadratico passa da 16 a 64 e quello esponenziale da 16 a 256.
```

## P e NP {#p-np}
rinvii: 0/04-complessita#np | 4/01-oracoli#calcolabilita
vedi: costo | bqp | riduzione

Un problema di decisione appartiene a P se una macchina deterministica lo risolve in tempo polinomiale nella lunghezza dell’ingresso. Per l’appartenenza a NP si richiede un verificatore deterministico che operi in tempo polinomiale. Per ogni ingresso con risposta affermativa il verificatore deve accettare almeno un certificato di lunghezza polinomiale, mentre per gli ingressi con risposta negativa deve respingerli tutti. Se il problema appartiene a P, il verificatore può calcolare la risposta ignorando il certificato. Ne segue che P è contenuta in NP, ma resta aperta la questione dell’uguaglianza. Un problema di NP è NP-completo se ogni problema di NP vi si riduce in tempo polinomiale.

```figura nome=classi momento=3
La figura colloca NP fra P e PSPACE. Ogni ripiano contiene la classe che lo sovrasta. La differenza di larghezza serve a rendere visibili anche le inclusioni per cui resta aperta la questione dell’uguaglianza.
```

## Classe BPP {#bpp}
rinvii: 0/04-complessita#caso | 4/01-oracoli#calcolabilita
vedi: nondeterminismo | bqp

La classe BPP comprende i problemi di decisione che una macchina probabilistica risolve in tempo polinomiale con probabilità di errore al più 1/3 per ogni ingresso. Fissato l’ingresso, la probabilità si calcola rispetto alle scelte casuali della macchina. Se si ripete il calcolo un numero dispari di volte con scelte indipendenti e si adotta la risposta di maggioranza, il limite superiore alla probabilità di errore decresce esponenzialmente con il numero delle prove. Poiché per raggiungere una qualunque soglia positiva prefissata basta un numero costante di ripetizioni, sostituire 1/3 con un’altra costante fra zero e 1/2, estremi esclusi, lascia invariata la classe.

```figura nome=maggioranza momento=3
Perché la maggioranza su 41 prove dia una risposta errata occorrono almeno 21 errori. Se le prove sono indipendenti e ciascuna ha probabilità di errore 1/3, la probabilità di raggiungere o superare questa soglia è circa l’1,4%.
```

## Entropia di Shannon {#entropia}
rinvii: 0/05-informazione#entropia
vedi: canale | misto

Se una sorgente emette ciascun simbolo x con probabilità p(x), l’entropia di Shannon $H = -\sum_x p(x)\log_2 p(x)$ è l’informazione media, in bit, che si ricava osservando il simbolo emesso. Per un alfabeto finito l’entropia è massima quando i simboli sono equiprobabili e si annulla quando un simbolo ha probabilità uno. Nel caso di una sorgente senza memoria, l’entropia indica anche fino a che punto sia possibile comprimere i messaggi senza perdita di informazione. Codificando blocchi di lunghezza crescente, si può far tendere all’entropia il numero medio di bit per simbolo.

```figura nome=entropia momento=3
Un lancio di una moneta equilibrata fornisce un bit di informazione. Se la probabilità di testa sale a 0,9, l’esito diventa più prevedibile e l’informazione media scende a circa 0,469 bit per lancio.
```

## Canale e capacità {#canale}
rinvii: 0/05-informazione#canale
vedi: entropia | correzione

Per descrivere un canale discreto senza memoria si assegna a ciascun simbolo in ingresso una distribuzione di probabilità sui simboli in uscita. Al variare della distribuzione degli ingressi, l’informazione mutua fra ingresso e uscita raggiunge un massimo, detto capacità del canale ed espresso in bit per uso del canale. Secondo il teorema di codifica di Shannon, a ogni velocità di trasmissione inferiore alla capacità si può ridurre la probabilità di errore al di sotto di qualunque soglia positiva prefissata, scegliendo opportunamente il codice e la lunghezza dei blocchi.

```figura nome=canale momento=4
Per trasmettere un bit di informazione il codificatore usa tre volte il canale. La seconda cifra di 111 cambia durante la trasmissione, ma in 101 il valore 1 compare ancora due volte e la decisione a maggioranza restituisce il bit iniziale.
```

## Cifrario a blocco monouso {#cifrario}
rinvii: 0/05-informazione#segreto | 7/01-bb84#protocollo
vedi: simmetrica | bb84

Nel cifrario a blocco monouso, detto anche cifrario di Vernam, il mittente somma modulo due ciascun bit del messaggio al bit corrispondente di una chiave segreta della stessa lunghezza. Se la chiave è scelta uniformemente, è indipendente dal messaggio e viene usata una sola volta, tutti i messaggi di quella lunghezza inducono la stessa distribuzione di probabilità sui cifrati. Di conseguenza, anche dopo aver osservato il cifrato, a ciascun messaggio si attribuisce la stessa probabilità che aveva prima della trasmissione. Questa proprietà si chiama segretezza perfetta.

```figura nome=cifrario momento=4
In ciascuna colonna la cifra della terza riga è la somma modulo due delle cifre del messaggio e della chiave. Il risultato è 0 se le cifre coincidono e 1 se sono diverse.
```

## Funzione unidirezionale {#unidirezionale}
rinvii: 0/05-informazione#computazionale | 8/01-minaccia#famiglie
vedi: pubblica | rsa | shor

Una funzione si dice unidirezionale se si può calcolare in tempo polinomiale e se, dato il valore assunto su un ingresso scelto uniformemente a caso, ogni algoritmo probabilistico di tempo polinomiale ha probabilità trascurabile di trovare un ingresso che produca quel valore. Una probabilità è trascurabile se, per ogni polinomio positivo fissato, rimane inferiore al suo inverso da una certa lunghezza dell’ingresso in poi. L’esistenza di funzioni con queste proprietà è un’ipotesi della crittografia computazionale.

```figura nome=potenze momento=3
Per ciascun esponente la figura riporta il resto della divisione della corrispondente potenza di 3 per 17. La tabella illustra la valutazione di una funzione su un insieme finito.
```

## Spazio delle fasi {#spazio-fasi}
rinvii: fisica/01-stato#fasi | meccanica/01-stato#piano
vedi: caos | meccanica-statistica

Nella meccanica hamiltoniana lo stato di un sistema a un dato istante è rappresentato da un punto dello spazio delle fasi. Le coordinate del punto sono le posizioni generalizzate $q$ e i momenti coniugati $p$. Per $N$ particelle senza vincoli nello spazio ordinario si hanno tre coordinate di posizione e tre componenti della quantità di moto per particella, sicché lo spazio delle fasi ha dimensione $6N$. Le equazioni di Hamilton determinano la traiettoria di ciascun punto. Se si seguono simultaneamente tutti i punti di una regione, questa può cambiare forma ma conserva il proprio volume.

```figura nome=pendolo momento=2
Per il pendolo, a uno stesso angolo corrispondono nei due versi del moto valori opposti del momento coniugato. Al termine di un’oscillazione il punto ha percorso l’intera curva chiusa ed è tornato ai valori iniziali di entrambe le coordinate.
```

## Determinismo e caos {#caos}
rinvii: fisica/01-stato#previsione | fisica/01-stato#determinismo
vedi: spazio-fasi | meccanica-statistica

In un sistema deterministico, a ogni stato iniziale le equazioni del moto associano una sola evoluzione. La precisione con cui si conosce lo stato iniziale limita tuttavia il tempo per cui si può prevedere il moto entro una tolleranza assegnata. In regime caotico lo scarto fra due traiettorie vicine può crescere esponenzialmente. Finché il tasso di crescita rimane costante, dimezzare l’incertezza iniziale prolunga la previsione del tempo che occorre perché lo scarto raddoppi.

```figura nome=previsione momento=3
Raddoppiare un numero e conservarne la parte frazionaria equivale, in base due, a cancellare la prima cifra dopo la virgola e a spostare le altre di una posizione verso sinistra. Dopo otto passi restano due delle dieci cifre che i numeri avevano inizialmente in comune.
```

## Campo {#campo}
rinvii: fisica/02-campo#campo | fisica/02-campo#gradi
vedi: interferenza | spazio-fasi

Un campo assegna a ciascun punto dello spazio, in ogni istante, il valore di una o più grandezze fisiche. Nel caso del campo elettromagnetico si tratta di due vettori, il campo elettrico e il campo magnetico, che evolvono secondo le equazioni di Maxwell. Per specificare le ampiezze di due polarizzazioni ortogonali di un’onda luminosa occorrono due numeri, dunque $2n$ numeri per $n$ onde distinte. Nella base di calcolo, le $2^n$ ampiezze di uno stato puro generico di $n$ qubit corrispondono alle configurazioni dell’intero registro.

```figura nome=campo momento=2
Nell’onda piana della figura i due campi oscillano lungo direzioni perpendicolari fra loro. Entrambe giacciono nel piano ortogonale alla direzione di propagazione.
```

## Meccanica statistica {#meccanica-statistica}
rinvii: fisica/03-probabilita#distribuzione | fisica/03-probabilita#obiezioni | fisica/03-probabilita#ignoranza
vedi: entropia | landauer | corpo-nero

La meccanica statistica riconduce le proprietà macroscopiche di un sistema alle probabilità dei suoi stati microscopici. In un gas classico, per esempio, numerose configurazioni delle posizioni e delle quantità di moto delle molecole sono compatibili con gli stessi valori della pressione e della temperatura. Quando a un macrostato corrispondono $W$ microstati equiprobabili, la sua entropia di Boltzmann vale $S = k \ln W$, dove k è la costante di Boltzmann. Se tutti i microstati accessibili sono equiprobabili, il macrostato più probabile è quello a cui corrisponde il maggior numero di microstati.

```figura nome=meta momento=2
Con cento molecole la colonna contrassegnata dal 50% comprende i casi in cui da 45 a 54 molecole si trovano nella metà sinistra del recipiente. La sua altezza indica la probabilità complessiva di questi casi, pari a circa il 68%.
```

## Corpo nero {#corpo-nero}
rinvii: fisica/04-corpo-nero#universale | fisica/04-corpo-nero#ottobre
vedi: quanto | meccanica-statistica

Un corpo nero assorbe tutta la radiazione incidente e, in equilibrio termico, emette radiazione con uno spettro che dipende soltanto dalla temperatura. In laboratorio si osserva uno spettro molto vicino a quello del corpo nero attraverso un piccolo foro nella parete di una cavità a temperatura uniforme. Nell’ottobre del 1900 Max Planck propose una formula per la densità spettrale di energia in accordo con le misure anche alle basse frequenze. Nella derivazione statistica di dicembre introdusse la costante $h$ come fattore di proporzionalità fra l’energia di ciascun elemento e la frequenza dell’oscillatore.

```figura nome=spettro momento=3
La curva di Planck si avvicina a quella dell’equipartizione classica alle basse frequenze e a quella di Wien alle alte frequenze, dove la previsione dell’equipartizione cresce senza limite.
```

## Quanto di energia {#quanto}
rinvii: fisica/04-corpo-nero#dicembre | fisica/05-quanti#luce | fisica/05-quanti#fotoelettrico
vedi: corpo-nero | modello-bohr

Nel 1900 Max Planck suddivise l’energia di un insieme di oscillatori in elementi di grandezza $h\nu$ e contò in quanti modi si potessero distribuire tali elementi fra gli oscillatori. Qui $\nu$ indica la frequenza comune agli oscillatori e $h$ la costante di Planck. Nel 1905 Albert Einstein attribuì questa stessa energia a ciascun quanto di luce e ne dedusse una previsione per l’effetto fotoelettrico. Se il lavoro di estrazione dal metallo vale W, al di sopra della soglia di emissione l’energia cinetica massima degli elettroni emessi è $h\nu - W$. Nel vuoto la quantità di moto del quanto di luce, oggi chiamato fotone, ha modulo $h\nu/c$, dove c è la velocità della luce.

```figura nome=fotoelettrico momento=3
Le rette del sodio e dello zinco hanno la stessa pendenza, pari alla costante di Planck. La retta dello zinco incontra l’asse delle frequenze più a destra perché per estrarre un elettrone dallo zinco occorre più energia.
```

## Modello atomico di Bohr {#modello-bohr}
rinvii: fisica/05-quanti#bohr
vedi: quanto | corrispondenza

Nel modello che Niels Bohr propose nel 1913, l’elettrone può percorrere determinate orbite senza irradiare energia. L’atomo emette luce quando passa da uno stato stazionario a un altro di energia inferiore. La frequenza ν della radiazione emessa soddisfa la relazione $h\nu = E_m - E_n$, dove h è la costante di Planck e la differenza al secondo membro è l’energia perduta dall’atomo. Per l’idrogeno le energie dei livelli sono proporzionali a $-1/n^2$, con n intero positivo. Le righe della serie di Balmer corrispondono alle transizioni che terminano sul secondo livello.

```figura nome=atomo momento=2
La freccia che unisce il terzo livello al secondo indica la transizione cui corrisponde la riga rossa della serie di Balmer. La luce emessa ha lunghezza d’onda prossima a 656 nanometri.
```

## Principio di corrispondenza {#corrispondenza}
rinvii: fisica/05-quanti#programma | fisica/10-ritorno#limite | fisica/10-ritorno#rivoluzione
vedi: modello-bohr | decoerenza

Il principio di corrispondenza di Bohr mette in relazione le transizioni fra gli stati stazionari di un atomo e le componenti armoniche del moto classico dell’elettrone. Per numeri quantici elevati, la frequenza della luce emessa nel passaggio fra due livelli vicini si avvicina alla frequenza dell’armonica corrispondente. In un’accezione più ampia, stabilire la corrispondenza fra le due teorie significa precisare in quali condizioni le previsioni della meccanica quantistica e quelle della meccanica classica concordino entro la risoluzione di una misura.

```figura nome=limite momento=3
Per l’oscillatore al livello di numero quantico 40, la densità di probabilità della posizione oscilla ancora rapidamente. La media su intervalli che comprendono più oscillazioni restituisce un profilo prossimo a quello classico.
```

## Complementarità {#complementarita}
rinvii: fisica/07-indeterminazione#complementarita | fisica/07-indeterminazione#fenditure
vedi: indeterminazione | fenditure | bb84

Nel 1927 Niels Bohr chiamò complementari le descrizioni di uno stesso sistema che richiedono condizioni sperimentali incompatibili. In un interferometro a due cammini, la visibilità $V$ misura il contrasto fra i massimi e i minimi di intensità delle frange, mentre la distinguibilità $D$ quantifica la possibilità di riconoscere il cammino percorso. La relazione $D^2 + V^2 \leq 1$ stabilisce un limite alla visibilità delle frange quando i due cammini lasciano tracce distinguibili in un altro sistema. Il limite vale anche se quelle tracce non vengono osservate.

```figura nome=dualita momento=2
Alla distinguibilità di circa 0,59 indicata nella figura corrisponde una visibilità di circa 0,81. Entro gli errori di arrotondamento, la somma dei quadrati dei due valori raggiunge il limite di uno.
```

## Contestualità {#contestualita}
rinvii: fisica/08-realta#contestualita
vedi: variabili-nascoste | osservabile | pauli

Un insieme di osservabili misurabili congiuntamente costituisce un contesto. Un’assegnazione di valori è non contestuale se attribuisce a ciascuna osservabile lo stesso valore in tutti i contesti in cui compare e rispetta le relazioni funzionali che valgono in ciascuno di essi. Il teorema di Kochen e Specker esclude che, in uno spazio di Hilbert di dimensione almeno tre, si possano assegnare in questo modo valori a tutte le osservabili. Nel quadrato di Mermin e Peres i vincoli sulle righe imporrebbero che il prodotto dei nove valori fosse $+1$, mentre quelli sulle colonne imporrebbero $-1$ per lo stesso prodotto.

```figura nome=quadrato momento=4
La riga e la colonna che si incrociano in una casella sono i due contesti dell’osservabile che vi compare. I valori raffigurati soddisfano i vincoli delle tre righe e delle prime due colonne. Nell’ultima colonna il prodotto ha segno opposto a quello richiesto.
```

## Variabili nascoste {#variabili-nascoste}
rinvii: fisica/08-realta#epr | fisica/08-realta#von_neumann | fisica/08-realta#bell
vedi: disuguaglianza | contestualita | onda-pilota

In un modello a variabili nascoste gli esiti delle misure, o le loro probabilità, dipendono anche da grandezze che lo stato quantistico lascia indeterminate. Nell’esperimento di Bell ciascuno dei due osservatori sceglie fra due misure con esiti +1 e −1. Alle quattro coppie di misure corrispondono quattro correlazioni, tre delle quali si sommano e una si sottrae per ottenere la quantità $S$ della disuguaglianza CHSH. Se il modello soddisfa la condizione di località di Bell e le variabili nascoste sono statisticamente indipendenti dalle scelte di misura, il valore assoluto di questa quantità è al più 2. Un valore maggiore esclude che valgano entrambe le ipotesi.

```figura nome=piani momento=3
Poiché ciascuna delle sedici assegnazioni deterministiche di risposte locali dà 2 o −2, ogni loro media ponderata cade fra le due linee tratteggiate. Con una coppia di Bell e opportune direzioni di misura si può raggiungere circa 2,83.
```

## Problema della misura {#problema-misura}
rinvii: fisica/09-interpretazioni#misura | fisica/09-interpretazioni#schema
vedi: misura | decoerenza | molti-mondi | onda-pilota | collasso

Uno strumento che distingue due stati di un sistema produce per ciascuno un’indicazione diversa. Se il sistema è preparato in una sovrapposizione dei due stati, la linearità dell’evoluzione implica che anche lo stato complessivo dopo la misura sia una sovrapposizione, con un termine per ciascuna indicazione. Il problema della misura consiste nel conciliare questa previsione con l’unicità dell’esito osservato, nell’ipotesi che il vettore di stato descriva completamente il sistema e lo strumento. La decoerenza rende trascurabili gli effetti dell’interferenza nelle osservazioni sullo strumento, lasciando aperta la questione di come si giunga a un esito determinato in una singola prova.

```figura nome=trilemma momento=1
I tre riquadri rappresentano la completezza della descrizione mediante il vettore di stato, la linearità dell’evoluzione e l’unicità dell’esito. Nei fotogrammi successivi si attenua il riquadro dell’ipotesi che ciascuna teoria modifica.
```

## Teoria di de Broglie e Bohm {#onda-pilota}
rinvii: fisica/09-interpretazioni#bohm
vedi: variabili-nascoste | problema-misura | fenditure

Nella teoria dell’onda pilota, proposta da Louis de Broglie nel 1927 e sviluppata da David Bohm nel 1952, per descrivere un sistema di particelle occorre specificare la funzione d’onda e le posizioni effettive delle particelle. Da questi dati l’equazione di guida determina la velocità di ciascuna particella. Se lo stato è entangled, la velocità di una particella può dipendere dalla posizione di un’altra anche a grande distanza. In equilibrio quantistico la densità di probabilità delle configurazioni è il quadrato del modulo della funzione d’onda, da cui si ricavano le probabilità previste dalla regola di Born.

```figura nome=guida momento=2
L’onda che guida il moto attraversa entrambe le fenditure, mentre ogni traiettoria passa per una sola di esse. Sullo schermo i punti di arrivo delle traiettorie si addensano in corrispondenza delle frange chiare.
```

## Interpretazione di Everett {#molti-mondi}
rinvii: fisica/09-interpretazioni#everett
vedi: problema-misura | decoerenza

Nella formulazione degli stati relativi proposta da Hugh Everett nel 1957, l’equazione di Schrödinger descrive l’interazione fra il sistema misurato e lo strumento e, successivamente, fra lo strumento e l’osservatore. Dopo la lettura, a ciascuna indicazione dello strumento corrisponde un termine della sovrapposizione in cui l’osservatore ha registrato quell’esito. Nelle interpretazioni a molti mondi, la decoerenza spiega perché gli effetti dell’interferenza fra i diversi rami diventino trascurabili su scala macroscopica. L’interpretazione probabilistica dei pesi dei rami è tuttora oggetto di discussione.

```figura nome=rami momento=3
A ogni misura i due esiti hanno pesi 0,36 e 0,64. Poiché le misure sono indipendenti, le due sequenze che contengono esiti diversi hanno entrambe peso 0,36 × 0,64, ossia circa il 23%.
```

## Riduzione dello stato {#collasso}
rinvii: fisica/09-interpretazioni#collasso | fisica/09-interpretazioni#wigner
vedi: problema-misura | misura | born

Una volta noto l’esito di una misura proiettiva ideale, si proietta il vettore di stato iniziale sul sottospazio associato a quell’esito. La proiezione, divisa per la propria norma, è il vettore con cui si calcolano le probabilità delle misure successive. Questa regola prende il nome di riduzione dello stato. Nelle teorie del collasso spontaneo la localizzazione è un processo fisico che può avvenire anche in assenza di misure. Nel modello proposto nel 1986 da Ghirardi, Rimini e Weber, un evento di localizzazione è raro per una singola particella, mentre in un corpo macroscopico le localizzazioni si susseguono con frequenza elevata.

```figura nome=trilemma momento=3
Nel modello del collasso spontaneo le localizzazioni casuali interrompono l’evoluzione di Schrödinger. Il secondo riquadro si attenua perché l’ipotesi modificata è quella che attribuisce validità universale all’evoluzione lineare.
```

## Numero complesso {#numero-complesso}
rinvii: algebra/01-complessi#definizione | algebra/01-complessi#piano | algebra/01-complessi#esponenziale
vedi: fase | ampiezza

Ogni numero complesso si scrive in modo unico nella forma $a + ib$, dove $a$ e $b$ sono numeri reali e l’unità immaginaria soddisfa la relazione $i^2 = -1$. Nel piano complesso la parte reale e quella immaginaria sono le coordinate dell’estremo di un vettore applicato nell’origine. La lunghezza del vettore è il modulo del numero. Per un numero diverso da zero, l’angolo orientato dal semiasse reale positivo al vettore ne definisce l’argomento, o fase, a meno di giri interi. Nella moltiplicazione i moduli si moltiplicano e le fasi si sommano, per cui moltiplicare per $e^{i\varphi}$ equivale a una rotazione.

```figura nome=giro momento=2
Gli argomenti dei due fattori misurano 35° e 70°. Ruotando il secondo vettore di 35° in senso antiorario si ottiene la direzione del prodotto, che forma un angolo di 105° con il semiasse reale positivo.
```

## Spazio vettoriale {#spazio-vettoriale}
rinvii: algebra/02-spazi-basi#definizione | algebra/02-spazi-basi#dimensione | algebra/06-funzioni#lista
vedi: base | sovrapposizione | hilbert

Uno spazio vettoriale su un campo è un insieme in cui si possono sommare due vettori e moltiplicare un vettore per uno scalare del campo. Rispetto alla somma i vettori formano un gruppo commutativo. Il prodotto per scalari è compatibile con la moltiplicazione nel campo e si distribuisce sia sulla somma di vettori sia su quella di scalari. Lo scalare uno lascia invariato ogni vettore. Una base è una famiglia di vettori che permette di esprimere ogni elemento dello spazio in modo unico come combinazione lineare finita. La cardinalità di una base è la dimensione dello spazio. Nello spazio di Hilbert complesso della meccanica quantistica, vettori unitari che differiscono per una fase globale rappresentano lo stesso stato puro.

```figura nome=dimensione momento=2
I due vettori linearmente indipendenti formano una base del piano che generano. In questa base il vettore color ambra ha coordinate 0,8 e 0,7, i coefficienti con cui si moltiplicano i due vettori prima di sommarli.
```

## Procedimento di Gram e Schmidt {#gram-schmidt}
rinvii: algebra/03-proiezioni#ortonormali | algebra/03-proiezioni#proiezione
vedi: base | prodotto-scalare

A partire da una famiglia finita di vettori linearmente indipendenti in uno spazio con prodotto scalare, il procedimento di Gram e Schmidt costruisce una base ortonormale del sottospazio che essi generano. Dopo aver diviso il primo vettore per la sua norma, si sottrae a ciascun vettore successivo la proiezione sul sottospazio generato dai vettori già ottenuti. Il residuo, diviso per la sua norma, diventa il nuovo vettore della base. L’indipendenza lineare garantisce che il residuo sia diverso da zero, ma se la sua norma è molto piccola gli errori di arrotondamento possono compromettere l’ortogonalità della base calcolata.

```figura nome=ortogonali momento=4
Sottraendo al secondo vettore la proiezione sulla retta del primo si ottiene un vettore ortogonale a quella retta. Nell’ultimo passaggio se ne porta la norma a uno senza cambiarne la direzione.
```

## Determinante {#determinante}
rinvii: algebra/05-applicazioni#determinante | algebra/07-autovalori#caratteristica
vedi: autovettore | unitario

Il determinante di una matrice quadrata reale è il fattore per cui la trasformazione lineare associata moltiplica i volumi orientati. Il valore assoluto del determinante è il rapporto fra il volume dell’immagine di un parallelepipedo e il suo volume iniziale, supposto positivo. La trasformazione conserva l’orientamento se il determinante è positivo e lo inverte se è negativo. Per una matrice quadrata reale o complessa, il determinante si annulla se e soltanto se la matrice non è invertibile. Gli autovalori di $A$ si ricavano quindi risolvendo l’equazione $\det(A - \lambda I) = 0$.

```figura nome=determinante momento=1
La prima matrice trasforma il quadrato unitario in un parallelogramma di area 1,5 e ne conserva l’orientamento. La seconda inverte l’orientamento e ha determinante −1,36. Con la terza l’immagine si riduce a un segmento e il determinante è nullo.
```

## Commutatore {#commutatore}
rinvii: algebra/05-applicazioni#commutatore | algebra/05-applicazioni#limite | algebra/08-esponenziale#prodotti
vedi: indeterminazione | pauli | hamiltoniana

Il commutatore $[A, B] = AB - BA$ è la differenza fra gli operatori che si ottengono componendo A e B nei due ordini possibili. In dimensione finita due operatori hermitiani hanno una base ortonormale comune di autovettori se e soltanto se il loro commutatore è nullo. Per la posizione e la quantità di moto lungo lo stesso asse, su un opportuno dominio comune, il commutatore è $i\hbar$ volte l’identità. In dimensione finita questa relazione condurrebbe a una contraddizione, poiché i prodotti AB e BA hanno la stessa traccia, mentre un multiplo non nullo dell’identità ha traccia diversa da zero.

```figura nome=specchi momento=2
Poiché i due assi formano un angolo di 22,5°, la composizione delle riflessioni è una rotazione di 45°. Nei due disegni cambia l’ordine delle riflessioni e con esso il verso della rotazione.
```

## Spazio di Hilbert {#hilbert}
rinvii: algebra/06-funzioni#convergenza | algebra/06-funzioni#lista
vedi: spazio-vettoriale | prodotto-scalare | delta

Uno spazio di Hilbert è uno spazio vettoriale con prodotto scalare, completo rispetto alla norma indotta da questo prodotto. Una successione è di Cauchy se, per ogni tolleranza positiva fissata, da un certo indice in poi la distanza fra due termini qualsiasi è inferiore alla tolleranza. La completezza garantisce che ogni successione di questo tipo converga in norma a un elemento dello spazio. Per una particella sulla retta si usa lo spazio di Hilbert delle funzioni complesse di quadrato integrabile, identificando le funzioni che coincidono quasi ovunque. Le funzioni d’onda normalizzate hanno norma uno.

```figura nome=gradini momento=2
La probabilità di trovare la particella in un intervallo è rappresentata dall’area della colonna corrispondente. L’altezza, ottenuta dividendo l’area per l’ampiezza dell’intervallo, è il valore medio della densità di probabilità su quell’intervallo.
```

## Delta di Dirac {#delta}
rinvii: algebra/06-funzioni#generalizzati
vedi: hilbert | autovettore

La delta di Dirac concentrata in un punto è la distribuzione che a ogni funzione di prova, liscia e a supporto compatto, associa il valore della funzione in quel punto. Per approssimarla si possono usare gaussiane di area unitaria con lo stesso centro e deviazione standard via via minore. L’integrale del prodotto della gaussiana per la funzione di prova tende allora al valore di quest’ultima nel centro comune. In meccanica quantistica la delta rappresenta uno stato generalizzato di posizione definita e non appartiene allo spazio delle funzioni di quadrato integrabile.

```figura nome=picco momento=2
Quando la deviazione standard della gaussiana scende da 0,2 a 0,1, il picco raddoppia in altezza e conserva l’area unitaria. La media pesata della funzione scende da circa 0,66 a 0,54 e si avvicina al valore 0,5 che la funzione assume nel centro.
```

## Teorema spettrale {#spettrale}
rinvii: algebra/07-autovalori#teorema | algebra/07-autovalori#decomposizione | algebra/07-autovalori#funzioni
vedi: autovettore | osservabile | esponenziale

In uno spazio di Hilbert di dimensione finita, il teorema spettrale assicura che per ogni operatore hermitiano esiste una base ortonormale di autovettori e che tutti gli autovalori sono reali. Raggruppando gli autovettori della base che hanno lo stesso autovalore si ottiene la decomposizione $A = \sum_k a_k P_k$, dove la somma è estesa agli autovalori distinti e gli operatori $P_k$ proiettano ortogonalmente sui rispettivi autospazi. Per calcolare una funzione di $A$ si conservano i proiettori e si sostituisce a ciascun autovalore il valore che la funzione assume in quel punto.

```figura nome=invariante momento=2
Nel piano ortogonale al primo autovettore giacciono sia il vettore verde sia la sua immagine. Poiché la matrice simmetrica lascia invariato il piano, si possono cercare al suo interno gli altri due autovettori della base.
```

## Esponenziale di un operatore {#esponenziale}
rinvii: algebra/08-esponenziale#serie | algebra/08-esponenziale#unitarie | algebra/08-esponenziale#rotazioni
vedi: unitario | spettrale | trotter

Per una matrice quadrata l’esponenziale $e^A$ è la somma della serie che ha per termine iniziale l’identità e per termini successivi le potenze di $A$ divise per i rispettivi fattoriali. Se l’hamiltoniana $H$ di un sistema isolato è hermitiana e indipendente dal tempo, l’operatore unitario $e^{-iHt/\hbar}$ ne descrive l’evoluzione. Ciascun autovettore di $H$ acquista così un fattore di fase che dipende dall’energia corrispondente e dal tempo trascorso. Più in generale, il teorema di Stone associa a ogni gruppo unitario a un parametro fortemente continuo un unico generatore autoaggiunto.

```figura nome=avvolgimento momento=2
Le tre frecce rappresentano fattori di fase di modulo uno. Al tempo 0,6 hanno ancora la stessa lunghezza, ma la freccia associata all’energia 2 ha percorso in senso orario un angolo doppio di quello percorso dalla freccia associata all’energia 1.
```

## Formula di Trotter {#trotter}
rinvii: algebra/08-esponenziale#prodotti | algebra/08-esponenziale#classico
vedi: esponenziale | commutatore

Per due matrici quadrate dello stesso ordine, la formula di Trotter esprime l’esponenziale della somma come limite di una successione di prodotti, $e^{A+B} = \lim_{n \to \infty}(e^{A/n}e^{B/n})^n$. Se le due matrici commutano, basta un solo passo per ottenere il risultato esatto. Nel caso generale l’errore in norma dopo $n$ passi è limitato superiormente dal prodotto di $1/n$ per una costante che dipende soltanto dalle matrici e dalla norma scelta. Per approssimare l’evoluzione di un sistema si può dunque suddividere il tempo in intervalli uguali e applicare in ciascuno, in successione, gli operatori di evoluzione associati ai singoli termini dell’hamiltoniana.

```figura nome=passi momento=3
A ogni passo si esegue una rotazione attorno all’asse z, seguita da una attorno all’asse x. Con quattro passi la probabilità di leggere 0 è circa il 48,1%. Il percorso verde rappresenta la rotazione esatta, per la quale la probabilità è il 50%.
```

## Decomposizione di Schmidt {#schmidt}
rinvii: algebra/09-tensori#schmidt | algebra/09-tensori#pochi_termini
vedi: tensore | entanglement | traccia-parziale

La decomposizione di Schmidt esprime uno stato puro di un sistema bipartito nella forma $\sum_k s_k\ket{u_k}\ket{w_k}$, dove i vettori di ciascuna delle due famiglie sono ortonormali e i coefficienti sono reali e positivi. In entrambe le matrici densità ridotte gli autovalori non nulli, contati con la loro molteplicità, sono i quadrati dei coefficienti di Schmidt. Se lo stato è normalizzato, la somma di questi quadrati vale uno. Il numero dei termini è il rango di Schmidt, che vale uno se e soltanto se lo stato è un prodotto. Le trasformazioni unitarie locali lasciano invariati i coefficienti di Schmidt.

```figura nome=schmidt momento=2
Dopo una rotazione delle due basi di 15,9°, le ampiezze fuori diagonale valgono ancora circa 0,34. Quando l’angolo raggiunge 31,7° entrambe si annullano e si possono leggere i coefficienti di Schmidt prendendo i moduli dei due elementi diagonali.
```

## Stato a prodotto di matrici {#prodotto-matrici}
rinvii: algebra/09-tensori#pochi_termini | algebra/09-tensori#classico
vedi: schmidt | gottesman-knill | vantaggio

Nella rappresentazione di uno stato a prodotto di matrici si associano a ciascun qubit di una catena due matrici, una per la cifra 0 e una per la cifra 1. Per calcolare l’ampiezza di una stringa si moltiplicano nell’ordine della catena le matrici selezionate dalle sue cifre. Con estremi aperti il primo fattore è un vettore riga e l’ultimo un vettore colonna, per cui il prodotto è uno scalare. Se il rango di Schmidt a ogni taglio è al più $\chi$, per n qubit bastano al più due volte $n\chi^2$ parametri per rappresentare le $2^n$ ampiezze.

```figura nome=catena momento=3
I sette numeri fra gli otto qubit indicano i ranghi di Schmidt. Ciascuno dei quattro qubit centrali, fra due tagli di rango 4, richiede due matrici di 4 righe e 4 colonne. Ai 128 elementi delle matrici centrali se ne aggiungono 32 per i due qubit adiacenti e 8 per quelli agli estremi, in tutto 168.
```

## Traccia parziale {#traccia-parziale}
rinvii: algebra/10-densita#parte | algebra/10-densita#evoluzione
vedi: misto | schmidt | decoerenza

La traccia parziale permette di ricavare dalla matrice densità di un sistema composto lo stato di uno dei sottosistemi. Per ottenere lo stato del primo di due sistemi, si scrive la matrice in una base prodotto e si fissano gli indici di riga e di colonna relativi al primo sistema. Al variare degli indici del secondo si ottiene un blocco, la cui traccia dà l’elemento corrispondente della matrice ridotta. Quest’ultima determina le probabilità di tutte le misure sul primo sistema. Se lo stato complessivo è puro, lo stato ridotto è misto se e soltanto se i due sistemi sono entangled.

```figura nome=traccia momento=2
Sommando gli elementi della diagonale interna a ciascun blocco si ottengono i quattro elementi della matrice ridotta del primo qubit. La somma vale 2/3 nel blocco in alto a sinistra e 1/3 in ciascuno degli altri tre.
```

## Gruppo {#gruppo}
rinvii: algebra/11-gruppi#gruppi | algebra/11-gruppi#lagrange
vedi: sottogruppo | carattere | periodo

Un gruppo è un insieme dotato di un’operazione interna associativa per la quale esiste un elemento neutro e ogni elemento ammette un inverso. I resti modulo $N$ formano un gruppo rispetto all’addizione, mentre per ottenere il gruppo delle unità rispetto alla moltiplicazione si considerano i resti coprimi con $N$. In un gruppo finito le classi laterali di un sottogruppo ripartiscono il gruppo in insiemi, ciascuno con tanti elementi quanti ne ha il sottogruppo. Ne segue il teorema di Lagrange, secondo cui l’ordine del sottogruppo divide l’ordine del gruppo.

```figura nome=orbita momento=3
Ogni freccia associa a un resto invertibile modulo 21 il suo doppio, ridotto modulo 21. Partendo da 1 e seguendo le frecce si percorre un ciclo di sei elementi prima di tornare al punto di partenza.
```

## Carattere di un gruppo {#carattere}
rinvii: algebra/11-gruppi#caratteri
vedi: gruppo | fourier | sottogruppo

Un carattere di un gruppo abeliano finito è una funzione a valori complessi di modulo uno che trasforma l’operazione del gruppo nella moltiplicazione. Sul gruppo additivo dei resti modulo $N$, ogni carattere associa al resto x il numero $e^{2\pi ikx/N}$ per un indice k fissato. Sul gruppo delle stringhe binarie di lunghezza fissata, con l’addizione bit per bit modulo due, i caratteri hanno la forma $(-1)^{k \cdot x}$, dove il prodotto scalare nell’esponente si calcola modulo due. I caratteri formano una base ortonormale dello spazio delle funzioni complesse sul gruppo rispetto al prodotto scalare definito dalla media uniforme.

```figura nome=duale momento=3
Nel gruppo dei resti modulo 8, i quattro resti dispari sono 1, 3, 5 e 7. Misurando nella base dei caratteri la loro sovrapposizione uniforme si ottengono soltanto gli indici 0 e 4, ciascuno con probabilità 1/2.
```

## Teorema cinese dei resti {#teorema-cinese}
rinvii: algebra/11-gruppi#cinese
vedi: gruppo | rsa | shor

Siano $p$ e $q$ due interi maggiori di uno e primi fra loro. Secondo il teorema cinese dei resti, a ogni coppia di resti ammissibili corrisponde esattamente un intero fra zero e $pq - 1$, estremi inclusi, che dà il primo resto nella divisione per $p$ e il secondo nella divisione per $q$. Questa corrispondenza conserva l’addizione e la moltiplicazione. Per sommare o moltiplicare due resti modulo $pq$ si possono quindi sommare o moltiplicare le rispettive componenti, ciascuna nel proprio modulo.

```figura nome=quadro momento=2
Le righe della tabella indicano i resti modulo 3 e le colonne quelli modulo 7. All’incrocio della riga 2 con la colonna 4 si legge 11, che diviso per 3 dà resto 2 e diviso per 7 dà resto 4.
```

## Codice lineare {#codice-lineare}
rinvii: algebra/12-bit#codici | algebra/12-bit#ortogonalita
vedi: equazioni-binarie | correzione | steane

Un codice lineare binario di lunghezza $n$ è un sottospazio dello spazio vettoriale delle stringhe di n bit, con le operazioni eseguite modulo due. Le righe di una matrice generatrice formano una base del codice, mentre quelle di una matrice di controllo $H$ generano il suo complemento ortogonale. Una stringa x, scritta come colonna, appartiene quindi al codice se e soltanto se $Hx = 0$. La distanza minima $d$ è il minor numero di posizioni in cui differiscono due parole distinte del codice. Se la trasmissione altera meno di $d/2$ cifre, la stringa ricevuta è più vicina alla parola inviata che a qualunque altra parola del codice.

```figura nome=intorni momento=2
Le parole 000 e 111 del codice a ripetizione distano tre posizioni l’una dall’altra. Ciascuna delle stringhe 100, 010 e 001 dista una sola posizione da 000 e due da 111, per cui il decodificatore la riconduce a 000.
```

## Hamiltoniana {#hamiltoniana}
rinvii: meccanica/01-stato#energia | meccanica/04-schroedinger#generale
vedi: spazio-fasi | schroedinger | commutatore

In meccanica classica l’hamiltoniana è una funzione delle coordinate, dei momenti coniugati e, in generale, del tempo. Nelle equazioni di Hamilton la derivata parziale rispetto a un momento dà la velocità della coordinata coniugata, mentre la derivata rispetto alla coordinata, cambiata di segno, dà la variazione del momento per unità di tempo. In meccanica quantistica l’hamiltoniana è l’operatore autoaggiunto che rappresenta l’energia e determina l’evoluzione dello stato secondo l’equazione di Schrödinger. I suoi autovettori rappresentano stati di energia definita.

```figura nome=paesaggio momento=2
Se l’energia della particella è inferiore a quella necessaria per superare la barriera, nel piano delle fasi si distinguono due orbite di uguale energia. La particella percorre l’una o l’altra a seconda del lato della barriera in cui si trova inizialmente.
```

## Teorema di Liouville {#liouville}
rinvii: meccanica/01-stato#area | meccanica/05-indeterminazione#classico_nuvola
vedi: spazio-fasi | hamiltoniana | reversibile

Secondo il teorema di Liouville, una regione dello spazio delle fasi conserva il proprio volume quando ciascuno dei suoi punti si muove secondo le equazioni di Hamilton. Per un sistema con un solo grado di libertà, come il pendolo, il volume si riduce all’area nel piano della coordinata e del momento coniugato. L’allungamento di una piccola regione in una direzione è allora compensato dal suo restringimento nell’altra.

```figura nome=area momento=3
Nel pendolo le oscillazioni di minore ampiezza hanno periodo più breve. Il bordo interno della regione avanza quindi più rapidamente di quello esterno e la regione si deforma, pur conservando un’area pari a 0,69.
```

## Modo normale {#modo}
rinvii: meccanica/02-onde#stazionari | algebra/07-autovalori#perle | meccanica/07-buca#corda
vedi: autovettore | fourier | stato-stazionario

Nello studio delle piccole oscillazioni di un sistema a più gradi di libertà si chiama modo normale un moto in cui gli spostamenti dall’equilibrio sono multipli costanti di una stessa funzione sinusoidale del tempo. La linearità delle equazioni permette di ricostruire il moto generale sovrapponendo i modi normali. Nel caso di una corda ideale fissata agli estremi, ciascun modo ha un profilo sinusoidale e una frequenza pari a un multiplo intero della frequenza fondamentale.

```figura nome=pizzico momento=2
La sovrapposizione dei modi riproduce il profilo iniziale della corda pizzicata. Quando si lascia libera la corda, dal punto in cui era trattenuta si allontanano in versi opposti due spigoli del profilo.
```

## Velocità di gruppo {#velocita-gruppo}
rinvii: meccanica/02-onde#gruppo | meccanica/02-onde#dispersione
vedi: pacchetto | campo

Se i numeri d’onda delle componenti di un pacchetto sono concentrati attorno a un valore centrale, la velocità dell’inviluppo è approssimata dalla velocità di gruppo $d\omega/dk$, calcolata in quel valore. La relazione fra la pulsazione ω e il numero d’onda k, detta legge di dispersione, determina anche la velocità di fase $\omega/k$ con cui avanzano le creste di una singola componente. Per le onde di gravità in acqua profonda la velocità di gruppo è metà di quella di fase. Per un elettrone libero non relativistico è il doppio e coincide con la velocità dell’elettrone.

```figura nome=gruppo momento=1
Inizialmente la cresta contrassegnata si trova due lunghezze d’onda dietro il centro del pacchetto. Per confrontare la velocità di fase con quella di gruppo si segue lo spostamento della cresta rispetto al centro.
```

## Principio di Fermat {#fermat}
rinvii: meccanica/03-ottica#fermat | meccanica/03-ottica#stazionario | meccanica/03-ottica#maupertuis
vedi: interferenza | hamiltoniana

Secondo il principio di Fermat, fra due punti assegnati la luce segue un cammino lungo il quale il tempo di percorrenza è stazionario. Una piccola variazione del cammino a estremi fissi lascia dunque invariato, al primo ordine, il tempo di percorrenza. Nel passaggio dall’aria all’acqua si può far variare il punto in cui il raggio incontra la superficie. Poiché nell’acqua la velocità della luce è minore, il cammino di tempo minimo ha un tratto sommerso più breve di quello del segmento rettilineo che unisce i due punti. La condizione di stazionarietà dà la legge della rifrazione.

```figura nome=rifrazione momento=2
Sul segmento rettilineo la luce impiega 9,729 nanosecondi. Nell’ultimo percorso il tempo guadagnato abbreviando il tratto in acqua supera quello richiesto dal tratto aggiuntivo in aria, per cui il tempo totale scende a 9,674 nanosecondi.
```

## Equazione di Schrödinger {#schroedinger}
rinvii: meccanica/04-schroedinger#costruzione | meccanica/04-schroedinger#generale | fisica/06-matrici-onde#schroedinger
vedi: hamiltoniana | stato-stazionario | esponenziale

Nella notazione dei vettori di stato, l’equazione pubblicata da Erwin Schrödinger nel 1926 si scrive $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$, dove $H$ è l’hamiltoniana del sistema isolato. Poiché la derivata rispetto al tempo è del primo ordine, assegnata l’hamiltoniana basta conoscere lo stato a un istante per determinarne l’evoluzione. La linearità dell’equazione consente di sovrapporre soluzioni, mentre dal carattere autoaggiunto di $H$ segue la conservazione della norma e quindi della probabilità totale. Per una particella sulla retta si può rappresentare lo stato mediante la funzione d’onda.

```figura nome=elica momento=2
Invertendo la quantità di moto si inverte il senso di avvolgimento dell’elica. La distanza dall’asse, che rappresenta il modulo della funzione d’onda, rimane invariata e con essa la densità di probabilità.
```

## Corrente di probabilità {#corrente}
rinvii: meccanica/04-schroedinger#probabilita | meccanica/06-barriera#gradino
vedi: schroedinger | tunnel

Per una particella di massa m in un potenziale scalare reale, la corrente di probabilità in un punto della retta è $\frac{\hbar}{m}\text{Im}(\psi^*\psi')$, dove ψ è la funzione d’onda e l’apice indica la derivata rispetto alla posizione. Il verso positivo è quello delle coordinate crescenti. Per l’equazione di continuità, la probabilità di trovare la particella in un dato intervallo ha per derivata temporale la corrente all’estremo sinistro meno quella all’estremo destro. Nello studio di una barriera il rapporto fra la corrente trasmessa e quella incidente dà il coefficiente di trasmissione.

```figura nome=corrente momento=1
All’istante iniziale la densità di probabilità è maggiore a sinistra. La corrente è però nulla in ogni punto fra le pareti e in quell’istante la probabilità di trovare la particella in ciascuna metà della buca ha derivata temporale nulla.
```

## Stato stazionario e livelli di energia {#stato-stazionario}
rinvii: meccanica/04-schroedinger#stazionari | meccanica/07-buca#pareti | meccanica/07-buca#finita
vedi: schroedinger | quanto | modello-bohr

Per un’hamiltoniana indipendente dal tempo, uno stato di energia definita è stazionario. Il vettore che lo rappresenta è un autovettore dell’hamiltoniana e nell’evoluzione acquista soltanto una fase globale. Restano quindi costanti le probabilità degli esiti di qualunque misura fissata. Nel caso di una particella legata, le condizioni imposte alla funzione d’onda selezionano una successione discreta di energie ammesse, dette livelli. Se la particella passa a un livello inferiore emettendo un fotone, la frequenza della radiazione emessa è pari alla differenza fra le due energie divisa per la costante di Planck $h$.

```figura nome=pareti momento=1
Con pareti alte 2 elettronvolt, lo stato fondamentale ha energia pari a 0,229 elettronvolt. Ai bordi della buca la funzione d’onda ha ancora un valore diverso da zero e si prolunga nelle regioni esterne.
```

## Pacchetto d’onda {#pacchetto}
rinvii: meccanica/05-indeterminazione#libera | meccanica/02-onde#gruppo
vedi: velocita-gruppo | indeterminazione | coerente

Un pacchetto d’onda è una sovrapposizione di onde con quantità di moto diverse, le cui ampiezze e fasi concentrano la probabilità di trovare la particella in una regione dello spazio. Per una particella libera non relativistica il centro del pacchetto si sposta alla velocità media della particella. La dispersione delle velocità delle componenti provoca l’allargamento di un pacchetto gaussiano di minima indeterminazione. A parità di massa, quanto più il pacchetto è localizzato inizialmente, tanto maggiore è la dispersione delle velocità.

```figura nome=allargamento momento=3
I centri dei due pacchetti si muovono alla stessa velocità. Il pacchetto inizialmente più stretto si allarga più rapidamente dell’altro, ne raggiunge la larghezza all’istante 6 e la supera negli istanti successivi.
```

## Effetto tunnel {#tunnel}
rinvii: meccanica/06-barriera#barriera | meccanica/06-barriera#forma | meccanica/07-buca#doppia
vedi: corrente | stato-stazionario | superconduttori

Si ha effetto tunnel quando una particella attraversa una barriera di potenziale di spessore finito pur avendo energia inferiore all’altezza della barriera. Nella regione che sarebbe inaccessibile al moto classico, la funzione d’onda si raccorda ai due bordi con le soluzioni esterne. Per una barriera rettangolare sufficientemente spessa la probabilità di trasmissione decresce esponenzialmente con lo spessore. A parità di energia della particella, il decadimento è tanto più rapido quanto maggiori sono la massa della particella e l’altezza della barriera. Da questa dipendenza deriva la sensibilità del microscopio a effetto tunnel a piccole variazioni della distanza fra punta e campione.

```figura nome=urto momento=3
A 19 femtosecondi, le frange a sinistra della barriera sono dovute all’interferenza fra l’onda incidente e quella riflessa. A destra si distingue già il pacchetto trasmesso.
```

## Oscillatore armonico {#oscillatore}
rinvii: meccanica/08-oscillatore#operatori | meccanica/08-oscillatore#funzioni | meccanica/01-stato#oscillatore
vedi: coerente | quanto | superconduttori

Nell’oscillatore armonico la forza di richiamo è diretta verso la posizione di equilibrio e ha intensità proporzionale alla distanza da essa. Per un oscillatore quantistico di pulsazione ω, i livelli di energia sono dati da $E_n = \hbar\omega(n + \frac{1}{2})$, con n intero a partire da zero. L’energia dello stato fondamentale è quindi metà della distanza in energia fra due livelli consecutivi. Poiché questa distanza è la stessa per tutte le coppie di livelli adiacenti, un impulso risonante con la prima transizione lo è anche con le successive. La sola scelta della frequenza non permette dunque di isolare i due livelli più bassi per usarli come qubit.

```figura nome=livelli momento=3
I due nodi della funzione d’onda individuano il secondo stato eccitato. Confrontando i quattro stati si osserva che a ogni incremento di un quanto di energia il numero dei nodi aumenta di uno.
```

## Stato coerente {#coerente}
rinvii: meccanica/08-oscillatore#moto
vedi: oscillatore | pacchetto

Uno stato coerente dell’oscillatore armonico è un autovettore dell’operatore di distruzione. La densità di probabilità della posizione ha un profilo gaussiano il cui centro segue il moto dell’oscillatore classico, mentre la larghezza rimane pari a quella dello stato fondamentale. La misura del numero di quanti dà esiti distribuiti secondo una legge di Poisson. Roy Glauber introdusse il termine nel 1963 per descrivere, nel caso di un singolo modo del campo elettromagnetico, stati quantistici con proprietà prossime a quelle di un’onda classica.

```figura nome=coerente momento=1
I centri dei due pacchetti partono da fermi nella stessa posizione e compiono la stessa oscillazione. I profili si distinguono per la larghezza, che rimane costante per lo stato coerente e varia nel tempo per il pacchetto inizialmente più stretto.
```

## Teorema di Gleason {#gleason}
rinvii: meccanica/09-postulati#gleason
vedi: born | contestualita

Si assegni a ciascun proiettore una probabilità, indipendente dalla scelta degli altri proiettori che intervengono nella stessa misura. Si richiede che per ogni misura proiettiva completa le probabilità degli esiti abbiano somma uno. Nel 1957 Andrew Gleason dimostrò che, in uno spazio di Hilbert di dimensione finita almeno pari a tre, ogni assegnazione che soddisfi queste condizioni per tutte le misure proiettive si ottiene applicando la regola di Born a un unico operatore densità. Per un singolo qubit, in dimensione due, le stesse condizioni ammettono anche assegnazioni di altra forma.

```figura nome=terna momento=2
Dopo la rotazione il primo asse è quasi perpendicolare al vettore di stato. Il quadrato della proiezione su quell’asse vale circa 0,0025, che arrotondato ai centesimi dà lo zero indicato nella figura. Le probabilità degli altri due esiti sono circa 0,22 e 0,78.
```

## Effetto Zenone quantistico {#zenone}
rinvii: meccanica/09-postulati#zenone
vedi: misura | problema-misura | decoerenza

Si parla di effetto Zenone quantistico quando misure ripetute a brevi intervalli inibiscono la transizione da uno stato a un altro. In un sistema a due livelli sottoposto a un impulso risonante, la probabilità di passare dal livello iniziale all’altro cresce dapprima con il quadrato del tempo trascorso. Se si suddivide la durata dell’impulso in $n$ intervalli uguali e si misura il livello al termine di ciascuno, per un numero elevato di misure la probabilità di osservare almeno una volta l’altro livello decresce in proporzione a $1/n$. Nel 1990 Wayne Itano e collaboratori osservarono questa inibizione in un insieme di ioni di berillio.

```figura nome=zenone momento=2
Ogni curva indica la probabilità che tutte le misure eseguite fino a un dato istante abbiano dato zero. Con due misure, una a metà e una al termine dell’impulso, la probabilità di ottenere zero in entrambe è il 25%.
```

## Spin {#spin}
rinvii: meccanica/10-spin#due_valori | meccanica/10-spin#precessione | meccanica/10-spin#due_giri
vedi: pauli | bloch | rabi

Lo spin è il momento angolare intrinseco di una particella. Per un elettrone, un protone o un neutrone, la misura della componente dello spin lungo un asse qualsiasi dà uno dei due valori $\pm\hbar/2$. Gli operatori che rappresentano le tre componenti cartesiane si ottengono moltiplicando le matrici di Pauli per $\hbar/2$. In un campo magnetico uniforme e costante, i valori medi delle tre componenti definiscono un vettore che compie un moto di precessione attorno alla direzione del campo. Dopo una rotazione di un giro lo spinore cambia segno, mentre le probabilità di misura rimangono invariate.

```figura nome=precessione momento=1
Durante la precessione il vettore forma un angolo costante di 60° con il campo. Anche la probabilità di ottenere la componente positiva dello spin lungo la direzione del campo rimane costante e vale il 75%.
```

## Ampiezza di probabilità {#ampiezza}
rinvii: 1/01-cammini#regola | 1/02-qubit#ampiezze | 2/01-vettori#born
vedi: born | interferenza | fase

Nello sviluppo di uno stato puro in una base ortonormale, ciascun coefficiente complesso è l’ampiezza di probabilità dell’esito corrispondente. Il quadrato del suo modulo dà la probabilità di osservare quell’esito. Se più cammini conducono allo stesso esito e nessun grado di libertà consente di distinguerli, si sommano le loro ampiezze prima di calcolare il quadrato del modulo. Poiché il risultato dipende dalle fasi relative dei contributi, gli esperimenti di interferenza permettono di ricavare informazioni su queste fasi.

```figura nome=ampiezza momento=2
La rotazione di 120° cambia la fase dell’ampiezza e conserva la lunghezza della freccia. Il modulo resta quindi pari a 0,8 e il suo quadrato, che dà la probabilità dell’esito, vale 0,64.
```

## Interferenza {#interferenza}
rinvii: 1/01-cammini#interferometro | 1/01-cammini#regola | 5/01-fourier#frequenza
vedi: ampiezza | fenditure | decoerenza

Quando più cammini indistinguibili conducono allo stesso esito, le fasi relative delle ampiezze influiscono sulla probabilità di osservarlo. Per valutare l’interferenza si confronta questa probabilità con la somma delle probabilità dei cammini presi separatamente. L’interferenza è costruttiva se la probabilità supera tale somma e distruttiva se le è inferiore. In un interferometro a due cammini la cancellazione è completa per contributi di uguale modulo e fase opposta. Se ai due cammini corrispondono stati ortogonali dell’ambiente, l’interferenza scompare dalle statistiche alle uscite.

```figura nome=interferometro momento=2
In assenza di sfasamento, le due ampiezze che contribuiscono all’uscita 1 hanno segno opposto e si cancellano. Tutte le particelle raggiungono quindi l’uscita 0.
```

## Esperimento delle due fenditure {#fenditure}
rinvii: 1/01-cammini#storia | 1/01-cammini#classico
vedi: interferenza | decoerenza

Nell’esperimento delle due fenditure si registra sullo schermo la posizione di arrivo di ciascuna particella inviata verso una parete con due aperture. Se le fenditure sono illuminate in modo coerente, le ampiezze associate ai due cammini interferiscono e nella distribuzione degli arrivi si formano frange, anche quando si invia una particella alla volta. La distanza fra le frange dipende dalla lunghezza d’onda e dalla geometria dell’apparato. Le frange scompaiono se un rivelatore permette di distinguere con certezza la fenditura attraversata.

```figura nome=frange momento=4
Dopo 1.200 arrivi si distinguono sullo schermo fasce in cui i punti sono più fitti. Le loro posizioni corrispondono ai massimi della distribuzione di probabilità tracciata accanto allo schermo.
```

## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Un qubit è un sistema quantistico a due livelli. Scelti due stati ortogonali $\ket{0}$ e $\ket{1}$ come base di calcolo, ogni stato puro del qubit si scrive nella forma $\alpha\ket{0} + \beta\ket{1}$, dove le ampiezze complesse soddisfano la condizione $|\alpha|^2 + |\beta|^2 = 1$. Ogni misura nella base di calcolo restituisce un bit. Ripetendo la misura su molte copie dello stato si possono stimare i moduli delle ampiezze, mentre per determinarne la fase relativa, quando entrambe sono diverse da zero, occorrono misure anche in altre basi. Il termine qubit, nato in una conversazione fra Benjamin Schumacher e William Wootters, si diffuse con il lavoro di Schumacher del 1995 sulla codifica quantistica.

```figura nome=bit momento=3
Alle due componenti della freccia, di valore 3/5 e 4/5, corrispondono le probabilità di leggere 0 e 1. I quadrati delle componenti valgono rispettivamente 9/25 e 16/25, ossia il 36% e il 64%.
```

## Sovrapposizione {#sovrapposizione}
rinvii: 1/02-qubit#ampiezze | 1/02-qubit#classico | 4/01-oracoli#interrogazioni | algebra/02-spazi-basi#sovrapposizione
vedi: qubit | hadamard | misura

Uno stato puro è in sovrapposizione rispetto a una base se nel suo sviluppo in quella base compare più di un coefficiente diverso da zero. Lo stato $(\ket{0} + \ket{1})/\sqrt{2}$ e la miscela in parti uguali dei due stati della base di calcolo danno entrambi esiti equiprobabili in questa base. Se si applica una porta H prima della misura, la sovrapposizione si trasforma per interferenza in $\ket{0}$, mentre per la miscela le probabilità rimangono uguali. Rispetto alla base formata da $\ket{+}$ e $\ket{-}$ lo stato puro iniziale coincide con il primo vettore.

```circuito
// Confronta l’effetto di due porte H con e senza una misura intermedia.

// Il qubit q evolve senza misure intermedie.
qubit q;
// Sul qubit m si esegue una misura fra le due porte H.
qubit m;
// Il bit k registra l’esito intermedio.
bit k;
// La prima H prepara q nello stato |+⟩.
h q;
// La stessa porta prepara m nello stato |+⟩.
h m;
// La misura proietta m su uno dei due stati della base di calcolo.
k = measure m;
// La seconda H riporta q nello stato iniziale.
h q;
// Su m la seconda H rende equiprobabili gli esiti di una successiva lettura.
h m;
---
Il bit k conserva l’esito della misura intermedia di m. Se si leggono anche i due qubit alla fine del circuito, per q si ottiene sempre zero e per m si osservano due esiti equiprobabili.
```

## Sfera di Bloch {#bloch}
rinvii: 1/02-qubit#sfera | 2/04-misura#atteso | 1/04-ambiente#traccia
vedi: qubit | fase | misto

Sulla superficie della sfera di Bloch ogni punto rappresenta uno stato puro di un qubit. Vettori di stato che differiscono soltanto per una fase globale corrispondono allo stesso punto. I poli rappresentano $\ket{0}$ e $\ket{1}$. La quota rispetto al piano equatoriale determina le probabilità dei due esiti nella base di calcolo e, fuori dai poli, la longitudine dà la fase relativa delle ampiezze. Una trasformazione unitaria del qubit induce una rotazione della sfera. Gli stati misti corrispondono ai punti interni e lo stato massimamente misto al centro.

```figura nome=sfera momento=2
Per effetto della porta H il vettore di Bloch compie mezzo giro attorno a un asse obliquo. Il suo estremo passa dal polo nord all’equatore, dove la probabilità di ciascun esito nella base di calcolo è 1/2.
```

## Fase globale e fase relativa {#fase}
rinvii: 1/02-qubit#equatore | 1/02-qubit#sfera | 3/01-leggere#versi
vedi: ampiezza | interferenza | ritorno

Per cambiare la fase globale di uno stato si moltiplicano tutte le sue ampiezze per lo stesso numero complesso di modulo uno. Le probabilità degli esiti di qualunque misura restano invariate. La fase relativa di due ampiezze diverse da zero è la differenza fra i loro argomenti. Se si varia questa differenza mantenendo fissi i moduli, le probabilità nella base scelta si conservano, mentre quelle in un’altra base possono cambiare. Per un qubit si può osservare questa dipendenza facendo interferire le due componenti mediante una porta di Hadamard.

```figura nome=fasi momento=3
Le due frecce hanno la stessa lunghezza e versi opposti. Dopo la porta H l’ampiezza dell’esito 0 è proporzionale alla somma delle due ampiezze iniziali, che si annullano a vicenda.
```

## Misura {#misura}
rinvii: 1/02-qubit#ampiezze | 2/03-osservabili#successione | 2/01-vettori#born
vedi: born | osservabile | valore-atteso

Una misura quantistica produce un esito classico, la cui probabilità dipende dallo stato del sistema secondo la regola di Born. In una misura proiettiva ideale, una volta noto l’esito si ottiene lo stato successivo proiettando il vettore di stato iniziale sul sottospazio corrispondente e normalizzando la proiezione. Poiché il nuovo vettore appartiene a quel sottospazio, una ripetizione immediata della misura dà lo stesso esito. Nei circuiti si può scegliere la base di misura applicando ai qubit un’opportuna trasformazione unitaria prima della lettura nella base di calcolo.

```figura nome=lettura momento=2
Se la prima lettura dà 1, il qubit si trova nel secondo stato della base di calcolo. Se si ripete subito la lettura nella stessa base, si ottiene di nuovo 1 con certezza.
```

## Decoerenza {#decoerenza}
rinvii: 1/04-ambiente#registro | 1/04-ambiente#traccia | 1/04-ambiente#molte
vedi: interferenza | coerenza | correzione

La decoerenza è l’attenuazione dell’interferenza fra le componenti di una sovrapposizione dovuta all’interazione del sistema con l’ambiente. In un interferometro a due cammini, il passaggio della particella può lasciare l’ambiente in stati diversi a seconda del cammino. Se questi stati sono puri, il modulo del loro prodotto scalare dà la frazione del contrasto iniziale che si conserva. Per stati ortogonali il prodotto scalare si annulla e le frange scompaiono. In tal caso l’ambiente contiene informazioni sufficienti a distinguere i cammini con certezza, anche se nessuno le raccoglie.

```figura nome=ambiente momento=3
A ogni incontro il contrasto delle frange si riduce a tre quarti del valore precedente. Dopo il secondo incontro rimangono quindi nove sedicesimi del contrasto iniziale, circa il 56%.
```

## Tempi di coerenza {#coerenza}
rinvii: 1/03-realizzazione#requisiti | 1/04-ambiente#molte
vedi: decoerenza | profondita

Il tempo di rilassamento $T_1$ caratterizza il ritorno della popolazione del livello eccitato al valore di equilibrio. A temperatura sufficientemente bassa prevale la transizione da $\ket{1}$ a $\ket{0}$. Per seguire la perdita di coerenza fra i due livelli si misura il contrasto delle frange di interferenza, che decresce con un tempo caratteristico $T_2$. Se il decadimento è esponenziale, dopo un intervallo pari a $T_2$ il contrasto è circa il 37% di quello iniziale.

```figura nome=tempi momento=3
Nell’esempio il tempo di rilassamento è di 100 microsecondi. Dopo questo intervallo la probabilità di ritrovare il qubit nel livello eccitato è circa il 37%, mentre il contrasto delle frange si è ridotto al 19% del valore iniziale.
```

## Oscillazioni di Rabi {#rabi}
rinvii: 1/03-realizzazione#rabi | meccanica/10-spin#risonanza
vedi: qubit | bloch

In un qubit sottoposto a un campo risonante di ampiezza costante le popolazioni dei due livelli oscillano periodicamente. Se il qubit parte dal livello inferiore e si trascura la decoerenza, la probabilità di trovarlo nel livello superiore dopo un impulso di durata t è $P(1) = \sin^2(\Omega t/2)$, dove Ω è la pulsazione di Rabi. Il prodotto della pulsazione per la durata dell’impulso, detto area dell’impulso, dà l’angolo di rotazione sulla sfera di Bloch. La fase del campo determina la direzione dell’asse di rotazione nel piano equatoriale.

```figura nome=impulso momento=3
Un impulso di area π porta il qubit dal livello inferiore a quello superiore con probabilità uno. Se, a parità di ampiezza, si raddoppia la durata dell’impulso, l’area raggiunge 2π e il qubit ritorna al livello iniziale.
```

## Qubit superconduttore {#superconduttori}
rinvii: 1/03-realizzazione#superconduttori | meccanica/08-oscillatore#circuito
vedi: rabi | coerenza | ioni

In un circuito superconduttore si scelgono in genere come stati della base di calcolo del qubit i due stati di energia più bassa. Per effetto della non linearità di una giunzione Josephson, gli intervalli fra livelli consecutivi sono disuguali. Un impulso a microonde di frequenza e durata opportune permette quindi di indurre la transizione fra i primi due livelli limitando l’eccitazione dei successivi. Per ridurre le eccitazioni termiche si mantiene il circuito a una temperatura dell’ordine delle decine di millikelvin mediante un refrigeratore a diluizione.

```figura nome=criostato momento=6
Il processore è collegato allo stadio più freddo del refrigeratore. Alla temperatura indicata, circa 15 millikelvin, è poco probabile che un qubit da 5 gigahertz si ecciti per effetto dell’agitazione termica.
```

## Ioni intrappolati {#ioni}
rinvii: 1/03-realizzazione#altre | 1/03-realizzazione#requisiti
vedi: superconduttori | coerenza

In un calcolatore a ioni intrappolati si usano due livelli interni di ciascuno ione per rappresentare gli stati della base di calcolo di un qubit. Campi elettrici confinano gli ioni nel vuoto. Per effetto della repulsione elettrostatica, le oscillazioni degli ioni attorno alle posizioni di equilibrio sono accoppiate e danno luogo a modi di vibrazione collettivi. Nel 1995 Ignacio Cirac e Peter Zoller proposero di realizzare una porta a due qubit accoppiando gli stati interni di due ioni a uno stesso modo di vibrazione.

```figura nome=ioni momento=3
I due impulsi laser agiscono su ioni diversi della catena. Il modo di vibrazione a cui partecipano entrambi permette di accoppiare i loro stati interni.
```

## Ket e bra {#ket}
rinvii: 2/01-vettori#ket
vedi: prodotto-scalare | base

Nella notazione introdotta da Paul Dirac nel 1939, il ket $\ket{\psi}$ rappresenta un vettore dello spazio degli stati e il bra $\bra{\psi}$ il funzionale lineare che gli corrisponde mediante il prodotto scalare. In una base ortonormale il ket si scrive come una colonna, dalla quale si ricava il bra trasponendola e coniugandone i coefficienti. Il prodotto $\braket{\phi}{\psi}$ è uno scalare. Invertendo l’ordine dei fattori si ottiene l’operatore $\ket{\psi}\bra{\phi}$, la cui immagine, per due vettori diversi da zero, è la retta generata dal ket. Per un vettore di stato normalizzato vale $\braket{\psi}{\psi} = 1$.

```figura nome=braket momento=4
Al coefficiente 4i/5 del ket corrisponde nel bra il suo complesso coniugato −4i/5. Il loro prodotto vale 16/25 e, sommato al contributo 9/25 della prima componente, dà uno.
```

## Base {#base}
rinvii: 2/01-vettori#ket | 2/01-vettori#base | algebra/02-spazi-basi#cambio
vedi: ket | misura | hadamard

Una famiglia di vettori costituisce una base se ogni vettore dello spazio si può esprimere in modo unico come combinazione lineare finita degli elementi della famiglia. Quando questi hanno norma uno e sono a due a due ortogonali, la base è ortonormale e definisce una misura proiettiva. Per un qubit, la base di calcolo è formata da $\ket{0}$ e $\ket{1}$, quella di Hadamard da $\ket{+}$ e $\ket{-}$. Per ogni stato di una base, la misura nell’altra dà esiti equiprobabili.

```figura nome=basi momento=2
Cambiando base restano invariati lo stato e la lunghezza del vettore che lo rappresenta. Nella base di Hadamard i quadrati dei moduli delle componenti danno per i due esiti probabilità del 98% e del 2%.
```

## Regola di Born {#born}
rinvii: 2/01-vettori#born | 1/01-cammini#storia | algebra/03-proiezioni#misura
vedi: ampiezza | misura

Nel 1926, in una nota aggiunta alle bozze del suo lavoro sulla diffusione di particelle, Max Born precisò che la probabilità è proporzionale al quadrato del modulo dell’ampiezza. Per uno stato normalizzato e una misura nella base ortonormale formata dai vettori $\ket{e_k}$, la probabilità dell’esito $k$ è $|\braket{e_k}{\psi}|^2$. Sommando su tutti i vettori della base si ottiene il quadrato della norma dello stato, pari a uno. Se più vettori della base corrispondono allo stesso esito, la probabilità di quell’esito è la somma dei rispettivi contributi.

```figura nome=quadrati momento=2
Le proiezioni del vettore di stato sui due assi hanno uguale lunghezza. I quadrati costruiti su di esse hanno quindi la stessa area, pari a 0,5, che rappresenta la probabilità di ciascun esito.
```

## Prodotto scalare e distinguibilità {#prodotto-scalare}
rinvii: 2/01-vettori#ket | 2/01-vettori#distinguibilita | algebra/03-proiezioni#prodotto
vedi: ket | clonazione | bb84

Siano φ e ψ due vettori di stato normalizzati. Se si prepara il sistema nello stato ψ e si misura il proiettore su φ, la probabilità di ottenere uno è il quadrato del modulo del prodotto scalare $\braket{\phi}{\psi}$. Se il prodotto scalare è nullo, i due vettori sono ortogonali e una misura in una base che li contenga entrambi permette di distinguerli con certezza. Se il modulo vale uno, i vettori rappresentano lo stesso stato fisico. Per valori intermedi, se entrambe le preparazioni sono possibili, ogni misura che debba identificarne una a partire da una sola copia comporta una probabilità di errore.

```figura nome=distinguere momento=2
I vettori dei due stati formano un angolo di 45°. Se i due stati sono preparati con uguale probabilità, la misura ottimale permette di identificarli correttamente in circa l’85% delle prove.
```

## Operatore unitario {#unitario}
rinvii: 2/02-porte#unitarieta | 2/02-porte#linearita | 2/02-porte#comporre | algebra/08-esponenziale#unitarie
vedi: hadamard | circuito | reversibile

In dimensione finita un operatore lineare $U$ è unitario se $U^\dagger U = I$, dove $U^\dagger$ indica l’operatore aggiunto. In una base ortonormale la matrice dell’aggiunto si ottiene trasponendo la matrice dell’operatore e coniugandone gli elementi. Per un operatore unitario l’aggiunto coincide con l’inverso. Poiché l’operatore conserva i prodotti scalari, le immagini dei vettori di una base ortonormale costituiscono a loro volta una base ortonormale e formano le colonne della sua matrice. Le porte ideali di un circuito quantistico agiscono sul registro mediante operatori unitari.

```figura nome=prodotto momento=3
Applicando la matrice di Hadamard al vettore raffigurato, i due contributi della prima riga si sommano e quelli della seconda si cancellano. Le ampiezze risultanti sono rispettivamente 1 e 0.
```

## Porta di Hadamard {#hadamard}
rinvii: 2/02-porte#linearita | 1/02-qubit#equatore | 4/02-bernstein#circuito
vedi: base | unitario | qft

La porta di Hadamard, indicata con H, trasforma $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$. Poiché H coincide con la propria inversa, la stessa porta permette di passare dalla base di calcolo a quella di Hadamard e di compiere il passaggio inverso. Applicando H a ciascun qubit di un registro preparato in $\ket{0 \ldots 0}$ si ottiene una sovrapposizione di tutte le stringhe della base di calcolo con ampiezze uguali. Se fra due applicazioni di H si modificano le fasi relative, l’interferenza può cambiare la distribuzione degli esiti di misura.

```circuito
// La sequenza HZH equivale alla porta X.

// Il qubit q è inizialmente in |0⟩.
qubit q;
// H rende uguali le due ampiezze.
h q;
// Z cambia il segno della seconda ampiezza.
z q;
// Dopo H i contributi all’esito zero si cancellano.
h q;
---
La prima H prepara due ampiezze uguali e Z cambia il segno della seconda. Con l’ultima H i contributi all’esito 0 si cancellano e si legge 1 con certezza, in accordo con l’identità HZH = X.
```

## Matrici di Pauli {#pauli}
rinvii: 2/03-osservabili#hermitiani | 7/05-codici#errori
vedi: osservabile | stabilizzatore | sindrome

Le matrici di Pauli X, Y e Z sono hermitiane e unitarie e, insieme all’identità, formano una base dello spazio degli operatori su un qubit. Nella base di calcolo X scambia $\ket{0}$ e $\ket{1}$, mentre Z cambia il segno di $\ket{1}$. Moltiplicando il prodotto XZ per l’unità immaginaria si ottiene Y. Due matrici di Pauli distinte anticommutano. Considerate come osservabili, le tre matrici hanno autovalori $\pm 1$. Ciascuna agisce come una porta che sulla sfera di Bloch induce una rotazione di mezzo giro attorno all’asse corrispondente.

```circuito
// Confronta l’azione delle tre porte di Pauli sullo stesso stato iniziale.

// I tre qubit partono nello stato |0⟩.
qubit[3] q;
// La porta H prepara ciascun qubit nello stato |+⟩.
h q;
// La porta X scambia due ampiezze uguali.
x q[2];
// La porta Y produce lo stato |−⟩ moltiplicato per −i.
y q[1];
// La porta Z produce lo stato |−⟩.
z q[0];
---
I tre qubit sono preparati nello stesso stato, che la porta X lascia invariato. Applicando Y al secondo e Z al terzo si ottengono due vettori che differiscono per una fase globale e rappresentano quindi lo stesso stato fisico.
```

## Autovettore e autovalore {#autovettore}
rinvii: 2/03-osservabili#autovalori | 5/01-fourier#frequenza | algebra/07-autovalori#hermitiane
vedi: osservabile | stima-fase

Un vettore diverso da zero è un autovettore di un operatore lineare se l’operatore lo trasforma in un suo multiplo. Il fattore di proporzionalità si chiama autovalore. Nella scrittura $A\ket{a} = a\ket{a}$ la lettera a indica l’autovalore e, all’interno del ket, identifica il corrispondente autovettore. Se l’operatore rappresenta un’osservabile e si prepara il sistema in un suo autostato, la misura restituisce con certezza l’autovalore associato. Per un operatore unitario, poiché la norma di ogni vettore si conserva, tutti gli autovalori hanno modulo uno.

```figura nome=autovettori momento=3
La porta X scambia le coordinate del vettore. Sulla bisettrice a 45° le due coordinate coincidono, perciò X lascia invariato il vettore e l’autovalore corrispondente è +1.
```

## Osservabile {#osservabile}
rinvii: 2/03-osservabili#hermitiani | 2/03-osservabili#successione
vedi: autovettore | valore-atteso | indeterminazione

Un’osservabile è una grandezza fisica misurabile. In dimensione finita la si rappresenta con un operatore hermitiano, i cui autovalori reali sono i possibili esiti della misura. A ogni autovalore corrisponde un autospazio, che può avere dimensione maggiore di uno. Dopo una misura proiettiva ideale, il vettore di stato appartiene all’autospazio associato all’esito osservato. Per un qubit, la lettura nella base di calcolo equivale a misurare Z e a registrare il bit 0 per l’autovalore $+1$ e il bit 1 per $-1$.

```figura nome=magneti momento=3
Il primo magnete permette di selezionare un fascio con componente dello spin definita lungo z. Quando il fascio attraversa il secondo magnete, orientato lungo x, si divide in due parti di uguale intensità.
```

## Osservabili compatibili e indeterminazione {#indeterminazione}
rinvii: 2/03-osservabili#compatibili | 2/04-misura#indeterminazione | fisica/07-indeterminazione#significati | meccanica/05-indeterminazione#robertson
vedi: osservabile | stabilizzatore

In dimensione finita due osservabili sono compatibili se ammettono una base comune di autovettori, condizione equivalente alla commutazione dei rispettivi operatori. Misurando le due osservabili su copie dello stesso stato si ottengono due distribuzioni di esiti le cui deviazioni standard soddisfano la relazione $\Delta A\,\Delta B \geq |\langle AB - BA \rangle|/2$. Il secondo membro dipende dallo stato e può annullarsi anche per osservabili incompatibili. Su un qubit le matrici X e Z anticommutano. Su due qubit, invece, i prodotti $X \otimes X$ e $Z \otimes Z$ commutano perché invertendone l’ordine si introduce un cambiamento di segno su ciascun qubit e i due segni si compensano.

```circuito
// Confronta le sequenze X seguita da Z e Z seguita da X.

// Il qubit a parte da zero.
qubit a;
// Anche b parte da zero.
qubit b;
// X porta a nel secondo stato della base.
x a;
// Su b la porta Z lascia invariato lo stato iniziale.
z b;
// Z cambia il segno dell’unica ampiezza non nulla di a.
z a;
// X porta b nello stesso stato fisico di a.
x b;
---
Applicando X e Z nei due ordini possibili si ottengono vettori di segno opposto. Poiché i due vettori differiscono soltanto per una fase globale, si legge 1 in entrambi i casi.
```

## Valore atteso {#valore-atteso}
rinvii: 2/04-misura#atteso | 2/04-misura#precisione
vedi: osservabile | amplificazione

Il valore atteso di un’osservabile è la media dei suoi autovalori ponderata con le rispettive probabilità. Per uno stato puro normalizzato si calcola mediante la relazione $\langle A \rangle = \bra{\psi}A\ket{\psi}$. Anche quando il valore atteso non coincide con alcun esito possibile, si può stimarlo mediante la media dei risultati ottenuti su copie preparate indipendentemente nello stesso stato. Poiché la deviazione standard di questa media è inversamente proporzionale alla radice quadrata del numero di prove, per ridurla di un fattore dieci occorre moltiplicare per cento il numero delle misure.

```figura nome=medie momento=3
Dopo 100 misure la media osservata vale −0,52. Portando il numero delle misure a 10.000, la deviazione standard della media scende da 0,096 a 0,0096.
```

## Prodotto tensoriale {#tensore}
rinvii: 2/05-tensore#prodotto | 2/05-tensore#criterio | algebra/09-tensori#costruzione
vedi: entanglement | circuito

Lo spazio degli stati di un sistema composto è il prodotto tensoriale degli spazi dei sottosistemi. Se due qubit sono preparati indipendentemente in stati puri di ampiezze $(a_0, a_1)$ e $(b_0, b_1)$, le quattro ampiezze dello stato congiunto nella base di calcolo sono i prodotti $a_i b_j$. Per un registro di $n$ qubit, i prodotti tensoriali dei vettori delle singole basi formano una base dello spazio degli stati, di dimensione $2^n$. Combinando linearmente questi vettori si ottengono anche stati che non si possono esprimere come prodotto di stati dei singoli qubit.

```figura nome=tensore momento=2
Le colonne della tabella coincidono perché le due ampiezze del secondo qubit sono uguali. In entrambe le colonne si leggono i valori 0,42 e 0,57, arrotondati ai centesimi.
```

## Entanglement {#entanglement}
rinvii: 2/05-tensore#criterio | 2/05-tensore#correlazione | 3/01-leggere#coppia
vedi: tensore | stati-di-bell | disuguaglianza

Due sistemi in uno stato puro presentano entanglement se il loro vettore di stato non si può scrivere come prodotto tensoriale di due vettori, uno per ciascun sistema. In tal caso ciascun sistema, considerato separatamente, si trova in uno stato misto. Se lo stato complessivo è misto, si ha entanglement quando nessuna miscela statistica di stati prodotto lo rappresenta. Le correlazioni fra le misure sui due sistemi possono violare una disuguaglianza di Bell, pur senza consentire la trasmissione di segnali fra i due osservatori. Nel 1935 Erwin Schrödinger introdusse il termine tedesco *Verschränkung*, che tradusse in inglese con *entanglement*.

```figura nome=coppia momento=3
La CNOT lascia invariata l’ampiezza di 00 e trasferisce a 11 quella di 10. Nello stato di Bell che ne risulta, le misure nella base di calcolo danno con uguale probabilità 00 o 11. I due bit coincidono dunque in ogni prova.
```

## Disuguaglianza di Bell {#disuguaglianza}
rinvii: 2/05-tensore#bell | 2/05-tensore#classico
vedi: entanglement | stati-di-bell

Una disuguaglianza di Bell limita le correlazioni fra gli esiti delle misure di due osservatori, nell’ipotesi che il modello sia locale e che le variabili condivise siano statisticamente indipendenti dalle scelte di misura. Nella versione di Clauser, Horne, Shimony e Holt ciascun osservatore sceglie fra due misure con esiti +1 e −1. Alle quattro coppie di misure corrispondono quattro correlazioni. Sommando tre correlazioni e sottraendo la quarta si ottiene un valore compreso fra −2 e 2. Per una coppia di Bell, scegliendo opportunamente gli assi di misura, la teoria quantistica prevede $2\sqrt{2}$.

```figura nome=disuguaglianza momento=2
La quarta correlazione è negativa e compare nella somma con segno meno. I quattro contributi valgono quindi circa 0,707 ciascuno e la somma, pari a circa 2,83, supera il limite locale di 2.
```

## Stato misto ed entropia di von Neumann {#misto}
rinvii: 7/02-superdensa#entropia | 1/04-ambiente#traccia | 2/05-tensore#criterio | algebra/10-densita#incerte | algebra/10-densita#entropia
vedi: bloch | entropia | entanglement

Uno stato è misto se il suo operatore densità ha più di un autovalore non nullo. Se si sceglie a caso fra più preparazioni pure distinte, chi ignora quale sia stata eseguita descrive il sistema con uno stato misto. Anche il singolo qubit di una coppia di Bell si trova in uno stato misto. Per calcolare l’entropia di von Neumann si applica agli autovalori dell’operatore densità la formula dell’entropia di Shannon. La coppia di Bell nel suo insieme è in uno stato puro e ha entropia nulla, mentre ciascun qubit preso separatamente ha entropia pari a un bit.

```figura nome=misto momento=2
Se il vettore di Bloch ha lunghezza 0,6, gli autovalori dell’operatore densità sono 0,8 e 0,2. Con questi due valori si ottiene per il qubit un’entropia di circa 0,72 bit.
```

## Circuito quantistico {#circuito}
rinvii: 3/01-leggere#lettura | 3/01-leggere#coppia
vedi: unitario | universale | circuito-booleano

Un circuito quantistico specifica quali operazioni eseguire su un registro di qubit e in quale ordine. Nel diagramma ogni linea orizzontale rappresenta un qubit e le porte si leggono da sinistra a destra. Nel prodotto delle matrici che rappresentano le porte unitarie, la matrice della prima porta compare all’estrema destra perché agisce per prima sul vettore di stato. Il circuito può comprendere anche misure, i cui esiti, registrati in bit classici, possono determinare la scelta delle operazioni successive.

```circuito
// Misura nella base di calcolo una coppia di Bell.

// Si preparano due qubit nello stato 00.
qubit[2] q;
// Il registro classico c raccoglie i due esiti.
bit[2] c;
// H assegna ampiezze uguali a 00 e 10.
h q[1];
// La CNOT trasferisce a 11 l’ampiezza di 10.
cx q[1], q[0];
// Le due cifre di c coincidono in ogni prova.
c = measure q;
---
La porta H seguita dalla CNOT prepara una coppia di Bell. Misurando i due qubit si ottiene nel registro classico, con uguale probabilità, la stringa 00 oppure la stringa 11.
```

## Porta CNOT {#cnot}
rinvii: 3/01-leggere#coppia | 3/01-leggere#versi | 1/04-ambiente#registro
vedi: toffoli | entanglement | ritorno

Nella base di calcolo la porta CNOT lascia invariato il bit di controllo e ne somma il valore modulo due a quello del bersaglio. Per linearità, su una sovrapposizione si applica questa regola a ciascun termine. Se il controllo ha due ampiezze diverse da zero e il bersaglio parte da zero, la CNOT produce uno stato entangled. Se il bersaglio è preparato in un autostato di X, i due qubit rimangono separabili. Applicando H a entrambi i qubit prima e dopo la CNOT si ottiene l’azione di una CNOT con i ruoli di controllo e bersaglio scambiati.

```circuito
// Le quattro porte H invertono i ruoli dei qubit nella CNOT.

// Il qubit a è il controllo della porta centrale.
qubit a;
// Il qubit b è il bersaglio della porta centrale.
qubit b;
// La prima H cambia la base di a.
h a;
// La seconda H cambia la base di b.
h b;
// La CNOT centrale agisce da a verso b.
cx a, b;
// Si ritorna alla base di calcolo su a.
h a;
// Con l’ultima H il circuito equivale a una CNOT da b verso a.
h b;
---
L’ingresso 00 rimane invariato con entrambe le scelte del controllo. Per distinguere i due casi si inserisca una X su b subito dopo le dichiarazioni. L’ingresso 01 diventa 11, come per una CNOT con controllo b e bersaglio a.
```

## Porta di Toffoli {#toffoli}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#ausiliari
vedi: reversibile | cnot | ausiliario

La porta di Toffoli inverte il bit bersaglio quando entrambi i bit di controllo valgono uno. Nella base di calcolo la sua azione si scrive $(a, b, c) \mapsto (a, b, c \oplus ab)$, dove il prodotto dei primi due bit ne rappresenta la congiunzione e il simbolo ⊕ indica la somma modulo due. A seconda che il bersaglio parta da zero o da uno, vi si ottiene rispettivamente la funzione AND o la funzione NAND dei controlli. Poiché i controlli restano invariati, una seconda applicazione della stessa porta ripristina i tre valori iniziali.

```circuito
// Calcola la congiunzione dei due bit di controllo.

// Il primo controllo è a.
qubit a;
// Il secondo controllo è b.
qubit b;
// Il bersaglio r parte da zero.
qubit r;
// Con X si imposta il primo controllo a uno.
x a;
// X pone anche b a uno.
x b;
// Con entrambi i controlli a uno, la Toffoli inverte r.
ccx a, b, r;
---
Le due porte X preparano entrambi i controlli a 1. La Toffoli inverte quindi il bersaglio da 0 a 1 e la lettura restituisce 111.
```

## Porte di fase S, T e P {#porta-di-fase}
rinvii: 1/02-qubit#equatore | 3/01-leggere#universalita | 5/01-fourier#quantistica
vedi: fase | universale | qft

Una porta di fase moltiplica l’ampiezza di $\ket{1}$ per un numero complesso di modulo uno e lascia invariata l’ampiezza di $\ket{0}$. L’argomento del fattore è $\pi$ per Z, $\pi/2$ per S e $\pi/4$ per T. Per la porta P si specifica l’angolo desiderato, che determina l’ampiezza della rotazione attorno all’asse verticale della sfera di Bloch. Poiché nella composizione gli angoli si sommano, due applicazioni di T equivalgono a S e quattro a Z.

```circuito
// Confronta gli sfasamenti prodotti da due S e da due T.

// Si prepara un registro di due qubit.
qubit[2] q;
// H rende uguali le ampiezze di ciascun qubit.
h q;
// La prima S introduce uno sfasamento di 90°.
s q[1];
// La seconda S porta lo sfasamento a 180°.
s q[1];
// Sul secondo qubit la prima T introduce uno sfasamento di 45°.
t q[0];
// La seconda T porta lo sfasamento a 90°.
t q[0];
---
Le due S sul primo qubit producono lo stesso sfasamento di una Z, pari a 180°. Sul secondo qubit la coppia di T equivale a una S e introduce uno sfasamento di 90°.
```

## Insieme universale di porte {#universale}
rinvii: 3/01-leggere#universalita | 0/03-circuiti#porte
vedi: porta-di-fase | cnot | gottesman-knill

Un insieme di porte è universale se, componendo porte dell’insieme, si può approssimare con precisione arbitraria ogni trasformazione unitaria su un registro di qubit, a meno di una fase globale. Disponendo della CNOT e di tutte le porte a un qubit si può ottenere una decomposizione esatta. Con l’insieme finito formato da H, T e CNOT, il teorema di Solovay–Kitaev permette di stimare il costo dell’approssimazione. A dimensione fissata, il numero di porte necessarie cresce al più come una potenza del logaritmo dell’inverso dell’errore ammesso.

```circuito
// Combina H, T e CNOT in un circuito a due qubit.

// Lo stato iniziale del registro è 00.
qubit[2] q;
// H prepara una sovrapposizione di 00 e 10.
h q[1];
// La porta T sfasa di 45° il termine 10.
t q[1];
// La CNOT trasforma 10 in 11.
cx q[1], q[0];
// La seconda T aggiunge 45° alla fase del termine 11.
t q[0];
// La CNOT ripristina 10 con uno sfasamento totale di 90° rispetto a 00.
cx q[1], q[0];
// Dopo H i termini 00 e 10 hanno la stessa probabilità.
h q[1];
---
La seconda CNOT ripristina lo zero sul secondo qubit, mentre sul primo si sommano due sfasamenti di 45°. Applicando infine H al primo qubit, si ottengono 00 e 10 con uguale probabilità.
```

## Dimensione e profondità {#profondita}
rinvii: 3/01-leggere#universalita
vedi: circuito | coerenza

La dimensione di un circuito è il numero complessivo delle sue porte. Per definirne la profondità si assegna a ciascuna porta la durata di un passo e si ammette l’esecuzione simultanea di porte che agiscono su insiemi disgiunti di qubit. La profondità è il minimo numero di passi in cui si può eseguire il circuito rispettando le dipendenze fra le operazioni. Per stimare il tempo di esecuzione su un dispositivo occorre conoscere anche la durata delle singole porte e le connessioni disponibili fra i qubit.

```circuito
// Prepara una sovrapposizione di 0000 e 1111 in tre passi.

// I quattro qubit partono da zero.
qubit[4] q;
// Al primo passo H agisce sul qubit 1.
h q[1];
// Al secondo passo la CNOT correla i qubit 1 e 2.
cx q[1], q[2];
// Al terzo passo il qubit 2 controlla l’inversione del qubit 3.
cx q[2], q[3];
// Nello stesso passo il qubit 1 controlla l’inversione del qubit 0.
cx q[1], q[0];
---
La porta H e la prima CNOT hanno un qubit in comune e richiedono due passi successivi. Le ultime due CNOT agiscono su coppie disgiunte e occupano insieme il terzo passo. Il circuito ha quindi dimensione quattro e profondità tre.
```

## Ritorno di fase {#ritorno}
rinvii: 3/01-leggere#versi | 3/03-deutsch#deutsch | 6/01-quattro#operazioni
vedi: fase | oracolo | deutsch-jozsa

Se il bersaglio di una porta controllata è un autovettore dell’operazione applicata, il suo stato rimane invariato e l’autovalore moltiplica l’ampiezza del termine in cui il controllo vale uno. Se il controllo è in sovrapposizione, l’argomento dell’autovalore si aggiunge quindi alla fase relativa delle sue due ampiezze. Per esempio, lo stato $\ket{-}$ è un autovettore di X con autovalore $-1$. Con il bersaglio in questo stato, l’oracolo di una funzione booleana cambia il segno delle ampiezze associate agli ingressi per cui la funzione vale uno.

```figura nome=deutsch momento=2
Poiché la funzione vale 1 per entrambi gli ingressi, le due ampiezze cambiano segno insieme. Dopo H l’ampiezza dell’esito 0 vale −1 e il suo modulo al quadrato vale uno. Si riconosce quindi con certezza la funzione costante.
```

## Qubit ausiliario {#ausiliario}
rinvii: 3/02-reversibile#ausiliari | 3/02-reversibile#pulire
vedi: reversibile | decoerenza | oracolo

Un qubit ausiliario, spesso preparato nello stato $\ket{0}$, serve a conservare un risultato intermedio. Se alla fine del calcolo il suo stato permette di distinguere gli ingressi di una sovrapposizione, l’interferenza fra i termini corrispondenti può ridursi. Per ripristinare gli ausiliari, il procedimento di Bennett prevede che si sommi il valore della funzione, bit per bit modulo due, a un registro separato inizialmente a zero. Si ripercorre quindi il calcolo a ritroso applicando l’inversa di ogni porta, senza agire sul registro che conserva il risultato.

```figura nome=pulizia momento=4
L’operazione XOR scrive il risultato in un registro separato. Il blocco inverso riporta gli ausiliari a zero e lascia invariati sia l’ingresso sia il risultato.
```

## Algoritmo di Deutsch–Jozsa {#deutsch-jozsa}
rinvii: 3/03-deutsch#jozsa | 3/03-deutsch#deutsch | 3/03-deutsch#confronto
vedi: ritorno | oracolo | bernstein-vazirani

Data una funzione booleana di $n$ bit che si sa essere costante oppure bilanciata, l’algoritmo di Deutsch–Jozsa distingue i due casi con una sola interrogazione dell’oracolo. Nel caso bilanciato la funzione vale uno per metà degli ingressi e zero per l’altra metà. Dopo le porte di Hadamard finali, l’ampiezza della stringa di soli zeri è la media dei segni associati ai valori della funzione. Il suo modulo vale uno nel caso costante e zero in quello bilanciato. Per decidere con certezza, un algoritmo classico deterministico richiede nel caso peggiore $2^{n-1} + 1$ valutazioni. David Deutsch formulò il problema per un bit nel 1985 e con Richard Jozsa lo estese a più bit nel 1992.

```circuito
// Applica l’algoritmo di Deutsch–Jozsa alla funzione XOR di due bit.

// I due qubit di a rappresentano l’ingresso della funzione.
qubit[2] a;
// Il qubit b è il bersaglio dell’oracolo.
qubit b;
// Il registro c conserva la lettura finale di a.
bit[2] c;
// X prepara il bersaglio a uno.
x b;
// Le due H assegnano ampiezze uguali ai quattro ingressi.
h a;
// La porta H prepara b nello stato |−⟩ per il ritorno di fase.
h b;
// La prima CNOT cambia segno ai termini 10 e 11.
cx a[1], b;
// La seconda cambia segno a 01 e ripristina il segno di 11.
cx a[0], b;
// Dopo le due H i contributi si sommano soltanto per 11.
h a;
// La lettura restituisce 11 e identifica la funzione come bilanciata.
c = measure a;
---
Per la funzione XOR di due bit l’oracolo cambia il segno delle ampiezze di 01 e 10. Dopo le due H finali si legge sempre 11. Per riconoscere che la funzione è bilanciata basta che l’esito sia diverso da 00.
```

## Oracolo e interrogazioni {#oracolo}
rinvii: 4/01-oracoli#interrogazioni | 4/01-oracoli#relativizzazione | 3/02-reversibile#forma
vedi: ritorno | vantaggio | limite

Un oracolo permette di valutare una funzione senza conoscerne la realizzazione interna. Nel modello quantistico si può rappresentare l’interrogazione mediante l’operatore unitario $U_f\ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$, che conserva l’ingresso e somma il valore della funzione al contenuto del secondo registro, bit per bit modulo due. Fissati il modello di calcolo e la probabilità di errore ammessa per ciascun ingresso, la complessità in interrogazioni è il minimo numero di chiamate sufficiente a risolvere il problema nel caso peggiore.

```figura nome=oracolo momento=4
Con il secondo registro inizialmente a zero, l’oracolo vi scrive 1 soltanto nel termine della sovrapposizione che ha 11 come ingresso.
```

## Classe BQP {#bqp}
rinvii: 4/01-oracoli#calcolabilita | 4/01-oracoli#fisica | 8/04-conclusione#vantaggi
vedi: bpp | p-np | vantaggio

La classe BQP comprende i problemi di decisione per i quali esiste un algoritmo quantistico che, su ogni ingresso, dà la risposta corretta con probabilità almeno pari a due terzi in tempo polinomiale nella lunghezza dell’ingresso. La scelta della soglia è convenzionale, poiché ripetendo il calcolo in prove indipendenti e decidendo a maggioranza si può ridurre la probabilità di errore. BQP contiene BPP perché il calcolo quantistico può simulare quello probabilistico classico. L’inclusione in PSPACE segue dalla possibilità di simulare il calcolo quantistico in spazio polinomiale.

```figura nome=quantistiche momento=4
Le regioni delimitate indicano che P è contenuta in BPP, BPP in BQP e BQP in PSPACE. Per ciascuna inclusione resta aperta la possibilità che le due classi coincidano.
```

## Algoritmo di Bernstein–Vazirani {#bernstein-vazirani}
rinvii: 4/02-bernstein#circuito | 4/02-bernstein#problema | 4/02-bernstein#caso
vedi: oracolo | hadamard | simon

Nel problema di Bernstein–Vazirani si cerca una stringa $s$ di $n$ bit interrogando un oracolo che calcola la funzione $f(x) = s \cdot x$, dove il prodotto scalare si esegue modulo due. Per determinare la stringa con certezza, un algoritmo classico richiede $n$ interrogazioni, una per ciascun bit se si scelgono come ingressi i vettori della base canonica. Nell’algoritmo quantistico una sola interrogazione cambia il segno delle ampiezze associate agli ingressi il cui prodotto scalare con $s$ vale uno. Le porte di Hadamard finali concentrano tutta la probabilità sull’esito $s$.

```figura nome=segni momento=2
Per la stringa 101 cambiano segno le ampiezze di 001, 011, 100 e 110, ossia degli ingressi in cui la prima e l’ultima cifra sono diverse.
```

## Algoritmo di Simon {#simon}
rinvii: 4/03-simon#circuito | 4/03-simon#limite | 4/03-simon#significato
vedi: equazioni-binarie | sottogruppo | shor

Nel problema di Simon una stringa non nulla $s$ determina le coppie di ingressi ai quali una funzione assegna lo stesso valore. Per ogni ingresso $x$, l’unico altro ingresso con lo stesso valore è $x \oplus s$, dove la somma si esegue bit per bit modulo due. Ogni esecuzione del circuito quantistico restituisce una stringa ortogonale a $s$ rispetto al prodotto scalare binario. Per ricavare la stringa cercata con probabilità di errore al più pari a un terzo basta un numero di interrogazioni proporzionale alla lunghezza $n$ degli ingressi. Per un algoritmo classico probabilistico il costo nel caso peggiore è dell’ordine di $2^{n/2}$.

```figura nome=collisioni momento=4
Alla terza interrogazione il procedimento classico ha ottenuto tre valori distinti. Si possono già escludere le stringhe che assocerebbero fra loro due degli ingressi esaminati.
```

## Equazioni binarie {#equazioni-binarie}
rinvii: 4/03-simon#equazioni | algebra/12-bit#eliminazione
vedi: simon | lwe

In un sistema di equazioni lineari sul campo binario i coefficienti e le incognite assumono i valori zero e uno, con somme e prodotti modulo due. Nell’algoritmo di Simon ogni lettura fornisce un’equazione $s \cdot y = 0$. Se è indipendente dalle precedenti, il numero delle soluzioni si dimezza, contando anche la stringa nulla. Per stringhe di lunghezza n, con $n - 1$ equazioni indipendenti restano due soluzioni, delle quali una sola è diversa da zero. L’eliminazione di Gauss permette di determinarla in tempo polinomiale.

```figura nome=candidati momento=2
La lettura 010 impone che la cifra centrale sia zero. Delle sette stringhe non nulle rimangono ammissibili 001, 100 e 101.
```

## Problema del sottogruppo nascosto {#sottogruppo}
rinvii: 4/03-simon#significato | 5/02-periodo#classico
vedi: simon | periodo | reticolo

Una funzione definita su un gruppo è costante su ciascuna classe laterale di un sottogruppo e assume valori distinti su classi diverse. Il problema del sottogruppo nascosto consiste nel determinare il sottogruppo interrogando la funzione. Nel problema di Simon il gruppo è formato dalle stringhe di una data lunghezza con l’operazione di somma bit per bit modulo due. Il sottogruppo contiene la stringa nulla e la stringa cercata, per cui ogni classe laterale comprende due ingressi.

```circuito
// Esegue il circuito di Simon per la stringa 11.

// Il registro a contiene i due bit di ingresso.
qubit[2] a;
// Il qubit b riceve il valore della funzione.
qubit b;
// Il registro classico c raccoglie la misura di a.
bit[2] c;
// Le porte H preparano i quattro ingressi con ampiezze uguali.
h a;
// La prima CNOT somma a b la cifra di sinistra.
cx a[1], b;
// La seconda somma la cifra di destra e completa il calcolo della parità.
cx a[0], b;
// Le due H fanno interferire i termini con lo stesso valore di b.
h a;
// Le stringhe 00 e 11 hanno entrambe probabilità 1/2.
c = measure a;
---
La funzione XOR vale zero su 00 e 11, uno su 01 e 10. La misura del registro di ingresso dopo le ultime due H restituisce 00 oppure 11 con uguale probabilità.
```

## Vantaggio quantistico {#vantaggio}
rinvii: 8/04-conclusione#vantaggi | 8/04-conclusione#esperimento | 4/01-oracoli#relativizzazione
vedi: bqp | oracolo | limite

Un algoritmo quantistico offre un vantaggio rispetto a un procedimento classico se, a parità di compito e di probabilità di successo richiesta, impiega meno risorse. La portata del confronto dipende dalla risorsa scelta e dai procedimenti classici presi in esame. Nel modello a interrogazioni si può dimostrare un limite inferiore valido per ogni algoritmo classico che acceda allo stesso oracolo. In un confronto sperimentale fra tempi di esecuzione il risultato riguarda gli algoritmi, le macchine e le dimensioni degli ingressi considerati.

```figura nome=vantaggio momento=3
Per il problema di Simon le curve rappresentano la crescita del numero di interrogazioni a meno di fattori costanti. A 12 bit le ordinate sono 64 per il calcolo classico e 12 per quello quantistico.
```

## Trasformata di Fourier discreta {#fourier}
rinvii: 5/01-fourier#discreta | 5/01-fourier#quantistica | algebra/04-fourier#finita
vedi: qft | periodo

La trasformata discreta di Fourier esprime una successione di $Q$ numeri complessi come combinazione di oscillazioni periodiche. Per calcolare un coefficiente si moltiplica ciascun dato per un fattore di fase e si sommano i prodotti. L’argomento del fattore varia di un passo costante fra due posizioni consecutive. La convenzione adottata fissa il segno delle fasi e il fattore di normalizzazione. Se la successione ha periodo $r$ e contiene un numero intero di periodi, i coefficienti possono essere diversi da zero soltanto in corrispondenza dei multipli di $Q/r$. Per lunghezze pari a una potenza di due l’algoritmo di Cooley e Tukey richiede un numero di operazioni dell’ordine di $Q \log Q$.

```figura nome=fasori momento=2
Con otto posizioni e ingresso di indice 1, la fase aumenta di 45° a ogni passaggio all’indice successivo. Le otto ampiezze hanno lo stesso modulo.
```

## Trasformata di Fourier quantistica {#qft}
rinvii: 5/01-fourier#quantistica | 5/01-fourier#frequenza | 5/01-fourier#classico
vedi: fourier | stima-fase | porta-di-fase

La trasformata di Fourier quantistica, abbreviata in QFT, è l’operatore unitario che applica la trasformata discreta di Fourier normalizzata alle ampiezze di un registro. Per $n$ qubit, la decomposizione in porte di Hadamard, rotazioni di fase controllate e scambi richiede circa $n^2/2$ porte. Le $2^n$ ampiezze in uscita descrivono lo stato del registro. Una misura nella base di calcolo restituisce un solo indice, con probabilità uguale al quadrato del modulo dell’ampiezza corrispondente.

```circuito
// Applica la trasformata di Fourier quantistica allo stato 000.

// Il registro q comprende tre qubit inizialmente a zero.
qubit[3] q;
// La prima H agisce sulla cifra più significativa.
h q[2];
// La fase di un quarto di giro dipende dalla cifra centrale.
cp(pi/2) q[1], q[2];
// La fase di un ottavo di giro dipende dalla cifra meno significativa.
cp(pi/4) q[0], q[2];
// La seconda H agisce sulla cifra centrale.
h q[1];
// La cifra meno significativa controlla anche questa rotazione di un quarto di giro.
cp(pi/2) q[0], q[1];
// L’ultima H completa la sovrapposizione uniforme.
h q[0];
// Lo scambio inverte l’ordine dei tre qubit.
swap q[0], q[2];
---
Sul registro inizialmente in 000 le tre H producono otto ampiezze uguali. Le fasi controllate lasciano invariato questo risultato e lo scambio finale riordina i qubit.
```

## Stima della fase {#stima-fase}
rinvii: 5/01-fourier#frequenza | 5/02-periodo#schema | 6/03-amplificazione#stima
vedi: qft | autovettore | shor

La stima della fase determina la frazione di giro $\phi$ che compare nell’autovalore $e^{2\pi i\phi}$ di un operatore unitario, dato un autovettore corrispondente. Applicando potenze controllate dell’operatore si introducono fra le ampiezze del registro di controllo differenze di fase proporzionali agli esponenti. La trasformata di Fourier inversa le converte in una distribuzione sugli indici della base di calcolo. Un registro di $n$ qubit permette di leggere esattamente la frazione di giro se $\phi$ è un multiplo di $2^{-n}$. Negli altri casi la probabilità si concentra sugli indici che corrispondono alle frazioni più vicine.

```circuito
// Stima con tre cifre binarie la fase della porta T.

// Il registro a contiene i tre qubit di controllo.
qubit[3] a;
// Il qubit v servirà a preparare un autovettore di T.
qubit v;
// Il registro classico c conserva il risultato della stima.
bit[3] c;
// X prepara v nello stato |1⟩.
x v;
// Le tre H assegnano ampiezze uguali agli otto indici.
h a;
// Il qubit 0 controlla l’applicazione di T.
cp(pi/4) a[0], v;
// Il qubit 1 controlla il quadrato di T.
cp(pi/2) a[1], v;
// Il qubit 2 controlla la quarta potenza di T.
cp(pi) a[2], v;
// Lo scambio dei qubit estremi avvia la trasformata inversa.
swap a[0], a[2];
// La prima H determina la cifra sul qubit 0.
h a[0];
// Si sottrae dalla fase del qubit 1 il contributo del qubit 0.
cp(-pi/2) a[0], a[1];
// La seconda H determina la cifra sul qubit 1.
h a[1];
// Si sottrae dalla fase del qubit 2 il contributo del qubit 0.
cp(-pi/4) a[0], a[2];
// Si sottrae anche il contributo del qubit 1.
cp(-pi/2) a[1], a[2];
// L’ultima H determina la cifra sul qubit 2.
h a[2];
// La lettura 001 rappresenta un ottavo di giro.
c = measure a;
---
Per il secondo stato della base la porta T introduce uno sfasamento di un ottavo di giro. Con tre qubit di controllo si legge 001 con certezza.
```

## Ordine di un numero {#periodo}
rinvii: 5/02-periodo#ordine | 5/02-periodo#leggere | 5/04-rsa#fattori | algebra/11-gruppi#resti
vedi: shor | frazione | rsa

Il più piccolo intero positivo $r$ per il quale $a^r$ ha resto 1 nella divisione per $N$; è il periodo della funzione $a^x \bmod N$. Esiste quando $a$ e $N$ sono privi di divisori comuni. Conoscere l’ordine permette in genere di scomporre $N$ e di decifrare un messaggio RSA. I procedimenti classici conosciuti per determinarlo richiedono un tempo superiore a ogni polinomio nel numero delle cifre.

```figura nome=orologio momento=3
Le potenze di 2 modulo 15 ripercorrono un ciclo di quattro numeri.
```

## Algoritmo di Shor {#shor}
rinvii: 5/02-periodo#schema | 5/04-rsa#fattori | 5/04-rsa#costo
vedi: periodo | stima-fase | rsa

Algoritmo quantistico, pubblicato da Peter Shor nel 1994, che scompone un intero in fattori e calcola logaritmi discreti in tempo polinomiale. La parte quantistica determina il periodo della funzione $a^x \bmod N$; la scelta di $a$, le frazioni continue e il massimo comune divisore si eseguono su un calcolatore ordinario. Applicato alle chiavi in uso richiederebbe, secondo le stime del 2025, meno di un milione di qubit fisici.

```figura nome=pettine momento=3
La trasformata concentra le ampiezze sui multipli di 16/4, dai quali si ricava il periodo.
```

## Frazione continua {#frazione}
rinvii: 5/03-frazioni#euclide | 5/03-frazioni#teorema
vedi: periodo | shor

Scrittura di un numero come parte intera più il reciproco di un altro numero scritto nello stesso modo, che si ottiene con l’algoritmo di Euclide. Le frazioni parziali, dette convergenti, sono le migliori approssimazioni con denominatore limitato. Nell’algoritmo di Shor la lettura fornisce un’approssimazione di $k/r$, e il periodo $r$ compare fra i denominatori dei convergenti, a condizione che il registro sia abbastanza lungo.

```figura nome=quoziente momento=3
Il numero di quadrati di ciascuna dimensione nel rettangolo determina i termini della frazione continua.
```

## RSA {#rsa}
rinvii: 5/04-rsa#rsa | 5/04-rsa#messaggio | 8/01-minaccia#famiglie
vedi: pubblica | periodo | shor

Cifrario a chiave pubblica ideato nel 1977 da Ronald Rivest, Adi Shamir e Leonard Adleman. Il messaggio viene elevato all’esponente pubblico modulo $N$, prodotto di due numeri primi, e chi conosce i fattori ricava l’esponente inverso che lo decifra. La sicurezza dipende dalla difficoltà di scomporre $N$; chi disponga del periodo del cifrato ne ricava il messaggio direttamente, senza passare dai fattori.

```figura nome=ciclo momento=4
Le potenze del cifrato 13 modulo 15: lungo il ciclo si incontra il messaggio.
```

## Algoritmo di Grover {#grover}
rinvii: 6/01-quattro#operazioni | 6/02-rotazione#piano | 6/02-rotazione#iterazioni
vedi: diffusore | amplificazione | limite

L’algoritmo di Grover cerca uno degli $M$ elementi che soddisfano una condizione in un insieme di $N$ elementi. Se il numero di soluzioni è noto, per trovarne una con elevata probabilità basta un numero di interrogazioni dell’ordine di $\sqrt{N/M}$. A partire dalla sovrapposizione uniforme, ogni iterazione combina due riflessioni, una dovuta all’oracolo e l’altra al diffusore. La loro composizione fa ruotare lo stato di un angolo costante nel piano generato dalle sovrapposizioni uniformi delle soluzioni e degli altri elementi. La probabilità di successo comincia a diminuire quando si supera il primo massimo.

```figura nome=rotazione momento=3
Con una soluzione fra otto elementi, dopo la prima iterazione l’angolo con la direzione degli ingressi privi della proprietà cercata passa da 20,7° a 62,1°.
```

## Diffusore {#diffusore}
rinvii: 6/01-quattro#operazioni | 6/01-quattro#diffusore
vedi: grover | amplificazione

Nell’algoritmo di Grover il diffusore è la riflessione rispetto alla direzione dello stato uniforme. Se si rappresenta lo stato nella base di calcolo, la riflessione trasforma ogni ampiezza nella sua simmetrica rispetto alla media aritmetica di tutte le ampiezze, secondo la regola $a_x \mapsto 2\bar{a} - a_x$. La media si calcola sulle ampiezze risultanti dall’applicazione dell’oracolo. Alla prima iterazione, quando la soluzione è unica, il cambiamento di segno introdotto dall’oracolo fa sì che il diffusore accresca l’ampiezza della soluzione a spese delle altre.

```figura nome=media momento=3
La linea rossa indica la media. Dopo la riflessione l’ampiezza della soluzione vale circa 0,884 e la probabilità di osservarla è del 78,1%.
```

## Ottimalità della ricerca {#limite}
rinvii: 6/02-rotazione#limite | 8/04-conclusione#vantaggi
vedi: grover | oracolo | vantaggio

Nella ricerca senza struttura si dispone soltanto di un oracolo che indica se un elemento soddisfa la condizione richiesta. Si supponga che la soluzione sia unica fra $N$ elementi e si richieda di trovarla con probabilità almeno pari a due terzi in ogni istanza. Charles Bennett, Ethan Bernstein, Gilles Brassard e Umesh Vazirani hanno dimostrato per il numero di interrogazioni quantistiche nel caso peggiore un limite inferiore dell’ordine di $\sqrt{N}$. L’algoritmo di Grover raggiunge questo limite a meno di un fattore costante.

```figura nome=tentativi momento=3
Con una soluzione fra 64 elementi, la probabilità di successo dell’algoritmo di Grover raggiunge il primo massimo dopo sei iterazioni, quando vale circa il 99,7%.
```

## Amplificazione di ampiezza {#amplificazione}
rinvii: 6/03-amplificazione#generale | 6/03-amplificazione#stima | 6/03-amplificazione#esatta
vedi: grover | valore-atteso | stima-fase

L’amplificazione di ampiezza estende il procedimento di Grover al caso in cui un circuito unitario prepari uno stato che, alla misura, fornisce una soluzione con probabilità $p$. Quando la probabilità iniziale è piccola e nota, per ottenere un’elevata probabilità di successo basta un numero di applicazioni del circuito e del suo inverso dell’ordine di $1/\sqrt{p}$. Ripetendo invece la preparazione e la misura in prove indipendenti, il numero medio di tentativi fino al primo successo è $1/p$. Il risparmio deriva dalla rotazione dello stato verso il sottospazio delle soluzioni, con un angolo per iterazione determinato da $p$.

```figura nome=amplifica momento=2
Alla prima iterazione l’angolo passa da circa 18,4° a 55,3°. La probabilità di successo, inizialmente del 10%, sale al 67,6%.
```

## Teorema di non clonazione {#clonazione}
rinvii: 7/01-bb84#clonazione | 3/02-reversibile#ausiliari
vedi: prodotto-scalare | bb84 | teletrasporto

Il teorema di non clonazione esclude che una stessa operazione fisica possa produrre con certezza due copie perfette di uno stato puro arbitrario ricevuto in un solo esemplare. Per due stati distinti e non ortogonali, il modulo del prodotto scalare è compreso fra zero e uno. Una trasformazione unitaria lo conserva, mentre per due copie di ciascuno stato il modulo sarebbe elevato al quadrato. Gli stati di una base ortonormale si possono invece copiare con un’operazione adatta alla base scelta.

```figura nome=copia momento=3
Con il bersaglio inizialmente a zero, la CNOT copia i valori della base di calcolo. Se il controllo è in |+⟩, la coppia in uscita ha ampiezze non nulle soltanto per 00 e 11.
```

## BB84 {#bb84}
rinvii: 7/01-bb84#protocollo | 7/01-bb84#eve | 7/01-bb84#ipotesi
vedi: clonazione | cifrario | prodotto-scalare

Il protocollo BB84, proposto nel 1984 da Charles Bennett e Gilles Brassard, consente a due interlocutori di distribuire una chiave mediante un canale quantistico e un canale classico autenticato. Per ciascun bit casuale Alice sceglie a caso una di due basi e invia a Bob il qubit corrispondente. Bob sceglie indipendentemente la base in cui misurarlo. Confrontando pubblicamente le basi, i due conservano i bit delle sole posizioni in cui le scelte coincidono. La sequenza ottenuta costituisce la chiave grezza. Se il tasso di errore stimato lo consente, Alice e Bob correggono le discrepanze e comprimono la sequenza per ricavarne la chiave finale.

```figura nome=fotoni momento=3
Nelle otto trasmissioni ideali illustrate le basi coincidono in cinque posizioni. In queste posizioni Alice e Bob hanno gli stessi bit.
```

## Stati di Bell {#stati-di-bell}
rinvii: 7/02-superdensa#quattro | 2/05-tensore#criterio
vedi: entanglement | superdensa | teletrasporto

I quattro stati di Bell formano una base ortonormale dello spazio di due qubit e hanno tutti entanglement massimo. A partire da 00, una porta H sul primo qubit seguita da una CNOT con il primo qubit come controllo prepara $(\ket{00} + \ket{11})/\sqrt{2}$. Applicando X o Z al primo qubit si modificano rispettivamente la parità delle due cifre e il segno relativo delle due ampiezze. Queste due caratteristiche distinguono i quattro stati, che si possono identificare invertendo il circuito di preparazione e misurando nella base di calcolo.

```figura nome=quartetto momento=2
La porta Z cambia il segno dell’ampiezza di 11. Lo stato risultante è ortogonale a quello di partenza, benché le probabilità di leggere 00 e 11 rimangano uguali.
```

## Codifica superdensa {#superdensa}
rinvii: 7/02-superdensa#quattro | 7/02-superdensa#entropia
vedi: stati-di-bell | teletrasporto

La codifica superdensa, proposta da Charles Bennett e Stephen Wiesner nel 1992, permette ad Alice di trasmettere due bit classici inviando un solo qubit, purché condivida già con Bob una coppia di Bell. In base al messaggio, Alice sceglie fra quattro operazioni sul proprio qubit che trasformano la coppia nei quattro stati della base di Bell. Ricevuto il qubit di Alice, Bob dispone di entrambi i membri della coppia e può distinguere i quattro messaggi con una misura congiunta. Nel calcolo del costo si considera separatamente la distribuzione della coppia, che precede la scelta del messaggio.

```figura nome=superdensa momento=3
Per il messaggio 11 Alice applica X e Z al proprio qubit e lo invia a Bob. La misura di Bob coinvolge anche il qubit che possedeva prima della trasmissione.
```

## Teletrasporto quantistico {#teletrasporto}
rinvii: 7/03-teletrasporto#protocollo | 7/03-teletrasporto#due_bit | 7/03-teletrasporto#applicazioni
vedi: stati-di-bell | clonazione | scambio

Il teletrasporto quantistico trasferisce lo stato di un qubit da Alice a Bob mediante una coppia di Bell condivisa e la trasmissione di due bit classici. Alice misura nella base di Bell il qubit da trasferire e il proprio membro della coppia. Ciascuno dei quattro esiti, tutti equiprobabili, indica quale operazione Bob debba applicare per ricostruire lo stato sul proprio qubit. Dopo la misura lo stato originario non è più disponibile presso Alice. Finché ignora l’esito, Bob dispone di uno stato massimamente misto, indipendente dallo stato da trasferire.

```figura nome=teletrasporto momento=4
Per l’esito 10 la seconda ampiezza del qubit di Bob ha cambiato segno. Ricevuti i due bit, Bob applica Z e ripristina lo stato iniziale.
```

## Scambio di entanglement {#scambio}
rinvii: 7/03-teletrasporto#applicazioni
vedi: teletrasporto | bb84

Si considerino due coppie di Bell preparate indipendentemente. Una misura congiunta nella base di Bell su un qubit di ciascuna coppia lascia gli altri due, che non hanno mai interagito fra loro, in uno stato di Bell determinato dall’esito. Una volta noto l’esito, si può ottenere sempre la stessa coppia di Bell applicando una correzione locale. Nei ripetitori quantistici lo scambio di entanglement permette così di distribuire l’entanglement fra gli estremi di due tratti adiacenti di una linea.

```circuito
// Prepara una coppia di Bell sui qubit esterni mediante una misura dei qubit interni.

// I quattro qubit saranno accoppiati a due a due.
qubit[4] q;
// Il registro c raccoglie l’esito della misura di Bell.
bit[2] c;
// H prepara il qubit 3 nello stato |+⟩.
h q[3];
// La prima CNOT prepara una coppia di Bell sui qubit 3 e 2.
cx q[3], q[2];
// H prepara il qubit 1 nello stato |+⟩.
h q[1];
// La seconda CNOT prepara una coppia di Bell sui qubit 1 e 0.
cx q[1], q[0];
// La CNOT trasferisce al qubit 1 la parità dei due qubit interni.
cx q[2], q[1];
// H rende misurabile sul qubit 2 il segno relativo.
h q[2];
// I bit c[0] e c[1] registrano rispettivamente la parità e il segno.
c[0:1] = measure q[1:2];
// Se la parità è dispari, X inverte il qubit 0.
if (c[0]) x q[0];
// Se il segno è negativo, Z ripristina il segno positivo.
if (c[1]) z q[0];
---
La misura dei qubit 2 e 1 dà quattro esiti equiprobabili. Le correzioni sul qubit 0 preparano i qubit 3 e 0 nello stesso stato di Bell in tutti e quattro i casi.
```

## SWAP test {#swap-test}
rinvii: 7/01-bb84#clonazione | 2/01-vettori#distinguibilita
vedi: prodotto-scalare | ausiliario

Lo SWAP test permette di stimare il quadrato del modulo del prodotto scalare di due stati puri. Un qubit ausiliario, preparato in una sovrapposizione uniforme, controlla lo scambio dei due registri. Dopo una porta di Hadamard sull’ausiliario, la probabilità di leggervi zero è $(1 + |\braket{\phi}{\psi}|^2)/2$. Se gli stati coincidono si ottiene sempre zero, mentre per stati ortogonali i due esiti sono equiprobabili. Per stimare il modulo del prodotto scalare occorre ripetere la prova su più coppie di stati preparate nello stesso modo.

```circuito
// Esegue lo SWAP test sugli stati |0⟩ e |+⟩.

// Il qubit ausiliario e controlla lo scambio.
qubit e;
// Il qubit a rimane nello stato |0⟩.
qubit a;
// Il qubit b riceverà il secondo stato.
qubit b;
// Il bit c registra la misura dell’ausiliario.
bit c;
// H prepara b nello stato |+⟩.
h b;
// H rende equiprobabili i due valori del controllo.
h e;
// Lo scambio fra a e b avviene nel solo termine con controllo a uno.
cswap e, a, b;
// H fa interferire i contributi con e senza scambio.
h e;
// La probabilità di registrare zero è 3/4.
c = measure e;
---
Per gli stati |0⟩ e |+⟩ il quadrato del modulo del prodotto scalare è 1/2. Si legge quindi zero sull’ausiliario con probabilità 3/4.
```

## Correzione quantistica degli errori {#correzione}
rinvii: 7/04-sindrome#codice | 7/04-sindrome#continuo | 7/05-codici#errori
vedi: sindrome | stabilizzatore | soglia

La correzione quantistica degli errori protegge l’informazione codificando lo stato di un qubit logico in un sottospazio dello spazio degli stati di più qubit fisici. Le misure di controllo permettono di scegliere una correzione senza rivelare le ampiezze dello stato logico. Per esempio, nel codice a tre qubit le parità di due coppie di qubit consentono di localizzare e correggere una singola inversione. I primi codici capaci di correggere un errore arbitrario su un qubit furono proposti da Peter Shor nel 1995 e da Andrew Steane nel 1996.

```circuito
// Codifica un qubit per proteggerlo da una singola inversione.

// Il qubit 2 contiene il dato e gli altri due partono da zero.
qubit[3] q;
// La rotazione prepara sul qubit 2 le ampiezze √3/2 e 1/2.
ry(pi/3) q[2];
// La prima CNOT trasferisce a 110 l’ampiezza di 100.
cx q[2], q[1];
// La seconda trasferisce a 111 l’ampiezza di 110 lasciando invariata quella di 000.
cx q[2], q[0];
---
La rotazione iniziale prepara ampiezze √3/2 e 1/2. Le due CNOT le assegnano rispettivamente a 000 e 111, che si osservano con probabilità 3/4 e 1/4.
```

## Sindrome {#sindrome}
rinvii: 7/04-sindrome#sindrome | 7/05-codici#controlli
vedi: correzione | stabilizzatore | steane

La sindrome è la sequenza degli esiti delle misure di controllo di un codice. Nel codice a tre qubit, se si ammette al più un’inversione, le parità di due coppie permettono di distinguere l’assenza di errori dalle tre possibili inversioni singole. Le parità sono indipendenti dalle ampiezze dello stato codificato. La corrispondenza fra sindrome ed errore dipende dalle ipotesi sul rumore, poiché due inversioni possono produrre la stessa sindrome di un’inversione sul terzo qubit.

```figura nome=sindrome momento=3
Il qubit centrale q1 appartiene a entrambe le coppie. La sua inversione cambia tutte e due le parità e produce la sindrome 11.
```

## Stabilizzatore {#stabilizzatore}
rinvii: 7/05-codici#controlli
vedi: pauli | sindrome | gottesman-knill

Un operatore di Pauli stabilizza uno stato se lo lascia invariato. In un codice a stabilizzatori lo spazio del codice è l’autospazio comune di autovalore +1 di un insieme di operatori di Pauli che commutano fra loro. Misurandoli su uno stato del codice si ottiene quindi +1 per ciascuno di essi, qualunque sia il dato logico. Un errore di Pauli che anticommuta con un controllo ne porta l’esito a −1. L’insieme degli esiti costituisce la sindrome.

```circuito
// Misura lo stabilizzatore Z ⊗ Z di una coppia di Bell.

// Il registro q contiene i due qubit di dati.
qubit[2] q;
// Il qubit ausiliario m parte da zero.
qubit m;
// Il bit c registra la parità.
bit c;
// H prepara il qubit 1 nello stato |+⟩.
h q[1];
// La CNOT prepara la sovrapposizione di 00 e 11.
cx q[1], q[0];
// Si somma a m il valore del qubit 1 modulo due.
cx q[1], m;
// La seconda somma lascia in m la parità dei due qubit.
cx q[0], m;
// La lettura restituisce zero e conserva la coppia di Bell.
c = measure m;
---
I termini 00 e 11 della coppia di Bell hanno entrambi parità zero. Il qubit ausiliario restituisce sempre zero, che corrisponde all’autovalore +1 di Z ⊗ Z.
```

## Codice di Steane {#steane}
rinvii: 7/05-codici#steane
vedi: sindrome | correzione | superficie

Il codice di Steane codifica un qubit logico in sette qubit fisici e corregge un errore arbitrario su uno di essi. I tre controlli di parità del codice classico di Hamming individuano gli insiemi di qubit sui quali si misurano tre prodotti di matrici Z e tre di matrici X. I primi rilevano le inversioni dei bit e i secondi i cambiamenti di fase. Per eseguire una CNOT logica fra due blocchi si applica una CNOT a ciascuna coppia di qubit nelle posizioni corrispondenti.

```figura nome=steane momento=3
Il qubit 4 appartiene alle regioni dei controlli M2 e M0. Se l’errore ne cambia entrambi gli esiti, leggendo i controlli nell’ordine M2, M1, M0 si ottiene 101.
```

## Codice di superficie {#superficie}
rinvii: 7/05-codici#superficie
vedi: soglia | stabilizzatore | correzione

Nel codice di superficie i qubit occupano i vertici di una griglia e si misurano controlli locali di tipo X e Z. Nella variante planare ruotata ogni controllo coinvolge quattro qubit di dati all’interno della griglia e due sul bordo. Se la distanza $d$ è dispari e le misure della sindrome sono ideali, il codice corregge fino a $(d-1)/2$ errori su qubit distinti. Con un ausiliario per ogni controllo, una griglia quadrata richiede in tutto $2d^2 - 1$ qubit fisici per un qubit logico.

```figura nome=superficie momento=2
A distanza tre si impiegano nove qubit per i dati e otto per le misure. Un errore X sul qubit centrale cambia l’esito dei due controlli di tipo Z adiacenti.
```

## Soglia e qubit logico {#soglia}
rinvii: 7/05-codici#superficie | 1/03-realizzazione#classico
vedi: superficie | correzione

Un qubit logico è un’unità di informazione quantistica codificata in più qubit fisici. Fissati il modello di rumore e il procedimento di correzione, la soglia è il valore del tasso di errore fisico al di sotto del quale l’aumento della distanza del codice permette di ridurre il tasso di errore logico. Nel 2024 il gruppo Google Quantum AI ha stimato, per una memoria basata sul codice di superficie, che a ogni aumento di due unità della distanza l’errore logico per ciclo si riduceva di un fattore 2,14.

```figura nome=soglia momento=1
Nel modello della figura il tasso di errore fisico è pari a due terzi della soglia. Passando da distanza 3 a 5, da 5 a 7 e da 7 a 9, l’errore logico si riduce ogni volta di un fattore 1,5.
```

## Teorema di Gottesman–Knill {#gottesman-knill}
rinvii: 3/01-leggere#classico
vedi: stabilizzatore | universale | entanglement

Il teorema di Gottesman–Knill stabilisce che un calcolatore classico può simulare in tempo polinomiale un circuito che parte da uno stato della base di calcolo, applica porte di Clifford, generate da H, S e CNOT, ed esegue misure nella base di calcolo. La simulazione segue l’evoluzione di un insieme di generatori dello stabilizzatore dello stato. Poiché questi circuiti possono produrre stati con entanglement fra molti qubit, la sola presenza di entanglement non basta a garantire un vantaggio quantistico.

```circuito
// Prepara uno stato entangled di tre qubit con porte di Clifford.

// Il registro parte nello stato 000.
qubit[3] q;
// H prepara una sovrapposizione di 000 e 100.
h q[2];
// S moltiplica per i l’ampiezza di 100.
s q[2];
// La prima CNOT trasferisce questa ampiezza a 110.
cx q[2], q[1];
// La seconda la trasferisce a 111 e conserva lo sfasamento di 90°.
cx q[1], q[0];
---
La porta S introduce una fase relativa di 90° che le due CNOT conservano. Le sole stringhe osservabili sono 000 e 111, entrambe con probabilità 1/2.
```

## Crittografia a chiave pubblica {#pubblica}
rinvii: 8/01-minaccia#famiglie | 0/05-informazione#computazionale
vedi: rsa | unidirezionale | ml-kem

Nella crittografia a chiave pubblica ciascun titolare dispone di una coppia di chiavi, una pubblica e una privata, il cui impiego dipende dal servizio richiesto. Per inviare un messaggio riservato a Bob, Alice lo cifra con la chiave pubblica di Bob, che lo decifra con la corrispondente chiave privata. Se Alice intende invece firmare un documento, genera la firma con la propria chiave privata di firma e Bob la verifica con la chiave pubblica di Alice.

```figura nome=chiavi momento=3
Alice ha ottenuto la chiave pubblica di Bob e la usa per cifrare il messaggio. Per decifrarlo Bob dispone della chiave privata, che rimane presso di lui.
```

## Crittografia simmetrica {#simmetrica}
rinvii: 8/01-minaccia#famiglie
vedi: grover | cifrario | pubblica

Crittografia nella quale una sola chiave, conosciuta dai due interlocutori, cifra e decifra. AES ne è l’esempio più diffuso. I cifrari di questo tipo sono progettati per essere privi di struttura, e l’attacco quantistico generale è la ricerca della chiave con l’algoritmo di Grover, che riduce le prove da $2^n$ a circa $2^{n/2}$. Le iterazioni devono susseguirsi, e chiavi di 128 bit sono tuttora ritenute adeguate dal NIST.

```figura nome=margine momento=2
L’algoritmo di Grover dimezza l’esponente del numero delle prove.
```

## Crittografia post-quantum {#post-quantum}
rinvii: 8/01-minaccia#standard | 8/01-minaccia#prima | 8/01-minaccia#distinzioni
vedi: ml-kem | reticolo | bb84

La crittografia post-quantum studia e realizza su calcolatori classici sistemi crittografici progettati per proteggere le comunicazioni anche in presenza di avversari dotati di un calcolatore quantistico. Nell’agosto 2024 il NIST ha pubblicato i primi tre standard, uno per l’incapsulamento delle chiavi e due per le firme digitali. Per pianificare la migrazione, il criterio di Mosca confronta il tempo stimato a disposizione con la somma di due durate, quella della transizione e quella per cui i dati devono restare riservati.

```figura nome=attesa momento=3
Se la migrazione dura 6 anni e la riservatezza richiesta è di 10 anni, occorre considerare un orizzonte di 16 anni. Il tempo disponibile nell’esempio è di 10 anni.
```

## Reticolo {#reticolo}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#vicino
vedi: vettore-corto | lll | lwe

Un reticolo è l’insieme delle combinazioni lineari a coefficienti interi di una famiglia di vettori linearmente indipendenti in uno spazio euclideo. Questi vettori costituiscono una base del reticolo. Nel piano, due vettori indipendenti individuano un parallelogramma le cui traslazioni secondo i vettori del reticolo ricoprono il piano senza sovrapposizioni degli interni. Basi diverse dello stesso reticolo possono dar luogo a parallelogrammi di forma diversa, tutti della stessa area.

```figura nome=reticolo momento=2
Le due coppie di vettori hanno lunghezze e angoli diversi. Le loro combinazioni a coefficienti interi individuano gli stessi punti del piano.
```

## Vettore più corto e punto più vicino {#vettore-corto}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#dimensioni | 8/02-reticoli#quantistici
vedi: reticolo | lll | lwe

I due problemi fondamentali sui reticoli. Il primo chiede il vettore non nullo di lunghezza minima, il secondo il punto del reticolo più vicino a un punto assegnato; di entrambi si considerano versioni approssimate, la cui difficoltà dipende dalla qualità richiesta. In dimensione elevata i migliori algoritmi conosciuti, classici e quantistici, hanno costo esponenziale, e su questo fatto si fonda la sicurezza dei principali standard post-quantum.

```figura nome=reticolo momento=5
Con la base lunga l’arrotondamento conduce lontano dal punto più vicino.
```

## Riduzione di una base e algoritmo LLL {#lll}
rinvii: 8/02-reticoli#dimensioni
vedi: reticolo | vettore-corto

Procedimento che trasforma una base di un reticolo in una di vettori più corti, sottraendo da ciascuno multipli interi degli altri. In due dimensioni il metodo di Lagrange e Gauss, analogo all’algoritmo di Euclide, trova la base più corta. L’algoritmo pubblicato nel 1982 da Arjen Lenstra, Hendrik Lenstra e László Lovász lo estende a ogni dimensione in tempo polinomiale, con un’approssimazione che peggiora esponenzialmente al crescere della dimensione.

```figura nome=accorcia momento=2
Dal vettore più lungo si sottrae un multiplo dell’altro, senza cambiare il reticolo.
```

## Apprendimento con errori {#lwe}
rinvii: 8/03-equazioni#problema | 8/03-equazioni#cifrare
vedi: reticolo | ml-kem | equazioni-binarie

Problema che chiede di ricavare un vettore segreto da equazioni lineari modulo $q$ alle quali sono stati aggiunti piccoli errori casuali; in inglese *learning with errors*, abbreviato in LWE. Senza errori basterebbe l’eliminazione di Gauss, che in loro presenza li amplifica fino a cancellare ogni informazione. Oded Regev dimostrò nel 2005 che risolverlo in media è difficile almeno quanto alcuni problemi sui reticoli nel caso peggiore.

```figura nome=quadrante momento=3
La cifratura di un bit: errori piccoli lasciano il risultato nella zona corretta.
```

## ML-KEM {#ml-kem}
rinvii: 8/03-equazioni#mlkem | 8/01-minaccia#standard
vedi: lwe | post-quantum | pubblica

ML-KEM è il meccanismo di incapsulamento delle chiavi definito dal NIST nello standard FIPS 203 dell’agosto 2024. Con la chiave pubblica di incapsulamento di Bob, Alice genera un segreto condiviso di 32 byte e un cifrato. Dei due valori trasmette a Bob soltanto il cifrato. Per ricavare lo stesso segreto dal cifrato, Bob usa la chiave privata di decapsulamento. L’autenticazione della chiave pubblica permette ad Alice di verificare che la chiave utilizzata appartenga effettivamente a Bob.

```figura nome=matrici momento=3
Nella rappresentazione algebrica della figura, A e b sono i dati pubblici. Lo schema mostra la relazione fra le grandezze, mentre il formato della chiave è definito dallo standard.
```
