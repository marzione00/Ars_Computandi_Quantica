## Macchina di Turing {#macchina-di-turing}
rinvii: 0/01-decisione#macchina | 0/02-automi#gerarchia | 4/01-oracoli#fisica
vedi: arresto | church-turing | automa

Modello di calcolo introdotto da Alan Turing nel 1936, composto da un nastro illimitato diviso in celle, da una testina che ne legge una alla volta e da una tabella finita di regole. In base allo stato interno e al simbolo letto, ogni regola stabilisce il simbolo da scrivere, lo spostamento della testina e lo stato successivo. Una macchina universale riceve sul nastro la descrizione di un’altra macchina e ne riproduce il comportamento, e su questa possibilità si fonda la distinzione fra calcolatore e programma.

```figura nome=macchina momento=3
Una macchina a tre stati che calcola il successore di un numero binario.
```

## Problema dell’arresto {#arresto}
rinvii: 0/01-decisione#arresto
vedi: macchina-di-turing | riduzione

Problema che chiede di stabilire, data una macchina e un ingresso, se il calcolo abbia termine. Nessun algoritmo lo risolve in tutti i casi: supponendone l’esistenza si costruisce una macchina che, applicata alla propria descrizione, termina se e soltanto se non termina. L’argomento è quello diagonale di Cantor, e l’insolubilità si trasmette per riduzione a molti altri problemi. Un calcolatore quantistico, simulabile da una macchina di Turing, incontra lo stesso limite.

```figura nome=diagonale momento=4
La riga di D si ottiene invertendo la diagonale, e differisce da ogni riga della tabella.
```

## Tesi di Church–Turing {#church-turing}
rinvii: 0/01-decisione#tesi | 4/01-oracoli#fisica | 8/04-conclusione#tesi
vedi: macchina-di-turing | bqp

Affermazione secondo la quale le funzioni calcolabili con un procedimento effettivo sono quelle calcolabili da una macchina di Turing. Non è un teorema, perché uno dei due termini è una nozione intuitiva. La sua versione estesa riguarda il costo, e sostiene che ogni modello fisicamente realizzabile si possa simulare con un aumento polinomiale del tempo: il calcolo quantistico lascia intatta la prima formulazione e mette in discussione la seconda.

```figura nome=storia momento=4
Le tappe della storia del calcolo, dalla definizione di calcolabilità agli standard post-quantum.
```

## Linguaggio formale {#linguaggio}
rinvii: 0/02-automi#linguaggi | 0/02-automi#gerarchia
vedi: automa | macchina-di-turing

Insieme di parole finite composte con i simboli di un alfabeto. Un problema che ammetta come risposta sì oppure no si identifica con il linguaggio delle parole per le quali la risposta è affermativa, e risolverlo significa riconoscere se una parola vi appartenga. La gerarchia di Chomsky ordina i linguaggi in quattro livelli, secondo la memoria di cui deve disporre la macchina che li riconosce.

```figura nome=linguaggi momento=3
I quattro livelli della gerarchia di Chomsky, con il tipo di memoria che ciascuno richiede.
```

## Automa finito {#automa}
rinvii: 0/02-automi#automi
vedi: linguaggio | macchina-di-turing

Macchina che legge una parola da sinistra a destra, un simbolo alla volta, e conserva come unica memoria lo stato in cui si trova, scelto in un insieme finito. La parola è accettata quando la lettura si conclude in uno degli stati designati a questo scopo. La memoria limitata ha conseguenze dimostrabili: nessun automa riconosce, per esempio, le parole formate da un certo numero di zeri seguiti dallo stesso numero di uni.

```figura nome=automa momento=4
L’automa che calcola il resto della divisione per 3 di un numero scritto in base due.
```

## Macchina non deterministica, probabilistica, quantistica {#nondeterminismo}
rinvii: 0/02-automi#nondeterminismo | 0/04-complessita#caso
vedi: bpp | interferenza | p-np

Tre estensioni della macchina deterministica, nelle quali una configurazione può avere più successori. Nella prima una parola è accettata quando esiste almeno un cammino favorevole; nella seconda a ogni cammino è assegnata una probabilità e i contributi si sommano; nella terza a ogni cammino corrisponde un’ampiezza complessa, e i contributi possono elidersi. L’opinione che un calcolatore quantistico provi tutte le possibilità e scelga quella giusta confonde la terza nozione con la prima.

```figura nome=percorsi momento=3
Gli stessi quattro cammini, interpretati secondo le tre nozioni.
```

## Riduzione {#riduzione}
rinvii: 0/01-decisione#arresto | 0/04-complessita#np | 5/04-rsa#fattori
vedi: arresto | p-np | shor

Procedimento che trasforma ogni istanza di un problema A in un’istanza di un problema B con la stessa risposta. Una soluzione di B ne fornisce allora una di A, e la difficoltà di A si trasmette a B. Le riduzioni dimostrano l’insolubilità di molti problemi a partire da quello dell’arresto, definiscono i problemi NP-completi, e nell’algoritmo di Shor collegano la fattorizzazione alla ricerca di un periodo.

```figura nome=riduzione momento=2
La domanda del problema A viene tradotta, e la risposta è data dal procedimento per B.
```

## Circuito booleano {#circuito-booleano}
rinvii: 0/03-circuiti#porte
vedi: circuito | universale

Rete priva di cicli, formata da porte che ricevono uno o due bit e ne restituiscono uno. Con le porte AND, OR e NOT, o con la sola NAND, si realizza qualunque funzione da un numero fissato di bit a un bit. Poiché un circuito tratta ingressi di una sola lunghezza, a un algoritmo corrisponde una famiglia di circuiti, uno per ogni lunghezza, che un procedimento efficiente deve essere in grado di costruire.

```figura nome=sommatore momento=4
Il semisommatore: la porta XOR calcola la cifra delle unità, la porta AND il riporto.
```

## Principio di Landauer {#landauer}
rinvii: 0/03-circuiti#landauer
vedi: reversibile | entropia

Limite inferiore al calore prodotto dalla cancellazione di un bit, enunciato da Rolf Landauer nel 1961: almeno $kT\ln 2$, dove $k$ è la costante di Boltzmann e $T$ la temperatura assoluta. La cancellazione porta due stati possibili a uno solo e riduce l’entropia del sistema, che deve quindi aumentare nell’ambiente. Il principio riguarda le sole operazioni che perdono informazione, e lascia aperta la possibilità di calcolare senza cancellare.

```figura nome=cancellazione momento=3
Il pistone porta entrambi i valori iniziali nello stesso stato finale, e il lavoro compiuto diventa calore.
```

## Calcolo reversibile {#reversibile}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#forma
vedi: landauer | toffoli | ausiliario

Calcolo nel quale ogni passo si può invertire, perché configurazioni diverse conducono a configurazioni diverse. Charles Bennett dimostrò nel 1973 che ogni calcolo si può rendere reversibile conservando i valori intermedi, copiando il risultato e percorrendo poi le operazioni a ritroso. Nel calcolo quantistico la reversibilità è obbligatoria, perché le porte sono operatori unitari, e il procedimento di Bennett diventa la tecnica con la quale si liberano i qubit ausiliari.

```circuito
// Nega il terzo bit quando i primi due valgono 1, poi ripete l’operazione e la annulla.

// Il primo ingresso.
qubit a;
// Il secondo ingresso.
qubit b;
// Il bit del risultato.
qubit r;
// Scrive in r la congiunzione di a e b.
ccx a, b, r;
// La stessa porta riporta r al valore iniziale.
ccx a, b, r;
---
La porta di Toffoli applicata due volte: la seconda annulla l’effetto della prima.
```

## Costo di un algoritmo {#costo}
rinvii: 0/04-complessita#tempo
vedi: p-np | vantaggio

Numero delle operazioni elementari compiute nel caso peggiore, espresso in funzione della lunghezza $n$ dell’ingresso. Interessa il suo andamento, che la notazione $O(g(n))$ descrive trascurando i fattori costanti e gli ingressi più piccoli. Un problema è considerato trattabile quando ammette un algoritmo di costo polinomiale; la distanza fra una legge polinomiale e una esponenziale supera, già per ingressi modesti, ogni progresso prevedibile dei dispositivi.

```figura nome=crescita momento=4
Tre leggi di crescita, disegnate in proporzione.
```

## P e NP {#p-np}
rinvii: 0/04-complessita#np | 4/01-oracoli#calcolabilita
vedi: costo | bqp | riduzione

P è la classe dei problemi risolubili in tempo polinomiale; NP quella dei problemi le cui soluzioni, una volta proposte, si verificano in tempo polinomiale. Ogni problema di P appartiene a NP, e se valga anche l’inclusione opposta è una questione aperta. Un problema è NP-completo quando appartiene a NP e ogni altro problema della classe vi si riduce. Per i problemi NP-completi non si conosce alcun algoritmo quantistico efficiente.

```figura nome=classi momento=3
Le classi P, NP, PSPACE ed EXP, ciascuna contenuta nella successiva.
```

## Classe BPP {#bpp}
rinvii: 0/04-complessita#caso | 4/01-oracoli#calcolabilita
vedi: nondeterminismo | bqp

Classe dei problemi risolubili in tempo polinomiale da una macchina che può estrarre bit a caso, con probabilità di errore non superiore a 1/3. Il valore della soglia è convenzionale: ripetendo il calcolo e adottando la risposta più frequente l’errore diminuisce esponenzialmente con il numero delle ripetizioni. Per un calcolatore quantistico, anch’esso soggetto a errori di questo genere, BPP costituisce il termine di paragone classico.

```figura nome=maggioranza momento=3
La probabilità che sbagli la maggioranza, in funzione del numero delle ripetizioni.
```

## Entropia di Shannon {#entropia}
rinvii: 0/05-informazione#entropia
vedi: canale | misto

Quantità media di informazione, misurata in bit, fornita da un simbolo di una sorgente casuale: $H = -\sum_x p(x)\log_2 p(x)$. Raggiunge il massimo quando i simboli sono equiprobabili e si annulla quando il risultato è certo. Shannon dimostrò nel 1948 che essa è il limite della compressione, perché nessun codice può rappresentare i simboli con un numero medio di bit inferiore. L’analogo per gli stati quantistici è l’entropia di von Neumann.

```figura nome=entropia momento=3
L’entropia di una moneta in funzione della probabilità di testa.
```

## Canale e capacità {#canale}
rinvii: 0/05-informazione#canale
vedi: entropia | correzione

Un canale è un mezzo di trasmissione che può alterare i simboli inviati; la sua capacità è la massima quantità di informazione che l’uscita fornisce sull’ingresso. A ogni velocità inferiore alla capacità esistono codici la cui probabilità di errore è piccola a piacere, mentre a velocità superiori l’errore è inevitabile. Il codice a ripetizione è l’esempio più semplice di ridondanza, e il più dispendioso.

```figura nome=canale momento=4
Lo schema di una comunicazione secondo Shannon, con un codice che ripete ogni bit tre volte.
```

## Cifrario a blocco monouso {#cifrario}
rinvii: 0/05-informazione#segreto | 7/01-bb84#protocollo
vedi: simmetrica | bb84

Cifrario che somma al messaggio, bit per bit, una chiave casuale della stessa lunghezza, impiegata una volta soltanto. Offre segretezza perfetta: il cifrato è compatibile in ugual misura con ogni messaggio, e la sua conoscenza lascia immutate le probabilità di partenza. Shannon dimostrò che una chiave più breve del messaggio esclude questa garanzia, e la difficoltà si trasferisce così alla consegna della chiave.

```figura nome=cifrario momento=4
Lo stesso cifrato corrisponde, con un’altra chiave, a un messaggio diverso.
```

## Funzione unidirezionale {#unidirezionale}
rinvii: 0/05-informazione#computazionale | 8/01-minaccia#famiglie
vedi: pubblica | rsa | shor

Funzione facile da calcolare e difficile da invertire. Ne è un esempio l’elevamento a potenza modulo un numero primo, la cui inversa prende il nome di logaritmo discreto ed è alla base dello scambio di chiavi di Diffie e Hellman. L’esistenza di funzioni unidirezionali è un’ipotesi mai dimostrata, sulla quale poggia tutta la crittografia a chiave pubblica, e che cade per il logaritmo discreto e per la fattorizzazione quando l’avversario dispone dell’algoritmo di Shor.

```figura nome=potenze momento=3
I resti di 3ˣ modulo 17: calcolarne uno è rapido, risalire all’esponente richiede una ricerca.
```

## Spazio delle fasi {#spazio-fasi}
rinvii: fisica/01-stato#fasi | meccanica/01-stato#piano
vedi: caos | meccanica-statistica

Insieme di tutti gli stati di un sistema classico, ciascuno individuato dalle posizioni $q$ e dalle quantità di moto $p$. Per $N$ particelle libere di muoversi in tre dimensioni ha $6N$ dimensioni. Le equazioni di Hamilton assegnano a ogni punto il successivo: per ciascuno passa una sola traiettoria, e il volume di una regione trasportata dal moto rimane costante. Ogni grandezza del sistema è una funzione del punto, e possiede perciò un valore determinato prima di essere misurata.

```figura nome=pendolo momento=2
La traiettoria chiusa di un pendolo che oscilla.
```

## Determinismo e caos {#caos}
rinvii: fisica/01-stato#previsione | fisica/01-stato#determinismo
vedi: spazio-fasi | meccanica-statistica

