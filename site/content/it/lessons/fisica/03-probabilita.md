---
titolo: Probabilità ed entropia nella meccanica statistica
obiettivo: Esaminare il ruolo della probabilità nella teoria cinetica e il rapporto fra reversibilità del moto e crescita dell’entropia.
simbolo: gas
fonti: J. C. Maxwell, Illustrations of the Dynamical Theory of Gases, 1860 | L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen, 1872 | J. Loschmidt, Über den Zustand des Wärmegleichgewichtes eines Systems von Körpern, 1876 | L. Boltzmann, Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung, 1877 | E. Zermelo, Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, 1896 | J. W. Gibbs, Elementary Principles in Statistical Mechanics, 1902 | P. e T. Ehrenfest, Über zwei bekannte Einwände gegen das Boltzmannsche H-Theorem, 1907 | L. Szilard, Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen, 1929 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, The Thermodynamics of Computation, 1982 | J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy
---
Dalla metà dell’Ottocento la teoria cinetica dei gas descrive il moto di un numero enorme di molecole mediante distribuzioni di probabilità. Secondo l’interpretazione che risale a Laplace, ogni molecola possiede in ciascun istante una posizione e una velocità determinate, delle quali l’osservatore ha soltanto una conoscenza parziale. Le difficoltà che questa concezione incontra nella spiegazione dell’irreversibilità dei processi termici contribuirono a precisare il rapporto fra entropia e informazione.

## Dalla media alla distribuzione {#distribuzione}

La teoria cinetica interpreta la pressione di un gas come effetto degli urti delle molecole, e la temperatura come misura della loro energia media di moto. Rudolf Clausius ne sviluppò la forma quantitativa a partire dal 1857, attribuendo alle molecole una velocità tipica. Maxwell comprese nel 1860 che gli urti producono necessariamente velocità diverse, e che l’oggetto della teoria doveva essere la **distribuzione**, vale a dire la frazione di molecole con ciascun valore. La legge fisica cessava così di riguardare un corpo singolo e si riferiva a una popolazione, secondo un modo di ragionare che gli storici hanno accostato agli studi statistici sulla società, noti a Maxwell.

Un esempio elementare mostra perché il numero elevato renda praticabile la teoria. Le molecole di un gas, prive di interazione, si trovano nella metà sinistra o nella metà destra di un recipiente con uguale probabilità. Il numero delle disposizioni con $k$ molecole a sinistra, su un totale di $n$, è

$$W = \frac{n!}{k!\,(n-k)!}.$$

```figura nome=meta
Le distribuzioni calcolate per 10 e per 100 molecole raggruppano in ciascuna colonna le ripartizioni più vicine alla percentuale indicata.
```

Una descrizione completa delle posizioni è un **microstato**; il solo numero $k$, che è quanto si può osservare dall’esterno, individua un **macrostato**, realizzato da $W$ microstati. Gli scarti dalla metà sono dell’ordine di $\sqrt{n}$, e in proporzione al totale diventano impercettibili quando $n$ è dell’ordine di $10^{23}$. Le leggi della termodinamica, che apparivano esatte, sono in questa prospettiva regolarità statistiche di precisione altissima.

## Il teorema di Boltzmann e le obiezioni di Loschmidt e Zermelo {#obiezioni}

Il secondo principio della termodinamica stabilisce che l’entropia di un sistema isolato non diminuisce. Ludwig Boltzmann cercò di dedurlo dalla meccanica, e nel 1872 dimostrò che una grandezza $H$, calcolata dalla distribuzione delle velocità, può soltanto decrescere per effetto degli urti, fino a raggiungere il minimo in corrispondenza della distribuzione di Maxwell, risultato con il quale l’irreversibilità dei fenomeni termici sembrava ricondotta al moto degli atomi.

