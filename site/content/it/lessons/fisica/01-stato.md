---
titolo: Lo stato e la legge
obiettivo: Definire lo stato di un sistema classico e distinguere il determinismo di una teoria dalla possibilità di prevedere.
simbolo: moto
fonti: I. Newton, Philosophiae Naturalis Principia Mathematica, 1687 | J.-L. Lagrange, Méchanique analitique, 1788 | P.-S. Laplace, Essai philosophique sur les probabilités, 1814 | W. R. Hamilton, On a General Method in Dynamics, 1834 | H. Poincaré, Science et méthode, 1908 | K. R. Popper, The Open Universe, 1982 | J. Earman, A Primer on Determinism, 1986 | J. D. Norton, Causation as Folk Science, 2003 | C. Hoefer, Causal Determinism, Stanford Encyclopedia of Philosophy
---
La meccanica quantistica viene presentata di solito per contrasto con quella classica, della quale avrebbe abbandonato la certezza, la causalità e la descrizione oggettiva. Un giudizio di questo genere presuppone che sia chiaro che cosa la fisica classica affermasse, e la presupposizione richiede un esame: molte delle tesi che le vengono attribuite furono formulate dai filosofi, altre furono smentite dai fisici dell’Ottocento, altre ancora non seguono dalle sue equazioni. Le prime tre lezioni di questa parte esaminano pertanto la teoria da cui il passaggio ebbe origine. La presente riguarda il concetto di stato, che la meccanica quantistica avrebbe conservato mutandone il contenuto, e la relazione fra lo stato, la legge e la previsione.

## Dalle forze allo stato {#leggi}

I *Principia* di Isaac Newton, pubblicati nel 1687, spiegano con le stesse leggi la caduta dei corpi e il moto dei pianeti. La seconda di esse, nella forma che le fu data nel secolo successivo, lega la forza $F$ che agisce su un corpo di massa $m$ alla variazione della sua velocità:

$$m\,\frac{d^2 q}{dt^2} = F(q),$$

dove $q$ è la posizione. Con la (1) muta la domanda alla quale la teoria del moto deve rispondere: il moto uniforme, che la fisica aristotelica attribuiva all’azione continuata di una causa, non richiede spiegazione, e la causa interviene soltanto quando la velocità cambia. L’equazione determina di conseguenza la derivata seconda della posizione, e per ricavarne il moto occorre assegnare due dati iniziali, la posizione e la velocità in un istante.

La coppia di dati costituisce lo **stato** del sistema, termine con il quale si indica l’insieme delle informazioni che, note in un istante, rendono superflua ogni conoscenza del passato ai fini della determinazione del futuro. La posizione da sola è insufficiente, poiché un pendolo che attraversa la verticale verso destra e uno che la attraversa verso sinistra occupano lo stesso punto e hanno moti diversi. L’accelerazione sarebbe invece superflua, perché la (1) la ricava dalla posizione. Che cosa costituisca lo stato è dunque stabilito dalla legge, e una teoria con leggi differenti può richiedere uno stato differente.

Fra il Settecento e l’Ottocento la meccanica assunse una forma indipendente dalle coordinate e dalla nozione stessa di forza. Joseph-Louis Lagrange la ridusse nel 1788 a un procedimento analitico, vantandosi di averne eliminato le figure; William Rowan Hamilton, in due memorie del 1834 e del 1835, la espresse mediante una sola funzione $H(q, p)$, che nei casi più comuni è l’energia scritta in termini della posizione e della **quantità di moto** $p$, il prodotto della massa per la velocità:

$$\frac{dq}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial q}.$$

Le due equazioni sono di primo ordine, e assegnano a ogni coppia $(q, p)$ la variazione istantanea della coppia stessa. Hamilton vi giunse sviluppando un’analogia fra la traiettoria di un corpo e il percorso di un raggio di luce, che la lezione successiva chiarirà e che Erwin Schrödinger avrebbe ripreso nel 1926. Dalla funzione $H$ discende l’operatore hamiltoniano, che nella teoria quantistica ne prende il posto e dal quale dipende l’evoluzione di ogni qubit descritto in questo libro.

## Lo spazio delle fasi {#fasi}