Una teoria è deterministica quando le sue leggi assegnano a ogni stato un solo futuro. La proprietà riguarda le equazioni, e va distinta dalla prevedibilità, che dipende dalla precisione con cui lo stato è noto. In un sistema caotico la distanza fra due stati vicini cresce in modo esponenziale, e la durata di una previsione aumenta soltanto con il logaritmo della precisione iniziale, sicché un sistema deterministico può essere imprevedibile.

```figura nome=previsione momento=3
Due stati con le prime dieci cifre uguali, dopo otto passi di una legge deterministica.
```

## Campo {#campo}
rinvii: fisica/02-campo#campo | fisica/02-campo#gradi
vedi: interferenza | spazio-fasi

Ente fisico esteso nello spazio, il cui stato è costituito da uno o più valori per ogni punto. Il campo elettromagnetico, descritto dalle equazioni di Maxwell, possiede energia e quantità di moto proprie, e si propaga senza bisogno di un mezzo. In un volume limitato si scompone in oscillazioni elementari, i modi, ciascuna con una frequenza. Onde classiche e stati quantistici seguono lo stesso principio di sovrapposizione lineare; la differenza sta nel numero delle ampiezze, $2n$ per $n$ onde con due componenti e $2^n$ per $n$ qubit.

```figura nome=campo momento=2
Un’onda elettromagnetica, con il campo elettrico e quello magnetico.
```

## Meccanica statistica {#meccanica-statistica}
rinvii: fisica/03-probabilita#distribuzione | fisica/03-probabilita#obiezioni | fisica/03-probabilita#ignoranza
vedi: entropia | landauer | corpo-nero

Teoria che deduce le proprietà dei corpi macroscopici dal moto di un gran numero di particelle. Un macrostato, descritto da poche grandezze osservabili, è realizzato da $W$ microstati, e la sua entropia è $S = k \ln W$. L’avvicinamento all’equilibrio è il passaggio verso macrostati con un numero di microstati immensamente maggiore. La probabilità vi esprime una conoscenza incompleta, poiché dietro a ogni distribuzione esiste un microstato determinato.

```figura nome=meta momento=2
La ripartizione di cento molecole fra le due metà di un recipiente.
```

## Corpo nero {#corpo-nero}
rinvii: fisica/04-corpo-nero#universale | fisica/04-corpo-nero#ottobre
vedi: quanto | meccanica-statistica

Corpo che assorbe tutta la radiazione ricevuta. Lo spettro che esso emette dipende soltanto dalla temperatura, e si realizza in laboratorio con una cavità dotata di un piccolo foro. L’equipartizione classica dell’energia prevede un’emissione che cresce senza limite con la frequenza; la legge di Wien è corretta soltanto alle frequenze alte. La formula proposta da Planck nell’ottobre del 1900 comprende i due casi, e la sua derivazione introdusse la costante $h$ nel conteggio degli stati.

```figura nome=spettro momento=3
La densità di energia secondo Planck, secondo Wien e secondo l’equipartizione.
```

## Quanto di energia {#quanto}
rinvii: fisica/04-corpo-nero#dicembre | fisica/05-quanti#luce | fisica/05-quanti#fotoelettrico
vedi: corpo-nero | modello-bohr

Quantità $h\nu$ nella quale un oscillatore o una radiazione di frequenza $\nu$ scambia energia, dove $h$ è la costante di Planck. L’elemento finito compare nel 1900 come mezzo di conteggio; nel 1905 Einstein lo attribuì alla luce stessa, e ne dedusse che l’energia degli elettroni liberati da un metallo è $h\nu - W$. L’effetto Compton assegna al quanto di luce, che prese più tardi il nome di fotone, anche una quantità di moto, $h\nu/c$.

```figura nome=fotoelettrico momento=3
L’energia degli elettroni liberati da due metalli: la pendenza delle rette è la costante di Planck.
```

## Modello atomico di Bohr {#modello-bohr}
rinvii: fisica/05-quanti#bohr
vedi: quanto | corrispondenza

Modello del 1913, nel quale l’atomo può trovarsi soltanto in certi stati stazionari, privi di irraggiamento, e la luce viene emessa o assorbita nel passaggio fra due di essi, con frequenza data da $h\nu = E_m - E_n$. Per l’idrogeno le energie sono proporzionali a $-1/n^2$, e riproducono la formula di Balmer. Le orbite sono calcolate con la meccanica classica e l’assenza di irraggiamento la contraddice: il modello guidò la ricerca fino al 1925 malgrado l’incoerenza.

```figura nome=atomo momento=2
Il passaggio dal terzo al secondo livello dell’idrogeno, e la luce che ne deriva.
```

## Principio di corrispondenza {#corrispondenza}
rinvii: fisica/05-quanti#programma | fisica/10-ritorno#limite | fisica/10-ritorno#rivoluzione
vedi: modello-bohr | decoerenza

Regola formulata da Bohr, e così chiamata nel 1920, che a ogni passaggio consentito fra due stati stazionari fa corrispondere una componente armonica del moto classico. Bohr la considerava una legge della teoria quantistica, valida per ogni numero quantico, della quale l’accordo con la fisica classica per numeri elevati è una conseguenza. I manuali chiamano spesso con lo stesso nome il solo accordo, o il requisito generale che una teoria spieghi il successo della precedente. Il limite classico richiede ipotesi ulteriori: la media su intervalli piccoli, l’interazione con l’ambiente e pacchetti stretti rispetto alla scala delle forze.

```figura nome=limite momento=3
La posizione di un oscillatore al quarantesimo livello, confrontata con quella classica.
```

## Complementarità {#complementarita}
rinvii: fisica/07-indeterminazione#complementarita | fisica/07-indeterminazione#fenditure
vedi: indeterminazione | fenditure | bb84

Relazione fra due descrizioni che sono entrambe necessarie a esaurire le informazioni ottenibili da un sistema, e che richiedono disposizioni sperimentali incompatibili. Il concetto fu introdotto da Bohr nel 1927. Nella forma quantitativa lega il contrasto $V$ delle frange di interferenza alla distinguibilità $D$ dei cammini mediante la disuguaglianza $D^2 + V^2 \leq 1$: ogni informazione sul cammino, registrata in un altro sistema anche se nessuno la legge, riduce le frange in misura corrispondente.

```figura nome=dualita momento=2
Una traccia parziale del cammino, e le frange che ancora rimangono.
```

## Contestualità {#contestualita}
rinvii: fisica/08-realta#contestualita
vedi: variabili-nascoste | osservabile | pauli

Impossibilità di assegnare a ogni osservabile un valore indipendente dalle altre grandezze misurate con essa. Fu dimostrata da Kochen e Specker nel 1967, per ogni sistema con almeno tre stati distinguibili. Nel quadrato di Mermin e Peres nove osservabili di due qubit sono disposte in una tabella: il prodotto dei valori dovrebbe risultare $+1$ calcolato per righe e $-1$ calcolato per colonne. La conclusione non dipende dallo stato del sistema, e ha impieghi nel calcolo quantistico a profondità costante.

```figura nome=quadrato momento=4
Un’assegnazione di valori che viola la condizione della terza colonna.
```

## Variabili nascoste {#variabili-nascoste}
rinvii: fisica/08-realta#epr | fisica/08-realta#von_neumann | fisica/08-realta#bell
vedi: disuguaglianza | contestualita | onda-pilota

Grandezze che, aggiunte allo stato quantistico, determinerebbero gli esiti delle misure o le loro probabilità. L’argomento di Einstein, Podolsky e Rosen le richiede, se vale la località. Il teorema di Bell mostra che, quando ogni esito dipende soltanto da circostanze locali e le scelte delle misure ne sono indipendenti, la somma $S$ non supera 2; le coppie entangled raggiungono 2,83. Restano ammissibili variabili nascoste non locali, come le posizioni nella teoria di de Broglie e Bohm.

```figura nome=piani momento=3
I sedici modi di fissare gli esiti in anticipo, e il valore di una coppia di Bell.
```

## Problema della misura {#problema-misura}
rinvii: fisica/09-interpretazioni#misura | fisica/09-interpretazioni#schema
vedi: misura | decoerenza | molti-mondi | onda-pilota | collasso

Incompatibilità di tre affermazioni: lo stato quantistico descrive il sistema in modo completo; evolve sempre secondo un’equazione lineare; ogni misura ha un solo esito. Applicando l’equazione all’apparecchio si ottiene infatti una sovrapposizione di indicazioni diverse. Le interpretazioni si distinguono per l’affermazione che abbandonano. La decoerenza spiega perché l’interferenza fra le indicazioni sia inosservabile, e non basta a selezionarne una.

```figura nome=trilemma momento=1
Le tre affermazioni che non possono essere vere insieme.
```

## Teoria di de Broglie e Bohm {#onda-pilota}
rinvii: fisica/09-interpretazioni#bohm
vedi: variabili-nascoste | problema-misura | fenditure

Teoria proposta da de Broglie nel 1927 e sviluppata da Bohm nel 1952, detta anche dell’onda pilota. Le particelle possiedono in ogni istante una posizione, e la funzione d’onda ne determina la velocità con una legge deterministica. La probabilità esprime l’ignoranza della posizione iniziale, e le previsioni coincidono con quelle ordinarie. La velocità di una particella entangled dipende dalla posizione istantanea dell’altra, a qualunque distanza: la non località è esplicita, e non permette di trasmettere segnali.

```figura nome=guida momento=2
Le traiettorie delle particelle dopo due fenditure.
```

## Interpretazione di Everett {#molti-mondi}
rinvii: fisica/09-interpretazioni#everett
vedi: problema-misura | decoerenza

Interpretazione del 1957, nota anche come interpretazione a molti mondi, che applica l’equazione di Schrödinger a ogni sistema, osservatore compreso. Dopo una misura lo stato contiene un termine per ogni esito, in ciascuno dei quali l’osservatore ne ha registrato uno solo, e la decoerenza impedisce ai termini di interferire. Il punto più discusso è il significato della probabilità quando ogni esito si realizza. Deutsch vi trovò la motivazione per definire il calcolatore quantistico universale.

```figura nome=rami momento=3
I quattro termini che si formano dopo due misure, con i loro pesi.
```

## Riduzione dello stato {#collasso}
rinvii: fisica/09-interpretazioni#collasso | fisica/09-interpretazioni#wigner
vedi: problema-misura | misura | born

Passaggio dello stato, a seguito di una misura, a quello corrispondente all’esito ottenuto. Nella formulazione dei manuali è una regola distinta dall’equazione di Schrödinger, e il momento in cui si applica non è definito. Le teorie del collasso, come quella di Ghirardi, Rimini e Weber del 1986, la trasformano in un processo fisico spontaneo, rarissimo per una particella isolata e rapido per un corpo macroscopico, con previsioni che gli esperimenti possono smentire.

```figura nome=trilemma momento=3
Le teorie del collasso rinunciano all’evoluzione lineare.
```

## Numero complesso {#numero-complesso}
rinvii: algebra/01-complessi#definizione | algebra/01-complessi#piano | algebra/01-complessi#esponenziale
vedi: fase | ampiezza

Espressione della forma $a + ib$, dove $a$ e $b$ sono numeri reali e $i^2 = -1$. Si rappresenta come una freccia nel piano, individuata dal modulo, che ne è la lunghezza, e dalla fase, l’angolo con l’asse reale. Nella moltiplicazione i moduli si moltiplicano e le fasi si sommano, sicché un fattore $e^{i\varphi}$ esprime una rotazione. Le ampiezze della teoria quantistica sono numeri di questo tipo.

```figura nome=giro momento=2
Il prodotto di due numeri complessi: una rotazione seguita da un cambiamento di scala.
```

## Spazio vettoriale {#spazio-vettoriale}
rinvii: algebra/02-spazi-basi#definizione | algebra/02-spazi-basi#dimensione | algebra/06-funzioni#lista
vedi: base | sovrapposizione | hilbert

Insieme di oggetti che si possono sommare fra loro e moltiplicare per un numero, con le regole consuete del calcolo. Gli oggetti possono essere frecce, liste di numeri, polinomi, funzioni o stringhe di bit. La dimensione è il numero dei vettori di una base, uguale per tutte le basi. Gli stati di un sistema quantistico formano uno spazio vettoriale complesso, e la possibilità di sommarli è la sovrapposizione.

```figura nome=dimensione momento=2
Lo spazio generato da uno, due e tre vettori indipendenti.
```

## Procedimento di Gram e Schmidt {#gram-schmidt}
rinvii: algebra/03-proiezioni#ortonormali | algebra/03-proiezioni#proiezione
vedi: base | prodotto-scalare

Costruzione che da vettori indipendenti ricava una base ortonormale dello stesso spazio. Si percorrono i vettori uno alla volta, si sottrae da ciascuno la proiezione su quelli già ottenuti e si divide il resto per la sua lunghezza. In aritmetica approssimata l’ordine in cui si eseguono le sottrazioni è importante, perché gli errori di arrotondamento possono distruggere l’ortogonalità quando i vettori di partenza sono quasi allineati.

```figura nome=ortogonali momento=4
Due vettori resi perpendicolari e di lunghezza 1.
```

## Determinante {#determinante}
rinvii: algebra/05-applicazioni#determinante | algebra/07-autovalori#caratteristica
vedi: autovettore | unitario

