## Macchina di Turing {#macchina-di-turing}
rinvii: 0/01-decisione#macchina | 0/02-automi#gerarchia | 4/01-oracoli#fisica
vedi: arresto | church-turing | automa

Una macchina di Turing dispone di un nastro suddiviso in celle, di una testina che legge e scrive un simbolo alla volta e di un insieme finito di stati interni. Nel modello introdotto da Alan Turing nel 1936, lo stato corrente e il simbolo letto determinano, mediante una tabella di istruzioni, il simbolo da scrivere, lo spostamento della testina e lo stato successivo. Una macchina universale può eseguire le istruzioni di un’altra macchina ricevendone sul nastro la descrizione insieme ai dati d’ingresso.

```figura nome=macchina momento=3
Nello stato A la testina percorre verso destra la parola 1011. Nello stato B torna verso sinistra propagando il riporto, finché sul nastro rimane il successore 1100 e la macchina si arresta nello stato F.
```

## Problema dell’arresto {#arresto}
rinvii: 0/01-decisione#arresto
vedi: macchina-di-turing | riduzione

Il problema dell’arresto consiste nel decidere, data la descrizione di una macchina e di un suo ingresso, se l’esecuzione terminerà. Un algoritmo che decidesse il problema in tutti i casi permetterebbe di costruire una macchina D che, ricevuta la descrizione di una macchina M, si arresta se e soltanto se M continua indefinitamente sulla propria descrizione. Applicando D alla descrizione di D si ottengono due conclusioni incompatibili, da cui segue l’indecidibilità del problema.

```figura nome=diagonale momento=4
Ogni casella della diagonale indica il comportamento di una macchina sulla propria descrizione. Scambiando T e C lungo la diagonale si ottiene una riga che differisce da ciascuna delle precedenti in almeno una casella.
```

## Tesi di Church–Turing {#church-turing}
rinvii: 0/01-decisione#tesi | 4/01-oracoli#fisica | 8/04-conclusione#tesi
vedi: macchina-di-turing | bqp

La tesi di Church–Turing afferma che ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Mentre l’equivalenza fra i modelli di Church e di Turing si dimostra a partire dalle rispettive definizioni, la tesi mette in relazione questi modelli con la nozione intuitiva di procedimento effettivo. Nella versione estesa si richiede inoltre che una macchina di Turing probabilistica possa simulare ogni calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione.

```figura nome=storia momento=4
Al 1936 risalgono le formulazioni di Church e di Turing della nozione di calcolabilità. Nel 1985 Deutsch descrisse un modello quantistico di macchina universale.
```

## Linguaggio formale {#linguaggio}
rinvii: 0/02-automi#linguaggi | 0/02-automi#gerarchia
vedi: automa | macchina-di-turing

Fissato un alfabeto, si chiama linguaggio formale un insieme di parole finite composte con i simboli di quell’alfabeto. Su un alfabeto binario, per esempio, le parole che contengono un numero dispari di cifre 1 formano un linguaggio. A ogni problema di decisione, una volta scelta la codifica degli ingressi, corrisponde il linguaggio delle parole per cui la risposta è affermativa. Decidere il problema equivale a stabilire per ogni parola se appartenga al linguaggio.

```figura nome=linguaggi momento=3
Nella gerarchia di Chomsky il passaggio dai linguaggi regolari a quelli liberi dal contesto corrisponde al passaggio da un automa finito a un automa a pila non deterministico. La pila consente di riconoscere le parentesi bilanciate.
```

## Automa finito {#automa}
rinvii: 0/02-automi#automi
vedi: linguaggio | macchina-di-turing

Un automa finito legge una parola un simbolo alla volta e conserva in uno stato, scelto fra un numero finito di possibilità, tutta l’informazione che potrà usare sui simboli già letti. Nel modello deterministico, lo stato corrente e il simbolo in lettura determinano univocamente lo stato successivo. L’automa accetta la parola se alla fine della lettura si trova in uno degli stati designati per l’accettazione. I linguaggi riconosciuti dagli automi finiti si chiamano regolari.

```figura nome=automa momento=4
I tre stati rappresentano i resti della divisione per 3. Dopo la lettura del prefisso binario 100, che vale 4, l’automa si trova nello stato 1.
```

## Macchina non deterministica, probabilistica, quantistica {#nondeterminismo}
rinvii: 0/02-automi#nondeterminismo | 0/04-complessita#caso
vedi: bpp | interferenza | p-np

Una macchina non deterministica accetta un ingresso se almeno uno dei cammini di calcolo conduce all’accettazione. In una macchina probabilistica, invece, la probabilità di accettazione è la somma delle probabilità dei cammini favorevoli. Nel calcolo quantistico si sommano dapprima le ampiezze complesse dei cammini indistinguibili che conducono allo stesso stato di base e si prende il quadrato del modulo della somma. Per ottenere la probabilità di accettazione si sommano infine le probabilità degli esiti favorevoli.

```figura nome=percorsi momento=3
Dei quattro cammini, due conducono all’esito 1 con ampiezze opposte. Poiché la loro somma è nulla, la misura dà 0 con certezza.
```

## Riduzione {#riduzione}
rinvii: 0/01-decisione#arresto | 0/04-complessita#np | 5/04-rsa#fattori
vedi: arresto | p-np | shor

Una riduzione molti a uno da un problema di decisione A a un problema di decisione B trasforma ciascun ingresso di A in un ingresso di B per cui la risposta è la stessa. Se la trasformazione è calcolabile, un algoritmo che decide B permette quindi di decidere anche A. Per dimostrare che B è indecidibile basta allora scegliere come A un problema di cui si conosce già l’indecidibilità. Nello studio della complessità si impone anche un limite al costo della trasformazione.

```figura nome=riduzione momento=2
Il traduttore riceve un’istanza di A e ne produce una di B. La risposta restituita dal solutore di B vale anche per l’istanza di partenza.
```

## Circuito booleano {#circuito-booleano}
rinvii: 0/03-circuiti#porte
vedi: circuito | universale

Un circuito booleano è una rete di porte logiche priva di cicli, nella quale ciascuna porta calcola una funzione dei bit ricevuti in ingresso. Con le sole porte NAND si può realizzare qualunque funzione booleana di un numero fissato di variabili. Poiché ogni circuito ha un numero prestabilito di ingressi, per trattare parole di lunghezza arbitraria occorre una famiglia di circuiti. Si parla di uniformità quando un unico algoritmo ne genera le descrizioni a partire dalla lunghezza dell’ingresso, entro i limiti di risorse prescritti.

```figura nome=sommatore momento=4
Nel semisommatore, con entrambi gli ingressi a 1, la porta XOR restituisce 0 come cifra delle unità e la porta AND produce il riporto 1. La somma in base due si scrive 10.
```

## Principio di Landauer {#landauer}
rinvii: 0/03-circuiti#landauer
vedi: reversibile | entropia

Secondo il principio formulato da Rolf Landauer nel 1961, per azzerare un bit i cui valori iniziali sono equiprobabili occorre cedere all’ambiente, in media, una quantità di calore almeno pari a $kT\ln 2$, dove $k$ è la costante di Boltzmann e $T$ la temperatura assoluta dell’ambiente. La cancellazione riduce l’entropia della memoria, perché le due configurazioni iniziali confluiscono nella stessa configurazione logica. L’aumento di entropia dell’ambiente deve compensare almeno questa diminuzione.

```figura nome=cancellazione momento=3
Una particella rappresenta il valore del bit mediante la metà del recipiente che occupa. La compressione isoterma la confina nella metà sinistra, qualunque fosse la sua posizione iniziale.
```

## Calcolo reversibile {#reversibile}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#forma
vedi: landauer | toffoli | ausiliario

Un calcolo è reversibile se da ogni configurazione si può risalire univocamente a quella precedente. Nel 1973 Charles Bennett dimostrò che un calcolo classico si può rendere reversibile registrando i risultati intermedi, copiando il risultato finale e ripercorrendo in ordine inverso le operazioni eseguite. In un circuito quantistico ogni porta unitaria ammette un’inversa. Applicando le inverse delle porte che hanno prodotto un dato ausiliario si può riportare il registro di lavoro allo stato iniziale, purché siano ancora disponibili gli ingressi necessari.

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
Con i controlli a zero le due porte di Toffoli lasciano invariato il bersaglio. Per osservare i due cambiamenti, nel laboratorio si applichi una porta X a ciascuno dei due controlli subito dopo le dichiarazioni dei qubit e si proceda per passi.
```

## Costo di un algoritmo {#costo}
rinvii: 0/04-complessita#tempo
vedi: p-np | vantaggio

Il costo di un algoritmo dipende dalla risorsa che si misura e dal modello di calcolo adottato. Per il tempo di esecuzione nel caso peggiore si considera, fra tutti gli ingressi di lunghezza $n$, il massimo numero di operazioni elementari richieste. Scrivere che il costo è $O(g(n))$ significa che, a partire da una certa lunghezza, esso è limitato superiormente da un multiplo costante del valore che la funzione g assume a quella lunghezza. Lo stesso criterio permette di descrivere la crescita della memoria occupata.

```figura nome=crescita momento=4
Per ingressi di lunghezza otto, le tre leggi di crescita danno rispettivamente 8 operazioni nel caso lineare, 64 nel caso quadratico e 256 nel caso esponenziale raffigurato.
```

## P e NP {#p-np}
rinvii: 0/04-complessita#np | 4/01-oracoli#calcolabilita
vedi: costo | bqp | riduzione

La classe P comprende i problemi di decisione che una macchina deterministica risolve in tempo polinomiale nella lunghezza dell’ingresso. Un problema appartiene a NP se ogni risposta affermativa ammette un certificato di lunghezza polinomiale verificabile in tempo polinomiale, mentre per una risposta negativa nessun certificato supera la verifica. Poiché per un problema in P il verificatore può calcolare direttamente la risposta, P è contenuta in NP. Resta aperto se le due classi coincidano. Un problema di NP è NP-completo se ogni problema di NP vi si riduce in tempo polinomiale.

```figura nome=classi momento=3
Ciascuna delle classi P, NP e PSPACE è contenuta in quella che la segue nella figura. La diversa larghezza dei ripiani permette di leggere le inclusioni anche quando si ignora se siano strette.
```

## Classe BPP {#bpp}
rinvii: 0/04-complessita#caso | 4/01-oracoli#calcolabilita
vedi: nondeterminismo | bqp

Un problema di decisione appartiene alla classe BPP se una macchina probabilistica lo risolve in tempo polinomiale con probabilità di errore al più 1/3 su ciascun ingresso. La probabilità si riferisce alle scelte casuali della macchina, tenuto fisso l’ingresso. Ripetendo il calcolo un numero dispari di volte con scelte indipendenti e decidendo a maggioranza, si ottiene un limite sull’errore che decresce esponenzialmente con il numero delle prove. Per questo qualunque soglia costante strettamente compresa fra zero e 1/2 definisce la stessa classe.

```figura nome=maggioranza momento=3
Se ogni prova ha probabilità di errore 1/3, la maggioranza su 41 prove sbaglia quando almeno 21 risposte sono errate. La probabilità di questo evento è circa l’1,4%.
```

## Entropia di Shannon {#entropia}
rinvii: 0/05-informazione#entropia
vedi: canale | misto

Per una sorgente che emette il simbolo x con probabilità p(x), l’entropia di Shannon $H = -\sum_x p(x)\log_2 p(x)$ misura in bit l’informazione media fornita da un’emissione. A parità di alfabeto il massimo si raggiunge quando tutti i simboli sono equiprobabili, mentre l’entropia si annulla se il simbolo è noto con certezza. Per una sorgente senza memoria, codificando blocchi di lunghezza crescente si può far tendere all’entropia il numero medio di bit per simbolo richiesto da una codifica senza perdita.

```figura nome=entropia momento=3
Una moneta equilibrata fornisce un bit per lancio. Quando la probabilità di testa sale a 0,9, l’entropia scende a circa 0,469 bit per lancio.
```

## Canale e capacità {#canale}
rinvii: 0/05-informazione#canale
vedi: entropia | correzione

Un canale discreto senza memoria è descritto dalle probabilità dei diversi simboli in uscita per ciascun simbolo trasmesso. La capacità, espressa in bit per uso del canale, è il massimo dell’informazione mutua fra ingresso e uscita al variare della distribuzione degli ingressi. Il teorema di codifica di Shannon garantisce che, a ogni velocità inferiore alla capacità, si possono scegliere codici a blocchi sufficientemente lunghi da rendere la probabilità di errore inferiore a qualunque soglia positiva prefissata.

```figura nome=canale momento=4
Il codificatore trasmette 111 per rappresentare il bit 1. Ricevuta la sequenza 101, il decodificatore decide a maggioranza e recupera il valore trasmesso.
```

## Cifrario a blocco monouso {#cifrario}
rinvii: 0/05-informazione#segreto | 7/01-bb84#protocollo
vedi: simmetrica | bb84

Nel cifrario a blocco monouso, detto anche cifrario di Vernam, ogni bit del messaggio si somma modulo due al bit corrispondente di una chiave segreta della stessa lunghezza. Se la chiave è scelta uniformemente e indipendentemente dal messaggio e viene usata una sola volta, la distribuzione del cifrato è la stessa per ogni messaggio di quella lunghezza. La conoscenza del cifrato lascia quindi invariate le probabilità che si attribuivano ai messaggi prima della trasmissione. Questa proprietà prende il nome di segretezza perfetta.

```figura nome=cifrario momento=4
Le tre righe riportano il messaggio, la chiave e il cifrato. Leggendo una colonna alla volta, si ottiene 1 nell’ultima riga quando le due cifre superiori sono diverse.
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