Un sistema con una coordinata possiede uno stato di due numeri, che si può rappresentare con un punto di un piano. L’insieme di tutti gli stati è lo **spazio delle fasi**, e per $N$ particelle libere di muoversi in tre dimensioni ha $6N$ dimensioni. L’evoluzione appare come il moto di un solo punto, e la (2) assegna a ogni posizione una velocità, come la corrente di un fluido.

```figura nome=pendolo
Lo spazio delle fasi di un pendolo senza attrito. Le traiettorie sono le linee di energia costante, calcolate per quattro valori.
```

Dalla rappresentazione si ricavano due proprietà del moto. In primo luogo per ogni punto passa una sola traiettoria, poiché, se due si incontrassero, lo stesso stato avrebbe due futuri. In secondo luogo, secondo un teorema che Joseph Liouville dimostrò nel 1838 in un contesto matematico più generale, il moto conserva la misura degli insiemi di stati. Una regione dello spazio delle fasi, trasportata dal moto, può deformarsi quanto si vuole, ma il suo volume rimane costante. Stati distinti restano dunque distinti, e nessuna informazione sullo stato iniziale viene cancellata dalla legge. Le macchine reali perdono energia per attrito e sembrano contraddire l’enunciato; la contraddizione scompare quando nella descrizione si includono le molecole che ricevono l’energia perduta.

Lo stato classico ha un ulteriore carattere, che appare ovvio finché non se ne incontra una negazione. Ogni grandezza del sistema, l’energia come il momento angolare, è una funzione di $q$ e $p$, e possiede un valore determinato in ogni punto dello spazio delle fasi. Conoscere lo stato equivale perciò a conoscere il valore di tutte le grandezze, e la misura accerta un valore che esisteva già prima di essa. Questa proprietà, che la fisica classica non enunciava perché nessuno la metteva in dubbio, verrà esaminata nella lezione dedicata alla realtà.

## Il determinismo {#determinismo}

Nel 1814 Pierre-Simon Laplace introdusse il proprio saggio sulle probabilità descrivendo un’intelligenza che conoscesse, in un istante, tutte le forze della natura e la posizione di tutti gli enti che la compongono. Se essa fosse abbastanza vasta da sottoporre i dati all’analisi, abbraccerebbe in una sola formula i movimenti dei corpi maggiori e quelli dell’atomo più leggero, e l’avvenire le sarebbe presente quanto il passato. Il passo viene citato di solito come dichiarazione programmatica della fisica classica, ma si trova all’inizio di un trattato sulla probabilità, e serve a mostrare che questa esprime i limiti della nostra conoscenza, distantissima da quella dell’intelligenza ipotetica.

Conviene separare tre affermazioni che il passo riunisce.

| Affermazione | Oggetto | Che cosa richiede |
|---|---|---|
| **determinismo** | la legge | che ogni stato abbia un solo futuro |
| **prevedibilità** | la conoscenza | che lo stato si possa misurare, e il futuro calcolare |
| **causalità** | la spiegazione | che ogni evento abbia una causa che lo precede |

Il determinismo è una proprietà matematica delle equazioni, l’esistenza e l’unicità della soluzione, e si può accertare senza riferimento ad alcun osservatore. La prevedibilità dipende invece dalla precisione degli strumenti e dalla potenza di calcolo. Karl Popper, in un’opera pubblicata nel 1982, definì il determinismo mediante la prevedibilità con un grado di precisione prefissato, e la critica successiva gli ha contestato di avere fuso due concetti la cui indipendenza risulta dall’esempio seguente.

## Determinismo e prevedibilità {#previsione}

Si consideri un sistema il cui stato è un numero $x$ compreso fra 0 e 1, e la cui legge, applicata a intervalli regolari, raddoppia il numero e ne sottrae la parte intera. Lo stato 0,3 diventa 0,6, poi 0,2, poi 0,4. La legge è deterministica nel senso più stretto, e ogni passo si calcola a mente. Scritto in base due, lo stato è una successione di cifre, e il raddoppio ne sposta la virgola di un posto a destra, eliminando la prima.

```figura nome=previsione
La finestra mostra dieci cifre binarie di due stati. In blu le cifre uguali, in ambra le differenti.
```

Se lo stato iniziale è noto con dieci cifre, dopo dieci passi non se ne conosce più alcuna. Due stati separati da una distanza $\delta$ si trovano dopo $n$ passi a una distanza $2^n \delta$, finché questa rimane piccola, e il numero di passi per i quali una previsione conserva l’errore sotto una soglia $\Delta$ è