Josef Loschmidt, collega e amico di Boltzmann, sollevò nel 1876 una difficoltà di principio. Le leggi della meccanica sono simmetriche rispetto all’inversione del tempo: se a un istante si invertissero tutte le velocità, il gas ripercorrerebbe a ritroso la propria storia, e $H$ aumenterebbe. Per ogni evoluzione che la riduce ve n’è dunque una, altrettanto lecita, che la accresce, e un teorema dedotto dalla sola meccanica non può distinguerle. Nel 1896 Ernst Zermelo aggiunse una seconda obiezione, fondata su un teorema di Poincaré: un sistema meccanico racchiuso in un volume finito ritorna, dopo un tempo sufficiente, vicino quanto si vuole allo stato di partenza, e nessuna grandezza può perciò decrescere indefinitamente.

Boltzmann rispose a Loschmidt nel 1877 mutando il significato del teorema. L’entropia di un macrostato è proporzionale al logaritmo del numero dei microstati che lo realizzano,

$$S = k \ln W,$$

nella forma che Planck avrebbe scritto nel 1900 e che fu incisa sulla tomba di Boltzmann, il quale non la espresse mai in questi termini. Il passaggio da uno stato ordinato a uno disordinato è allora il passaggio da un macrostato con pochi microstati a uno che ne comprende un numero immensamente maggiore, mentre l’evoluzione opposta, benché possibile, è tanto improbabile da non essere mai osservata.

```figura nome=urna
Nel modello delle urne di Paul e Tatiana Ehrenfest (1907), il percorso rosso riproduce in ordine inverso la successione prefissata delle estrazioni.
```

Nel modello degli Ehrenfest le due affermazioni si possono verificare insieme. La regola tratta i due versi del tempo allo stesso modo, il ritorno allo stato iniziale è certo in linea di principio, con quaranta palline avviene in media una volta ogni $2^{40}$ estrazioni, circa mille miliardi, e ciononostante chi osservi il sistema vede un avvicinamento all’equilibrio.

La difficoltà non è però eliminata, perché il ragionamento statistico, applicato al passato, conduce alla conclusione che anche ieri l’entropia fosse con ogni probabilità maggiore di oggi, in contrasto con ciò che ricordiamo. Per ottenere l’asimmetria osservata occorre aggiungere un’ipotesi sulle condizioni iniziali, vale a dire che l’universo si trovasse in passato in uno stato di entropia molto bassa. L’ipotesi è ragionevole e indipendente dalle leggi del moto, come Boltzmann riconobbe nel 1895 ammettendo che le sole equazioni della meccanica non bastano a dimostrare la decrescita di $H$, ma quale ne sia la giustificazione è tuttora oggetto di discussione.

## Insiemi statistici e conoscenza dello stato {#ignoranza}

Josiah Willard Gibbs diede alla disciplina il nome di meccanica statistica, che compare nel titolo di una sua comunicazione del 1884, e nel 1902 una formulazione generale. Invece di seguire un sistema, egli considerò un insieme immaginario di copie, distribuite nello spazio delle fasi con una densità $\rho(q, p)$ che dipende da quanto si conosce del sistema. La probabilità è così separata dalla dinamica: ogni copia evolve secondo le equazioni di Hamilton, e $\rho$ viene trasportata dal moto come un fluido incomprimibile. L’entropia è un funzionale della densità,

$$S = -k \int \rho \ln \rho \; dq\,dp,$$

che ha la stessa forma di quella che Shannon avrebbe introdotto nel 1948 per i messaggi.

Il significato della densità rimane però ambiguo, perché, se essa esprime la conoscenza di un osservatore, l’entropia varia da una persona all’altra, e sembra strano che ne dipenda il lavoro che una macchina può compiere. Se esprime una proprietà del sistema, occorre dire quale, dal momento che il sistema occupa un solo punto dello spazio delle fasi. Le due letture si chiamano **epistemica** e **oggettiva**, e la fisica classica poté lasciare in sospeso la scelta perché nessuna previsione ne dipendeva. In entrambe, tuttavia, dietro la distribuzione esiste sempre un microstato, del quale essa rappresenta una conoscenza parziale. Se anche lo stato quantistico sia una distribuzione di questo genere, riferita a un microstato sconosciuto, è la questione dell’incompletezza sollevata da Einstein, che verrà discussa nell’ottava lezione.