Nella meccanica hamiltoniana lo spazio delle fasi raccoglie gli stati di un sistema, ciascuno rappresentato da un punto le cui coordinate sono le posizioni generalizzate $q$ e i momenti coniugati $p$. Per $N$ particelle senza vincoli nello spazio ordinario occorrono tre coordinate di posizione e tre componenti della quantità di moto per ciascuna particella, per un totale di $6N$ dimensioni. Le equazioni di Hamilton determinano il moto del punto e conservano il volume di ogni regione che si sposta con il flusso.

```figura nome=pendolo momento=2
Per il pendolo si riportano sugli assi l’angolo e il momento coniugato. A ogni oscillazione completa il punto ripercorre la stessa curva chiusa, tornando ai valori iniziali di entrambe le coordinate.
```

## Determinismo e caos {#caos}
rinvii: fisica/01-stato#previsione | fisica/01-stato#determinismo
vedi: spazio-fasi | meccanica-statistica

Un sistema dinamico è deterministico se le equazioni del moto e lo stato iniziale ne determinano univocamente l’evoluzione. La durata di una previsione attendibile dipende anche dalla precisione con cui si conosce quello stato. In un regime caotico, piccoli scarti nelle condizioni iniziali possono amplificarsi esponenzialmente finché le traiettorie restano vicine. Se il tasso di crescita è costante, ogni dimezzamento dell’incertezza iniziale prolunga di uno stesso intervallo di tempo la previsione entro una tolleranza fissata.

```figura nome=previsione momento=3
A ogni passo si raddoppia il numero e se ne conserva la parte frazionaria. Nella scrittura binaria scompare così la prima cifra dopo la virgola. Delle dieci cifre inizialmente comuni ai due numeri ne restano due dopo otto passi.
```

## Campo {#campo}
rinvii: fisica/02-campo#campo | fisica/02-campo#gradi
vedi: interferenza | spazio-fasi

Un campo associa a ogni punto dello spazio, in ciascun istante, il valore di una o più grandezze fisiche. Nel campo elettromagnetico si assegnano due vettori, il campo elettrico e il campo magnetico, la cui evoluzione è descritta dalle equazioni di Maxwell. Per specificare le due componenti di polarizzazione di ciascuna onda occorrono complessivamente $2n$ ampiezze per $n$ onde classiche distinte. Nella base di calcolo servono invece $2^n$ ampiezze per rappresentare uno stato puro generico di $n$ qubit, una per ciascuna configurazione dell’intero registro.

```figura nome=campo momento=2
Nell’onda piana raffigurata il campo elettrico e il campo magnetico oscillano lungo direzioni perpendicolari fra loro ed entrambe trasversali alla direzione di propagazione.
```

## Meccanica statistica {#meccanica-statistica}
rinvii: fisica/03-probabilita#distribuzione | fisica/03-probabilita#obiezioni | fisica/03-probabilita#ignoranza
vedi: entropia | landauer | corpo-nero

La meccanica statistica collega le proprietà macroscopiche di un sistema alla distribuzione di probabilità dei suoi stati microscopici. Per un gas classico, a una stessa pressione e temperatura possono corrispondere molte configurazioni delle posizioni e delle quantità di moto delle molecole. Se a un macrostato corrispondono $W$ microstati equiprobabili, la sua entropia di Boltzmann è $S = k \ln W$, dove k è la costante di Boltzmann. All’equilibrio prevalgono i valori delle grandezze macroscopiche compatibili con il maggior numero di microstati accessibili.

```figura nome=meta momento=2
Per cento molecole la barra in corrispondenza del 50% raggruppa i casi in cui da 45 a 54 molecole si trovano a sinistra. La sua altezza dà la probabilità complessiva di queste ripartizioni.
```

## Corpo nero {#corpo-nero}
rinvii: fisica/04-corpo-nero#universale | fisica/04-corpo-nero#ottobre
vedi: quanto | meccanica-statistica

Un corpo nero assorbe tutta la radiazione incidente e, in equilibrio termico, emette radiazione con uno spettro che dipende soltanto dalla temperatura. In laboratorio ne approssima il comportamento un piccolo foro nella parete di una cavità mantenuta a temperatura uniforme. Nell’ottobre del 1900 Max Planck propose una formula per la densità spettrale di energia che si accordava con le misure anche alle basse frequenze. Nella derivazione statistica di dicembre si servì della costante $h$ per legare alla frequenza dell’oscillatore la grandezza degli elementi di energia.

```figura nome=spettro momento=3
Alle basse frequenze la curva di Planck si avvicina alla previsione dell’equipartizione classica, alle alte frequenze a quella di Wien. Solo la curva dell’equipartizione cresce senza limite.
```

## Quanto di energia {#quanto}
rinvii: fisica/04-corpo-nero#dicembre | fisica/05-quanti#luce | fisica/05-quanti#fotoelettrico
vedi: corpo-nero | modello-bohr

Nel conteggio introdotto da Planck nel 1900, l’elemento di energia $h\nu$ è proporzionale alla frequenza $\nu$ dell’oscillatore mediante la costante di Planck $h$. Nel 1905 Einstein attribuì questa energia a ciascun quanto di luce e ne ricavò una previsione per l’effetto fotoelettrico. Se il lavoro necessario a estrarre un elettrone dal metallo è W, al di sopra della soglia di emissione l’energia cinetica massima degli elettroni emessi è $h\nu - W$. Al quanto di luce, oggi chiamato fotone, compete nel vuoto una quantità di moto di modulo $h\nu/c$, dove c è la velocità della luce.

```figura nome=fotoelettrico momento=3
Le rette del sodio e dello zinco hanno la stessa pendenza, pari alla costante di Planck. Le diverse intersezioni con l’asse delle frequenze indicano le rispettive soglie di emissione.
```

## Modello atomico di Bohr {#modello-bohr}
rinvii: fisica/05-quanti#bohr
vedi: quanto | corrispondenza

Nel modello atomico proposto da Niels Bohr nel 1913 l’elettrone può percorrere alcune orbite senza irradiare energia. Se l’atomo passa da uno stato stazionario di energia maggiore a uno di energia minore, la frequenza ν della luce emessa soddisfa la relazione $h\nu = E_m - E_n$, dove h è la costante di Planck e i due termini a destra sono rispettivamente l’energia iniziale e quella finale. Per l’idrogeno le energie dei livelli sono proporzionali a $-1/n^2$, con n intero positivo. Le transizioni che terminano sul secondo livello riproducono la serie di Balmer.

```figura nome=atomo momento=2
Nel passaggio dal terzo al secondo livello l’idrogeno emette luce di lunghezza d’onda prossima a 656 nanometri, a cui corrisponde la riga rossa della serie di Balmer.
```

## Principio di corrispondenza {#corrispondenza}
rinvii: fisica/05-quanti#programma | fisica/10-ritorno#limite | fisica/10-ritorno#rivoluzione
vedi: modello-bohr | decoerenza

Nel principio di corrispondenza di Bohr, le transizioni consentite fra gli stati stazionari di un atomo si collegano alle componenti armoniche presenti nel moto classico dell’elettrone. Per numeri quantici elevati, la frequenza della radiazione emessa in una transizione fra livelli vicini si avvicina a quella dell’armonica corrispondente. In senso più ampio si parla di corrispondenza quando si precisano le condizioni in cui le previsioni quantistiche si accordano, entro la risoluzione di una misura, con quelle della meccanica classica.

```figura nome=limite momento=3
Per l’oscillatore al quarantesimo livello la densità di probabilità presenta ancora rapide oscillazioni. La media su intervalli che comprendono più oscillazioni si avvicina alla densità classica della posizione.
```

## Complementarità {#complementarita}
rinvii: fisica/07-indeterminazione#complementarita | fisica/07-indeterminazione#fenditure
vedi: indeterminazione | fenditure | bb84

Con il termine complementarità Niels Bohr indicò nel 1927 il rapporto fra descrizioni di uno stesso sistema che richiedono condizioni sperimentali incompatibili. In un interferometro a due cammini, per esempio, la visibilità $V$ delle frange misura il contrasto fra i massimi e i minimi di intensità, mentre la distinguibilità $D$ esprime quanto si possono discriminare i percorsi. La relazione $D^2 + V^2 \leq 1$ limita il contrasto osservabile quando i due percorsi lasciano tracce distinguibili in un altro sistema, anche se nessuno ne legge il contenuto.

```figura nome=dualita momento=2
Nel caso raffigurato la distinguibilità dei percorsi è circa 0,59 e la visibilità delle frange circa 0,81. Tenuto conto dell’arrotondamento, la somma dei quadrati dei due valori è uno.
```

## Contestualità {#contestualita}
rinvii: fisica/08-realta#contestualita
vedi: variabili-nascoste | osservabile | pauli

Un insieme di osservabili misurabili congiuntamente costituisce un contesto. Un’assegnazione non contestuale attribuisce a ogni osservabile lo stesso valore in tutti i contesti in cui compare, rispettando le relazioni funzionali fra le osservabili di ciascun contesto. Il teorema di Kochen e Specker esclude una simile assegnazione per tutte le osservabili di uno spazio di Hilbert di dimensione almeno tre. Nel quadrato di Mermin e Peres il prodotto dei nove valori dovrebbe dare $+1$ se calcolato per righe e $-1$ se calcolato per colonne, benché i fattori siano gli stessi.