$$n = \log_2 \frac{\Delta}{\delta}.$$

La dipendenza logaritmica limita gravemente il programma di Laplace, dal momento che rendere mille volte più precisa la misura iniziale aggiunge soltanto dieci passi alla previsione. Un sistema con questa proprietà si dice **caotico**.

Henri Poincaré incontrò il fenomeno studiando il moto di tre corpi soggetti alla gravitazione. La memoria con cui vinse nel 1889 il premio istituito dal re Oscar II di Svezia conteneva un errore, scoperto durante la stampa; correggendolo, egli riconobbe che le traiettorie possono avere un andamento di tale complessità da rinunciare a disegnarlo. In un libro del 1908 ne trasse la conseguenza generale, osservando che una causa minima, sfuggita alla nostra attenzione, può produrre un effetto considerevole, il quale viene allora attribuito al caso. La casualità di un dado o del tempo atmosferico risulta così compatibile con leggi prive di elementi casuali, e la sua origine è nella combinazione di una legge instabile con una conoscenza finita.

Il pendolo, che senza attrito né sollecitazioni è il più regolare dei sistemi, diventa caotico quando una forza periodica lo spinge con intensità sufficiente. L’esperimento ne confronta due che partono quasi dallo stesso angolo.

```esperimento nome=pendoli
```

## Dove il determinismo viene meno {#cupola}

L’unicità del futuro è un teorema che richiede ipotesi, e le leggi di Newton da sole non le garantiscono. Il caso più semplice fu descritto dal filosofo John Norton nel 2003. Un punto materiale è posto, fermo, sulla sommità di una cupola priva di attrito, la cui forma è scelta in modo che, a una distanza $r$ dalla cima misurata lungo la superficie, l’accelerazione sia $\sqrt{r}$, in unità opportune. L’equazione del moto

$$\frac{d^2 r}{dt^2} = \sqrt{r}$$

ammette la soluzione $r = 0$, nella quale il punto rimane fermo per sempre. Ammette anche, per ogni istante $T$ scelto a piacere, la soluzione in cui il punto resta immobile fino a $T$ e si muove poi secondo

$$r = \frac{(t - T)^4}{144}.$$

La verifica richiede una derivazione: la derivata seconda della (5) è $(t-T)^2/12$, uguale alla radice quadrata di $(t-T)^4/144$. Lo stesso stato iniziale ha dunque infiniti futuri, e la teoria non assegna loro nemmeno una probabilità. La causa matematica risiede nella curvatura infinita della cupola in cima, che viola l’ipotesi del teorema di unicità. Si può rispondere che superfici simili non esistono, o che la meccanica classica debba essere definita in modo da escluderle; in entrambi i casi il determinismo risulta un requisito aggiunto alle leggi, e perde il carattere di conseguenza necessaria. Altri esempi, come le collisioni simultanee di tre corpi e particelle che raggiungono distanze infinite in un tempo finito, conducono alla stessa conclusione.

Si è soliti opporre una fisica classica deterministica e prevedibile a una fisica quantistica priva dell’uno e dell’altro carattere. Dai risultati precedenti segue che la prevedibilità era già limitata nella prima, e che il determinismo ne era una proprietà generale, soggetta tuttavia a eccezioni. Quanto alla seconda, l’equazione di Schrödinger determina lo stato futuro in modo univoco, e il problema dell’indeterminismo riguarderà la relazione fra lo stato e gli esiti delle misure.

## Il corrispettivo classico {#classico}

La macchina di Turing, descritta nel modulo 0, possiede uno stato nel senso definito in questa lezione. La sua **configurazione**, che comprende lo stato interno, il contenuto del nastro e la posizione della testina, rende superflua la conoscenza dei passi precedenti, e la tabella delle regole svolge la funzione della legge. L’insieme delle configurazioni è il corrispettivo dello spazio delle fasi, con la differenza che i suoi elementi formano un insieme discreto. La macchina è deterministica quando a ogni configurazione segue una sola configurazione, e la definizione coincide con quella impiegata per le equazioni.

