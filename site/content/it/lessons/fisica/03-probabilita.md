---
titolo: La probabilità come ignoranza
obiettivo: Comprendere come la fisica classica abbia introdotto la probabilità e quali difficoltà ne siano derivate.
simbolo: gas
fonti: J. C. Maxwell, Illustrations of the Dynamical Theory of Gases, 1860 | L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen, 1872 | J. Loschmidt, Über den Zustand des Wärmegleichgewichtes eines Systems von Körpern, 1876 | L. Boltzmann, Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung, 1877 | E. Zermelo, Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, 1896 | J. W. Gibbs, Elementary Principles in Statistical Mechanics, 1902 | P. e T. Ehrenfest, Über zwei bekannte Einwände gegen das Boltzmannsche H-Theorem, 1907 | L. Szilard, Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen, 1929 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, The Thermodynamics of Computation, 1982 | J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy
---
La fisica classica fece uso della probabilità molto prima dei quanti. Dalla metà dell’Ottocento essa divenne indispensabile per descrivere i sistemi composti di un gran numero di particelle, e la sua interpretazione suscitò controversie che anticipano, in alcuni punti, quelle della teoria quantistica. L’interpretazione prevalente era quella di Laplace: ogni molecola ha una posizione e una velocità determinate, e la probabilità misura ciò che ignoriamo di esse. La lezione espone il programma che ne risultò, le obiezioni che incontrò e il legame con l’informazione che da una di queste ebbe origine.

## Dalla media alla distribuzione {#distribuzione}

La teoria cinetica interpreta la pressione di un gas come effetto degli urti delle molecole, e la temperatura come misura della loro energia media di moto. Rudolf Clausius ne sviluppò la forma quantitativa a partire dal 1857, attribuendo alle molecole una velocità tipica. Maxwell comprese nel 1860 che gli urti producono necessariamente velocità diverse, e che l’oggetto della teoria doveva essere la **distribuzione**, vale a dire la frazione di molecole con ciascun valore. Il mutamento era profondo. La legge fisica cessava di riguardare un corpo e riguardava una popolazione, secondo un modo di ragionare che gli storici hanno accostato agli studi statistici sulla società, noti a Maxwell.

Un esempio elementare mostra perché il numero elevato renda praticabile la teoria. Le molecole di un gas, prive di interazione, si trovano nella metà sinistra o nella metà destra di un recipiente con uguale probabilità. Il numero delle disposizioni con $k$ molecole a sinistra, su un totale di $n$, è

$$W = \frac{n!}{k!\,(n-k)!}.$$

```figura nome=meta
La probabilità di ogni ripartizione, calcolata per 10 e per 100 molecole. Ogni colonna raccoglie i valori più vicini alla percentuale indicata.
```

Una descrizione completa delle posizioni è un **microstato**; il solo numero $k$, che è quanto si può osservare dall’esterno, individua un **macrostato**, realizzato da $W$ microstati. Gli scarti dalla metà sono dell’ordine di $\sqrt{n}$, e in proporzione al totale diventano impercettibili quando $n$ è dell’ordine di $10^{23}$. Le leggi della termodinamica, che apparivano esatte, sono in questa prospettiva regolarità statistiche di precisione altissima.

## Il teorema di Boltzmann e due obiezioni {#obiezioni}

Il secondo principio della termodinamica stabilisce che l’entropia di un sistema isolato non diminuisce. Ludwig Boltzmann cercò di dedurlo dalla meccanica, e nel 1872 dimostrò che una grandezza $H$, calcolata dalla distribuzione delle velocità, può soltanto decrescere per effetto degli urti, fino a raggiungere il minimo in corrispondenza della distribuzione di Maxwell. L’irreversibilità dei fenomeni termici sembrava ricondotta al moto degli atomi.

