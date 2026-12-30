---
titolo: Probabilità ed entropia nella meccanica statistica
obiettivo: Esaminare il ruolo della probabilità nella teoria cinetica e il rapporto fra reversibilità del moto e crescita dell’entropia.
simbolo: gas
fonti: J. C. Maxwell, Illustrations of the Dynamical Theory of Gases, 1860 | L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen, 1872 | J. Loschmidt, Über den Zustand des Wärmegleichgewichtes eines Systems von Körpern, 1876 | L. Boltzmann, Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung, 1877 | E. Zermelo, Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, 1896 | J. W. Gibbs, Elementary Principles in Statistical Mechanics, 1902 | P. e T. Ehrenfest, Über zwei bekannte Einwände gegen das Boltzmannsche H-Theorem, 1907 | L. Szilard, Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen, 1929 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, The Thermodynamics of Computation, 1982 | J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy
---
Per specificare lo stato meccanico di un gas occorrerebbe assegnare la posizione e la quantità di moto di ciascuna molecola. Una misura della pressione o della temperatura fornisce invece informazioni sul comportamento collettivo di un numero enorme di molecole. Dalla metà dell’Ottocento la teoria cinetica dei gas si servì delle distribuzioni di probabilità per stabilire un rapporto quantitativo fra questi due livelli di descrizione.

Nella concezione di Laplace la probabilità esprime i limiti della conoscenza dello stato meccanico. La diffusione di una goccia d’inchiostro nell’acqua solleva un problema ulteriore, che riguarda il verso in cui si svolge il processo. Le equazioni del moto ammettono la successione inversa delle configurazioni molecolari, benché nell’esperienza ordinaria non si osservi una goccia formarsi spontaneamente in acqua di colore uniforme.

## Distribuzioni molecolari e grandezze macroscopiche {#distribuzione}

Nella teoria cinetica la pressione di un gas sulle pareti del recipiente è dovuta agli urti delle molecole e la temperatura assoluta è proporzionale alla loro energia cinetica media di traslazione. A partire dal 1857 Rudolf Clausius sviluppò una trattazione quantitativa di questi fenomeni attribuendo alle molecole una velocità tipica.

Gli urti modificano di continuo le velocità delle singole molecole. Nel 1860 James Clerk Maxwell si propose di calcolare, per ogni intervallo di velocità, la frazione di molecole la cui velocità vi fosse compresa. La legge così ottenuta descrive la **distribuzione** delle velocità in una popolazione. Gli storici hanno accostato questa formulazione del problema agli studi di statistica sociale che Maxwell conosceva.

La ripartizione delle molecole fra le due metà di un recipiente offre un esempio del rapporto fra una distribuzione e una grandezza macroscopica. Si supponga che ciascuna molecola si trovi con uguale probabilità a sinistra o a destra, indipendentemente dalle altre. Una disposizione con esattamente $k$ molecole a sinistra, su un totale di $n$, è individuata dalla scelta delle molecole che occupano quella metà del recipiente. Il numero di tali disposizioni è quindi

$$W = \frac{n!}{k!\,(n-k)!}.$$

```figura nome=meta
Ogni colonna raggruppa le ripartizioni più vicine alla percentuale di molecole indicata sull’asse. Passando da 10 a 100 molecole la probabilità si concentra attorno alla ripartizione in parti uguali.
```

Nel modello semplificato, il **microstato** specifica per ciascuna molecola in quale metà del recipiente si trovi. Il solo numero $k$ delle molecole a sinistra individua invece un **macrostato**, al quale corrispondono $W$ microstati.

Lo scarto tipico del numero di molecole a sinistra dalla metà del totale è dell’ordine di $\sqrt{n}$. Se si rapporta lo scarto al numero totale delle molecole, la fluttuazione relativa diminuisce al crescere del sistema. Quando $n$ è dell’ordine di $10^{23}$, questa fluttuazione è così piccola da rendere conto della precisione con cui una legge statistica può descrivere una grandezza macroscopica.

## Il teorema di Boltzmann, la reversibilità e la ricorrenza {#obiezioni}

Il secondo principio della termodinamica stabilisce che l’entropia di un sistema isolato non diminuisce. Per ricondurre questo andamento alle proprietà degli urti molecolari, nel 1872 Ludwig Boltzmann studiò una grandezza $H$ che dipende dalla distribuzione delle velocità. Dimostrò che, nelle ipotesi della sua equazione cinetica, questa grandezza non può aumentare e raggiunge il minimo per la distribuzione di equilibrio di Maxwell.