Le due leggi differiscono quanto alla reversibilità, poiché quella di Hamilton conserva la distinzione fra gli stati, mentre una macchina di Turing qualunque può condurre configurazioni diverse alla stessa, per esempio quando cancella un simbolo. Il moto hamiltoniano corrisponde quindi alle sole macchine *reversibili*, studiate da Rolf Landauer e Charles Bennett, e la stessa condizione vale per i circuiti quantistici. Riguardo alla previsione la situazione è invece simile. Nel 1936 Alan Turing dimostrò che nessun procedimento può stabilire, per ogni macchina e ogni ingresso, se il calcolo avrà termine, sicché per alcune domande sul futuro della macchina, benché esso sia fissato dalla tabella, manca un metodo generale di risposta. Il limite è diverso da quello del caos, in quanto sussiste anche quando lo stato iniziale è conosciuto con esattezza, ma in entrambi i casi un futuro determinato risulta inaccessibile alla conoscenza.

## Domanda: L’intelligenza di Laplace {#laplace}

Si dica se la meccanica quantistica confuti la tesi di Laplace, tenendo distinti i tre significati discussi nella lezione.

```risposta
La tesi contiene un’affermazione sulle leggi, un’affermazione sulla conoscenza e una sulla natura della probabilità. La seconda era ipotetica già per Laplace, che attribuiva la previsione completa a un’intelligenza inaccessibile all’uomo, e la teoria del caos ha mostrato quanto l’ipotesi sia lontana dalle possibilità reali anche in presenza di leggi classiche.

Per la prima la risposta dipende dall’interpretazione della teoria quantistica. Nella formulazione dei manuali l’esito di una misura non è determinato dallo stato, e la tesi risulta falsa. Esistono tuttavia interpretazioni, come quella di de Broglie e Bohm, nelle quali le leggi sono deterministiche e le probabilità esprimono di nuovo un’ignoranza, e altre, come quella di Everett, nelle quali l’evoluzione è deterministica e ogni esito si realizza.

La terza affermazione è quella più direttamente contestata dalla fisica quantistica, poiché nella maggior parte delle interpretazioni la probabilità di un esito sussiste anche per chi conosca lo stato in modo completo. Affermare senza precisazioni che la meccanica quantistica ha confutato il determinismo equivale quindi a scegliere un’interpretazione senza dichiararlo.
```

## Domanda: Che cosa fa parte dello stato {#stato_completo}

Un corpo si muove in un fluido, e la forza che agisce su di esso dipende anche dalla scia prodotta in precedenza. Si discuta se la posizione e la velocità del corpo ne costituiscano lo stato.

```risposta
Posizione e velocità del corpo sono insufficienti, perché due corpi con gli stessi valori e con scie diverse avrebbero moti diversi, e la legge sembra dover contenere la storia passata.

La difficoltà si risolve ampliando il sistema, perché la scia è una configurazione presente del fluido, e se si includono nella descrizione la velocità e la pressione del fluido in ogni punto il passato torna superfluo. La dipendenza dalla storia segnala dunque che il sistema considerato è una parte di uno più ampio.

Una situazione analoga si presenterà nella teoria quantistica, dove un qubit a contatto con un ambiente non possiede una legge di evoluzione propria nella forma dell’equazione di Schrödinger, che si recupera considerando il qubit e l’ambiente insieme. Chi ritiene incompleta la descrizione quantistica sostiene, in modo analogo, che qualcosa sia stato omesso dallo stato.
```

## Domanda: La cupola e la fisica {#obiezione}

Un fisico obietta all’esempio di Norton che nessuna cupola reale ha una curvatura infinita in un punto, e che l’esempio è pertanto privo di interesse. Si valuti l’obiezione.

```risposta
L’obiezione è corretta per quanto riguarda gli oggetti reali, composti di atomi, ai quali la nozione di superficie geometrica si applica soltanto in modo approssimato. Essa sposta tuttavia la discussione dal piano della teoria a quello della sua applicazione, e l’esempio era rivolto al primo.

La domanda era se il determinismo segua dalle leggi di Newton. Un solo caso compatibile con esse e privo di un futuro unico basta a stabilire che non ne segue. Chi intenda conservarlo deve aggiungere una condizione, per esempio che le forze varino in modo abbastanza regolare, e giustificarla con ragioni fisiche o con una convenzione. La condizione è ragionevole, ma resta stabilito che il determinismo della fisica classica dipende anche da essa.

L’obiezione stessa contiene inoltre un’indicazione: per escludere la cupola ci si appella alla struttura atomica della materia, che è descritta dalla meccanica quantistica.
```