```figura nome=quadrato momento=4
Ogni casella appartiene a due contesti, la riga e la colonna che la contengono. L’assegnazione raffigurata soddisfa i tre vincoli di riga e i primi due di colonna, ma viola quello dell’ultima colonna.
```

## Variabili nascoste {#variabili-nascoste}
rinvii: fisica/08-realta#epr | fisica/08-realta#von_neumann | fisica/08-realta#bell
vedi: disuguaglianza | contestualita | onda-pilota

In un modello a variabili nascoste si specificano, oltre allo stato quantistico, altre grandezze da cui dipendono gli esiti delle misure o le loro probabilità. Nell’esperimento di Bell con due osservatori, ciascuno dei quali sceglie fra due misure, la quantità $S$ della disuguaglianza CHSH si ottiene sommando tre delle quattro correlazioni fra gli esiti e sottraendo la quarta. Se il modello soddisfa la condizione di località di Bell e le variabili nascoste sono statisticamente indipendenti dalle scelte di misura, il valore assoluto di questa combinazione non supera 2. La violazione del limite esclude i modelli che soddisfano entrambe le ipotesi.

```figura nome=piani momento=3
Le sedici assegnazioni deterministiche di risposte locali danno ciascuna 2 o −2. Nessuna loro media ponderata raggiunge il valore di circa 2,83 ottenibile con una coppia di Bell e opportune direzioni di misura.
```

## Problema della misura {#problema-misura}
rinvii: fisica/09-interpretazioni#misura | fisica/09-interpretazioni#schema
vedi: misura | decoerenza | molti-mondi | onda-pilota | collasso

Se uno strumento distingue due stati di un sistema, l’evoluzione lineare associa a una loro sovrapposizione una sovrapposizione di stati con indicazioni diverse dello strumento. Il problema della misura consiste nel conciliare questa previsione con l’unicità dell’esito osservato, quando si assume che il vettore di stato descriva completamente il sistema e lo strumento. La decoerenza rende trascurabili, per le osservazioni sullo strumento, gli effetti di interferenza fra indicazioni macroscopicamente diverse. Rimane da spiegare perché in una singola prova si registri una determinata indicazione.

```figura nome=trilemma momento=1
I tre riquadri rappresentano le ipotesi del problema della misura. Nei passaggi successivi si attenua, per ciascuna teoria, il riquadro che corrisponde all’ipotesi modificata.
```

## Teoria di de Broglie e Bohm {#onda-pilota}
rinvii: fisica/09-interpretazioni#bohm
vedi: variabili-nascoste | problema-misura | fenditure

Nella teoria dell’onda pilota, proposta da Louis de Broglie nel 1927 e sviluppata da David Bohm nel 1952, la descrizione di un sistema di particelle comprende la funzione d’onda e le posizioni effettive delle particelle. L’equazione di guida determina le velocità a partire dalla funzione d’onda e dalla configurazione istantanea dell’intero sistema. Per uno stato entangled, la velocità di una particella può dipendere dalla posizione di un’altra anche a grande distanza. In equilibrio quantistico le posizioni sono distribuite secondo il quadrato del modulo della funzione d’onda e si ritrovano le probabilità della regola di Born.

```figura nome=guida momento=2
Ciascuna traiettoria attraversa una sola fenditura, mentre l’onda che guida il moto attraversa entrambe. Le traiettorie si addensano in corrispondenza delle frange chiare.
```

## Interpretazione di Everett {#molti-mondi}
rinvii: fisica/09-interpretazioni#everett
vedi: problema-misura | decoerenza

Nella formulazione degli stati relativi proposta da Hugh Everett nel 1957, l’equazione di Schrödinger descrive anche l’interazione fra il sistema misurato, lo strumento e l’osservatore. Dopo la misura, a ciascuna indicazione dello strumento corrisponde un termine della sovrapposizione nel quale l’osservatore ha registrato proprio quell’esito. Nelle interpretazioni a molti mondi, la decoerenza spiega perché l’interferenza fra questi termini diventi trascurabile su scala macroscopica. Resta oggetto di discussione il significato probabilistico dei pesi attribuiti ai diversi rami.

```figura nome=rami momento=3
Per due misure indipendenti con pesi iniziali 0,36 e 0,64, il peso di ciascuna sequenza è il prodotto dei due fattori corrispondenti. Le sequenze con esiti diversi hanno quindi lo stesso peso, circa il 23% ciascuna.
```

## Riduzione dello stato {#collasso}
rinvii: fisica/09-interpretazioni#collasso | fisica/09-interpretazioni#wigner
vedi: problema-misura | misura | born

Nella descrizione di una misura proiettiva ideale, la riduzione dello stato consiste nel proiettare il vettore di stato sul sottospazio associato all’esito osservato e nel normalizzare il vettore ottenuto. Questa regola assegna lo stato da usare per prevedere i risultati di misure successive. Le teorie del collasso spontaneo attribuiscono invece la localizzazione a un processo fisico che può avvenire anche in assenza di misure. Nel modello proposto nel 1986 da Ghirardi, Rimini e Weber, la localizzazione è rara per una singola particella e diventa frequente per un corpo macroscopico.

```figura nome=trilemma momento=3
Nel modello del collasso spontaneo l’evoluzione di Schrödinger è interrotta da localizzazioni casuali. Fra le tre ipotesi della figura si modifica quindi quella che attribuisce validità universale all’evoluzione lineare.
```

## Numero complesso {#numero-complesso}
rinvii: algebra/01-complessi#definizione | algebra/01-complessi#piano | algebra/01-complessi#esponenziale
vedi: fase | ampiezza

Un numero complesso si scrive nella forma $a + ib$, dove $a$ e $b$ sono numeri reali e l’unità immaginaria soddisfa la relazione $i^2 = -1$. Nel piano complesso le due coordinate individuano l’estremo di un vettore applicato nell’origine. La sua lunghezza è il modulo del numero e, se il numero è diverso da zero, l’angolo orientato rispetto al semiasse reale positivo ne determina la fase a meno di giri interi. Poiché nella moltiplicazione le fasi si sommano, moltiplicare per $e^{i\varphi}$ equivale a ruotare il vettore senza alterarne la lunghezza.

```figura nome=giro momento=2
La fase del primo fattore indica di quanto ruotare il secondo. Il vettore del prodotto forma così un angolo di 105° con il semiasse reale positivo.
```

## Spazio vettoriale {#spazio-vettoriale}
rinvii: algebra/02-spazi-basi#definizione | algebra/02-spazi-basi#dimensione | algebra/06-funzioni#lista
vedi: base | sovrapposizione | hilbert

In uno spazio vettoriale si possono sommare due vettori e moltiplicare un vettore per uno scalare appartenente a un campo fissato, per esempio quello dei numeri complessi. I vettori formano un gruppo commutativo rispetto alla somma. La moltiplicazione per scalari è compatibile con il prodotto nel campo, lascia invariato il vettore quando lo scalare è uno ed è distributiva rispetto a entrambe le somme. Una base permette di esprimere ogni vettore in un solo modo come combinazione lineare finita dei suoi elementi. Il numero degli elementi di una base è la dimensione dello spazio. Nella meccanica quantistica gli stati puri sono rappresentati da vettori unitari dello spazio, a meno di una fase globale.

```figura nome=dimensione momento=2
I due vettori indipendenti generano un piano. Il vettore raffigurato si ottiene moltiplicando il primo per 0,8 e il secondo per 0,7 e sommando i risultati.
```

## Procedimento di Gram e Schmidt {#gram-schmidt}
rinvii: algebra/03-proiezioni#ortonormali | algebra/03-proiezioni#proiezione
vedi: base | prodotto-scalare

Il procedimento di Gram e Schmidt costruisce, a partire da una famiglia finita di vettori linearmente indipendenti, una base ortonormale dello stesso sottospazio. Diviso il primo vettore per la sua norma, si sottrae a ciascun vettore successivo la proiezione sul sottospazio generato dai vettori già trattati. L’indipendenza lineare garantisce che il residuo abbia norma diversa da zero e si possa quindi normalizzare. Se la norma del residuo è molto piccola, gli errori di arrotondamento possono compromettere l’ortogonalità della base calcolata.

```figura nome=ortogonali momento=4
Sottraendo al secondo vettore la proiezione sulla direzione del primo si ottiene un vettore perpendicolare al primo. Nell’ultimo passaggio se ne porta la norma a uno.
```

## Determinante {#determinante}
rinvii: algebra/05-applicazioni#determinante | algebra/07-autovalori#caratteristica
vedi: autovettore | unitario

Il determinante di una matrice quadrata reale misura il fattore di variazione del volume orientato sotto l’azione della trasformazione lineare associata. Il suo valore assoluto dà il rapporto fra il volume dell’immagine di un parallelepipedo di volume positivo e il volume iniziale, mentre il segno indica se l’orientamento si conserva o si inverte. Per matrici quadrate reali o complesse il determinante si annulla esattamente quando la matrice non è invertibile. Perciò gli autovalori di $A$ sono le soluzioni dell’equazione $\det(A - \lambda I) = 0$.

```figura nome=determinante momento=1
Le colonne della prima matrice delimitano un parallelogramma di area 1,5. Con la seconda matrice cambia l’orientamento e l’area scende a 1,36. I determinanti valgono rispettivamente 1,5 e −1,36.
```

## Commutatore {#commutatore}
rinvii: algebra/05-applicazioni#commutatore | algebra/05-applicazioni#limite | algebra/08-esponenziale#prodotti
vedi: indeterminazione | pauli | hamiltoniana

Il commutatore $[A, B] = AB - BA$ misura la differenza fra le due composizioni degli operatori A e B. In dimensione finita due operatori hermitiani hanno una base ortonormale comune di autovettori se e soltanto se il loro commutatore è nullo. Per la posizione e la quantità di moto lungo lo stesso asse, su un opportuno dominio comune, il commutatore è $i\hbar$ volte l’identità. Questa relazione è impossibile per matrici di dimensione finita, poiché la traccia di un commutatore è nulla e quella del secondo membro sarebbe diversa da zero.

```figura nome=specchi momento=2
I due assi di riflessione formano un angolo di 22,5°. Invertendo l’ordine delle riflessioni si ottengono due rotazioni di 45° in versi opposti.
```

## Spazio di Hilbert {#hilbert}
rinvii: algebra/06-funzioni#convergenza | algebra/06-funzioni#lista
vedi: spazio-vettoriale | prodotto-scalare | delta

Uno spazio di Hilbert è uno spazio vettoriale con prodotto scalare, completo rispetto alla norma che ne deriva. La completezza richiede che ogni successione di Cauchy, ossia ogni successione i cui termini siano a due a due vicini quanto si vuole da un certo indice in poi, converga in norma a un elemento dello spazio. Per una particella sulla retta si usa lo spazio delle funzioni complesse di quadrato integrabile, identificando le funzioni che coincidono quasi ovunque. Le funzioni d’onda normalizzate hanno norma uno.

```figura nome=gradini momento=2
L’area di ogni colonna dà la probabilità di trovare la particella nell’intervallo corrispondente. Dividendo tale probabilità per l’ampiezza dell’intervallo si ottiene l’altezza della colonna, che approssima la densità di probabilità.
```

## Delta di Dirac {#delta}
rinvii: algebra/06-funzioni#generalizzati
vedi: hilbert | autovettore

La delta di Dirac concentrata in un punto è la distribuzione che associa a ogni funzione di prova, liscia e a supporto compatto, il valore assunto in quel punto. Per approssimarla si possono usare picchi non negativi di area unitaria concentrati in intervalli sempre più stretti attorno al punto. A convergere è l’integrale del prodotto del picco per la funzione di prova, che tende al valore della funzione nel punto prescelto. In meccanica quantistica la delta rappresenta uno stato generalizzato di posizione definita, estraneo allo spazio delle funzioni di quadrato integrabile.