Numero associato a una matrice quadrata, uguale al rapporto fra l’area, o il volume, dell’immagine di una figura e quella della figura stessa. È negativo se l’orientamento viene rovesciato, ed è zero quando la trasformazione riduce la dimensione e non si può invertire. Il determinante di un prodotto è il prodotto dei determinanti. Gli autovalori di $A$ sono i numeri per i quali $\det(A - \lambda I) = 0$.

```figura nome=determinante momento=1
Un quadrato e la sua immagine; con due colonne scambiate il determinante cambia segno.
```

## Commutatore {#commutatore}
rinvii: algebra/05-applicazioni#commutatore | algebra/05-applicazioni#limite | algebra/08-esponenziale#prodotti
vedi: indeterminazione | pauli | hamiltoniana

Differenza $[A, B] = AB - BA$ fra i prodotti di due operatori nei due ordini. È nullo quando l’ordine è indifferente, e in tal caso i due operatori, se hermitiani, possiedono una base comune di autovettori. Per la posizione e la quantità di moto vale $i\hbar$, una relazione che nessuna coppia di matrici finite può soddisfare. Il suo valore medio determina il limite inferiore della relazione di indeterminazione.

```figura nome=specchi momento=2
Due riflessioni eseguite nei due ordini conducono a posizioni diverse.
```

## Spazio di Hilbert {#hilbert}
rinvii: algebra/06-funzioni#convergenza | algebra/06-funzioni#lista
vedi: spazio-vettoriale | prodotto-scalare | delta

Spazio vettoriale dotato di prodotto scalare e completo, nel quale cioè ogni successione i cui termini si avvicinano indefinitamente fra loro ha un limite appartenente allo spazio. Le funzioni di quadrato integrabile ne sono l’esempio più importante, e gli stati di una particella su una retta vi appartengono. In dimensione finita la completezza è automatica, e la distinzione rispetto a uno spazio con prodotto scalare scompare.

```figura nome=gradini momento=2
La densità di probabilità su un numero crescente di intervalli.
```

## Delta di Dirac {#delta}
rinvii: algebra/06-funzioni#generalizzati
vedi: hilbert | autovettore

Regola che associa a ogni funzione continua il suo valore in un punto. Si può immaginare come il limite di una successione di picchi sempre più alti e stretti con area 1, e nessuna funzione ordinaria raggiunge quel limite. Paul Dirac la introdusse per descrivere gli stati di posizione definita, e Laurent Schwartz le diede una collocazione rigorosa nella teoria delle distribuzioni.

```figura nome=picco momento=2
Tre picchi con area 1, sempre più stretti: la media della funzione tende al valore nel centro.
```

## Teorema spettrale {#spettrale}
rinvii: algebra/07-autovalori#teorema | algebra/07-autovalori#decomposizione | algebra/07-autovalori#funzioni
vedi: autovettore | osservabile | esponenziale

Teorema secondo il quale ogni operatore hermitiano su uno spazio di dimensione finita possiede una base ortonormale di autovettori, con autovalori reali. L’operatore si scrive allora $A = \sum_k a_k P_k$, dove $P_k$ sono i proiettori sui sottospazi degli autovettori, e una funzione di $A$ si ottiene applicandola agli autovalori. La teoria della misura e quella dell’evoluzione ne dipendono; la forma generale, valida anche in dimensione infinita, è dovuta a John von Neumann.

```figura nome=invariante momento=2
La dimostrazione: trovato un autovettore, il piano perpendicolare viene trasformato in sé.
```

## Esponenziale di un operatore {#esponenziale}
rinvii: algebra/08-esponenziale#serie | algebra/08-esponenziale#unitarie | algebra/08-esponenziale#rotazioni
vedi: unitario | spettrale | trotter

Operatore $e^A$ definito dalla somma delle potenze di $A$ divise per i rispettivi fattoriali. Se $H$ è hermitiano, $e^{-iHt/\hbar}$ è unitario, e descrive l’evoluzione di un sistema isolato con energia $H$; gli autovettori restano fermi e ciascuno acquista una fase proporzionale al proprio autovalore. Il teorema di Stone afferma il viceversa: ogni evoluzione unitaria e continua nel tempo ha questa forma.

```figura nome=avvolgimento momento=2
Tre energie su una retta e le fasi corrispondenti su un cerchio.
```

## Formula di Trotter {#trotter}
rinvii: algebra/08-esponenziale#prodotti | algebra/08-esponenziale#classico
vedi: esponenziale | commutatore

Espressione dell’esponenziale di una somma mediante passi alternati, $e^{A+B} = \lim_{n \to \infty}(e^{A/n}e^{B/n})^n$. Quando i due operatori non commutano il prodotto dei due esponenziali è diverso da quello della somma, e l’errore di $n$ passi diminuisce come $1/n$. Su di essa si fonda la simulazione quantistica di un sistema fisico: l’evoluzione complessiva viene ottenuta alternando evoluzioni semplici, ciascuna eseguibile con poche porte.

```figura nome=passi momento=3
Il percorso di uno stato sulla sfera, ottenuto con un numero crescente di passi.
```

## Decomposizione di Schmidt {#schmidt}
rinvii: algebra/09-tensori#schmidt | algebra/09-tensori#pochi_termini
vedi: tensore | entanglement | traccia-parziale

Scrittura di uno stato di due sistemi come somma $\sum_k s_k\ket{u_k}\ket{w_k}$, nella quale i vettori di ciascun sistema sono ortonormali e i coefficienti positivi. Il numero dei termini si chiama rango di Schmidt: vale 1 se e soltanto se lo stato è un prodotto, e misura quanti numeri occorrano per rappresentarlo. Nessuna operazione unitaria eseguita separatamente sui due sistemi modifica i coefficienti.

```figura nome=schmidt momento=2
I coefficienti di uno stato di due qubit in basi che ruotano: a 31,7 gradi ne restano due.
```

## Stato a prodotto di matrici {#prodotto-matrici}
rinvii: algebra/09-tensori#pochi_termini | algebra/09-tensori#classico
vedi: schmidt | gottesman-knill | vantaggio

Rappresentazione di uno stato di molti qubit disposti in fila mediante una matrice per ciascun posto e per ciascun valore. Se il rango di Schmidt di ogni taglio non supera $\chi$, il numero dei dati cresce come $n\chi^2$ e non come $2^n$, e un calcolatore classico può seguire l’evoluzione. Gli stati con molto entanglement richiedono matrici di ordine esponenziale, e sfuggono a questo metodo.

```figura nome=catena momento=3
Otto qubit in fila e il rango di Schmidt di ciascun taglio.
```

## Traccia parziale {#traccia-parziale}
rinvii: algebra/10-densita#parte | algebra/10-densita#evoluzione
vedi: misto | schmidt | decoerenza

Operazione che dalla matrice densità di un sistema composto ricava quella di una sua parte. Si divide la matrice in blocchi, uno per ogni coppia di valori della parte che interessa, e si sostituisce ciascun blocco con la somma dei suoi elementi diagonali. Il risultato contiene tutte le previsioni sulle misure eseguite su quella parte soltanto. Se lo stato complessivo è entangled, la matrice ridotta descrive uno stato misto.

```figura nome=traccia momento=2
La matrice densità di due qubit divisa in blocchi e quella ridotta del primo.
```

## Gruppo {#gruppo}
rinvii: algebra/11-gruppi#gruppi | algebra/11-gruppi#lagrange
vedi: sottogruppo | carattere | periodo

Insieme con un’operazione associativa, un elemento neutro e un inverso per ogni elemento. Ne sono esempi i resti modulo $N$ con la somma, quelli privi di divisori comuni con $N$ rispetto al prodotto, le rotazioni e gli operatori unitari. Il teorema di Lagrange afferma che il numero degli elementi di un sottogruppo divide quello del gruppo, perché le classi laterali lo ripartiscono in parti uguali.

```figura nome=orbita momento=3
I resti invertibili modulo 21 e i cicli della moltiplicazione per 2.
```

## Carattere di un gruppo {#carattere}
rinvii: algebra/11-gruppi#caratteri
vedi: gruppo | fourier | sottogruppo

Funzione che associa a ogni elemento di un gruppo commutativo un numero complesso di modulo 1, trasformando l’operazione del gruppo in una moltiplicazione. Per i resti modulo $N$ i caratteri sono le onde $e^{2\pi ikx/N}$, per le stringhe di bit i segni $(-1)^{k \cdot x}$. La trasformata di Fourier è il passaggio alla base dei caratteri, e porta la sovrapposizione di un sottogruppo nei caratteri che valgono 1 su di esso.

```figura nome=duale momento=3
Gli elementi sovrapposti di un gruppo e le probabilità dei suoi caratteri.
```

## Teorema cinese dei resti {#teorema-cinese}
rinvii: algebra/11-gruppi#cinese
vedi: gruppo | rsa | shor

Se $p$ e $q$ sono privi di divisori comuni, un numero compreso fra 0 e $pq - 1$ è determinato dai suoi resti per $p$ e per $q$, e ogni coppia di resti corrisponde a un numero. I calcoli modulo $pq$ si possono quindi eseguire separatamente sui due moduli, con numeri più piccoli. Il teorema rende veloce la decifrazione di RSA e spiega le quattro radici quadrate di 1 dalle quali l’algoritmo di Shor ricava i fattori.

```figura nome=quadro momento=2
I resti modulo 21 in una tabella di tre righe e sette colonne.
```

## Codice lineare {#codice-lineare}
rinvii: algebra/12-bit#codici | algebra/12-bit#ortogonalita
vedi: equazioni-binarie | correzione | steane

Sottospazio dello spazio delle stringhe di $n$ bit, i cui elementi sono le parole ammesse. Si descrive con una matrice generatrice, le cui righe lo generano, oppure con una matrice di controllo $H$, le cui righe gli sono ortogonali: una stringa è una parola quando $Hx = 0$. La distanza è il minor numero di posizioni in cui due parole differiscono, e un codice con distanza $d$ corregge ogni errore su meno di $d/2$ bit.

```figura nome=intorni momento=2
Il codice a ripetizione di tre bit: ogni errore singolo resta vicino alla parola di partenza.
```

## Hamiltoniana {#hamiltoniana}
rinvii: meccanica/01-stato#energia | meccanica/04-schroedinger#generale
vedi: spazio-fasi | schroedinger | commutatore

Energia di un sistema espressa mediante le posizioni e le quantità di moto. Nella meccanica classica è una funzione, e le sue derivate danno la legge del moto; nella meccanica quantistica è un operatore hermitiano, che determina l’evoluzione mediante l’equazione di Schrödinger e i cui autovalori sono i livelli di energia. Assegnarla equivale a specificare il sistema.

```figura nome=paesaggio momento=2
Un’energia potenziale con due minimi e le traiettorie corrispondenti nel piano delle fasi.
```

## Teorema di Liouville {#liouville}
rinvii: meccanica/01-stato#area | meccanica/05-indeterminazione#classico_nuvola
vedi: spazio-fasi | hamiltoniana | reversibile

Teorema secondo il quale il moto di un sistema hamiltoniano conserva l’area, o il volume, di ogni regione dello spazio delle fasi, per quanto la deformi. Stati distinti restano quindi distinti, e l’incertezza iniziale, misurata dall’area, non aumenta e non diminuisce. Un’operazione logica irreversibile, che fa coincidere stati diversi, è possibile soltanto se l’informazione perduta passa all’ambiente. Il corrispettivo quantistico è l’unitarietà.

```figura nome=area momento=3
Un insieme di stati di un pendolo, la cui area resta la stessa mentre la forma cambia.
```

## Modo normale {#modo}
rinvii: meccanica/02-onde#stazionari | algebra/07-autovalori#perle | meccanica/07-buca#corda
vedi: autovettore | fourier | stato-stazionario

Moto di un sistema composto di parti collegate nel quale tutte oscillano con la stessa frequenza, così che la forma si conserva e ne varia soltanto l’ampiezza. I modi sono gli autovettori della matrice che descrive i richiami fra le parti, e ogni moto è una loro sovrapposizione. Quelli di una corda fissata agli estremi sono sinusoidi, con frequenze multiple della prima.

```figura nome=pizzico momento=2
Una corda pizzicata: la sua forma è in ogni istante una somma di modi.
```

## Velocità di gruppo {#velocita-gruppo}
rinvii: meccanica/02-onde#gruppo | meccanica/02-onde#dispersione
vedi: pacchetto | campo

Velocità $d\omega/dk$ con cui si sposta il profilo di un gruppo di onde con numeri d’onda vicini, in generale diversa dalla velocità di fase $\omega/k$, con cui si muove una singola cresta: sull’acqua profonda ne è la metà, per un elettrone libero il doppio. Un’onda di de Broglie ha velocità di gruppo uguale a quella della particella, e questa coincidenza rese plausibile l’ipotesi.

```figura nome=gruppo momento=1
Un gruppo di onde sull’acqua e una cresta che lo attraversa.
```

## Principio di Fermat {#fermat}
rinvii: meccanica/03-ottica#fermat | meccanica/03-ottica#stazionario | meccanica/03-ottica#maupertuis
vedi: interferenza | hamiltoniana

Principio secondo il quale la luce segue fra due punti un percorso il cui tempo è stazionario, di solito minimo, e dal quale si ricava la legge della rifrazione. La spiegazione viene dalla teoria ondulatoria: la luce percorre tutti i cammini, e soltanto quelli vicini al tempo stazionario hanno fasi concordi e si sommano. Maupertuis ed Euler estesero l’idea ai corpi, sostituendo al tempo l’azione, e Feynman alle ampiezze quantistiche.