Josef Loschmidt, collega e amico di Boltzmann, sollevò nel 1876 una difficoltà di principio. Le leggi della meccanica sono simmetriche rispetto all’inversione del tempo: se a un istante si invertissero tutte le velocità, il gas ripercorrerebbe a ritroso la propria storia, e $H$ aumenterebbe. Per ogni evoluzione che la riduce ve n’è dunque una, altrettanto lecita, che la accresce, e un teorema dedotto dalla sola meccanica non può distinguerle. Nel 1896 Ernst Zermelo aggiunse una seconda obiezione, fondata su un teorema di Poincaré: un sistema meccanico racchiuso in un volume finito ritorna, dopo un tempo sufficiente, vicino quanto si vuole allo stato di partenza, e nessuna grandezza può perciò decrescere indefinitamente.

Boltzmann rispose a Loschmidt nel 1877 mutando il significato del teorema. L’entropia di un macrostato è proporzionale al logaritmo del numero dei microstati che lo realizzano,

$$S = k \ln W,$$

nella forma che Planck avrebbe scritto nel 1900 e che fu incisa sulla tomba di Boltzmann, il quale non la espresse mai in questi termini. Il passaggio da uno stato ordinato a uno disordinato è allora il passaggio da un macrostato con pochi microstati a uno che ne comprende un numero immensamente maggiore. L’evoluzione opposta è possibile, e tanto improbabile da non essere mai osservata.

```figura nome=urna
Il modello dell’urna, proposto nel 1907 da Paul e Tatiana Ehrenfest. Le estrazioni sono generate da una successione fissata, e il percorso rosso ripete le stesse mosse in ordine inverso.
```

Il modello degli Ehrenfest riproduce la situazione con mezzi elementari. La regola tratta i due versi del tempo allo stesso modo, il ritorno allo stato iniziale è certo in linea di principio, con quaranta palline avviene in media una volta ogni $2^{40}$ estrazioni, circa mille miliardi, e ciononostante chi osservi il sistema vede un avvicinamento all’equilibrio.

La risposta sposta la difficoltà senza eliminarla. Il ragionamento statistico, applicato al passato, conduce alla conclusione che anche ieri l’entropia fosse con ogni probabilità maggiore di oggi, in contrasto con ciò che ricordiamo. Per ottenere l’asimmetria osservata occorre aggiungere un’ipotesi sulle condizioni iniziali, vale a dire che l’universo si trovasse in passato in uno stato di entropia molto bassa. L’ipotesi è ragionevole e indipendente dalle leggi del moto, come Boltzmann riconobbe nel 1895 ammettendo che le sole equazioni della meccanica non bastano a dimostrare la decrescita di $H$. Su che cosa la giustifichi la discussione è tuttora aperta.

## L’insieme e l’ignoranza {#ignoranza}

Josiah Willard Gibbs diede alla disciplina il nome di meccanica statistica, che compare nel titolo di una sua comunicazione del 1884, e nel 1902 una formulazione generale. Invece di seguire un sistema, egli considerò un insieme immaginario di copie, distribuite nello spazio delle fasi con una densità $\rho(q, p)$ che dipende da quanto si conosce del sistema. La probabilità è così separata dalla dinamica: ogni copia evolve secondo le equazioni di Hamilton, e $\rho$ viene trasportata dal moto come un fluido incomprimibile. L’entropia è un funzionale della densità,

$$S = -k \int \rho \ln \rho \; dq\,dp,$$

che ha la stessa forma di quella che Shannon avrebbe introdotto nel 1948 per i messaggi.

L’impostazione rende evidente un’ambiguità. Se la densità esprime la conoscenza di un osservatore, l’entropia varia da una persona all’altra, e sembra strano che da essa dipenda il lavoro che una macchina può compiere. Se esprime una proprietà del sistema, occorre dire quale, dal momento che il sistema occupa un solo punto dello spazio delle fasi. Le due letture si chiamano **epistemica** e **oggettiva**, e la fisica classica poté lasciare in sospeso la scelta perché nessuna previsione ne dipendeva. Si osservi tuttavia ciò che le accomuna: dietro alla distribuzione esiste sempre un microstato, del quale essa rappresenta una conoscenza parziale. La domanda se anche lo stato quantistico sia una distribuzione di questo genere, con un microstato nascosto alle spalle, è la questione dell’incompletezza sollevata da Einstein, e verrà discussa nell’ottava lezione.