Nel 1876 Josef Loschmidt osservò che, invertendo simultaneamente le velocità di tutte le molecole, il gas ripercorrerebbe in ordine inverso la successione degli stati precedenti. Se nel moto originario $H$ diminuiva, in quello inverso aumenterebbe. Dal momento che entrambi i moti soddisfano le medesime equazioni meccaniche, la preferenza per un verso dell’evoluzione deve dipendere da qualche altra ipotesi della trattazione di Boltzmann.

Nella risposta del 1877 a Loschmidt, Boltzmann mise in relazione l’entropia di un macrostato con il numero dei microstati che lo realizzano. La proporzionalità fra l’entropia e il logaritmo di questo numero si esprime con la formula

$$S = k \ln W,$$

nella notazione che Planck adottò nel 1900 e che compare sull’iscrizione funeraria di Boltzmann. Nella (1) la lettera *k* indicava il numero delle molecole nella metà sinistra del recipiente, mentre nella (2) designa la costante di Boltzmann.

Nel caso del recipiente, alla ripartizione in parti uguali corrispondono molti più microstati che alla concentrazione di tutte le molecole in una sola metà. Quando i microstati sono equiprobabili, la stessa sproporzione si ritrova fra le probabilità dei due macrostati. Per un gas macroscopico, il ritorno spontaneo di tutte le molecole nella metà iniziale, pur compatibile con le leggi del moto, diventa estremamente improbabile nei tempi di osservazione.

```figura nome=urna
Nel modello delle urne di Paul e Tatiana Ehrenfest (1907) si segue il numero di palline nell’urna di sinistra. Il tracciato rosso si ottiene ripetendo le estrazioni in ordine inverso.
```

Nel 1896 Ernst Zermelo sollevò una seconda obiezione, fondata sul teorema di ricorrenza di Poincaré. Se il moto hamiltoniano è confinato in una regione di volume finito dello spazio delle fasi, per quasi ogni condizione iniziale la traiettoria ripassa arbitrariamente vicino al punto di partenza. Una grandezza continua che fosse diminuita durante il moto dovrebbe dunque tornare, almeno in parte, a crescere.

Nel modello delle urne si può calcolare quanto tempo occorra in media perché il sistema torni allo stato iniziale. Si dispongono quaranta palline numerate in una delle due urne e a ogni passo si trasferisce nell’altra urna una pallina scelta a caso fra le quaranta. Dopo un certo numero di estrazioni la popolazione di ciascuna urna oscilla intorno a venti. La probabilità che prima o poi tutte le palline si ritrovino nell’urna di partenza è uno, ma per osservare il primo ritorno occorrono in media $2^{40}$ estrazioni, circa mille miliardi.

Il numero dei microstati compatibili con il macrostato presente lascia aperta una questione sul verso del tempo. Se, per un sistema lontano dall’equilibrio, si scegliesse a caso uno di questi microstati, lo stesso ragionamento statistico che rende probabile un’entropia maggiore nel futuro la renderebbe probabile anche nel passato. Per ricostruire il processo osservato occorre tener conto delle condizioni in cui il sistema è stato preparato.

Già nel 1895 Boltzmann aveva riconosciuto che le equazioni della meccanica, da sole, non bastano a dimostrare la decrescita di $H$. Su scala cosmologica, una delle ipotesi discusse per spiegare l’asimmetria temporale è che l’universo si trovasse in passato in uno stato di entropia molto bassa. Rimane aperto il problema di giustificare questa particolare condizione iniziale.

## Gli insiemi statistici di Gibbs e l’interpretazione della probabilità {#ignoranza}

L’espressione *meccanica statistica* compare nel titolo di una comunicazione di Josiah Willard Gibbs del 1884. Nella trattazione sistematica del 1902 Gibbs considerò un insieme ideale di copie dello stesso sistema, ciascuna rappresentata da un punto dello spazio delle fasi. La densità $\rho(q, p)$ descrive la distribuzione di probabilità degli stati iniziali. Ogni punto si muove secondo le equazioni di Hamilton e, per il teorema di Liouville, la densità $\rho$ si conserva lungo le traiettorie.

All’intera distribuzione Gibbs associa l’entropia

$$S = -k \int \rho \ln \rho \; dq\,dp,$$

la cui dipendenza dalla densità di probabilità è analoga a quella dell’entropia che Shannon introdusse nel 1948 per i messaggi. Nella formula di Shannon, discussa nella lezione 0.5, all’integrale sullo spazio delle fasi corrisponde una somma sulle probabilità dei simboli emessi dalla sorgente.

Secondo la lettura **epistemica**, la densità rappresenta le informazioni di cui si dispone sul sistema. Due osservatori che conoscano grandezze diverse possono allora assegnare allo stesso gas distribuzioni ed entropie diverse. Per mettere in relazione l’entropia con il lavoro che si può ricavare dal gas occorre precisare quali grandezze ciascun osservatore sia in grado di misurare e controllare.