```figura nome=picco momento=2
Dimezzando la larghezza del picco e raddoppiandone l’altezza si conserva l’area unitaria. La media pesata della funzione vale in questo passaggio circa 0,54.
```

## Teorema spettrale {#spettrale}
rinvii: algebra/07-autovalori#teorema | algebra/07-autovalori#decomposizione | algebra/07-autovalori#funzioni
vedi: autovettore | osservabile | esponenziale

In uno spazio di Hilbert di dimensione finita, il teorema spettrale garantisce che ogni operatore hermitiano possiede una base ortonormale di autovettori e che i suoi autovalori sono reali. Nella decomposizione $A = \sum_k a_k P_k$, la somma è estesa agli autovalori distinti e gli operatori $P_k$ sono i proiettori ortogonali sui rispettivi autospazi. Per calcolare una funzione di $A$ si conserva ciascun proiettore e si sostituisce all’autovalore corrispondente il valore della funzione in quel punto.

```figura nome=invariante momento=2
Per la matrice simmetrica raffigurata il piano ortogonale al primo autovettore è invariante. L’immagine del vettore verde appartiene quindi allo stesso piano, nel quale si possono cercare gli altri due autovettori.
```

## Esponenziale di un operatore {#esponenziale}
rinvii: algebra/08-esponenziale#serie | algebra/08-esponenziale#unitarie | algebra/08-esponenziale#rotazioni
vedi: unitario | spettrale | trotter

Per una matrice quadrata l’esponenziale $e^A$ è la somma della serie delle potenze di $A$ divise per i rispettivi fattoriali, a partire dall’identità. Se l’hamiltoniana $H$ è hermitiana e indipendente dal tempo, l’operatore unitario $e^{-iHt/\hbar}$ descrive l’evoluzione di un sistema isolato. Ogni autovettore di $H$ acquista un fattore di fase che dipende dall’energia e dal tempo trascorso. Più in generale, il teorema di Stone associa a ogni gruppo unitario a un parametro fortemente continuo un unico generatore autoaggiunto.

```figura nome=avvolgimento momento=2
I tre valori dell’energia determinano le velocità angolari delle tre frecce. A parità di tempo trascorso, la freccia associata all’energia maggiore ha percorso l’angolo maggiore, mentre tutte conservano la lunghezza iniziale.
```

## Formula di Trotter {#trotter}
rinvii: algebra/08-esponenziale#prodotti | algebra/08-esponenziale#classico
vedi: esponenziale | commutatore

Per due matrici quadrate dello stesso ordine, la formula di Trotter esprime l’esponenziale della somma come limite di prodotti alternati, $e^{A+B} = \lim_{n \to \infty}(e^{A/n}e^{B/n})^n$. Se le matrici commutano, l’uguaglianza vale già con un solo passo. Nel caso generale, per matrici fissate e un numero $n$ di passi, l’errore in norma è limitato superiormente da una costante moltiplicata per $1/n$. La formula permette di approssimare l’evoluzione di un sistema alternando quelle dovute ai singoli termini della sua hamiltoniana.

```figura nome=passi momento=3
Con quattro passi, le rotazioni alternate intorno agli assi z e x danno una probabilità di leggere 0 pari a circa il 48,1%. La rotazione esatta dà il 50%.
```

## Decomposizione di Schmidt {#schmidt}
rinvii: algebra/09-tensori#schmidt | algebra/09-tensori#pochi_termini
vedi: tensore | entanglement | traccia-parziale

La decomposizione di Schmidt esprime uno stato puro di un sistema bipartito nella forma $\sum_k s_k\ket{u_k}\ket{w_k}$, in cui i vettori di ciascuna delle due famiglie sono ortonormali e i coefficienti sono reali e positivi. Per uno stato normalizzato, i quadrati dei coefficienti sommano a uno e coincidono con gli autovalori non nulli di ciascuna delle due matrici densità ridotte. Il numero di termini, detto rango di Schmidt, vale uno esattamente per gli stati prodotto. Le trasformazioni unitarie locali conservano i coefficienti di Schmidt.

```figura nome=schmidt momento=2
A 15,9° le due ampiezze fuori diagonale valgono ancora circa 0,34. Quando entrambe le basi ruotano fino a 31,7° queste ampiezze si annullano e i moduli dei due elementi diagonali danno i coefficienti di Schmidt.
```

## Stato a prodotto di matrici {#prodotto-matrici}
rinvii: algebra/09-tensori#pochi_termini | algebra/09-tensori#classico
vedi: schmidt | gottesman-knill | vantaggio

In uno stato a prodotto di matrici, a ogni sito di una catena di qubit si associano due matrici, una per ciascun valore del bit. Per ottenere l’ampiezza di una stringa si moltiplicano nell’ordine della catena le matrici che le sue cifre selezionano. Con estremi aperti, il primo fattore è un vettore riga e l’ultimo un vettore colonna, così che il prodotto è uno scalare. Per una catena di n qubit in cui il rango di Schmidt di ogni taglio è limitato da $\chi$, bastano al più due volte $n\chi^2$ parametri, a fronte delle $2^n$ ampiezze della rappresentazione esplicita.

```figura nome=catena momento=3
I sette numeri fra gli otto qubit indicano i ranghi di Schmidt ai diversi tagli. Per i ranghi 2, 4, 4, 4, 4, 4, 2 le matrici contengono in tutto 168 elementi.
```

## Traccia parziale {#traccia-parziale}
rinvii: algebra/10-densita#parte | algebra/10-densita#evoluzione
vedi: misto | schmidt | decoerenza

La traccia parziale della matrice densità di un sistema composto permette di ricavare lo stato di uno dei sottosistemi. Per conservare il primo si raggruppano gli elementi della matrice in blocchi, uno per ciascuna coppia di indici del primo sistema, e si calcola la traccia di ogni blocco sommando gli elementi della sua diagonale. La matrice ridotta così ottenuta determina le probabilità di tutte le misure sul primo sistema. Se lo stato complessivo è puro, lo stato ridotto è misto se e soltanto se i due sistemi sono entangled.

```figura nome=traccia momento=2
I quattro blocchi corrispondono alle quattro coppie di indici del primo qubit. La traccia del blocco in alto a sinistra vale 2/3, quella di ciascuno degli altri tre vale 1/3.
```

## Gruppo {#gruppo}
rinvii: algebra/11-gruppi#gruppi | algebra/11-gruppi#lagrange
vedi: sottogruppo | carattere | periodo

Un gruppo è un insieme con un’operazione interna associativa per la quale esiste un elemento neutro e ogni elemento ammette un inverso. I resti modulo $N$ formano un gruppo rispetto all’addizione. Per la moltiplicazione formano un gruppo i soli resti coprimi con $N$. Se il gruppo è finito, le classi laterali di un sottogruppo lo ripartiscono in insiemi che hanno tutti la stessa cardinalità del sottogruppo. Ne segue il teorema di Lagrange, secondo cui l’ordine del sottogruppo divide quello del gruppo.

```figura nome=orbita momento=3
Nella figura ogni freccia porta un resto invertibile modulo 21 al suo doppio, ridotto modulo 21. Le frecce che partono da 1 e dai suoi successori formano un ciclo.
```

## Carattere di un gruppo {#carattere}
rinvii: algebra/11-gruppi#caratteri
vedi: gruppo | fourier | sottogruppo

Per un gruppo abeliano finito, un carattere è una funzione a valori complessi di modulo uno che trasforma l’operazione del gruppo nella moltiplicazione. Sul gruppo additivo dei resti modulo $N$, ogni carattere associa al resto x il numero $e^{2\pi ikx/N}$ per un valore fissato dell’indice k. Per le stringhe binarie della stessa lunghezza con l’addizione bit per bit modulo due, i caratteri si scrivono $(-1)^{k \cdot x}$, dove nell’esponente figura il prodotto scalare binario. Rispetto alla media uniforme sul gruppo, i caratteri formano una base ortonormale dello spazio delle funzioni complesse.

```figura nome=duale momento=3
Nell’esempio con otto elementi, alla sovrapposizione uniforme dei quattro resti dispari corrispondono due soli esiti nella base dei caratteri. Gli indici 0 e 4 hanno entrambi probabilità 1/2.
```

## Teorema cinese dei resti {#teorema-cinese}
rinvii: algebra/11-gruppi#cinese
vedi: gruppo | rsa | shor

Siano $p$ e $q$ due interi maggiori di uno e primi fra loro. Il teorema cinese dei resti stabilisce che fra zero e $pq - 1$, estremi inclusi, esiste uno e un solo intero che ha due resti assegnati, il primo nella divisione per $p$ e il secondo nella divisione per $q$. La corrispondenza fra i resti modulo $pq$ e le coppie di resti rispetta sia l’addizione sia la moltiplicazione, eseguite su ciascuna componente con il rispettivo modulo.

```figura nome=quadro momento=2
Nella tabella la riga indica il resto modulo 3 e la colonna quello modulo 7. La casella della riga 2 e della colonna 4 contiene 11, che dà appunto i due resti indicati.
```

## Codice lineare {#codice-lineare}
rinvii: algebra/12-bit#codici | algebra/12-bit#ortogonalita
vedi: equazioni-binarie | correzione | steane

Un codice lineare binario di lunghezza $n$ è un sottospazio dello spazio delle stringhe di n bit, con le operazioni eseguite modulo due. Una matrice generatrice ha per righe i vettori di una base del codice, mentre le righe di una matrice di controllo $H$ generano lo spazio ortogonale al codice. Una stringa x, scritta come colonna, è quindi una parola del codice se e soltanto se $Hx = 0$. La distanza minima $d$ è il minor numero di posizioni in cui differiscono due parole distinte e consente di correggere ogni errore che interessi meno di $d/2$ posizioni.

```figura nome=intorni momento=2
Le parole 000 e 111 del codice a ripetizione differiscono in tutte e tre le posizioni. Le stringhe 100, 010 e 001 distano una posizione da 000 e due da 111, per cui si decodificano tutte come 000.
```

## Hamiltoniana {#hamiltoniana}
rinvii: meccanica/01-stato#energia | meccanica/04-schroedinger#generale
vedi: spazio-fasi | schroedinger | commutatore

Nella meccanica classica l’hamiltoniana è una funzione delle coordinate, dei momenti coniugati e, in generale, del tempo. Nelle equazioni di Hamilton la derivata rispetto a un momento dà la velocità della coordinata coniugata, mentre la derivata rispetto alla coordinata, cambiata di segno, dà la variazione del momento per unità di tempo. Nella meccanica quantistica l’hamiltoniana è l’operatore autoaggiunto che rappresenta l’energia e governa l’evoluzione dello stato secondo l’equazione di Schrödinger. Ai suoi autovalori corrispondono gli stati di energia definita.

```figura nome=paesaggio momento=2
Al di sotto della barriera, a una stessa energia corrispondono due orbite distinte, ciascuna attorno a uno dei minimi del potenziale.
```

## Teorema di Liouville {#liouville}
rinvii: meccanica/01-stato#area | meccanica/05-indeterminazione#classico_nuvola
vedi: spazio-fasi | hamiltoniana | reversibile

Il flusso generato dalle equazioni di Hamilton conserva il volume di ogni regione dello spazio delle fasi. Per un sistema con un solo grado di libertà, come il pendolo, il volume si riduce all’area nel piano delle coordinate e dei momenti. Se si seguono gli stati che occupano inizialmente una piccola regione, si osserva che questa può allungarsi in una direzione purché si restringa in un’altra in misura tale da conservare l’area.