Vi è infine un punto in cui la teoria entrò in contrasto con l’esperienza. Il teorema di **equipartizione** assegna a ogni oscillatore, in equilibrio alla temperatura $T$, l’energia media $kT$. I calori specifici dei gas risultavano inferiori al previsto, come se una parte dei moti interni delle molecole non ricevesse la propria quota, e Maxwell vi riconobbe la maggiore difficoltà della teoria. Applicato alla radiazione di una cavità, che possiede infiniti modi, lo stesso teorema prevede un’energia infinita. La lezione seguente mostrerà come da questo dominio provenga il primo quanto.

## Il diavoletto e l’informazione {#diavoletto}

In una lettera del 1867, e poi in un libro del 1871, Maxwell immaginò un essere capace di osservare le singole molecole, posto accanto a uno sportello fra due recipienti alla stessa temperatura. Aprendolo soltanto alle molecole veloci in un verso e a quelle lente nell’altro, esso scalderebbe un recipiente e raffredderebbe il secondo senza compiere lavoro, in contrasto con il secondo principio. Maxwell intendeva mostrare che il principio ha una validità statistica, e che dipende dalla nostra incapacità di agire sulle singole molecole.

La forma moderna del problema si deve a Leo Szilard, che nel 1929 ridusse il gas a una sola molecola. Un divisorio la confina in una delle due metà del recipiente; chi sappia in quale metà si trova può lasciarla espandere contro un pistone, e ricavarne un lavoro

$$L = kT \ln 2.$$

Un bit di informazione si converte quindi in una quantità determinata di energia. Per salvare il secondo principio occorre che da qualche parte il ciclo costi almeno altrettanto. Szilard, e più tardi Léon Brillouin, attribuirono il costo all’acquisizione del dato, cioè alla misura. Rolf Landauer mostrò nel 1961 che un costo inevitabile appartiene alla cancellazione, e Charles Bennett completò l’argomento nel 1982: la misura si può eseguire in modo reversibile, e il diavoletto paga quando deve liberare la memoria per ricominciare. Il principio di Landauer, esposto nel modulo 0, risolve così un problema posto un secolo prima dalla teoria dei gas.

La storia ha un interesse epistemologico preciso. Una difficoltà sorta all’interno della fisica fu superata trattando l’osservatore come un sistema fisico, dotato di una memoria che occupa stati e che deve essere cancellata. La teoria della misura quantistica affronterà una difficoltà di natura diversa con una mossa simile, includendo l’apparecchio nella descrizione; in quel caso, come si vedrà, la mossa non sarà sufficiente a far scomparire il problema.

## Il corrispettivo classico {#classico}

L’informatica teorica impiega la probabilità nei due significati discussi. Nell’analisi del caso medio di un algoritmo gli ingressi sono distribuiti secondo una legge che esprime la nostra ignoranza, e il risultato vale soltanto se l’ipotesi sugli ingressi è appropriata. Un algoritmo probabilistico, della classe **BPP** definita nel modulo 0, introduce invece il caso deliberatamente e fornisce una garanzia per ogni ingresso, qualunque sia. La maggior parte degli studiosi congettura che BPP coincida con P, vale a dire che il caso possa essere sostituito da successioni calcolate in modo deterministico senza perdita sostanziale di efficienza. Se la congettura fosse vera, la casualità classica sarebbe una comodità, in accordo con l’idea di Laplace.

La casualità degli esiti quantistici ha uno statuto differente, che si può enunciare in termini operativi. Un generatore classico produce una successione che chi ne conosca lo stato interno può prevedere, e la sua imprevedibilità è relativa all’ignoranza di un avversario. Quando due dispositivi violano la disuguaglianza di Bell, la violazione certifica che gli esiti non erano fissati in anticipo da alcuna variabile accessibile, sotto le ipotesi che saranno discusse, e lo certifica anche a chi non abbia fiducia nel costruttore. L’ignoranza classica si può in linea di principio colmare, mentre per la probabilità quantistica questa possibilità è precisamente ciò che i teoremi della seconda metà del Novecento hanno sottoposto a vincoli.