La lettura **oggettiva** attribuisce invece alla distribuzione un significato fisico indipendente dalle conoscenze dell’osservatore. In questo caso occorre spiegare quale proprietà del sistema sia rappresentata da una distribuzione estesa a un’intera regione dello spazio delle fasi, dato che il sistema occupa a ogni istante un solo punto. Su quest’ultimo presupposto concordano entrambe le letture classiche. La lezione O.8 riprenderà, a proposito dell’obiezione di Einstein alla completezza della teoria quantistica, l’ipotesi che anche lo stato quantistico descriva statisticamente una realtà più dettagliata.

Nel confronto fra la teoria cinetica e i dati sperimentali, una delle maggiori difficoltà per Maxwell riguardava il teorema di **equipartizione**. In equilibrio alla temperatura $T$ il teorema assegna a ciascun oscillatore armonico classico un’energia media $kT$. Nei gas i calori specifici misurati erano inferiori ai valori calcolati tenendo conto di tutti i moti interni delle molecole.

Applicando lo stesso teorema alla radiazione in una cavità si incontra la difficoltà che verrà esaminata nella lezione sul corpo nero. I modi del campo sono infiniti e l’attribuzione a ciascuno della stessa energia media positiva condurrebbe a un’energia totale infinita.

## Il demone di Maxwell e il costo dell’informazione {#diavoletto}

In una lettera del 1867 e poi in un libro del 1871, Maxwell immaginò due recipienti contenenti gas alla stessa temperatura e comunicanti attraverso uno sportello. Un osservatore capace di distinguere le velocità delle singole molecole potrebbe aprire lo sportello in modo da lasciare passare le più veloci in un verso e le più lente nel verso opposto. Si produrrebbe così una differenza di temperatura fra i due recipienti senza che, in apparenza, si sia compiuto lavoro.

Con questo esperimento mentale Maxwell intendeva chiarire il carattere statistico del secondo principio e il ruolo che vi ha l’impossibilità pratica di controllare il moto di ogni singola molecola. L’osservatore ideale è noto come demone o diavoletto di Maxwell.

Nel 1929 Leo Szilard esaminò il caso di un gas costituito da una sola molecola in un recipiente a contatto con un bagno termico. Inserendo un divisorio a metà del recipiente si confina la molecola in una delle due parti. Sapendo da quale lato si trovi, si può disporre un pistone in modo che il gas, espandendosi reversibilmente a temperatura costante fino a occupare l’intero recipiente, compia un lavoro

$$L = kT \ln 2.$$

Per disporre il pistone occorre un bit di informazione, quello che indica da quale lato del divisorio si trovi la molecola. Affinché la macchina possa ripetere il ciclo, anche l’apparato che ha registrato il dato deve tornare nelle condizioni iniziali. Szilard e, più tardi, Léon Brillouin attribuirono alla misura il costo necessario a compensare il lavoro ricavato dall’espansione.

Nel 1961 Rolf Landauer stabilì il limite inferiore per il calore dissipato nella cancellazione di un bit, discusso nella lezione 0.3. Nel 1982 Charles Bennett mostrò che la misura può avvenire in modo reversibile e che occorre applicare il limite di Landauer al ripristino della memoria per il ciclo successivo. Poiché i due esiti sono equiprobabili, alla stessa temperatura il calore minimo da cedere all’ambiente è pari al lavoro ricavato dall’espansione.

L’inclusione della memoria nel bilancio termodinamico rende così il funzionamento ciclico della macchina di Szilard compatibile con il secondo principio. Anche nella teoria quantistica della misura si può estendere la descrizione all’apparecchio. Rimane allora da spiegare il rapporto fra l’evoluzione del sistema complessivo e l’osservazione di un esito determinato, tema della lezione O.9.

## Distribuzione degli ingressi e scelte casuali di un algoritmo {#classico}

Nell’analisi del costo medio di un algoritmo si assegna una distribuzione di probabilità agli ingressi di una data lunghezza e si calcola il tempo medio di esecuzione rispetto a quella distribuzione. Cambiando la frequenza con cui si presentano gli ingressi si può ottenere una stima diversa anche per lo stesso algoritmo.

Per un algoritmo probabilistico si può invece fissare l’ingresso e considerare le scelte casuali compiute nel corso dell’esecuzione. Il limite sulla probabilità di errore nella definizione della classe **BPP**, introdotta nella lezione 0.4, deve valere per ogni singolo ingresso. Se la congettura che BPP coincida con P fosse vera, ciascuno di questi problemi di decisione ammetterebbe anche un algoritmo deterministico polinomiale.