```figura nome=area momento=3
Nel pendolo le oscillazioni di minore ampiezza hanno periodo più breve. Il bordo interno della regione sopravanza quello esterno e l’area resta pari a 0,69.
```

## Modo normale {#modo}
rinvii: meccanica/02-onde#stazionari | algebra/07-autovalori#perle | meccanica/07-buca#corda
vedi: autovettore | fourier | stato-stazionario

Nelle piccole oscillazioni di un sistema a più gradi di libertà si chiama modo normale un moto in cui tutti gli spostamenti dall’equilibrio variano secondo la stessa legge sinusoidale, con rapporti di ampiezza costanti. Quando le equazioni del moto sono lineari, la loro soluzione generale si ottiene per sovrapposizione dei modi normali. In una corda ideale fissata agli estremi, i profili dei modi sono sinusoidi e le loro frequenze sono multipli interi della fondamentale.

```figura nome=pizzico momento=2
La sovrapposizione dei modi riproduce il profilo della corda pizzicata. Dal punto in cui la corda è stata lasciata libera si allontanano due spigoli.
```

## Velocità di gruppo {#velocita-gruppo}
rinvii: meccanica/02-onde#gruppo | meccanica/02-onde#dispersione
vedi: pacchetto | campo

In un pacchetto di onde con numeri d’onda prossimi a un valore comune, l’inviluppo si propaga, in prima approssimazione, alla velocità di gruppo $d\omega/dk$, calcolata in quel valore. Qui ω è la pulsazione e k il numero d’onda. La velocità di fase $\omega/k$ descrive invece lo spostamento delle creste di una singola componente. Il rapporto fra le due velocità dipende dalla legge di dispersione. Per le onde di gravità in acqua profonda la velocità di gruppo è metà di quella di fase, mentre per un elettrone libero non relativistico è il doppio e coincide con la velocità dell’elettrone.

```figura nome=gruppo momento=1
La cresta contrassegnata si trova inizialmente due lunghezze d’onda dietro il centro del pacchetto. La variazione di questa distanza rivela la differenza fra le due velocità.
```

## Principio di Fermat {#fermat}
rinvii: meccanica/03-ottica#fermat | meccanica/03-ottica#stazionario | meccanica/03-ottica#maupertuis
vedi: interferenza | hamiltoniana

Fra due punti fissati il raggio luminoso segue un cammino lungo il quale il tempo di percorrenza è stazionario, ossia la sua variazione al primo ordine si annulla per piccoli spostamenti del cammino a estremi fissi. Nel passaggio dall’aria all’acqua si può scegliere come variabile il punto in cui il raggio incontra la superficie. Poiché la luce si propaga più lentamente nell’acqua, il tempo minimo si ottiene abbreviando il tratto sommerso a spese di quello in aria, secondo la legge della rifrazione.

```figura nome=rifrazione momento=2
Sul segmento rettilineo la luce impiega 9,729 nanosecondi. L’ultimo percorso, più lungo ma con un tratto minore in acqua, richiede 9,674 nanosecondi.
```

## Equazione di Schrödinger {#schroedinger}
rinvii: meccanica/04-schroedinger#costruzione | meccanica/04-schroedinger#generale | fisica/06-matrici-onde#schroedinger
vedi: hamiltoniana | stato-stazionario | esponenziale

L’equazione pubblicata da Erwin Schrödinger nel 1926, $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$, descrive l’evoluzione dello stato di un sistema quantistico isolato con hamiltoniana $H$. Poiché l’equazione è del primo ordine nel tempo, una volta assegnata l’hamiltoniana basta conoscere lo stato a un istante per determinarne l’evoluzione. La linearità dell’equazione consente di sovrapporre soluzioni, mentre dal carattere autoaggiunto di $H$ segue la conservazione della norma e quindi della probabilità totale. Per una particella su una retta si può scrivere l’equazione in termini della funzione d’onda.

```figura nome=elica momento=2
Invertendo la quantità di moto si inverte il senso di avvolgimento dell’elica. La distanza dall’asse rimane invariata e con essa la densità di probabilità.
```

## Corrente di probabilità {#corrente}
rinvii: meccanica/04-schroedinger#probabilita | meccanica/06-barriera#gradino
vedi: schroedinger | tunnel