```figura nome=rifrazione momento=2
Tre percorsi della luce dall’aria all’acqua, con i tempi impiegati.
```

## Equazione di Schrödinger {#schroedinger}
rinvii: meccanica/04-schroedinger#costruzione | meccanica/04-schroedinger#generale | fisica/06-matrici-onde#schroedinger
vedi: hamiltoniana | stato-stazionario | esponenziale

Legge di evoluzione dello stato di un sistema isolato, $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$, dove $H$ è l’operatore dell’energia. Per una particella su una retta è un’equazione differenziale per la funzione d’onda. È lineare e del primo ordine nel tempo, sicché lo stato iniziale determina i successivi, e conserva la somma delle probabilità perché $H$ è hermitiano. Erwin Schrödinger la pubblicò nel 1926.

```figura nome=elica momento=2
La funzione d’onda di un pacchetto, disegnata come una curva nello spazio.
```

## Corrente di probabilità {#corrente}
rinvii: meccanica/04-schroedinger#probabilita | meccanica/06-barriera#gradino
vedi: schroedinger | tunnel

Quantità di probabilità che attraversa un punto nell’unità di tempo, uguale a $\frac{\hbar}{m}\text{Im}(\psi^*\psi')$. La probabilità contenuta in una regione aumenta di quanto entra e diminuisce di quanto esce: essa si sposta con continuità, senza scomparire in un luogo per ricomparire in un altro. I rapporti fra le correnti dell’onda incidente, di quella riflessa e di quella trasmessa danno le probabilità di riflessione e di trasmissione.

```figura nome=corrente momento=1
La densità di probabilità di una particella fra due pareti, con la corrente che la sposta.
```

## Stato stazionario e livelli di energia {#stato-stazionario}
rinvii: meccanica/04-schroedinger#stazionari | meccanica/07-buca#pareti | meccanica/07-buca#finita
vedi: schroedinger | quanto | modello-bohr

Stato con energia definita, autovettore dell’hamiltoniana. Nel tempo ne cambia soltanto la fase globale, e nessuna probabilità varia. Per una particella confinata le condizioni agli estremi selezionano valori discreti dell’energia, i livelli, come selezionano le frequenze di una corda; la radiazione emessa nel passaggio da un livello a un altro ha frequenza uguale alla differenza divisa per $h$.

```figura nome=pareti momento=1
Il livello inferiore di un elettrone in una buca con pareti di altezza finita.
```

## Pacchetto d’onda {#pacchetto}
rinvii: meccanica/05-indeterminazione#libera | meccanica/02-onde#gruppo
vedi: velocita-gruppo | indeterminazione | coerente

Sovrapposizione di onde con quantità di moto vicine, concentrata in una regione dello spazio. Il centro si muove con la velocità di gruppo, uguale a quella di una particella classica. In assenza di forze la larghezza aumenta, tanto più rapidamente quanto più il pacchetto era stretto, perché le sue componenti hanno velocità diverse. L’effetto è rapidissimo per un elettrone e impercettibile per un granello di polvere.

```figura nome=allargamento momento=3
Due pacchetti con la stessa velocità: quello inizialmente più stretto diventa il più largo.
```

## Effetto tunnel {#tunnel}
rinvii: meccanica/06-barriera#barriera | meccanica/06-barriera#forma | meccanica/07-buca#doppia
vedi: corrente | stato-stazionario | superconduttori

Passaggio di una particella attraverso una regione in cui la sua energia è inferiore a quella potenziale, e nella quale una particella classica non potrebbe entrare. La probabilità diminuisce esponenzialmente con lo spessore della barriera e con la radice della sua altezza e della massa. Spiega la radioattività α, è il principio del microscopio a effetto tunnel e delle memorie a stato solido, e collega i due stati localizzati di una doppia buca.

```figura nome=urto momento=3
Un pacchetto incontra una barriera e si divide in una parte riflessa e una trasmessa.
```

## Oscillatore armonico {#oscillatore}
rinvii: meccanica/08-oscillatore#operatori | meccanica/08-oscillatore#funzioni | meccanica/01-stato#oscillatore
vedi: coerente | quanto | superconduttori

Sistema nel quale la forza di richiamo è proporzionale allo spostamento. I livelli sono equidistanti, $E_n = \hbar\omega(n + \frac{1}{2})$, e si ricavano con due operatori che aggiungono e sottraggono un quanto. Il livello inferiore ha energia diversa da zero. Descrive le vibrazioni delle molecole, ogni modo del campo elettromagnetico e i circuiti superconduttori; l’equidistanza impedisce di usarlo direttamente come qubit.

```figura nome=livelli momento=3
I primi quattro livelli e le rispettive funzioni d’onda.
```

## Stato coerente {#coerente}
rinvii: meccanica/08-oscillatore#moto
vedi: oscillatore | pacchetto

Autovettore dell’operatore di distruzione dell’oscillatore armonico. È un pacchetto gaussiano che oscilla come una particella classica conservando la propria forma, e il numero dei quanti vi segue la distribuzione di Poisson. Schrödinger lo trovò nel 1926; il nome è di Roy Glauber, che nel 1963 se ne servì per descrivere la luce. Un segnale classico applicato a un oscillatore produce sempre stati di questo tipo.

```figura nome=coerente momento=1
Due pacchetti nella stessa parabola: soltanto quello coerente mantiene la propria larghezza.
```

## Teorema di Gleason {#gleason}
rinvii: meccanica/09-postulati#gleason
vedi: born | contestualita

Teorema del 1957 secondo il quale la regola di Born è l’unica possibile, se si richiede che a ogni proiettore sia assegnata una probabilità, che quelle dei risultati di una misura abbiano somma 1 e che il numero assegnato a un proiettore sia lo stesso in tutte le misure in cui esso compare. Vale quando lo spazio ha dimensione almeno 3; per un solo qubit esistono altre regole.

```figura nome=terna momento=2
Un vettore fisso e una terna di assi che ruota: la somma dei quadrati delle proiezioni è sempre 1.
```

## Effetto Zenone quantistico {#zenone}
rinvii: meccanica/09-postulati#zenone
vedi: misura | problema-misura | decoerenza

Rallentamento dell’evoluzione di un sistema prodotto da misure ripetute. Per tempi brevi la probabilità di lasciare lo stato iniziale cresce con il quadrato del tempo; se ogni misura riporta il sistema al principio, $n$ misure in un tempo fissato riducono la probabilità complessiva in proporzione a $1/n$. Il fenomeno fu osservato nel 1990 con ioni di berillio. L’effetto non richiede un osservatore, ed è sufficiente che l’esito venga registrato da un altro sistema.

```figura nome=zenone momento=2
La probabilità di restare nello stato iniziale, con un numero crescente di misure.
```

## Spin {#spin}
rinvii: meccanica/10-spin#due_valori | meccanica/10-spin#precessione | meccanica/10-spin#due_giri
vedi: pauli | bloch | rabi

Momento angolare proprio di una particella, indipendente dal suo moto nello spazio. Per l’elettrone, il protone e il neutrone ogni componente può assumere due soli valori, $\pm\hbar/2$, e gli operatori sono le matrici di Pauli moltiplicate per $\hbar/2$. In un campo magnetico i valori medi precedono come l’asse di una trottola; dopo un giro completo lo stato cambia segno, e ne occorrono due per ritornare a quello iniziale.

```figura nome=precessione momento=1
Uno spin inclinato rispetto al campo, che è verticale: descrive un cono.
```

## Ampiezza di probabilità {#ampiezza}
rinvii: 1/01-cammini#regola | 1/02-qubit#ampiezze | 2/01-vettori#born
vedi: born | interferenza | fase

Numero complesso associato a ciascuna delle alternative di un sistema quantistico. Il quadrato del suo modulo è la probabilità dell’alternativa, la sua fase determina il modo in cui si combina con le altre. Quando più cammini conducono allo stesso esito senza lasciare traccia di quale sia stato seguito, le ampiezze si sommano prima di calcolare il quadrato, e questa regola distingue la teoria quantistica dal calcolo ordinario delle probabilità.

```figura nome=ampiezza momento=2
La freccia rappresenta l’ampiezza, la colonna la probabilità, uguale al quadrato della lunghezza.
```

## Interferenza {#interferenza}
rinvii: 1/01-cammini#interferometro | 1/01-cammini#regola | 5/01-fourier#frequenza
vedi: ampiezza | fenditure | decoerenza

Fenomeno per il quale i contributi di cammini diversi si rinforzano o si elidono, secondo la relazione fra le loro fasi. Un algoritmo quantistico dispone le operazioni in modo che si elidano i contributi agli esiti sbagliati e si rinforzino quelli all’esito cercato. L’interferenza richiede che i cammini restino indistinguibili: se un altro sistema ne conserva traccia, le ampiezze rimangono separate e si sommano le probabilità.

```figura nome=interferometro momento=2
Con cammini di uguale lunghezza la particella esce sempre dalla stessa parte.
```

## Esperimento delle due fenditure {#fenditure}
rinvii: 1/01-cammini#storia | 1/01-cammini#classico
vedi: interferenza | decoerenza

Esperimento nel quale particelle inviate una alla volta attraversano una parete con due aperture e lasciano su uno schermo segni isolati, la cui distribuzione presenta frange chiare e scure. Ogni arrivo è localizzato e imprevedibile; la regolarità appartiene all’insieme degli arrivi, ed è descritta dalla somma delle ampiezze relative alle due aperture. Un dispositivo che registri l’apertura attraversata cancella le frange.

```figura nome=frange momento=4
I punti di arrivo e la distribuzione prevista dalla teoria.
```

## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Sistema quantistico con due stati distinguibili, indicati con $\ket{0}$ e $\ket{1}$, il cui stato generale è la combinazione $\alpha\ket{0} + \beta\ket{1}$ con $|\alpha|^2 + |\beta|^2 = 1$. Una lettura fornisce un solo bit e modifica lo stato, sicché le due ampiezze, pur determinando le probabilità, restano inaccessibili a una singola osservazione. Il termine fu proposto da Benjamin Schumacher in un lavoro pubblicato nel 1995.

```figura nome=bit momento=3
Un bit possiede due posizioni, un qubit una direzione qualsiasi fra due assi perpendicolari.
```

## Sovrapposizione {#sovrapposizione}
rinvii: 1/02-qubit#ampiezze | 1/02-qubit#classico | 4/01-oracoli#interrogazioni | algebra/02-spazi-basi#sovrapposizione
vedi: qubit | hadamard | misura

Combinazione lineare di stati, anch’essa uno stato possibile del sistema. Una sovrapposizione differisce da un’ignoranza sul valore: un qubit nello stato $(\ket{0} + \ket{1})/\sqrt{2}$ torna con certezza a $\ket{0}$ dopo una porta H, mentre un bit casuale rimane tale. La nozione dipende dalla base prescelta, poiché lo stesso stato è un elemento della base formata da $\ket{+}$ e $\ket{-}$.

```circuito
// Confronta una sovrapposizione con un bit casuale.

// Questo qubit resta in sovrapposizione fino alla fine.
qubit q;
// Questo viene letto a metà del programma.
qubit m;
// Conserva l’esito della lettura intermedia.
bit k;
// Porta q in una sovrapposizione.
h q;
// Porta m nella stessa sovrapposizione.
h m;
// Legge m, che diventa un bit casuale.
k = measure m;
// Riporta q a 0 con certezza.
h q;
// Lascia m incerto.
h m;
---
Due qubit ricevono le stesse porte; la lettura intermedia del secondo ne cancella la sovrapposizione.
```

## Sfera di Bloch {#bloch}
rinvii: 1/02-qubit#sfera | 2/04-misura#atteso | 1/04-ambiente#traccia
vedi: qubit | fase | misto

Rappresentazione degli stati di un qubit come punti della superficie di una sfera, a meno di una fase globale. I poli corrispondono a $\ket{0}$ e $\ket{1}$, l’altezza determina le probabilità della lettura, la longitudine la fase relativa; ogni porta su un qubit è una rotazione. I punti interni rappresentano gli stati misti. La figura vale per un solo qubit, e più qubit entangled non si possono descrivere con altrettante sfere.

```figura nome=sfera momento=2
Lo stato è una freccia, e ogni porta la fa ruotare attorno a un asse.
```

## Fase globale e fase relativa {#fase}
rinvii: 1/02-qubit#equatore | 1/02-qubit#sfera | 3/01-leggere#versi
vedi: ampiezza | interferenza | ritorno

La fase globale è un fattore di modulo 1 comune a tutte le ampiezze, privo di conseguenze osservabili. La fase relativa è la differenza fra le fasi di due ampiezze: lascia invariate le probabilità di una lettura immediata e diventa riconoscibile quando un’operazione successiva fa interferire i termini. Gli algoritmi quantistici scrivono il risultato nelle fasi relative, e lo trasformano in probabilità con le ultime porte.

```figura nome=fasi momento=3
Una fase globale ruota insieme le due frecce, una fase relativa ne ruota una sola.
```

## Misura {#misura}
rinvii: 1/02-qubit#ampiezze | 2/03-osservabili#successione | 2/01-vettori#born
vedi: born | osservabile | valore-atteso

Operazione che estrae da un sistema quantistico un esito classico. Le probabilità sono fissate dallo stato attraverso la regola di Born, e dopo la misura il sistema si trova nello stato corrispondente all’esito, così che una ripetizione immediata lo conferma. La misura è l’unica operazione irreversibile del modello a circuiti, e applicare una porta prima della lettura equivale a sceglierne un’altra.

```figura nome=lettura momento=2
Dopo l’esito 1 lo stato è |1⟩, e le ampiezze precedenti sono perdute.
```

## Decoerenza {#decoerenza}
rinvii: 1/04-ambiente#registro | 1/04-ambiente#traccia | 1/04-ambiente#molte
vedi: interferenza | coerenza | correzione

Perdita dell’interferenza prodotta dall’interazione con un ambiente che registra, anche in parte, lo stato del sistema. Il contrasto residuo è il modulo del prodotto scalare fra gli stati che l’ambiente assume nelle due alternative, e diminuisce esponenzialmente con il numero delle particelle coinvolte. Un qubit che abbia perduto del tutto la coerenza si comporta come un bit casuale: per questa ragione la decoerenza è la principale fonte di errore dei dispositivi.

```figura nome=ambiente momento=3
Un qubit incontra una dopo l’altra otto particelle; la colonna è il contrasto residuo.
```

## Tempi di coerenza {#coerenza}
rinvii: 1/03-realizzazione#requisiti | 1/04-ambiente#molte
vedi: decoerenza | profondita

Durate caratteristiche che misurano la qualità di un qubit. In un tempo dell’ordine di $T_1$ il qubit perde energia e passa da $\ket{1}$ a $\ket{0}$; in un tempo dell’ordine di $T_2$ perde la fase relativa. Il rapporto fra $T_2$ e la durata di una porta indica quante operazioni si possano eseguire prima che lo stato sia compromesso, e consente di confrontare tecnologie molto diverse.

```figura nome=tempi momento=3
La probabilità di trovare ancora 1 e il contrasto dell’interferenza, al passare del tempo.
```

## Oscillazioni di Rabi {#rabi}
rinvii: 1/03-realizzazione#rabi | meccanica/10-spin#risonanza
vedi: qubit | bloch

Variazione periodica della probabilità di trovare un sistema nel livello superiore mentre una radiazione risonante agisce su di esso: $P(1) = \sin^2(\Omega t/2)$. La durata dell’impulso determina la porta eseguita, la fase della radiazione l’asse della rotazione. Il metodo proviene dalla risonanza magnetica sviluppata da Isidor Rabi negli anni Trenta, ed è comune a quasi tutte le realizzazioni dei qubit.

```figura nome=impulso momento=3
La probabilità del livello superiore in funzione della durata dell’impulso.
```

## Qubit superconduttore {#superconduttori}
rinvii: 1/03-realizzazione#superconduttori | meccanica/08-oscillatore#circuito
vedi: rabi | coerenza | ioni

Circuito di metallo superconduttore i cui due livelli di energia più bassi rappresentano 0 e 1. Una giunzione Josephson, un sottile strato isolante attraversato da coppie di elettroni, rende diverse le distanze fra i livelli e permette di isolarne due. La frequenza di lavoro, di alcuni gigahertz, impone temperature di pochi centesimi di grado sopra lo zero assoluto, che si ottengono con un refrigeratore a diluizione.

```figura nome=criostato momento=6
I piani di un refrigeratore a diluizione; il processore occupa quello più freddo.
```

## Ioni intrappolati {#ioni}
rinvii: 1/03-realizzazione#altre | 1/03-realizzazione#requisiti
vedi: superconduttori | coerenza

Realizzazione dei qubit mediante atomi privati di un elettrone, sospesi nel vuoto da campi elettrici e comandati da laser o microonde. Due livelli interni di ciascuno ione rappresentano 0 e 1, e la vibrazione comune della fila serve ad accoppiarne due. La proposta, di Ignacio Cirac e Peter Zoller, risale al 1995. I qubit sono identici fra loro e conservano a lungo la coerenza, a prezzo di porte più lente.

```figura nome=ioni momento=3
Due impulsi laser accoppiano due ioni attraverso il moto comune della fila.
```

## Ket e bra {#ket}
rinvii: 2/01-vettori#ket
vedi: prodotto-scalare | base

Notazione introdotta da Paul Dirac nel 1939. Il ket $\ket{\psi}$ è il vettore colonna delle ampiezze di uno stato; il bra $\bra{\psi}$ è il vettore riga delle ampiezze coniugate. Accostandoli si forma il numero $\braket{\phi}{\psi}$, mentre nell’ordine opposto $\ket{\psi}\bra{\phi}$ è una matrice. La condizione di normalizzazione si scrive $\braket{\psi}{\psi} = 1$.

```figura nome=braket momento=4
Il bra e il ket dello stesso stato: la somma dei prodotti è 1.
```

## Base {#base}
rinvii: 2/01-vettori#ket | 2/01-vettori#base | algebra/02-spazi-basi#cambio
vedi: ket | misura | hadamard

Insieme di vettori con i quali ogni stato si scrive in un solo modo come combinazione. È ortonormale quando i vettori hanno lunghezza 1 e sono perpendicolari fra loro, e in tal caso a ogni base corrisponde una misura. La base computazionale è formata da $\ket{0}$ e $\ket{1}$, quella di Hadamard da $\ket{+}$ e $\ket{-}$. Un esito certo in una base può essere del tutto casuale in un’altra.

```figura nome=basi momento=2
La stessa freccia, proiettata sugli assi di due basi, dà probabilità diverse.
```

## Regola di Born {#born}
rinvii: 2/01-vettori#born | 1/01-cammini#storia | algebra/03-proiezioni#misura
vedi: ampiezza | misura

Regola che assegna le probabilità degli esiti di una misura: se gli esiti corrispondono ai vettori ortonormali $\ket{e_k}$, l’esito $k$ si presenta con probabilità $|\braket{e_k}{\psi}|^2$. Le probabilità sommano a 1 per il teorema di Pitagora, poiché il quadrato della lunghezza di un vettore è la somma dei quadrati delle sue proiezioni. Max Born la formulò nel 1926, in una nota aggiunta durante la correzione delle bozze.

```figura nome=quadrati momento=2
Le aree dei quadrati costruiti sulle proiezioni sono le probabilità dei due esiti.
```

## Prodotto scalare e distinguibilità {#prodotto-scalare}
rinvii: 2/01-vettori#ket | 2/01-vettori#distinguibilita | algebra/03-proiezioni#prodotto
vedi: ket | clonazione | bb84

Numero complesso $\braket{\phi}{\psi}$ che misura quanto due stati si assomiglino. Quando è nullo gli stati sono ortogonali, e una misura li distingue con certezza; quando il suo modulo è 1 coincidono, a meno di una fase. Nei casi intermedi nessuna misura riesce sempre a riconoscere quale dei due sia stato preparato, impossibilità sulla quale si fonda la distribuzione quantistica delle chiavi.

```figura nome=distinguere momento=2
Al diminuire dell’angolo il prodotto cresce, e i due stati diventano più difficili da distinguere.
```

## Operatore unitario {#unitario}
rinvii: 2/02-porte#unitarieta | 2/02-porte#linearita | 2/02-porte#comporre | algebra/08-esponenziale#unitarie
vedi: hadamard | circuito | reversibile

Trasformazione lineare $U$ che soddisfa $U^\dagger U = I$, dove $U^\dagger$ si ottiene trasponendo e coniugando la matrice. Conserva le lunghezze e i prodotti scalari, e possiede come inversa la propria aggiunta. Ogni evoluzione di un sistema quantistico isolato è di questo tipo, e una porta quantistica è un operatore unitario su uno o più qubit. Le colonne della matrice sono le immagini dei vettori della base.

```figura nome=prodotto momento=3
La matrice di H applicata a uno stato: ogni colonna è moltiplicata per l’ampiezza corrispondente.
```

## Porta di Hadamard {#hadamard}
rinvii: 2/02-porte#linearita | 1/02-qubit#equatore | 4/02-bernstein#circuito
vedi: base | unitario | qft

Porta su un qubit, indicata con H, che trasforma $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$, e viceversa. Applicata a tutti i qubit di un registro in $\ket{0 \ldots 0}$ produce la sovrapposizione uniforme di tutte le stringhe, dalla quale parte la maggior parte degli algoritmi; applicata alla fine converte le differenze di fase in differenze di probabilità. Coincide con la trasformata di Fourier su un qubit.

```circuito
// Trasforma un cambio di segno in un’inversione.

// Il qubit parte da 0.
qubit q;
// Porta q in |+⟩.
h q;
// Cambia il segno del termine 1, e porta q in |−⟩.
z q;
// Converte la differenza di segno nel valore 1.
h q;
---
Fra due porte H un cambio di segno diventa un’inversione: HZH = X.
```

## Matrici di Pauli {#pauli}
rinvii: 2/03-osservabili#hermitiani | 7/05-codici#errori
vedi: osservabile | stabilizzatore | sindrome

Le tre matrici X, Y e Z, che insieme con la matrice identica permettono di scrivere ogni operatore su un qubit. Come porte, X scambia $\ket{0}$ e $\ket{1}$, Z cambia il segno di $\ket{1}$, Y compie entrambe le operazioni a meno di una fase, e ciascuna è una mezza rotazione della sfera di Bloch attorno a un asse. Come osservabili hanno i valori $\pm 1$. Due matrici di Pauli diverse anticommutano, e su questa proprietà si fondano i codici di correzione.

```circuito
// Applica le tre matrici di Pauli a tre qubit in |+⟩.

// Un registro di tre qubit.
qubit[3] q;
// Porta tutti i qubit in |+⟩.
h q;
// X lascia |+⟩ immutato.
x q[2];
// Y ne inverte la fase relativa, a meno di una fase globale.
y q[1];
// Z trasforma |+⟩ in |−⟩.
z q[0];
---
Le porte X, Y e Z, ciascuna su un qubit preparato in |+⟩.
```

## Autovettore e autovalore {#autovettore}
rinvii: 2/03-osservabili#autovalori | 5/01-fourier#frequenza | algebra/07-autovalori#hermitiane
vedi: osservabile | stima-fase

Un vettore non nullo è autovettore di un operatore quando questo si limita a moltiplicarlo per un numero, il corrispondente autovalore: $A\ket{a} = a\ket{a}$. Gli autovalori di un’osservabile sono i risultati possibili della misura, e gli autovettori gli stati nei quali il risultato è certo. Gli autovalori di un operatore unitario hanno modulo 1, e sono quindi determinati da una fase, che l’algoritmo di stima della fase permette di leggere.

```figura nome=autovettori momento=3
La porta X riflette le frecce rispetto alla bisettrice, e lascia ferma quella che vi giace sopra.
```

## Osservabile {#osservabile}
rinvii: 2/03-osservabili#hermitiani | 2/03-osservabili#successione
vedi: autovettore | valore-atteso | indeterminazione

Grandezza fisica rappresentata da un operatore hermitiano, cioè uguale alla propria aggiunta. I suoi autovalori sono numeri reali, e sono i soli risultati che una misura possa dare; i suoi autovettori formano una base ortonormale. Dopo la misura il sistema si trova nell’autovettore corrispondente al risultato. La lettura di un qubit è la misura dell’osservabile Z, con il valore $+1$ per l’esito 0 e $-1$ per l’esito 1.

```figura nome=magneti momento=3
Magneti in successione, ciascuno dei quali misura una componente dello spin.
```

## Osservabili compatibili e indeterminazione {#indeterminazione}
rinvii: 2/03-osservabili#compatibili | 2/04-misura#indeterminazione | fisica/07-indeterminazione#significati | meccanica/05-indeterminazione#robertson
vedi: osservabile | stabilizzatore

Due osservabili sono compatibili quando i loro operatori commutano, e possiedono allora una base comune di autovettori. Se non commutano, le loro dispersioni in uno stesso stato soddisfano la disuguaglianza $\Delta A\,\Delta B \geq |\langle AB - BA \rangle|/2$, della quale il principio di Heisenberg per posizione e velocità è un caso particolare. Le componenti X e Z di un qubit sono incompatibili; i prodotti $X \otimes X$ e $Z \otimes Z$ su due qubit commutano, e si possono quindi misurare insieme.

```circuito
// Applica le stesse due porte in ordine opposto.

// Il primo qubit riceve X e poi Z.
qubit a;
// Il secondo riceve Z e poi X.
qubit b;
// Inverte a.
x a;
// Cambia il segno del termine 1 di b, che è assente.
z b;
// Cambia il segno di a, che vale 1.
z a;
// Inverte b, il cui segno resta positivo.
x b;
---
Le porte X e Z in due ordini diversi: i risultati differiscono per il segno.
```

## Valore atteso {#valore-atteso}
rinvii: 2/04-misura#atteso | 2/04-misura#precisione
vedi: osservabile | amplificazione

Media dei risultati di un’osservabile su un gran numero di copie dello stesso stato, $\langle A \rangle = \bra{\psi}A\ket{\psi}$, in generale diversa da ciascuno dei risultati possibili. L’errore della stima diminuisce come l’inverso della radice quadrata del numero delle misure, sicché una cifra decimale in più ne richiede cento volte tante. I tre valori attesi di X, Y e Z sono le coordinate dello stato sulla sfera di Bloch.

```figura nome=medie momento=3
La media dei risultati si avvicina al valore atteso al crescere del numero delle misure.
```

## Prodotto tensoriale {#tensore}
rinvii: 2/05-tensore#prodotto | 2/05-tensore#criterio | algebra/09-tensori#costruzione
vedi: entanglement | circuito

Operazione che compone gli spazi degli stati di più sistemi. Se due qubit indipendenti hanno ampiezze $(a_0, a_1)$ e $(b_0, b_1)$, le quattro ampiezze della coppia sono i prodotti $a_i b_j$. Lo spazio di $n$ qubit ha $2^n$ dimensioni, e la crescita esponenziale del numero delle ampiezze rende difficile la simulazione classica. Gli stati che non si scrivono come prodotto sono entangled.

```figura nome=tensore momento=2
Le quattro ampiezze in tabella: ogni casella è il prodotto della riga per la colonna.
```

## Entanglement {#entanglement}
rinvii: 2/05-tensore#criterio | 2/05-tensore#correlazione | 3/01-leggere#coppia
vedi: tensore | stati-di-bell | disuguaglianza

Proprietà di uno stato di più sistemi che non si può scrivere come prodotto di stati dei singoli componenti. Lo stato dell’insieme è perfettamente determinato, quello di ciascuna parte, considerata separatamente, è incerto. Le correlazioni che ne derivano superano quelle ottenibili con informazioni condivise in anticipo, e tuttavia non consentono di trasmettere segnali. Il termine traduce la parola *Verschränkung*, introdotta da Erwin Schrödinger nel 1935.

```figura nome=coppia momento=3
La preparazione di una coppia di Bell: dopo la CNOT restano i soli termini 00 e 11.
```

## Disuguaglianza di Bell {#disuguaglianza}
rinvii: 2/05-tensore#bell | 2/05-tensore#classico
vedi: entanglement | stati-di-bell

Limite soddisfatto da ogni teoria nella quale i risultati delle misure dipendano soltanto da circostanze locali, indipendenti dalla scelta delle misure. Nella versione di Clauser, Horne, Shimony e Holt la somma di quattro valori medi non può superare 2, mentre una coppia di Bell raggiunge $2\sqrt{2}$. Gli esperimenti hanno confermato il valore quantistico. In un gioco fra due persone che non comunicano la disuguaglianza corrisponde a un vantaggio quantistico dimostrato senza ipotesi di complessità.

```figura nome=disuguaglianza momento=2
I quattro termini e la loro somma, che nella coppia di Bell supera il limite classico.
```

## Stato misto ed entropia di von Neumann {#misto}
rinvii: 7/02-superdensa#entropia | 1/04-ambiente#traccia | 2/05-tensore#criterio | algebra/10-densita#incerte | algebra/10-densita#entropia
vedi: bloch | entropia | entanglement

Condizione di un sistema al quale non si può attribuire un solo vettore di stato, perché è entangled con altri o perché la sua preparazione è incerta. Un qubit in uno stato misto occupa un punto interno della sfera di Bloch. L’entropia di von Neumann ne misura l’incertezza: vale 0 sulla superficie, 1 bit al centro. Per una coppia di Bell l’insieme ha entropia nulla e ciascuna parte 1 bit, una situazione che nella teoria classica è impossibile.

```figura nome=misto momento=2
Al diminuire della lunghezza della freccia aumenta l’entropia del qubit.
```

## Circuito quantistico {#circuito}
rinvii: 3/01-leggere#lettura | 3/01-leggere#coppia
vedi: unitario | universale | circuito-booleano

Descrizione di un calcolo come successione di porte applicate a un registro di qubit, seguita dalla misura. Ogni linea rappresenta un qubit, il tempo scorre da sinistra a destra, e l’ordine delle porte è opposto a quello dei fattori nel prodotto di matrici. Come nel caso classico, un algoritmo corrisponde a una famiglia di circuiti che un procedimento classico efficiente deve essere in grado di costruire.

```circuito
// Prepara una coppia di Bell e la misura.

// Il registro contiene due qubit.
qubit[2] q;
// Due bit conservano gli esiti.
bit[2] c;
// Porta il primo qubit in una sovrapposizione.
h q[1];
// Estende il valore del primo qubit al secondo.
cx q[1], q[0];
// Legge i due qubit.
c = measure q;
---
Un circuito completo: preparazione, porte, misura.
```

## Porta CNOT {#cnot}
rinvii: 3/01-leggere#coppia | 3/01-leggere#versi | 1/04-ambiente#registro
vedi: toffoli | entanglement | ritorno

Porta su due qubit che inverte il secondo, detto bersaglio, quando il primo, detto controllo, vale 1. Sugli stati di base si comporta come la porta XOR reversibile; su una sovrapposizione del controllo produce entanglement. Insieme con le porte su un solo qubit è sufficiente a comporre qualunque trasformazione unitaria. Racchiusa fra porte H, essa si presenta con i ruoli di controllo e bersaglio scambiati.

```circuito
// Scambia controllo e bersaglio di una CNOT per mezzo di quattro porte H.

// Il qubit che appare come controllo.
qubit a;
// Il qubit che appare come bersaglio.
qubit b;
// Cambia la base di a.
h a;
// Cambia la base di b.
h b;
// Nelle nuove basi è b a comandare a.
cx a, b;
// Ripristina la base di a.
h a;
// Ripristina la base di b.
h b;
---
Fra porte H il controllo e il bersaglio si scambiano i ruoli.
```

## Porta di Toffoli {#toffoli}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#ausiliari
vedi: reversibile | cnot | ausiliario

Porta su tre qubit che inverte il terzo quando i primi due valgono 1: $(a, b, c) \mapsto (a, b, c \oplus ab)$. È reversibile, e con il terzo ingresso fissato a 0 o a 1 realizza le porte AND e NAND: ogni calcolo classico si può dunque eseguire con sole porte di Toffoli e qualche bit ausiliario. Permette così di trasferire su un calcolatore quantistico qualunque procedimento classico, con un numero di porte paragonabile.

```circuito
// Calcola la congiunzione di due bit su un terzo.

// Il primo ingresso.
qubit a;
// Il secondo ingresso.
qubit b;
// Riceve il risultato.
qubit r;
// Assegna 1 al primo ingresso.
x a;
// Assegna 1 al secondo ingresso.
x b;
// Scrive in r la congiunzione, che vale 1.
ccx a, b, r;
---
La porta di Toffoli come AND: il risultato compare sul terzo qubit.
```

## Porte di fase S, T e P {#porta-di-fase}
rinvii: 1/02-qubit#equatore | 3/01-leggere#universalita | 5/01-fourier#quantistica
vedi: fase | universale | qft

Porte che moltiplicano per un fattore di modulo 1 l’ampiezza di $\ket{1}$ e lasciano invariata quella di $\ket{0}$. L’angolo è $\pi$ per la Z, $\pi/2$ per la S, $\pi/4$ per la T, arbitrario per la P. Sulla sfera di Bloch sono rotazioni attorno all’asse verticale. La T occupa una posizione particolare: aggiunta a H e CNOT rende universale l’insieme, e nei calcoli protetti dagli errori è la porta più costosa.

```circuito
// Compone una porta Z con due S, e una S con due T.

// Il registro contiene due qubit.
qubit[2] q;
// Porta entrambi i qubit in |+⟩.
h q;
// Prima metà di una Z.
s q[1];
// Seconda metà: il primo qubit è ora in |−⟩.
s q[1];
// Prima metà di una S.
t q[0];
// Seconda metà: la fase relativa è di 90°.
t q[0];
---
Due porte S equivalgono a una Z, due porte T a una S.
```

## Insieme universale di porte {#universale}
rinvii: 3/01-leggere#universalita | 0/03-circuiti#porte
vedi: porta-di-fase | cnot | gottesman-knill

Insieme di porte con il quale si può realizzare, o approssimare con la precisione desiderata, qualunque trasformazione unitaria. Le porte su un qubit e la CNOT bastano a ottenerle tutte esattamente; un insieme finito come H, T e CNOT le approssima, e il teorema di Solovay–Kitaev assicura che il numero di porte cresce soltanto come una potenza del logaritmo della precisione. L’universalità riguarda ciò che si può costruire, e lascia indeterminato il costo.

```circuito
// Una breve successione di porte dell’insieme H, T, CNOT.

// Il registro contiene due qubit.
qubit[2] q;
// Crea una sovrapposizione sul primo qubit.
h q[1];
// Ne ruota la fase di 45°.
t q[1];
// Lega i due qubit.
cx q[1], q[0];
// Ruota la fase del secondo.
t q[0];
// Scioglie il legame, e lascia la fase sul primo.
cx q[1], q[0];
// Trasforma la fase in una differenza di probabilità.
h q[1];
---
Le porte H, T e CNOT, sufficienti ad approssimare ogni trasformazione.
```

## Dimensione e profondità {#profondita}
rinvii: 3/01-leggere#universalita
vedi: circuito | coerenza

Due misure del costo di un circuito. La dimensione è il numero totale delle porte; la profondità, da confrontare con il tempo di coerenza del dispositivo, è il numero dei passi necessari quando si eseguono insieme le porte che agiscono su qubit diversi. Due circuiti con lo stesso effetto e la stessa dimensione possono avere profondità differenti, secondo l’ordine in cui le porte vengono disposte.

```circuito
// Lega quattro qubit con tre CNOT in due soli passi, dopo la porta H.

// Il registro contiene quattro qubit.
qubit[4] q;
// Crea la sovrapposizione iniziale.
h q[1];
// Estende il valore al qubit 2.
cx q[1], q[2];
// Estende il valore al qubit 3, partendo dal 2.
cx q[2], q[3];
// Estende il valore al qubit 0, nello stesso passo della precedente.
cx q[1], q[0];
---
Quattro porte in tre passi: le ultime due CNOT agiscono insieme.
```

## Ritorno di fase {#ritorno}
rinvii: 3/01-leggere#versi | 3/03-deutsch#deutsch | 6/01-quattro#operazioni
vedi: fase | oracolo | deutsch-jozsa

Meccanismo per il quale una porta controllata lascia immutato il bersaglio e modifica la fase del controllo. Si verifica quando il bersaglio è un autovettore dell’operazione: con il bersaglio in $\ket{-}$, l’inversione equivale a un fattore $-1$, che si trasferisce sui termini in cui il controllo vale 1. Per questa via il valore di una funzione diventa un segno, e quasi tutti gli algoritmi quantistici ne fanno uso.

```figura nome=deutsch momento=2
I segni prodotti dall’oracolo e le ampiezze dopo l’ultima porta, nell’algoritmo di Deutsch.
```

## Qubit ausiliario {#ausiliario}
rinvii: 3/02-reversibile#ausiliari | 3/02-reversibile#pulire
vedi: reversibile | decoerenza | oracolo

Qubit aggiuntivo, inizialmente in $\ket{0}$, che conserva i valori intermedi di un calcolo. Alla fine deve essere riportato al valore iniziale: se conserva una traccia dell’ingresso è entangled con esso, e impedisce ai termini di interferire come farebbe un ambiente. Il procedimento di Bennett esegue il calcolo, copia il risultato e applica le porte inverse nell’ordine opposto.

```figura nome=pulizia momento=4
Il blocco inverso riporta a zero gli ausiliari dopo che il risultato è stato copiato.
```

## Algoritmo di Deutsch–Jozsa {#deutsch-jozsa}
rinvii: 3/03-deutsch#jozsa | 3/03-deutsch#deutsch | 3/03-deutsch#confronto
vedi: ritorno | oracolo | bernstein-vazirani

Algoritmo che stabilisce con una sola interrogazione se una funzione su $n$ bit, della quale si sa che è costante oppure bilanciata, appartenga al primo o al secondo tipo. Un procedimento classico esatto richiede fino a $2^{n-1} + 1$ valutazioni, uno probabilistico ne richiede poche con un errore piccolo a piacere. Il caso di un solo bit, proposto da David Deutsch nel 1985, fu il primo esempio di vantaggio quantistico.

```circuito
// Riconosce che la funzione x1 XOR x0 è bilanciata.

// Il registro dell’ingresso.
qubit[2] a;
// Il bersaglio dell’oracolo.
qubit b;
// Conserva la lettura.
bit[2] c;
// Porta il bersaglio in 1.
x b;
// Crea la sovrapposizione degli ingressi.
h a;
// Porta il bersaglio in |−⟩, per il ritorno di fase.
h b;
// Prima parte dell’oracolo.
cx a[1], b;
// Seconda parte dell’oracolo.
cx a[0], b;
// Fa interferire i termini.
h a;
// Un esito diverso da 00 indica una funzione bilanciata.
c = measure a;
---
Il circuito per una funzione bilanciata di due bit.
```

## Oracolo e interrogazioni {#oracolo}
rinvii: 4/01-oracoli#interrogazioni | 4/01-oracoli#relativizzazione | 3/02-reversibile#forma
vedi: ritorno | vantaggio | limite

Dispositivo che restituisce i valori di una funzione, e del quale si conta il numero delle consultazioni trascurando il funzionamento interno. Nel caso quantistico è l’operatore unitario $U_f\ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$. La complessità in interrogazioni è il minimo numero di consultazioni sufficiente a risolvere un problema, e in questo modello si dimostrano separazioni fra calcolo classico e quantistico che nel tempo di calcolo restano congetture.

```figura nome=oracolo momento=4
L’oracolo interrogato con una sovrapposizione dei quattro ingressi.
```

## Classe BQP {#bqp}
rinvii: 4/01-oracoli#calcolabilita | 4/01-oracoli#fisica | 8/04-conclusione#vantaggi
vedi: bpp | p-np | vantaggio

Classe dei problemi che un calcolatore quantistico risolve in tempo polinomiale con probabilità di errore non superiore a 1/3. Contiene BPP ed è contenuta in PSPACE: ogni calcolo quantistico si può simulare con poca memoria e molto tempo. Si ritiene che comprenda problemi estranei a BPP, come la fattorizzazione, e che non contenga i problemi NP-completi; nessuna delle due affermazioni è dimostrata.

```figura nome=quantistiche momento=4
Le classi P, BPP, BQP e PSPACE, dalla più ristretta alla più ampia.
```

## Algoritmo di Bernstein–Vazirani {#bernstein-vazirani}
rinvii: 4/02-bernstein#circuito | 4/02-bernstein#problema | 4/02-bernstein#caso
vedi: oracolo | hadamard | simon

Algoritmo che determina una stringa $s$ di $n$ bit nascosta in una funzione $f(x) = s \cdot x$, interrogandola una volta sola. Un procedimento classico ha bisogno di $n$ interrogazioni, perché ciascuna fornisce al più un bit. L’oracolo scrive nei segni delle ampiezze il prodotto scalare fra $s$ e l’ingresso, e una seconda serie di porte H concentra lo stato sull’etichetta $s$.

```figura nome=segni momento=2
I segni delle otto ampiezze dopo l’oracolo, per la stringa 101.
```

## Algoritmo di Simon {#simon}
rinvii: 4/03-simon#circuito | 4/03-simon#limite | 4/03-simon#significato
vedi: equazioni-binarie | sottogruppo | shor

Algoritmo che trova la stringa $s$ di una funzione che assume lo stesso valore su $x$ e su $x \oplus s$, e valori diversi in ogni altro caso. Ogni esecuzione fornisce una stringa ortogonale a $s$, e un numero di esecuzioni proporzionale a $n$ è sufficiente; un procedimento classico richiede un numero di interrogazioni dell’ordine di $2^{n/2}$. Ispirò a Peter Shor l’algoritmo per la ricerca del periodo.

```figura nome=collisioni momento=4
Un procedimento classico cerca due ingressi con lo stesso valore, che rivelano la stringa.
```

## Equazioni binarie {#equazioni-binarie}
rinvii: 4/03-simon#equazioni | algebra/12-bit#eliminazione
vedi: simon | lwe

Sistema di equazioni lineari nel quale i coefficienti e le incognite valgono 0 o 1 e le somme si eseguono modulo 2. Ogni lettura dell’algoritmo di Simon ne fornisce una, della forma $s \cdot y = 0$, che dimezza il numero delle stringhe ancora possibili quando è indipendente dalle precedenti. Con $n - 1$ equazioni indipendenti resta una sola stringa non nulla, che l’eliminazione di Gauss determina in tempo polinomiale.

```figura nome=candidati momento=2
Ogni lettura esclude una parte delle stringhe ancora possibili.
```

## Problema del sottogruppo nascosto {#sottogruppo}
rinvii: 4/03-simon#significato | 5/02-periodo#classico
vedi: simon | periodo | reticolo

Formulazione comune alla maggior parte degli algoritmi quantistici con vantaggio esponenziale. Una funzione definita su un gruppo è costante sulle classi laterali di un sottogruppo ignoto e assume valori diversi su classi diverse; si chiede il sottogruppo. Il problema di Simon, la ricerca del periodo e il logaritmo discreto ne sono casi particolari, con gruppi commutativi. Per i gruppi non commutativi non si conosce un metodo generale efficiente, e a uno di essi sono collegati i problemi sui reticoli.

```circuito
// Una esecuzione dell’algoritmo di Simon con s = 11.

// Il registro dell’ingresso.
qubit[2] a;
// Il registro del valore.
qubit b;
// Conserva la lettura.
bit[2] c;
// Crea la sovrapposizione degli ingressi.
h a;
// Prima parte della funzione x1 XOR x0, uguale per x e per x XOR 11.
cx a[1], b;
// Seconda parte della funzione.
cx a[0], b;
// La trasformata del gruppo delle stringhe.
h a;
// Fornisce 00 oppure 11, ortogonali a s.
c = measure a;
---
Lo schema comune: sovrapposizione, funzione, trasformata, lettura.
```

## Vantaggio quantistico {#vantaggio}
rinvii: 8/04-conclusione#vantaggi | 8/04-conclusione#esperimento | 4/01-oracoli#relativizzazione
vedi: bqp | oracolo | limite

Riduzione del costo che un procedimento quantistico offre rispetto a ogni procedimento classico, oppure al migliore conosciuto. Può essere dimostrata in un modello a interrogazioni, come per Simon e per Grover, fondata sull’assenza di algoritmi classici efficienti, come per Shor, oppure osservata in un esperimento. Le tre situazioni hanno valore diverso, e un’affermazione sul vantaggio va sempre accompagnata dall’indicazione di quale si tratti.

```figura nome=vantaggio momento=3
Le interrogazioni necessarie al problema di Simon, a meno di fattori costanti.
```

## Trasformata di Fourier discreta {#fourier}
rinvii: 5/01-fourier#discreta | 5/01-fourier#quantistica | algebra/04-fourier#finita
vedi: qft | periodo

Trasformazione che scompone una successione di $Q$ numeri nelle sue componenti periodiche. Ogni elemento del risultato è una somma dei dati, ciascuno moltiplicato per un numero complesso di modulo 1 la cui fase avanza con regolarità. Una successione che si ripete con periodo $r$ ha come trasformata una serie di picchi a distanza $Q/r$. L’algoritmo rapido di Cooley e Tukey la calcola con un numero di operazioni proporzionale a $Q \log Q$.

```figura nome=fasori momento=2
Le fasi delle ampiezze avanzano della stessa quantità da un’etichetta alla successiva.
```

## Trasformata di Fourier quantistica {#qft}
rinvii: 5/01-fourier#quantistica | 5/01-fourier#frequenza | 5/01-fourier#classico
vedi: fourier | stima-fase | porta-di-fase

Operatore unitario, abbreviato in QFT, che applica la trasformata di Fourier discreta alle ampiezze di un registro. Su $n$ qubit richiede circa $n^2/2$ porte, mentre la trasformata classica opera su tutti i $2^n$ numeri. Le ampiezze trasformate restano però inaccessibili, e la QFT è utile quando lo stato ha una struttura periodica, che una sola lettura permette di riconoscere.

```circuito
// La trasformata di Fourier su tre qubit.

// Il registro contiene tre qubit.
qubit[3] q;
// Contributo della cifra più significativa.
h q[2];
// Aggiunge un quarto di giro se la seconda cifra vale 1.
cp(pi/2) q[1], q[2];
// Aggiunge un ottavo di giro se la terza cifra vale 1.
cp(pi/4) q[0], q[2];
// Ripete il procedimento sul secondo qubit.
h q[1];
// Aggiunge il contributo dell’ultima cifra.
cp(pi/2) q[0], q[1];
// Conclude con l’ultimo qubit.
h q[0];
// Riordina le cifre.
swap q[0], q[2];
---
Tre porte H, tre fasi controllate e uno scambio finale.
```

## Stima della fase {#stima-fase}
rinvii: 5/01-fourier#frequenza | 5/02-periodo#schema | 6/03-amplificazione#stima
vedi: qft | autovettore | shor

Algoritmo che determina la fase $\phi$ dell’autovalore $e^{2\pi i\phi}$ di un operatore unitario, dato un suo autovettore. Le potenze dell’operatore, controllate dai qubit di un registro, vi trasferiscono la fase per mezzo del ritorno di fase; la trasformata di Fourier inversa la converte in un numero binario. Con $n$ qubit la lettura è esatta se $\phi$ è un multiplo di $2^{-n}$, altrimenti fornisce con alta probabilità uno dei multipli più vicini.

```circuito
// Legge la fase della porta T, un ottavo di giro.

// Il registro che riceverà le tre cifre.
qubit[3] a;
// L’autovettore di T con autovalore diverso da 1.
qubit v;
// Conserva la lettura.
bit[3] c;
// Prepara l’autovettore.
x v;
// Crea la sovrapposizione delle potenze.
h a;
// La potenza di peso 1.
cp(pi/4) a[0], v;
// La potenza di peso 2.
cp(pi/2) a[1], v;
// La potenza di peso 4.
cp(pi) a[2], v;
// Comincia la trasformata inversa, con lo scambio.
swap a[0], a[2];
// Ricava la prima cifra.
h a[0];
// Ne sottrae il contributo dalla seconda.
cp(-pi/2) a[0], a[1];
// Ricava la seconda cifra.
h a[1];
// Sottrae dalla terza il contributo della prima.
cp(-pi/4) a[0], a[2];
// Sottrae quello della seconda.
cp(-pi/2) a[1], a[2];
// Ricava la terza cifra.
h a[2];
// Legge 001, cioè 1/8.
c = measure a;
---
La stima della fase della porta T: l’esito 001 corrisponde a 1/8 di giro.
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
Un rettangolo riempito con quadrati: il loro numero dà i termini della frazione continua.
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

Algoritmo che trova uno fra $M$ elementi con una proprietà assegnata in un insieme di $N$, con un numero di interrogazioni dell’ordine di $\sqrt{N/M}$. Ogni iterazione compone due riflessioni, l’oracolo e il diffusore, e fa ruotare lo stato di un angolo fisso verso le soluzioni. Proseguendo oltre il numero ottimale di iterazioni la probabilità di successo diminuisce. Fu pubblicato da Lov Grover nel 1996.

```figura nome=rotazione momento=3
Lo stato ruota nel piano generato dalle soluzioni e dagli altri elementi.
```

## Diffusore {#diffusore}
rinvii: 6/01-quattro#operazioni | 6/01-quattro#diffusore
vedi: grover | amplificazione

Seconda operazione di ogni iterazione dell’algoritmo di Grover, che sostituisce ogni ampiezza con la simmetrica rispetto alla media: $a_x \mapsto 2\bar{a} - a_x$. Poiché l’oracolo ha reso negativa l’ampiezza della soluzione, la riflessione la porta a circa tre volte il valore iniziale quando gli elementi sono molti. Si realizza con porte H, un cambio di segno relativo allo stato nullo e altre porte H, e non dipende dalla funzione interrogata.

```figura nome=media momento=3
Ogni ampiezza viene riflessa rispetto alla media, indicata dalla linea rossa.
```

## Ottimalità della ricerca {#limite}
rinvii: 6/02-rotazione#limite | 8/04-conclusione#vantaggi
vedi: grover | oracolo | vantaggio

Teorema secondo il quale ogni algoritmo quantistico che cerchi un elemento fra $N$ consultando una funzione priva di struttura nota richiede un numero di interrogazioni almeno dell’ordine di $\sqrt{N}$. Lo dimostrarono Charles Bennett, Ethan Bernstein, Gilles Brassard e Umesh Vazirani, prima che l’algoritmo di Grover fosse pubblicato. Il vantaggio quadratico è quindi il massimo, e un metodo generale capace di risolvere in fretta i problemi NP-completi non può fondarsi sulla sola ricerca.

```figura nome=tentativi momento=3
La probabilità di successo con una soluzione fra 64 elementi, per i due procedimenti.
```

## Amplificazione di ampiezza {#amplificazione}
rinvii: 6/03-amplificazione#generale | 6/03-amplificazione#stima | 6/03-amplificazione#esatta
vedi: grover | valore-atteso | stima-fase

Generalizzazione dell’algoritmo di Grover a un procedimento qualsiasi che riesca con probabilità $p$: ne bastano circa $1/\sqrt{p}$ ripetizioni coerenti, al posto delle $1/p$ necessarie in media quando si ricomincia ogni volta da capo. Il procedimento deve essere privo di misure, affinché se ne possa eseguire l’inverso. Combinata con la stima della fase permette di valutare $p$ con un errore inversamente proporzionale al numero delle esecuzioni.

```figura nome=amplifica momento=2
A ogni iterazione l’angolo aumenta del doppio di quello iniziale.
```

## Teorema di non clonazione {#clonazione}
rinvii: 7/01-bb84#clonazione | 3/02-reversibile#ausiliari
vedi: prodotto-scalare | bb84 | teletrasporto

Teorema secondo il quale nessuna operazione può copiare uno stato quantistico ignoto. Una trasformazione unitaria conserva i prodotti scalari, mentre una copia li eleverebbe al quadrato: le due condizioni sono compatibili soltanto per stati uguali o ortogonali. Una CNOT duplica quindi i valori 0 e 1, e applicata a una sovrapposizione produce uno stato entangled. Dal teorema dipende la sicurezza della distribuzione quantistica delle chiavi, mentre la correzione degli errori ne è resa più difficile.

```figura nome=copia momento=3
La CNOT copia 0 e 1; da |+⟩ ottiene una coppia di Bell, diversa da due copie.
```

## BB84 {#bb84}
rinvii: 7/01-bb84#protocollo | 7/01-bb84#eve | 7/01-bb84#ipotesi
vedi: clonazione | cifrario | prodotto-scalare

Protocollo di distribuzione quantistica delle chiavi, proposto da Charles Bennett e Gilles Brassard nel 1984. Alice invia bit casuali codificati in due basi scelte a caso, Bob li misura in basi anch’esse casuali, e i due conservano le posizioni in cui le basi coincidono. Chi intercetti e reinvii ogni qubit introduce errori in un quarto dei bit conservati, che un confronto a campione rivela. Il canale ordinario deve essere autenticato.

```figura nome=fotoni momento=3
Otto trasmissioni: i bit con basi uguali formano la chiave.
```

## Stati di Bell {#stati-di-bell}
rinvii: 7/02-superdensa#quattro | 2/05-tensore#criterio
vedi: entanglement | superdensa | teletrasporto

Quattro stati di due qubit, ortogonali fra loro e con entanglement massimo, che formano una base. Si passa dall’uno all’altro agendo su un solo qubit con le porte X e Z: su questa possibilità si fondano la codifica superdensa e il teletrasporto. Il primo, $(\ket{00} + \ket{11})/\sqrt{2}$, si prepara con una porta H e una CNOT, e le stesse porte in ordine inverso permettono di misurare in quale dei quattro si trovi una coppia.

```figura nome=quartetto momento=2
Le ampiezze dei quattro stati: cambiano le posizioni e i segni dei due termini.
```

## Codifica superdensa {#superdensa}
rinvii: 7/02-superdensa#quattro | 7/02-superdensa#entropia
vedi: stati-di-bell | teletrasporto

Protocollo con il quale Alice trasmette due bit inviando un solo qubit, a condizione di condividere in anticipo con Bob una coppia di Bell. Alice applica alla propria metà una di quattro operazioni e la spedisce; Bob misura insieme i due qubit e riconosce quale dei quattro stati di Bell abbia ricevuto. In assenza di entanglement il teorema di Holevo limita a un bit l’informazione ricavabile da un qubit.

```figura nome=superdensa momento=3
Alice agisce sul proprio qubit e lo invia; Bob legge due bit.
```

## Teletrasporto quantistico {#teletrasporto}
rinvii: 7/03-teletrasporto#protocollo | 7/03-teletrasporto#due_bit | 7/03-teletrasporto#applicazioni
vedi: stati-di-bell | clonazione | scambio

Protocollo che trasferisce lo stato ignoto di un qubit per mezzo di una coppia di Bell condivisa e di due bit ordinari. Alice misura insieme il qubit e la propria metà della coppia, comunica l’esito, e Bob applica la correzione corrispondente. L’originale viene distrutto, in accordo con il teorema di non clonazione, e prima dell’arrivo dei due bit Bob non può ricavare nulla: il trasferimento non supera la velocità della luce.

```figura nome=teletrasporto momento=4
L’esito della misura di Alice viaggia su un canale ordinario e indica la correzione.
```

## Scambio di entanglement {#scambio}
rinvii: 7/03-teletrasporto#applicazioni
vedi: teletrasporto | bb84

Teletrasporto applicato a un qubit che è a sua volta parte di una coppia entangled. Al termine risultano entangled due qubit che non hanno mai interagito, i cui rispettivi compagni sono stati misurati insieme. È l’operazione sulla quale si basano i ripetitori quantistici, destinati a estendere la distribuzione dell’entanglement oltre la distanza consentita dall’attenuazione delle fibre ottiche.

```circuito
// Lega i qubit esterni di due coppie, che non interagiscono mai.

// Il registro contiene due coppie: 3 con 2, e 1 con 0.
qubit[4] q;
// Conserva la misura congiunta.
bit[2] c;
// Prepara la prima coppia, primo passo.
h q[3];
// Completa la prima coppia.
cx q[3], q[2];
// Prepara la seconda coppia, primo passo.
h q[1];
// Completa la seconda coppia.
cx q[1], q[0];
// Confronta i due qubit interni.
cx q[2], q[1];
// Completa la misura nella base di Bell.
h q[2];
// Legge i due qubit interni.
c[0:1] = measure q[1:2];
// Corregge il valore, se occorre.
if (c[0]) x q[0];
// Corregge il segno, se occorre.
if (c[1]) z q[0];
---
La misura dei due qubit interni lega quelli esterni.
```

## SWAP test {#swap-test}
rinvii: 7/01-bb84#clonazione | 2/01-vettori#distinguibilita
vedi: prodotto-scalare | ausiliario

Circuito che stima la somiglianza di due stati ignoti senza leggerli. Un qubit ausiliario in sovrapposizione comanda lo scambio dei due registri; dopo una porta H, la probabilità di leggere 0 è $(1 + |\braket{\phi}{\psi}|^2)/2$. Stati uguali danno sempre 0, stati ortogonali 0 e 1 con uguale frequenza, ma poiché una sola esecuzione fornisce un bit la stima richiede molte copie. Un programma completo è fra gli esempi del modulo 4.

```circuito
// Confronta lo stato |0⟩ con lo stato |+⟩.

// L’ausiliario che comanda lo scambio.
qubit e;
// Il primo stato, |0⟩.
qubit a;
// Il secondo stato.
qubit b;
// Conserva l’esito.
bit c;
// Prepara il secondo stato, |+⟩.
h b;
// Porta l’ausiliario in una sovrapposizione.
h e;
// Scambia i due stati nel solo termine in cui e vale 1.
cswap e, a, b;
// Fa interferire i due termini.
h e;
// Dà 0 con probabilità 3/4.
c = measure e;
---
Il confronto fra |0⟩ e |+⟩, il cui prodotto scalare è 1/√2.
```

## Correzione quantistica degli errori {#correzione}
rinvii: 7/04-sindrome#codice | 7/04-sindrome#continuo | 7/05-codici#errori
vedi: sindrome | stabilizzatore | soglia

Insieme di tecniche che proteggono uno stato distribuendolo su più qubit fisici. Poiché il teorema di non clonazione esclude di copiarlo, lo si codifica in uno stato entangled, e si misurano quantità che individuano l’errore senza fornire informazioni sul dato. La misura riduce inoltre un errore continuo, come una piccola rotazione, a un caso di un insieme finito. I primi codici furono trovati da Peter Shor e da Andrew Steane fra il 1995 e il 1996.

```circuito
// Codifica un qubit nel codice a tre qubit.

// Il dato si trova nel qubit 2.
qubit[3] q;
// Assegna al dato uno stato di prova, con ampiezze disuguali.
ry(pi/3) q[2];
// Estende il valore al qubit 1.
cx q[2], q[1];
// Estende il valore al qubit 0.
cx q[2], q[0];
---
La codifica: lo stato α|0⟩ + β|1⟩ diventa α|000⟩ + β|111⟩.
```

## Sindrome {#sindrome}
rinvii: 7/04-sindrome#sindrome | 7/05-codici#controlli
vedi: correzione | stabilizzatore | steane

Insieme degli esiti dei controlli di un codice, dal quale si deduce quale errore sia avvenuto. Nel codice a tre qubit i controlli sono due parità, e i quattro valori possibili corrispondono all’assenza di errori e alle tre inversioni singole. La sindrome è indipendente dal dato protetto, che la sua misura lascia quindi intatto. Un numero di errori superiore a quello previsto conduce a una correzione sbagliata.

```figura nome=sindrome momento=3
L’inversione di un qubit cambia le parità che lo comprendono.
```

## Stabilizzatore {#stabilizzatore}
rinvii: 7/05-codici#controlli
vedi: pauli | sindrome | gottesman-knill

Prodotto di matrici di Pauli che lascia immutato ogni stato di un codice, del quale costituisce un controllo. Gli stabilizzatori di uno stesso codice commutano fra loro e si possono misurare insieme; un errore che anticommuti con uno di essi ne cambia il segno, e viene così rilevato. Il formalismo, introdotto da Daniel Gottesman, descrive in modo unitario quasi tutti i codici conosciuti.

```circuito
// Misura il prodotto Z ⊗ Z di due qubit con un ausiliario.

// I due qubit del codice.
qubit[2] q;
// Riceve la parità.
qubit m;
// Conserva l’esito.
bit c;
// Prepara una sovrapposizione.
h q[1];
// Lega i due qubit: la loro parità è 0.
cx q[1], q[0];
// Aggiunge a m il primo valore.
cx q[1], m;
// Aggiunge a m il secondo valore.
cx q[0], m;
// Dà 0 con certezza, e lascia intatta la coppia.
c = measure m;
---
La misura di uno stabilizzatore: l’ausiliario riceve la parità senza rivelare i valori.
```

## Codice di Steane {#steane}
rinvii: 7/05-codici#steane
vedi: sindrome | correzione | superficie

Codice che protegge un qubit logico con sette qubit fisici e corregge un errore qualsiasi su uno di essi. È costruito a partire dal codice classico di Hamming: tre controlli formati da matrici Z individuano le inversioni, altri tre formati da matrici X individuano i cambi di segno. Le porte X, Z, H e CNOT si eseguono applicandole separatamente a ciascun qubit fisico, e un guasto non si propaga così all’interno di un blocco.

```figura nome=steane momento=3
I sette qubit e i tre controlli: ogni qubit appartiene a una combinazione diversa di regioni.
```

## Codice di superficie {#superficie}
rinvii: 7/05-codici#superficie
vedi: soglia | stabilizzatore | correzione

Codice nel quale i qubit occupano una griglia piana e ogni controllo ne riguarda al più quattro, vicini fra loro. Deriva dalle ricerche di Alexei Kitaev, e la sua soglia, prossima all’1% di errore per operazione, è fra le più alte. Con distanza $d$ corregge $(d-1)/2$ errori e occupa $2d^2 - 1$ qubit fisici per ogni qubit logico, compresi quelli che servono alle misure: 17 per la distanza 3, 97 per la distanza 7.

```figura nome=superficie momento=2
La versione di distanza 3, con nove qubit di dati e otto controlli.
```

## Soglia e qubit logico {#soglia}
rinvii: 7/05-codici#superficie | 1/03-realizzazione#classico
vedi: superficie | correzione

Un qubit logico è un qubit protetto, distribuito su molti qubit fisici. La soglia è il valore dell’errore per operazione al di sotto del quale, aumentando la distanza del codice, l’errore logico diminuisce esponenzialmente; al di sopra aumenta. Nel 2024 un esperimento di Google ha mostrato con un codice di superficie una riduzione superiore a un fattore 2 nel passaggio da distanza 5 a distanza 7.

```figura nome=soglia momento=1
L’errore logico, a meno di un fattore costante, per quattro distanze.
```

## Teorema di Gottesman–Knill {#gottesman-knill}
rinvii: 3/01-leggere#classico
vedi: stabilizzatore | universale | entanglement

Teorema secondo il quale un circuito composto soltanto di porte H, S e CNOT, applicate a uno stato di base e seguite da misure, si può simulare in tempo polinomiale su un calcolatore classico. Questi circuiti producono stati fortemente entangled: l’entanglement è quindi insufficiente, da solo, ad assicurare un vantaggio. Per superarne i limiti occorre almeno una porta estranea all’insieme, come la T.

```circuito
// Prepara uno stato entangled di tre qubit con le sole porte H, S e CNOT.

// Il registro contiene tre qubit.
qubit[3] q;
// Crea una sovrapposizione.
h q[2];
// Ne ruota la fase di 90°.
s q[2];
// Lega il secondo qubit al primo.
cx q[2], q[1];
// Lega il terzo al secondo.
cx q[1], q[0];
---
Uno stato entangled che un calcolatore classico descrive con pochi bit.
```

## Crittografia a chiave pubblica {#pubblica}
rinvii: 8/01-minaccia#famiglie | 0/05-informazione#computazionale
vedi: rsa | unidirezionale | ml-kem

Crittografia nella quale la chiave che cifra è diversa da quella che decifra e può essere resa nota a tutti. Permette a persone che non si sono mai incontrate di stabilire un segreto comune, e a chiunque di verificare una firma digitale. RSA, lo scambio di Diffie e Hellman e le curve ellittiche si riconducono alla ricerca di un periodo, e sono perciò esposti all’algoritmo di Shor.

```figura nome=chiavi momento=3
Alice cifra con la chiave pubblica di Bob, che decifra con quella privata.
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

Crittografia eseguita su calcolatori ordinari e fondata su problemi per i quali non si conosce un attacco efficiente, neppure quantistico. Il NIST ne ha approvato i primi tre standard nell’agosto 2024. La disuguaglianza di Mosca ne indica l’urgenza: se la durata richiesta al segreto e il tempo della migrazione superano insieme l’attesa della macchina, una parte dei dati intercettati oggi sarà leggibile. Va distinta dalla distribuzione quantistica delle chiavi, che richiede dispositivi quantistici.

```figura nome=attesa momento=3
La durata del segreto e della migrazione a confronto con il tempo disponibile.
```

## Reticolo {#reticolo}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#vicino
vedi: vettore-corto | lll | lwe

Insieme delle combinazioni a coefficienti interi di alcuni vettori indipendenti, che ne costituiscono una base. Lo stesso reticolo possiede infinite basi: con una di vettori corti e quasi perpendicolari molti problemi si risolvono facilmente, con una di vettori lunghi e quasi paralleli diventano difficili. Una chiave pubblica può consistere in una base lunga, e quella privata in una base corta dello stesso reticolo.

```figura nome=reticolo momento=2
Le due basi generano gli stessi punti.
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

Standard del NIST, pubblicato come FIPS 203 nell’agosto 2024, per stabilire una chiave comune attraverso un canale intercettato. Si fonda sull’apprendimento con errori, nella versione in cui i numeri sono sostituiti da polinomi con 256 coefficienti modulo 3329. Bob pubblica una chiave, Alice ne ricava un cifrato e un segreto di 32 byte, Bob ricostruisce lo stesso segreto dal cifrato. L’identità degli interlocutori va accertata con una firma, per esempio ML-DSA.

```figura nome=matrici momento=3
La chiave pubblica è formata dalla matrice A e dal vettore b; il segreto e l’errore restano nascosti.
```