Un generatore pseudocasuale classico produce una successione determinata dallo stato iniziale e dalla regola di aggiornamento. Per chi conosca entrambi, ogni termine della successione si può calcolare in anticipo. Nel caso di misure su due sistemi quantistici, la violazione di una disuguaglianza di Bell permette, sotto le ipotesi che si discuteranno nella lezione O.8, di porre un limite alla capacità di prevedere gli esiti anche quando si dispone di informazioni supplementari sui dispositivi. La portata di questa conclusione dipende dalle condizioni fisiche in cui sono state eseguite le misure.

## Domanda: Distinguibilità delle particelle ed entropia di mescolamento {#entropia_di_chi}

Due recipienti, separati da un divisorio, contengono gas diversi alla stessa temperatura e alla stessa pressione. Gli strumenti di un laboratorio non permettono di distinguere i due gas, mentre un secondo laboratorio dispone di un dispositivo capace di separarli. Si confrontino le variazioni di entropia che i due laboratori attribuiscono al mescolamento quando si rimuove il divisorio.

```risposta
Nel primo laboratorio le grandezze misurabili hanno gli stessi valori prima e dopo la rimozione del divisorio. Poiché nella descrizione adottata i due campioni si trattano come porzioni dello stesso gas nelle medesime condizioni, al mescolamento si attribuisce una variazione di entropia nulla.

Nel secondo laboratorio si possono invece separare i componenti della miscela e sfruttarne il mescolamento per ricavare lavoro. Il bilancio termodinamico deve quindi tener conto della corrispondente variazione di entropia. Una volta precisate le grandezze controllabili e le trasformazioni ammesse, il lavoro che si può ottenere è determinato dalle condizioni dell’esperimento.

Nell’interpretazione epistemica che Edwin Jaynes ha proposto di questo esempio di Gibbs, il valore attribuito all’entropia dipende dalle distinzioni che l’osservatore può compiere. Chi adotta una lettura oggettiva può a sua volta osservare che la capacità di separare le due specie è una proprietà fisica degli strumenti disponibili.
```

## Domanda: Reversibilità microscopica e irreversibilità macroscopica {#tempo}

Un filmato mostra una goccia d’inchiostro che si forma spontaneamente in un bicchiere d’acqua dal colore inizialmente uniforme. Si esamini la compatibilità della sequenza con le leggi microscopiche e si spieghi perché sia ragionevole interpretarla come la proiezione a ritroso di un processo di diffusione.

```risposta
Si consideri il moto delle molecole dell’acqua e dell’inchiostro durante la diffusione di una goccia. Invertendo simultaneamente tutte le velocità alla fine del processo si ottiene, per le leggi microscopiche considerate, una soluzione che percorre a ritroso la sequenza delle configurazioni.

Fra i microstati compatibili con una colorazione uniforme, quelli che nel tempo del filmato condurrebbero alla formazione di una goccia costituiscono una frazione estremamente piccola. La proiezione a ritroso di una normale diffusione è quindi una spiegazione ben più plausibile della sequenza osservata.

Per valutare la probabilità del processo si è supposto di poter scegliere il microstato iniziale fra quelli compatibili con le condizioni macroscopiche di preparazione, senza imporre un vincolo analogo sullo stato finale. Questa differenza fra le condizioni poste ai due estremi dell’intervallo di tempo introduce nell’argomento l’asimmetria fra passato e futuro.
```

## Domanda: Miscela statistica e sovrapposizione coerente {#mescolanza}

Si usi il lancio di una moneta equa per preparare con uguale probabilità un qubit in uno dei due stati della base di calcolo, tenendo nascosto l’esito del lancio. Si confronti questa miscela con un qubit preparato nello stato $\ket{+}$ e si descriva una misura che permetta di distinguere statisticamente le due preparazioni.

```risposta
Misurando direttamente nella base di calcolo si ottengono 0 e 1 con uguale probabilità per entrambe le preparazioni. Si ripeta ora l’esperimento su nuovi esemplari, applicando una porta H prima della misura. Per la sovrapposizione coerente i contributi all’ampiezza dell’esito 1 si annullano e si ottiene sempre 0.

Nel caso della miscela, a seconda dell’esito del lancio, la porta H agisce su $\ket{0}$ oppure su $\ket{1}$. In entrambi i casi la misura dà 0 e 1 con uguale probabilità. Un solo esito 1 esclude quindi la sovrapposizione considerata, mentre un esito 0 è compatibile con entrambe le preparazioni.

Il confronto esclude che lo stato $\ket{+}$ si possa descrivere come una miscela in parti uguali dei due stati della base di calcolo. Il risultato lascia aperta la possibilità che la conoscenza incompleta riguardi altre variabili, come le posizioni nella teoria di de Broglie e Bohm. La lezione O.8 discute i vincoli a cui sono soggette queste interpretazioni.
```