Per una particella di massa m in un potenziale scalare reale, la corrente di probabilità in un punto della retta è $\frac{\hbar}{m}\text{Im}(\psi^*\psi')$, dove ψ è la funzione d’onda e l’apice indica la derivata rispetto alla posizione. Il segno della corrente specifica il verso del flusso. Per l’equazione di continuità, la derivata temporale della probabilità di trovare la particella in un intervallo è uguale alla corrente all’estremo sinistro meno quella all’estremo destro. Nello studio di una barriera il rapporto fra la corrente trasmessa e quella incidente dà il coefficiente di trasmissione.

```figura nome=corrente momento=1
All’istante iniziale la densità di probabilità è maggiore a sinistra, benché la corrente sia nulla in ogni punto fra le pareti.
```

## Stato stazionario e livelli di energia {#stato-stazionario}
rinvii: meccanica/04-schroedinger#stazionari | meccanica/07-buca#pareti | meccanica/07-buca#finita
vedi: schroedinger | quanto | modello-bohr

Per un’hamiltoniana indipendente dal tempo, uno stato di energia definita è stazionario. Essendo un autovettore dell’hamiltoniana, acquista nel corso dell’evoluzione una fase globale che lascia invariate le probabilità degli esiti di ogni misura fissata. Nel caso di una particella legata, le condizioni imposte alla funzione d’onda selezionano una successione discreta di energie ammesse, dette livelli. Se la particella passa a un livello inferiore emettendo un fotone, la frequenza di quest’ultimo è pari alla differenza fra le due energie divisa per la costante di Planck $h$.

```figura nome=pareti momento=1
Con pareti di 2 elettronvolt, l’energia dello stato fondamentale è di 0,229 elettronvolt. La funzione d’onda si estende anche oltre i bordi della buca.
```

## Pacchetto d’onda {#pacchetto}
rinvii: meccanica/05-indeterminazione#libera | meccanica/02-onde#gruppo
vedi: velocita-gruppo | indeterminazione | coerente

Un pacchetto d’onda si ottiene sovrapponendo onde di diversa quantità di moto con ampiezze e fasi tali da concentrare la probabilità in una regione dello spazio. Per una particella libera non relativistica il centro del pacchetto si muove alla velocità media della particella. Le componenti con quantità di moto diverse si propagano con velocità diverse, per cui un pacchetto gaussiano di minima indeterminazione si allarga nel tempo. A parità di massa, quanto più è stretto inizialmente, tanto maggiore è la dispersione delle velocità.

```figura nome=allargamento momento=3
I due pacchetti hanno la stessa velocità media. All’istante 6 le loro larghezze coincidono e da allora il pacchetto inizialmente più stretto è il più largo.
```

## Effetto tunnel {#tunnel}
rinvii: meccanica/06-barriera#barriera | meccanica/06-barriera#forma | meccanica/07-buca#doppia
vedi: corrente | stato-stazionario | superconduttori

Una particella può attraversare una barriera di potenziale di spessore finito anche quando la sua energia è inferiore all’altezza della barriera. In questa regione, inaccessibile al moto classico, la funzione d’onda si raccorda ai due bordi con le onde esterne. Per una barriera rettangolare sufficientemente spessa la probabilità di trasmissione decresce esponenzialmente con lo spessore, tanto più rapidamente quanto maggiori sono la massa e la differenza fra l’altezza della barriera e l’energia della particella. Da questa dipendenza deriva la sensibilità del microscopio a effetto tunnel alla distanza fra punta e campione.

```figura nome=urto momento=3
A 19 femtosecondi l’onda riflessa interferisce con quella incidente a sinistra della barriera. A destra si distingue il pacchetto trasmesso.
```

## Oscillatore armonico {#oscillatore}
rinvii: meccanica/08-oscillatore#operatori | meccanica/08-oscillatore#funzioni | meccanica/01-stato#oscillatore
vedi: coerente | quanto | superconduttori

Un oscillatore armonico è un sistema soggetto a una forza di richiamo proporzionale allo spostamento dall’equilibrio. Se la pulsazione è ω, le energie ammesse dalla meccanica quantistica sono $E_n = \hbar\omega(n + \frac{1}{2})$, con n intero a partire da zero. L’energia dello stato fondamentale è dunque pari a metà dell’intervallo fra due livelli consecutivi. Poiché a tutte le transizioni fra livelli adiacenti corrisponde la stessa frequenza, con la sola scelta della frequenza di un impulso non si può isolare la prima transizione per utilizzare i due livelli più bassi come qubit.

```figura nome=livelli momento=3
La funzione d’onda del secondo stato eccitato ha due nodi. Nei quattro stati raffigurati ogni quanto aggiunto introduce un nodo in più.
```

## Stato coerente {#coerente}
rinvii: meccanica/08-oscillatore#moto
vedi: oscillatore | pacchetto

Uno stato coerente dell’oscillatore armonico è un autovettore dell’operatore di distruzione. La densità di probabilità della posizione ha un profilo gaussiano il cui centro segue il moto dell’oscillatore classico, mentre la larghezza rimane pari a quella dello stato fondamentale. Se si misura il numero di quanti, i risultati seguono una distribuzione di Poisson. Roy Glauber introdusse il termine nel 1963 nello studio del campo elettromagnetico. Per un singolo modo del campo, gli stati coerenti descrivono oscillazioni prossime a quelle di un’onda classica.

```figura nome=coerente momento=1
I centri dei due pacchetti partono da fermi nella stessa posizione. Durante l’oscillazione la larghezza del pacchetto inizialmente più stretto varia, quella dello stato coerente rimane costante.
```

## Teorema di Gleason {#gleason}
rinvii: meccanica/09-postulati#gleason
vedi: born | contestualita

Si assegni a ogni proiettore una probabilità che dipenda soltanto dal proiettore e che, sommata a quelle degli altri esiti di qualunque misura proiettiva completa a cui appartiene, dia uno. Nel 1957 Andrew Gleason dimostrò che, in uno spazio di Hilbert di dimensione finita maggiore o uguale a tre, ogni assegnazione di questo tipo si ottiene applicando la regola di Born a un unico operatore densità. Per un singolo qubit le stesse ipotesi ammettono anche assegnazioni diverse.

```figura nome=terna momento=2
Dopo la rotazione le probabilità, arrotondate ai centesimi, sono 0, 0,22 e 0,78. Il primo asse è quasi perpendicolare al vettore di stato e il quadrato della proiezione su di esso vale circa 0,0025.
```

## Effetto Zenone quantistico {#zenone}
rinvii: meccanica/09-postulati#zenone
vedi: misura | problema-misura | decoerenza

Si ha effetto Zenone quantistico quando misure ripetute a brevi intervalli inibiscono la transizione di un sistema dallo stato iniziale a uno stato ortogonale. Nel sistema a due livelli sottoposto a un impulso risonante, la probabilità di transizione cresce inizialmente con il quadrato del tempo trascorso. Se si eseguono $n$ misure a intervalli uguali durante un impulso di durata fissata, per un numero elevato di misure la probabilità di osservare almeno una volta il passaggio all’altro livello decresce in proporzione a $1/n$. Nel 1990 Wayne Itano e collaboratori osservarono questa inibizione delle transizioni in un insieme di ioni di berillio.

```figura nome=zenone momento=2
Misurando a metà e al termine dell’impulso, la probabilità di ottenere zero entrambe le volte è del 25%. Ogni curva indica la probabilità che tutti gli esiti siano zero.
```

## Spin {#spin}
rinvii: meccanica/10-spin#due_valori | meccanica/10-spin#precessione | meccanica/10-spin#due_giri
vedi: pauli | bloch | rabi

Lo spin è il momento angolare intrinseco di una particella. Per un elettrone, un protone o un neutrone, la misura della componente dello spin lungo un asse qualsiasi dà uno dei due valori $\pm\hbar/2$. Gli operatori associati ai tre assi cartesiani si ottengono moltiplicando le matrici di Pauli per $\hbar/2$. In un campo magnetico uniforme e costante, il vettore formato dai valori medi delle tre componenti compie un moto di precessione attorno alla direzione del campo. Una rotazione di un giro cambia il segno dello spinore, lasciando invariate le probabilità di misura.

```figura nome=precessione momento=1
Con il vettore inclinato di 60° rispetto al campo, la probabilità di misurare la componente positiva lungo il campo è del 75% e rimane costante durante la precessione.
```

## Ampiezza di probabilità {#ampiezza}
rinvii: 1/01-cammini#regola | 1/02-qubit#ampiezze | 2/01-vettori#born
vedi: born | interferenza | fase

L’ampiezza di probabilità associata a un esito è un numero complesso il cui modulo al quadrato dà la probabilità di quell’esito. Se allo stesso esito concorrono più cammini e nessun grado di libertà consente di distinguerli, l’ampiezza complessiva è la somma delle ampiezze dei singoli cammini. Il modulo di questa somma dipende dalle fasi relative dei contributi, che si possono quindi determinare mediante esperimenti di interferenza.

```figura nome=ampiezza momento=2
Ruotando la freccia di 120° cambia la fase dell’ampiezza. Il modulo rimane pari a 0,8 e la probabilità al 64%.
```

## Interferenza {#interferenza}
rinvii: 1/01-cammini#interferometro | 1/01-cammini#regola | 5/01-fourier#frequenza
vedi: ampiezza | fenditure | decoerenza

Quando più cammini indistinguibili conducono allo stesso esito, la probabilità che si osservi quell’esito dipende dalle differenze di fase fra le ampiezze dei cammini. Si parla di interferenza costruttiva se la probabilità supera la somma delle probabilità dei cammini presi separatamente, distruttiva se le è inferiore. In un interferometro a due cammini, due contributi di uguale modulo e fase opposta si cancellano. Se l’ambiente registra in stati ortogonali il cammino percorso, l’interferenza scompare dalle statistiche alle uscite.

```figura nome=interferometro momento=2
In assenza di sfasamento i contributi all’uscita 1 si cancellano e tutte le particelle raggiungono l’uscita 0.
```

## Esperimento delle due fenditure {#fenditure}
rinvii: 1/01-cammini#storia | 1/01-cammini#classico
vedi: interferenza | decoerenza

Nell’esperimento delle due fenditure si inviano particelle, anche una alla volta, verso una parete con due aperture e si registra su uno schermo la posizione di ciascun arrivo. Quando le due aperture sono illuminate in modo coerente, la distribuzione degli arrivi presenta frange dovute all’interferenza fra le ampiezze associate alle fenditure. La distanza fra le frange dipende dalla lunghezza d’onda e dalla geometria dell’apparato. Se un rivelatore consente di distinguere con certezza la fenditura attraversata, le frange scompaiono.

```figura nome=frange momento=4
Dopo 1.200 arrivi le zone in cui i punti si addensano corrispondono ai massimi della distribuzione di probabilità tracciata accanto allo schermo.
```

## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Un qubit è un sistema quantistico a due livelli. Il termine, nato in una conversazione fra Benjamin Schumacher e William Wootters, si diffuse con il lavoro di Schumacher del 1995 sulla codifica quantistica. Scelti due stati ortogonali $\ket{0}$ e $\ket{1}$ come base di calcolo, ogni stato puro del qubit si può scrivere nella forma $\alpha\ket{0} + \beta\ket{1}$, con ampiezze complesse che soddisfano la condizione $|\alpha|^2 + |\beta|^2 = 1$. Una misura in questa base restituisce un bit. Ripetendo la misura su molte copie dello stato si possono stimare i moduli delle due ampiezze, mentre per determinarne la fase relativa occorre ricorrere anche ad altre basi di misura.

```figura nome=bit momento=3
Le due componenti della freccia valgono 3/5 e 4/5. Elevandole al quadrato si ottengono le probabilità di leggere 0 e 1, rispettivamente del 36% e del 64%.
```

## Sovrapposizione {#sovrapposizione}
rinvii: 1/02-qubit#ampiezze | 1/02-qubit#classico | 4/01-oracoli#interrogazioni | algebra/02-spazi-basi#sovrapposizione
vedi: qubit | hadamard | misura

Uno stato puro è in sovrapposizione rispetto a una base quando il suo sviluppo in quella base contiene più coefficienti diversi da zero. Per esempio, nello stato $(\ket{0} + \ket{1})/\sqrt{2}$ i due esiti della misura nella base di calcolo sono equiprobabili. Se prima della misura si applica una porta H, per interferenza si ottiene con certezza $\ket{0}$. Questa proprietà permette di distinguere la sovrapposizione da una miscela in parti uguali dei due stati della base di calcolo. Rispetto alla base formata da $\ket{+}$ e $\ket{-}$ lo stato iniziale coincide con il primo vettore.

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
Il bit k registra la misura intermedia di m. Aggiungendo due letture finali si ottiene sempre zero per q e si osservano due esiti equiprobabili per m.
```

## Sfera di Bloch {#bloch}
rinvii: 1/02-qubit#sfera | 2/04-misura#atteso | 1/04-ambiente#traccia
vedi: qubit | fase | misto

A ogni stato puro di un qubit corrisponde un punto sulla superficie della sfera di Bloch, indipendentemente dalla fase globale del vettore di stato. I poli rappresentano $\ket{0}$ e $\ket{1}$. La quota del punto determina le probabilità dei due esiti nella base di calcolo e, fuori dai poli, la longitudine dà la fase relativa delle ampiezze. Le trasformazioni unitarie agiscono sulla sfera come rotazioni. I punti interni rappresentano gli stati misti, fra i quali lo stato massimamente misto occupa il centro.

```figura nome=sfera momento=2
Per effetto della porta H il vettore di Bloch ruota di mezzo giro attorno a un asse obliquo e raggiunge l’equatore, dove i due esiti sono equiprobabili.
```

## Fase globale e fase relativa {#fase}
rinvii: 1/02-qubit#equatore | 1/02-qubit#sfera | 3/01-leggere#versi
vedi: ampiezza | interferenza | ritorno

Moltiplicando tutte le ampiezze di uno stato per uno stesso numero complesso di modulo uno si cambia la fase globale, che lascia invariate le probabilità di qualunque misura. La fase relativa di due ampiezze non nulle è la differenza fra i loro argomenti. Una sua variazione conserva le probabilità di misura nella base in cui sono espresse le ampiezze, ma può modificare quelle in un’altra base. La porta di Hadamard consente di osservare questa dipendenza facendo interferire le due componenti del qubit.

```figura nome=fasi momento=3
Le due frecce di uguale lunghezza hanno versi opposti. Dopo la porta H la loro somma nulla rende impossibile l’esito 0.
```

## Misura {#misura}
rinvii: 1/02-qubit#ampiezze | 2/03-osservabili#successione | 2/01-vettori#born
vedi: born | osservabile | valore-atteso

Una misura quantistica associa allo stato del sistema un esito classico, con probabilità determinata dalla regola di Born. In una misura proiettiva ideale, dato l’esito ottenuto, lo stato successivo è la proiezione dello stato iniziale sul sottospazio corrispondente, normalizzata a uno. Una ripetizione immediata della stessa misura dà quindi lo stesso esito. Nei circuiti si può scegliere la base di misura applicando ai qubit un’opportuna trasformazione unitaria prima della lettura nella base di calcolo.

```figura nome=lettura momento=2
Dopo una misura con esito 1 il qubit si trova nel secondo stato della base di calcolo. Una nuova lettura nella stessa base dà 1 con probabilità del 100%.
```

## Decoerenza {#decoerenza}
rinvii: 1/04-ambiente#registro | 1/04-ambiente#traccia | 1/04-ambiente#molte
vedi: interferenza | coerenza | correzione

La decoerenza consiste nell’attenuazione dell’interferenza fra le componenti di una sovrapposizione per effetto dell’interazione con l’ambiente. In un interferometro a due cammini, ciascun cammino lascia l’ambiente in uno stato diverso. Se questi stati sono puri, il modulo del loro prodotto scalare indica quale frazione del contrasto iniziale si conserva. Quando i due stati sono ortogonali, l’ambiente contiene informazioni sufficienti a distinguere i cammini con certezza e le frange scompaiono anche in assenza di una lettura dell’ambiente.

```figura nome=ambiente momento=3
Ogni incontro conserva tre quarti del contrasto precedente. Dopo due incontri rimangono nove sedicesimi del contrasto iniziale, circa il 56%.
```

## Tempi di coerenza {#coerenza}
rinvii: 1/03-realizzazione#requisiti | 1/04-ambiente#molte
vedi: decoerenza | profondita

Il tempo di rilassamento $T_1$ caratterizza il ritorno della popolazione del livello eccitato al valore di equilibrio. A temperatura sufficientemente bassa il processo prevalente è il passaggio da $\ket{1}$ a $\ket{0}$. Il tempo $T_2$ caratterizza invece il decadimento della coerenza fra i due livelli, misurabile attraverso il contrasto delle frange di interferenza. Se il decadimento è esponenziale, dopo un intervallo pari a $T_2$ il contrasto si riduce a circa il 37% del valore iniziale.

```figura nome=tempi momento=3
Al tempo di rilassamento di 100 microsecondi la probabilità di ritrovare il qubit nel livello eccitato è del 37%. Nello stesso intervallo il contrasto è sceso al 19%.
```

## Oscillazioni di Rabi {#rabi}
rinvii: 1/03-realizzazione#rabi | meccanica/10-spin#risonanza
vedi: qubit | bloch

Un campo risonante di ampiezza costante induce oscillazioni periodiche fra le popolazioni dei due livelli di un qubit. Se il sistema parte dal livello inferiore e si trascurano gli effetti della decoerenza, la probabilità di trovarlo nel livello superiore dopo un impulso di durata t è $P(1) = \sin^2(\Omega t/2)$, dove Ω è la pulsazione di Rabi. Sulla sfera di Bloch il prodotto della pulsazione per la durata dà l’angolo di rotazione, mentre la fase del campo determina l’asse nel piano equatoriale.

```figura nome=impulso momento=3
Con un impulso di area π la probabilità di trovare il qubit nel livello superiore raggiunge il 100%. Prolungando l’impulso fino a 2π si ritorna al livello iniziale.
```

## Qubit superconduttore {#superconduttori}
rinvii: 1/03-realizzazione#superconduttori | meccanica/08-oscillatore#circuito
vedi: rabi | coerenza | ioni

In un qubit superconduttore i due stati della base di calcolo corrispondono in genere ai due livelli di energia più bassi di un circuito superconduttore. La non linearità di una giunzione Josephson rende disuguali gli intervalli fra livelli consecutivi. Un impulso a microonde con frequenza e durata opportune può così indurre la transizione fra i primi due livelli limitando l’eccitazione dei successivi. Per ridurre le eccitazioni termiche si mantiene il circuito a una temperatura dell’ordine delle decine di millikelvin mediante un refrigeratore a diluizione.

```figura nome=criostato momento=6
Il processore è collegato allo stadio più freddo del refrigeratore, a circa 15 millikelvin. A questa temperatura l’eccitazione termica di un qubit da 5 gigahertz è poco probabile.
```

## Ioni intrappolati {#ioni}
rinvii: 1/03-realizzazione#altre | 1/03-realizzazione#requisiti
vedi: superconduttori | coerenza

In un calcolatore a ioni intrappolati, due livelli interni di ciascuno ione rappresentano i due stati della base di calcolo. Campi elettrici confinano gli ioni nel vuoto, mentre la repulsione elettrostatica accoppia le loro oscillazioni attorno alle posizioni di equilibrio. Si può quindi realizzare una porta a due qubit accoppiando gli stati interni di due ioni a un modo di vibrazione comune, come proposero Ignacio Cirac e Peter Zoller nel 1995.

```figura nome=ioni momento=3
I due impulsi laser agiscono su ioni diversi. Il moto collettivo della catena permette di accoppiare gli stati interni dei due ioni.
```

## Ket e bra {#ket}
rinvii: 2/01-vettori#ket
vedi: prodotto-scalare | base

Nella notazione introdotta da Paul Dirac nel 1939, il ket $\ket{\psi}$ rappresenta un vettore dello spazio degli stati e il bra $\bra{\psi}$ il funzionale lineare a esso associato mediante il prodotto scalare. In una base ortonormale il ket si scrive come una colonna e il bra come la riga dei coefficienti complessi coniugati. Il prodotto $\braket{\phi}{\psi}$ è uno scalare, mentre $\ket{\psi}\bra{\phi}$ è un operatore la cui immagine è la retta generata dal ket se i due vettori sono non nulli. Per un vettore di stato normalizzato vale $\braket{\psi}{\psi} = 1$.

```figura nome=braket momento=4
Nel bra il coefficiente 4i/5 del ket diventa −4i/5. I due contributi al prodotto scalare sono 9/25 e 16/25, la cui somma è uno.
```

## Base {#base}
rinvii: 2/01-vettori#ket | 2/01-vettori#base | algebra/02-spazi-basi#cambio
vedi: ket | misura | hadamard

Una base di uno spazio vettoriale è una famiglia di vettori che permette di esprimere ogni vettore dello spazio in modo unico come loro combinazione lineare. Se i vettori della base sono a due a due ortogonali e hanno norma uno, la base è ortonormale e definisce una misura proiettiva. Per un qubit, la base di calcolo è formata da $\ket{0}$ e $\ket{1}$, quella di Hadamard da $\ket{+}$ e $\ket{-}$. Ciascun vettore di una delle due basi dà esiti equiprobabili se misurato nell’altra.

```figura nome=basi momento=2
Nella base di Hadamard i quadrati dei moduli delle due proiezioni dello stesso vettore di stato danno probabilità del 98% e del 2%.
```

## Regola di Born {#born}
rinvii: 2/01-vettori#born | 1/01-cammini#storia | algebra/03-proiezioni#misura
vedi: ampiezza | misura

Nel 1926, in una nota aggiunta alle bozze del suo lavoro sulla diffusione di particelle, Max Born precisò che la probabilità è proporzionale al quadrato del modulo dell’ampiezza. Se i vettori $\ket{e_k}$ formano una base ortonormale e lo stato è normalizzato, la probabilità dell’esito $k$ è $|\braket{e_k}{\psi}|^2$. La somma delle probabilità vale uno perché la somma dei quadrati dei moduli delle componenti coincide con il quadrato della norma dello stato. Quando a un esito corrispondono più vettori della base, si sommano le probabilità relative a quei vettori.

```figura nome=quadrati momento=2
Le due proiezioni hanno uguale lunghezza. Ciascuno dei quadrati costruiti su di esse ha area 0,5, pari alla probabilità del rispettivo esito.
```

## Prodotto scalare e distinguibilità {#prodotto-scalare}
rinvii: 2/01-vettori#ket | 2/01-vettori#distinguibilita | algebra/03-proiezioni#prodotto
vedi: ket | clonazione | bb84

Per due stati puri normalizzati, il modulo al quadrato del prodotto scalare $\braket{\phi}{\psi}$ è la probabilità di ottenere il primo stato proiettando su di esso il secondo. Se il prodotto scalare è nullo, i due vettori sono ortogonali e una misura in una base che li contenga entrambi permette di distinguerli con certezza. Se il modulo vale uno, i vettori rappresentano lo stesso stato fisico. Per valori intermedi, qualunque misura che debba identificare lo stato a partire da una sola copia comporta una probabilità di errore.

```figura nome=distinguere momento=2
Con due preparazioni equiprobabili e un angolo di 45° fra i vettori, la misura ottimale identifica correttamente lo stato in circa l’85% delle prove.
```

## Operatore unitario {#unitario}
rinvii: 2/02-porte#unitarieta | 2/02-porte#linearita | 2/02-porte#comporre | algebra/08-esponenziale#unitarie
vedi: hadamard | circuito | reversibile

In uno spazio di dimensione finita un operatore lineare $U$ è unitario se $U^\dagger U = I$, dove $U^\dagger$ indica l’operatore aggiunto, rappresentato in una base ortonormale dalla matrice trasposta e coniugata. L’aggiunto coincide allora con l’inverso. Poiché l’operatore conserva i prodotti scalari, le immagini dei vettori di una base ortonormale costituiscono a loro volta una base ortonormale e formano le colonne della sua matrice. Le porte ideali di un circuito quantistico agiscono sul registro mediante operatori unitari.

```figura nome=prodotto momento=3
Nella prima riga della matrice di Hadamard i due contributi si sommano, nella seconda si cancellano. Le ampiezze in uscita sono quindi 1 e 0.
```

## Porta di Hadamard {#hadamard}
rinvii: 2/02-porte#linearita | 1/02-qubit#equatore | 4/02-bernstein#circuito
vedi: base | unitario | qft

La porta di Hadamard, indicata con H, trasforma $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$. Poiché è la propria inversa, consente di passare dalla base di calcolo a quella di Hadamard e viceversa. Applicata a ogni qubit di un registro preparato in $\ket{0 \ldots 0}$, produce una sovrapposizione di tutte le stringhe della base di calcolo con ampiezze uguali. Una seconda applicazione, dopo che si sono modificate le fasi relative, fa interferire i contributi e può così cambiare la distribuzione degli esiti.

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
La prima H prepara due ampiezze uguali e Z cambia il segno della seconda. Dopo l’ultima H si legge 1 con certezza, in accordo con l’identità HZH = X.
```

## Matrici di Pauli {#pauli}
rinvii: 2/03-osservabili#hermitiani | 7/05-codici#errori
vedi: osservabile | stabilizzatore | sindrome

Le matrici di Pauli X, Y e Z sono hermitiane e unitarie. Insieme all’identità formano una base dello spazio degli operatori su un qubit. Nella base di calcolo X scambia $\ket{0}$ e $\ket{1}$, mentre Z cambia il segno di $\ket{1}$. La matrice Y si ottiene moltiplicando il prodotto XZ per l’unità immaginaria. Come osservabili, le tre matrici hanno autovalori $\pm 1$. Come porte, inducono sulla sfera di Bloch rotazioni di mezzo giro attorno ai rispettivi assi. Due matrici di Pauli distinte anticommutano.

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
Dei tre qubit preparati nello stesso stato, quello a cui si applica X rimane invariato. Y e Z producono lo stesso stato fisico a meno di una fase globale.
```

## Autovettore e autovalore {#autovettore}
rinvii: 2/03-osservabili#autovalori | 5/01-fourier#frequenza | algebra/07-autovalori#hermitiane
vedi: osservabile | stima-fase

Un vettore non nullo è un autovettore di un operatore se l’azione dell’operatore equivale a moltiplicare il vettore per uno scalare, detto autovalore. Nella relazione $A\ket{a} = a\ket{a}$ la lettera a indica sia l’autovalore sia, entro il ket, l’etichetta dell’autovettore corrispondente. Se l’operatore rappresenta un’osservabile, la misura su un suo autovettore normalizzato restituisce con certezza l’autovalore associato. Per un operatore unitario la conservazione della norma impone che ogni autovalore abbia modulo uno.

```figura nome=autovettori momento=3
La porta X scambia le due coordinate del vettore. Sulla bisettrice a 45° le coordinate sono uguali e il vettore è un autovettore di X con autovalore +1.
```

## Osservabile {#osservabile}
rinvii: 2/03-osservabili#hermitiani | 2/03-osservabili#successione
vedi: autovettore | valore-atteso | indeterminazione

Un’osservabile è una grandezza fisica misurabile che, in dimensione finita, si rappresenta mediante un operatore hermitiano. I possibili esiti della misura sono gli autovalori dell’operatore, tutti reali. A ciascun esito corrisponde un autospazio, che può avere dimensione maggiore di uno. Una misura proiettiva ideale lascia il sistema nell’autospazio associato all’esito ottenuto. Per un qubit, la lettura nella base di calcolo equivale a misurare Z, associando l’autovalore $+1$ al bit 0 e $-1$ al bit 1.

```figura nome=magneti momento=3
Il primo magnete seleziona una componente definita dello spin lungo z. Il magnete orientato lungo x divide il fascio selezionato in due parti di uguale intensità.
```

## Osservabili compatibili e indeterminazione {#indeterminazione}
rinvii: 2/03-osservabili#compatibili | 2/04-misura#indeterminazione | fisica/07-indeterminazione#significati | meccanica/05-indeterminazione#robertson
vedi: osservabile | stabilizzatore

In dimensione finita due osservabili sono compatibili se ammettono una base comune di autovettori o, equivalentemente, se i loro operatori commutano. Le deviazioni standard dei risultati di due misure effettuate su copie dello stesso stato soddisfano la relazione $\Delta A\,\Delta B \geq |\langle AB - BA \rangle|/2$. Il limite inferiore dipende dallo stato e può annullarsi anche per osservabili incompatibili. Per esempio, le matrici X e Z di un qubit anticommutano, mentre su due qubit i prodotti $X \otimes X$ e $Z \otimes Z$ commutano perché lo scambio dei fattori introduce due cambi di segno.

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
Invertendo l’ordine di X e Z si ottengono vettori di segno opposto. La differenza è una fase globale, perciò la lettura dà 1 su entrambi i qubit.
```

## Valore atteso {#valore-atteso}
rinvii: 2/04-misura#atteso | 2/04-misura#precisione
vedi: osservabile | amplificazione

Il valore atteso di un’osservabile è la media dei suoi autovalori ponderata con le rispettive probabilità. Per uno stato puro normalizzato vale $\langle A \rangle = \bra{\psi}A\ket{\psi}$. Il valore atteso può essere diverso da tutti gli esiti di una singola misura. Per stimarlo si calcola la media dei risultati su copie preparate indipendentemente nello stesso stato. La deviazione standard di questa media è inversamente proporzionale alla radice quadrata del numero di prove, per cui ridurla di un fattore dieci richiede cento volte più misure.

```figura nome=medie momento=3
Dopo 100 misure la media osservata è −0,52. La deviazione standard della media, pari a 0,096, si riduce a un decimo passando a 10.000 misure.
```

## Prodotto tensoriale {#tensore}
rinvii: 2/05-tensore#prodotto | 2/05-tensore#criterio | algebra/09-tensori#costruzione
vedi: entanglement | circuito

Lo spazio degli stati di un sistema composto è il prodotto tensoriale degli spazi dei sottosistemi. Se due qubit vengono preparati indipendentemente in stati puri di ampiezze $(a_0, a_1)$ e $(b_0, b_1)$, le ampiezze dello stato congiunto nella base di calcolo sono i quattro prodotti $a_i b_j$. Combinando in questo modo i vettori di base dei singoli qubit si ottiene una base dello spazio di un registro di $n$ qubit, che ha dimensione $2^n$. Le combinazioni lineari dei vettori di questa base comprendono anche stati che non si possono fattorizzare.

```figura nome=tensore momento=2
Le due ampiezze del secondo qubit sono uguali, perciò le due colonne coincidono. In ciascuna si leggono, con due cifre decimali, 0,42 e 0,57.
```

## Entanglement {#entanglement}
rinvii: 2/05-tensore#criterio | 2/05-tensore#correlazione | 3/01-leggere#coppia
vedi: tensore | stati-di-bell | disuguaglianza

Nel 1935 Erwin Schrödinger introdusse il termine tedesco *Verschränkung*, che tradusse in inglese con *entanglement*. Uno stato puro di due sistemi presenta questa proprietà se il suo vettore di stato non si può scrivere come prodotto tensoriale di due vettori, uno per ciascun sistema. In tal caso ciascun sistema considerato separatamente si trova in uno stato misto. Più in generale, uno stato misto è entangled quando non ammette alcuna decomposizione in una miscela statistica di stati prodotto. Le correlazioni fra le misure sui due sistemi possono violare una disuguaglianza di Bell, pur senza consentire la trasmissione di segnali fra i due osservatori.

```figura nome=coppia momento=3
La CNOT trasferisce a 11 l’ampiezza di 10 e lascia invariata quella di 00. Nello stato di Bell così ottenuto le misure dei due qubit nella base di calcolo danno sempre lo stesso esito.
```

## Disuguaglianza di Bell {#disuguaglianza}
rinvii: 2/05-tensore#bell | 2/05-tensore#classico
vedi: entanglement | stati-di-bell

Una disuguaglianza di Bell pone un vincolo alle correlazioni fra le misure di due osservatori in un modello locale in cui le variabili condivise sono statisticamente indipendenti dalla scelta delle misure. Nella versione di Clauser, Horne, Shimony e Holt ciascun osservatore sceglie fra due misure con esiti +1 e −1. Sommando tre delle quattro correlazioni e sottraendo la quarta si ottiene una quantità il cui valore assoluto non può superare 2. Per una coppia di Bell, con una scelta opportuna degli assi di misura, la teoria quantistica prevede $2\sqrt{2}$.

```figura nome=disuguaglianza momento=2
Tenuto conto del segno meno davanti alla quarta correlazione, ciascun termine contribuisce per circa 0,707. La somma raggiunge 2,83 e supera il limite locale di 2.
```

## Stato misto ed entropia di von Neumann {#misto}
rinvii: 7/02-superdensa#entropia | 1/04-ambiente#traccia | 2/05-tensore#criterio | algebra/10-densita#incerte | algebra/10-densita#entropia
vedi: bloch | entropia | entanglement

Uno stato è misto quando il suo operatore densità ha più di un autovalore non nullo. Ciò accade, per esempio, se si prepara uno fra più stati puri distinti con probabilità assegnate, oppure se si considera una sola parte di una coppia di Bell. L’entropia di von Neumann si calcola applicando agli autovalori dell’operatore densità la formula dell’entropia di Shannon. Per la coppia di Bell, che si trova in uno stato puro, l’entropia è nulla, mentre ciascun qubit preso separatamente ha entropia pari a un bit.

```figura nome=misto momento=2
A un vettore di Bloch di lunghezza 0,6 corrispondono gli autovalori 0,8 e 0,2. L’entropia del qubit è quindi di circa 0,72 bit.
```

## Circuito quantistico {#circuito}
rinvii: 3/01-leggere#lettura | 3/01-leggere#coppia
vedi: unitario | universale | circuito-booleano

Un circuito quantistico descrive una sequenza di operazioni su un registro di qubit. Nel diagramma ogni linea orizzontale rappresenta un qubit e le porte si leggono da sinistra a destra. Nel prodotto delle matrici corrispondenti, la matrice della prima porta occupa il posto più a destra perché agisce per prima sul vettore di stato. Il circuito può includere misure, i cui esiti si registrano in bit classici e possono determinare la scelta delle operazioni successive.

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
La porta H e la CNOT preparano una coppia di Bell. Misurando i due qubit si registrano nel registro classico le stringhe 00 e 11 con uguale probabilità.
```

## Porta CNOT {#cnot}
rinvii: 3/01-leggere#coppia | 3/01-leggere#versi | 1/04-ambiente#registro
vedi: toffoli | entanglement | ritorno

Nella base di calcolo la porta CNOT lascia invariato il bit di controllo e somma al bersaglio, modulo due, il valore del controllo. Per linearità la stessa regola si applica a ciascun termine di una sovrapposizione. Se il controllo ha due ampiezze non nulle e il bersaglio parte da zero, si ottiene uno stato entangled. Se invece il bersaglio è un autovettore di X, i due qubit restano separabili. Applicare H a entrambi i qubit prima e dopo la CNOT equivale a scambiarne i ruoli.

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
Con l’ingresso 00 si legge ancora 00. Inserendo all’inizio una X su b si prepara 01 e si ottiene 11, come in una CNOT con controllo b e bersaglio a.
```

## Porta di Toffoli {#toffoli}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#ausiliari
vedi: reversibile | cnot | ausiliario

La porta di Toffoli ha due qubit di controllo e un bersaglio. Nella base di calcolo la sua azione si scrive $(a, b, c) \mapsto (a, b, c \oplus ab)$, dove il prodotto dei primi due bit ne rappresenta la congiunzione e il simbolo ⊕ indica la somma modulo due. Se il bersaglio parte da zero vi si ottiene la funzione AND dei controlli. Con il bersaglio a uno si ottiene invece la funzione NAND. Poiché i controlli si conservano, una seconda applicazione della stessa porta ripristina i tre valori iniziali.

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
Le due porte X preparano i controlli a 1. La porta di Toffoli porta il bersaglio da 0 a 1, per cui la lettura restituisce 111.
```

## Porte di fase S, T e P {#porta-di-fase}
rinvii: 1/02-qubit#equatore | 3/01-leggere#universalita | 5/01-fourier#quantistica
vedi: fase | universale | qft

Una porta di fase moltiplica l’ampiezza di $\ket{1}$ per un numero complesso di modulo uno e lascia invariata quella di $\ket{0}$. L’argomento del fattore vale $\pi$ per Z, $\pi/2$ per S e $\pi/4$ per T, mentre per P si specifica l’angolo desiderato. Sulla sfera di Bloch la porta induce una rotazione dello stesso angolo attorno all’asse verticale. Poiché nella composizione gli angoli si sommano, si possono ottenere le porte S e Z mediante applicazioni successive di T.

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
Sul primo qubit le due S introducono uno sfasamento di 180°, come Z. Sul secondo le due T introducono uno sfasamento di 90°, come S.
```

## Insieme universale di porte {#universale}
rinvii: 3/01-leggere#universalita | 0/03-circuiti#porte
vedi: porta-di-fase | cnot | gottesman-knill

Un insieme di porte è universale se permette di approssimare con precisione arbitraria ogni trasformazione unitaria su un registro di qubit, a meno di una fase globale. Con tutte le porte a un qubit e la CNOT si ottiene una decomposizione esatta. Per l’insieme finito formato da H, T e CNOT, il teorema di Solovay–Kitaev garantisce, a dimensione fissata, che il numero di porte necessario per l’approssimazione cresce al più come una potenza del logaritmo dell’inverso dell’errore ammesso.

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
La seconda CNOT riporta il secondo qubit a zero. Sul primo i due sfasamenti di 45° si sommano e, dopo H, gli esiti 00 e 10 sono equiprobabili.
```

## Dimensione e profondità {#profondita}
rinvii: 3/01-leggere#universalita
vedi: circuito | coerenza

La dimensione di un circuito è il numero complessivo delle porte che lo compongono. La profondità è il numero minimo di passi necessari per eseguirle rispettando le dipendenze fra le operazioni, se si assegna a ogni porta la durata di un passo. Le porte che agiscono su insiemi disgiunti di qubit possono essere eseguite nello stesso passo. Per risalire dalla profondità al tempo di esecuzione su un dispositivo occorre tener conto anche della durata delle singole porte e delle connessioni disponibili fra i qubit.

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
La porta H e la prima CNOT richiedono due passi. Le ultime due CNOT agiscono su coppie disgiunte e occupano insieme il terzo passo, per un totale di quattro porte.
```

## Ritorno di fase {#ritorno}
rinvii: 3/01-leggere#versi | 3/03-deutsch#deutsch | 6/01-quattro#operazioni
vedi: fase | oracolo | deutsch-jozsa

Se il bersaglio di una porta controllata è un autovettore dell’operazione applicata, il suo stato rimane invariato e l’autovalore moltiplica l’ampiezza del termine in cui il controllo vale uno. Quando il controllo è in sovrapposizione, questo fattore può modificarne la fase relativa. Per esempio, lo stato $\ket{-}$ è un autovettore di X con autovalore $-1$. Con il bersaglio in questo stato, l’oracolo di una funzione booleana cambia il segno delle ampiezze degli ingressi per i quali la funzione vale uno.

```figura nome=deutsch momento=2
Se la funzione vale sempre 1, entrambe le ampiezze cambiano segno. Dopo H l’ampiezza dell’esito 0 vale −1 e la probabilità di riconoscere la funzione costante è uno.
```

## Qubit ausiliario {#ausiliario}
rinvii: 3/02-reversibile#ausiliari | 3/02-reversibile#pulire
vedi: reversibile | decoerenza | oracolo

Un qubit ausiliario fornisce spazio di lavoro per un calcolo e viene spesso preparato nello stato $\ket{0}$. Se al termine conserva informazioni che distinguono fra loro gli ingressi di una sovrapposizione, può ridurre l’interferenza fra i termini corrispondenti. Per ripristinare gli ausiliari senza perdere il risultato, il procedimento di Bennett somma il valore della funzione, bit per bit modulo due, a un registro separato inizialmente a zero. Percorre quindi la sequenza a ritroso applicando l’inversa di ogni porta.

```figura nome=pulizia momento=4
Dopo la scrittura del risultato mediante XOR, il blocco inverso riporta gli ausiliari a zero lasciando invariati l’ingresso e il registro del risultato.
```

## Algoritmo di Deutsch–Jozsa {#deutsch-jozsa}
rinvii: 3/03-deutsch#jozsa | 3/03-deutsch#deutsch | 3/03-deutsch#confronto
vedi: ritorno | oracolo | bernstein-vazirani

Si consideri una funzione booleana di $n$ bit che si sa essere costante oppure bilanciata. Nel secondo caso la funzione vale uno per metà degli ingressi e zero per l’altra metà. Il problema, formulato nel 1985 da David Deutsch per un solo bit, fu esteso a più bit da Deutsch e Richard Jozsa nel 1992. L’algoritmo distingue i due casi con una sola interrogazione dell’oracolo. Dopo le porte di Hadamard finali, l’ampiezza della stringa di soli zeri è la media dei segni associati ai valori della funzione. Il suo modulo vale uno per una funzione costante e zero per una bilanciata. Un algoritmo classico deterministico ed esatto richiede nel caso peggiore $2^{n-1} + 1$ valutazioni.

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
Per la funzione XOR di due bit l’oracolo cambia il segno dei termini 01 e 10. Dopo le due H finali si legge sempre 11, che identifica la funzione come bilanciata.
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