## Domanda: L’entropia di chi? {#entropia_di_chi}

Un gas è composto di due varietà di molecole che nessuno strumento disponibile distingue. Un fisico ne ignora l’esistenza, un secondo ha appena costruito uno strumento che le separa. Si dica se l’entropia di mescolamento delle due varietà esista.

```risposta
Per il primo fisico il mescolamento delle due varietà non produce alcun effetto osservabile, e l’entropia che egli attribuisce al gas non varia. Il secondo può costruire una macchina che ricava lavoro dal mescolamento, e per descriverne il funzionamento deve includere una variazione di entropia. Entrambi formulano previsioni corrette sugli esperimenti che sono in grado di eseguire.

L’entropia risulta quindi relativa all’insieme delle grandezze che si decide di controllare. La conclusione è più debole di quella secondo cui essa sarebbe soggettiva: fissate le grandezze, il valore è lo stesso per tutti, e il lavoro che si può ottenere è un fatto indipendente dalle opinioni.

L’esempio risale a Gibbs, ed Edwin Jaynes ne ha fatto un argomento a favore della lettura epistemica. Un sostenitore della lettura oggettiva risponde che esso mostra la dipendenza dell’entropia dalle interazioni disponibili, e che queste sono proprietà fisiche degli strumenti.
```

## Domanda: Il verso del tempo {#tempo}

Un film mostra una goccia di inchiostro che si forma spontaneamente in un bicchiere d’acqua colorata. Si spieghi in quale senso il film rappresenti un processo possibile e perché chiunque lo riconosca come proiettato al contrario.

```risposta
Il processo rispetta le leggi del moto: è la successione rovesciata di un processo reale, e l’inversione delle velocità trasforma soluzioni in soluzioni. Nessuna legge fondamentale lo vieta.

Lo si riconosce come rovesciato perché esso richiederebbe una disposizione iniziale delle molecole di precisione irrealizzabile. Fra i microstati compatibili con l’acqua uniformemente colorata, quelli che conducono alla formazione di una goccia sono una frazione tanto piccola che l’attesa supererebbe l’età dell’universo.

La spiegazione contiene un’ipotesi che conviene dichiarare. Si suppone che gli stati iniziali siano tipici, e che ciò valga per gli stati iniziali e non per quelli finali. L’asimmetria fra passato e futuro è dunque introdotta con questa scelta, e la sua giustificazione riguarda la storia dell’universo.
```

## Domanda: Due tipi di mescolanza {#mescolanza}

Una moneta coperta mostra testa o croce con probabilità 1/2. Un qubit si trova nello stato $\ket{+}$. Si indichi quale esperimento distingue la seconda situazione dalla prima, e che cosa se ne ricavi sull’interpretazione della probabilità.

```risposta
Una misura nella base computazionale dà nei due casi esiti equiprobabili. Applicando al qubit una porta H prima della misura si ottiene sempre 0, perché i contributi dei due termini interferiscono. Nessuna operazione sulla moneta coperta, che non dipenda dalla faccia, può produrre un esito certo.

Se il qubit avesse posseduto un valore, 0 oppure 1, soltanto ignorato, la porta H avrebbe agito su $\ket{0}$ o su $\ket{1}$, e in entrambi i casi l’esito successivo sarebbe risultato casuale. L’ipotesi più semplice di ignoranza è quindi smentita da un solo programma di due istruzioni.

Il risultato non esclude ogni interpretazione in termini di ignoranza. Lo stato $\ket{+}$ potrebbe rappresentare una conoscenza incompleta di variabili diverse dal valore 0 o 1, come accade nella teoria di de Broglie e Bohm, dove la variabile ignorata è la posizione. Le condizioni che ipotesi di questo genere devono soddisfare sono l’oggetto della lezione sulla realtà.
```