In un punto la teoria entrò in contrasto con l’esperienza, e precisamente nel teorema di **equipartizione**, che assegna a ogni oscillatore, in equilibrio alla temperatura $T$, l’energia media $kT$. I calori specifici dei gas risultavano inferiori al previsto, come se una parte dei moti interni delle molecole non ricevesse la propria quota, e Maxwell vi riconobbe la maggiore difficoltà della teoria. Applicato alla radiazione di una cavità, che possiede infiniti modi, lo stesso teorema prevede un’energia infinita. La lezione seguente mostrerà come da questo dominio provenga il primo quanto.

## Il demone di Maxwell e il costo dell’informazione {#diavoletto}

In una lettera del 1867, e poi in un libro del 1871, Maxwell immaginò un essere capace di osservare le singole molecole, posto accanto a uno sportello fra due recipienti alla stessa temperatura. Aprendolo soltanto alle molecole veloci in un verso e a quelle lente nell’altro, esso scalderebbe un recipiente e raffredderebbe il secondo senza compiere lavoro, in contrasto con il secondo principio. Maxwell intendeva mostrare che il principio ha una validità statistica, e che dipende dalla nostra incapacità di agire sulle singole molecole.

La forma moderna del problema si deve a Leo Szilard, che nel 1929 ridusse il gas a una sola molecola. Un divisorio la confina in una delle due metà del recipiente; chi sappia in quale metà si trova può lasciarla espandere contro un pistone, e ricavarne un lavoro

$$L = kT \ln 2.$$

Un bit di informazione si converte quindi in una quantità determinata di energia. Per salvare il secondo principio occorre che da qualche parte il ciclo costi almeno altrettanto. Szilard, e più tardi Léon Brillouin, attribuirono il costo all’acquisizione del dato, cioè alla misura. Rolf Landauer mostrò nel 1961 che un costo inevitabile appartiene alla cancellazione, e Charles Bennett completò l’argomento nel 1982: la misura si può eseguire in modo reversibile, e la spesa di energia ha luogo quando il diavoletto deve liberare la memoria per ricominciare. Il principio di Landauer, esposto nel modulo 0, risolve così un problema posto un secolo prima dalla teoria dei gas.

Nell’analisi del demone di Maxwell occorre dunque includere fra i sistemi fisici anche la memoria dell’osservatore e tenere conto del costo della sua cancellazione. Nella teoria quantistica della misura, l’estensione della descrizione all’apparecchio lascia invece aperta la questione dell’unicità dell’esito, discussa nella lezione 9.

## Analisi del caso medio e algoritmi probabilistici {#classico}

L’informatica teorica impiega la probabilità nei due significati discussi. Nell’analisi del caso medio di un algoritmo gli ingressi sono distribuiti secondo una legge che esprime la nostra ignoranza, e il risultato vale soltanto se l’ipotesi sugli ingressi è appropriata, mentre un algoritmo probabilistico, della classe **BPP** definita nel modulo 0, introduce il caso deliberatamente e fornisce una garanzia per ogni ingresso, qualunque sia. La maggior parte degli studiosi congettura che BPP coincida con P, vale a dire che il caso possa essere sostituito da successioni calcolate in modo deterministico senza perdita sostanziale di efficienza. Se la congettura fosse vera, la casualità classica sarebbe una comodità, in accordo con l’idea di Laplace.

La casualità degli esiti quantistici ha uno statuto differente, che si può enunciare in termini operativi. Un generatore classico produce una successione che chi ne conosca lo stato interno può prevedere, e la sua imprevedibilità è relativa all’ignoranza di un avversario. Quando due dispositivi violano la disuguaglianza di Bell, la violazione certifica che gli esiti non erano fissati in anticipo da alcuna variabile accessibile, sotto le ipotesi che saranno discusse, e lo certifica anche a chi non abbia fiducia nel costruttore. L’ignoranza classica si può in linea di principio colmare, mentre per la probabilità quantistica questa possibilità è precisamente ciò che i teoremi della seconda metà del Novecento hanno sottoposto a vincoli.

## Domanda: Distinguibilità delle particelle ed entropia di mescolamento {#entropia_di_chi}

Un gas è composto di due varietà di molecole che nessuno strumento disponibile distingue. Un fisico ne ignora l’esistenza, un secondo ha appena costruito uno strumento che le separa. Si dica se l’entropia di mescolamento delle due varietà esista.

```risposta
Per il primo fisico il mescolamento delle due varietà non produce alcun effetto osservabile, e l’entropia che egli attribuisce al gas non varia. Il secondo può costruire una macchina che ricava lavoro dal mescolamento, e per descriverne il funzionamento deve includere una variazione di entropia. Entrambi formulano previsioni corrette sugli esperimenti che sono in grado di eseguire.

L’entropia risulta quindi relativa all’insieme delle grandezze che si decide di controllare. La conclusione è più debole di quella secondo cui essa sarebbe soggettiva: fissate le grandezze, il valore è lo stesso per tutti, e il lavoro che si può ottenere è un fatto indipendente dalle opinioni.

L’esempio risale a Gibbs, ed Edwin Jaynes ne ha fatto un argomento a favore della lettura epistemica. Un sostenitore della lettura oggettiva risponde che esso mostra la dipendenza dell’entropia dalle interazioni disponibili, e che queste sono proprietà fisiche degli strumenti.
```

## Domanda: Reversibilità microscopica e irreversibilità macroscopica {#tempo}

Un film mostra una goccia di inchiostro che si forma spontaneamente in un bicchiere d’acqua colorata. Si spieghi in quale senso il film rappresenti un processo possibile e perché chiunque lo riconosca come proiettato al contrario.

```risposta
Invertendo le velocità si ottiene una nuova soluzione delle equazioni del moto che percorre in ordine inverso la successione degli stati del processo originario. Il processo inverso è quindi compatibile con le leggi microscopiche.

Lo si riconosce come rovesciato perché esso richiederebbe una disposizione iniziale delle molecole di precisione irrealizzabile. Fra i microstati compatibili con l’acqua uniformemente colorata, quelli che conducono alla formazione di una goccia sono una frazione tanto piccola che l’attesa supererebbe l’età dell’universo.

La spiegazione contiene un’ipotesi implicita, vale a dire che gli stati iniziali siano tipici, e che ciò valga per gli stati iniziali e non per quelli finali. L’asimmetria fra passato e futuro è dunque introdotta con questa scelta, e la sua giustificazione riguarda la storia dell’universo.
```

## Domanda: Miscela statistica e sovrapposizione coerente {#mescolanza}

Si confrontino una moneta coperta, della quale i due esiti hanno probabilità 1/2, e un qubit preparato nello stato $\ket{+}$. Si descriva un esperimento che distingua le due preparazioni e se ne discutano le implicazioni per l’interpretazione della probabilità.

```risposta
Una misura nella base computazionale dà nei due casi esiti equiprobabili. Applicando al qubit una porta H prima della misura si ottiene sempre 0, perché i contributi dei due termini interferiscono. Nessuna operazione sulla moneta coperta, che non dipenda dalla faccia, può produrre un esito certo.

Se il qubit avesse posseduto un valore, 0 oppure 1, soltanto ignorato, la porta H avrebbe agito su $\ket{0}$ o su $\ket{1}$, e in entrambi i casi l’esito successivo sarebbe risultato casuale. L’ipotesi più semplice di ignoranza è quindi confutata da un programma di due sole istruzioni.

Dal risultato non segue che ogni interpretazione in termini di ignoranza sia esclusa, giacché lo stato $\ket{+}$ potrebbe rappresentare una conoscenza incompleta di variabili diverse dal valore 0 o 1, come accade nella teoria di de Broglie e Bohm, dove la variabile ignorata è la posizione. Le condizioni che ipotesi di questo genere devono soddisfare sono l’oggetto della lezione sulla realtà.
```
