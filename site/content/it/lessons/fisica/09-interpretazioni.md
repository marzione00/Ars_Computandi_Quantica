---
titolo: Le interpretazioni a confronto
obiettivo: Formulare il problema della misura e confrontare le ipotesi delle principali interpretazioni della meccanica quantistica.
simbolo: bivio
fonti: E. Schrödinger, Die gegenwärtige Situation in der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | H. Everett, “Relative State” Formulation of Quantum Mechanics, 1957 | E. P. Wigner, Remarks on the Mind-Body Question, 1961 | G. C. Ghirardi, A. Rimini, T. Weber, Unified Dynamics for Microscopic and Macroscopic Systems, 1986 | T. Maudlin, Three Measurement Problems, 1995 | C. Rovelli, Relational Quantum Mechanics, 1996 | D. Deutsch, The Fabric of Reality, 1997 | C. M. Caves, C. A. Fuchs, R. Schack, Quantum Probabilities as Bayesian Probabilities, 2002 | A. M. Steane, A Quantum Computer Only Needs One Universe, 2003 | M. F. Pusey, J. Barrett, T. Rudolph, On the Reality of the Quantum State, 2012 | D. Frauchiger, R. Renner, Quantum Theory Cannot Consistently Describe the Use of Itself, 2018
---
Quando si descrivono il sistema misurato e l’apparecchio mediante un unico stato quantistico, l’evoluzione prevista dall’equazione di Schrödinger conduce in generale a una sovrapposizione di indicazioni diverse dello strumento, mentre a ciascuna esecuzione dell’esperimento corrisponde un esito determinato. Le proposte avanzate per spiegare questa discrepanza differiscono sia per il significato che attribuiscono allo stato sia per le leggi che ne governano l’evoluzione. Alcune di esse, per quanto abitualmente classificate fra le interpretazioni, modificano la dinamica della teoria.

## Il problema della misura {#misura}

La formulazione dei manuali contiene due regole di evoluzione, che von Neumann chiamò processi di due generi. Finché il sistema è isolato lo stato segue l’equazione di Schrödinger, che è lineare e deterministica; quando viene misurato si riduce a uno degli esiti possibili, con la probabilità di Born. La formulazione non dice quali interazioni siano misure, e un apparecchio è composto di atomi ai quali si applica la prima regola.

Per applicare la prima regola al sistema composto si consideri un apparecchio $A$ che registri correttamente i valori 0 e 1, trasformando $\ket{0}\ket{A}$ in $\ket{0}\ket{A_0}$ e $\ket{1}\ket{A}$ in $\ket{1}\ket{A_1}$. Per linearità

$$(\alpha\ket{0} + \beta\ket{1})\ket{A} \to \alpha\ket{0}\ket{A_0} + \beta\ket{1}\ket{A_1}.$$

Nello stato finale figurano entrambe le indicazioni dell’apparecchio senza che la dinamica ne selezioni una. Nel 1935 Schrödinger illustrò le conseguenze macroscopiche di questa proprietà con l’esempio di un gatto chiuso in una cassa insieme a un congegno azionato dal decadimento di un atomo radioattivo. Proprio l’estensione dell’indeterminazione atomica a un oggetto direttamente osservabile costituiva, a suo giudizio, un’obiezione all’adeguatezza della descrizione mediante il solo stato quantistico.

Tim Maudlin ha dato nel 1995 alla difficoltà una forma che ne rende evidente la logica. Tre affermazioni, ciascuna delle quali appare plausibile, sono fra loro incompatibili: lo stato quantistico è una descrizione completa del sistema; esso evolve sempre secondo un’equazione lineare; le misure hanno esiti unici.

```figura nome=trilemma
Le principali famiglie di interpretazioni si distinguono per la scelta degli enunciati che conservano fra i tre in esame.
```

Se infatti lo stato è completo e l’evoluzione è lineare, il secondo membro della (1) descrive per intero la situazione finale, e in esso nessun esito è avvenuto a preferenza dell’altro. Chi vuole mantenere la coerenza deve abbandonare almeno una delle tre, e la scelta fornisce un criterio di classificazione.

## La teoria di de Broglie e Bohm {#bohm}

La teoria proposta da de Broglie nel 1927 e riscoperta da Bohm nel 1952 nega la completezza. Le particelle possiedono in ogni istante una posizione $Q$, e l’onda ne determina la velocità:

$$\frac{dQ}{dt} = \frac{h}{2\pi m}\; \mathrm{Im}\, \frac{\nabla\psi}{\psi}.$$

```figura nome=guida
Le traiettorie associate all’onda emergente dalle due fenditure si ricavano dalla (2) scegliendo le posizioni iniziali a intervalli regolari.
```

La (2) è deterministica, e la probabilità rappresenta di nuovo l’ignoranza della posizione iniziale. Se questa è distribuita secondo la regola di Born in un istante, vi rimane distribuita in seguito, e le previsioni coincidono con quelle ordinarie. Il problema della misura scompare, poiché l’indicatore dell’apparecchio è formato da particelle che si trovano in un luogo preciso. Per contro, per due particelle entangled la velocità di una dipende dalla posizione istantanea dell’altra, a qualunque distanza, e la teoria realizza la non località che il teorema di Bell richiede a ogni proposta di questo tipo. L’estensione alla relatività è di conseguenza problematica, sebbene l’impossibilità di trasmettere segnali venga rispettata.

## Le teorie del collasso {#collasso}

Le teorie del **collasso** modificano invece l’equazione: nella versione di GianCarlo Ghirardi, Alberto Rimini e Tullio Weber, del 1986, ogni particella subisce a caso, in media una volta ogni $10^{16}$ secondi, una localizzazione entro circa $10^{-7}$ metri. Per un atomo isolato l’evento è trascurabile, giacché l’attesa media è di centinaia di milioni di anni, mentre in un corpo di $10^{23}$ particelle ne avviene uno ogni $10^{-7}$ secondi, e poiché le posizioni sono entangled la localizzazione di una sola trascina le altre. Una stessa legge rende conto in questo modo della differenza fra microscopico e macroscopico.

La proposta è più esposta delle altre alla smentita, il che secondo il criterio di Popper costituisce un pregio. Le sue previsioni differiscono da quelle ordinarie: l’interferenza dovrebbe scomparire per oggetti sufficientemente grandi, e la materia dovrebbe emettere una debole radiazione spontanea. Gli esperimenti hanno finora ristretto l’intervallo dei parametri ammissibili senza rilevare deviazioni. Un vincolo ulteriore verrebbe da un calcolatore quantistico di grandi dimensioni il cui funzionamento fosse conforme alle previsioni.

## L’interpretazione di Everett {#everett}

Hugh Everett, nella tesi discussa a Princeton e pubblicata nel 1957, prese alla lettera la (1). Se l’osservatore è un sistema fisico, dopo la misura si trova in una sovrapposizione di stati, in ciascuno dei quali ha registrato un esito determinato e ricorda di avere osservato un solo risultato. L’unicità dell’esito è vera relativamente a ogni termine, e falsa per l’insieme.

```figura nome=rami
Dalla misura successiva di due qubit con ampiezze 3/5 e 4/5 si ricavano i termini della sovrapposizione finale.
```

Bryce DeWitt diede alla concezione, intorno al 1970, il nome di interpretazione a molti mondi. Essa conserva l’equazione e la completezza, ed evita ogni azione a distanza. Le è stato obiettato in primo luogo che i termini sono mal definiti, dato che uno stato si può scomporre in infiniti modi; la decoerenza, trattata nel modulo 1, indica la base nella quale i termini cessano di interferire, ed è opinione diffusa fra i sostenitori che ciò sia sufficiente. Una seconda obiezione riguarda il significato della probabilità quando ogni esito si realizza. David Deutsch e David Wallace hanno proposto di dedurre la regola di Born da principi di scelta razionale, e i critici ritengono che la deduzione presupponga ciò che dovrebbe dimostrare.

## Interpretazioni relazionali ed epistemiche dello stato {#informazione}

Una quarta famiglia respinge il presupposto che lo stato rappresenti il sistema in modo assoluto. Nella meccanica quantistica **relazionale** di Carlo Rovelli, del 1996, gli esiti sono fatti relativi al sistema con cui avviene l’interazione, e due osservatori possono fornire descrizioni diverse e ugualmente corrette. Nel **QBismo**, sviluppato da Christopher Fuchs, Carlton Caves e Rüdiger Schack a partire dal 2002, lo stato esprime le aspettative di un agente, e la riduzione è l’aggiornamento di un’opinione. Entrambe si richiamano a Bohr, con la differenza che al suo riferimento all’apparecchio subentra quello a un sistema qualsiasi o a un agente.

Resta da chiarire come si giustifichi, in queste interpretazioni, il successo delle previsioni sperimentali. Un vincolo sulle possibili spiegazioni deriva dal teorema di Matthew Pusey, Jonathan Barrett e Terry Rudolph, che nel 2012 hanno dimostrato che, se ogni sistema possiede uno stato fisico reale e se sistemi preparati indipendentemente hanno stati reali indipendenti, due stati quantistici puri diversi non possono corrispondere allo stesso stato reale. Lo stato quantistico non può quindi essere, sotto quelle ipotesi, la conoscenza incompleta di una realtà sottostante, come la distribuzione di Gibbs. Il QBismo e l’interpretazione relazionale sfuggono al teorema perché ne respingono la prima ipotesi.

## Criteri di confronto fra le interpretazioni {#schema}

| Interpretazione | Entità fisiche | Evoluzione | Esito unico | Ipotesi e difficoltà |
|---|---|---|---|---|
| manuali | stato e apparecchi classici | due regole | sì | un confine non definito |
| de Broglie e Bohm | stato e posizioni | deterministica | sì | non località esplicita |
| collasso | stato, ridotto spontaneamente | casuale, non lineare | sì | due costanti nuove |
| Everett | stato | deterministica, lineare | relativo al termine | significato della probabilità |
| relazionale | fatti relativi a un sistema | lineare, per ogni sistema | relativo all’osservatore | nessuna descrizione assoluta |
| QBismo | esperienze di un agente | regola di coerenza | sì, per l’agente | lo stato non descrive il mondo |

La decoerenza è assente dalla tabella perché non costituisce un’interpretazione: essa segue dall’equazione ordinaria, spiega perché l’interferenza fra le due indicazioni di un apparecchio sia inosservabile, e lascia nella (1) entrambi i termini. Tutte le proposte la utilizzano, e nessuna la può sostituire a una risposta.

## L’amico di Wigner {#wigner}

Eugene Wigner propose nel 1961 un caso in cui le interpretazioni divergono. Un amico, chiuso in un laboratorio, misura un qubit nello stato $\ket{+}$ e legge un esito. Wigner, all’esterno, applica al laboratorio intero l’equazione di Schrödinger, e gli attribuisce uno stato in cui i due esiti sono sovrapposti. Il programma rappresenta l’amico con un solo qubit di memoria; Wigner esegue in seguito le operazioni inverse, possibili in linea di principio su un sistema perfettamente isolato.

```esempio vista=results
// Un amico registra un esito, e dall’esterno la registrazione viene annullata.

// Il qubit osservato.
qubit q;
// La memoria dell’amico, inizialmente vuota.
qubit a;
// Il bit conserva l’esito della verifica finale.
bit c;
// Prepara il qubit nello stato più.
h q;
// L’amico registra il valore del qubit nella propria memoria.
cx q, a;
// Dall’esterno la registrazione viene annullata con l’operazione inversa.
cx q, a;
// Trasforma lo stato più in 0.
h q;
// La verifica dà sempre 0, come se l’amico non avesse ottenuto un esito.
c = measure q;
```
```uscita
0 1
```

Se la registrazione dell’amico avesse ridotto lo stato, la verifica finale darebbe 0 e 1 con uguale probabilità. L’esito certo mostra che un qubit di memoria non riduce alcunché, e nessuna interpretazione lo contesta. La domanda riguarda un amico cosciente, e le risposte divergono. Per Wigner, in quegli anni, la coscienza avrebbe provocato la riduzione; per il collasso la provocano le dimensioni; per Everett l’amico ha avuto due esperienze, poi cancellate insieme ai ricordi; per l’interpretazione relazionale l’esito era un fatto per l’amico e non lo era per Wigner. Daniela Frauchiger e Renato Renner hanno mostrato nel 2018 che, combinando due laboratori di questo tipo, tre ipotesi apparentemente innocue conducono a previsioni contraddittorie: che la teoria valga a ogni scala, che le conclusioni di agenti diversi si possano combinare, che ogni misura abbia un solo esito per chi la esegue.

## Semantica dei programmi e interpretazione del formalismo {#classico}

Un linguaggio di programmazione possiede una semantica, che assegna un significato ai programmi, e lo stesso linguaggio ne ammette diverse. La semantica operazionale descrive i passi di una macchina astratta, quella denotazionale associa a ogni programma una funzione. Di esse si dimostra che concordano sul risultato di ogni programma, e la scelta dipende dallo scopo. La situazione delle interpretazioni che forniscono le stesse previsioni è simile, e può indurre a ritenere oziosa la disputa. Il confronto ha però un limite, poiché una semantica è una definizione, adottata da chi progetta il linguaggio, mentre un’interpretazione contiene affermazioni su ciò che esiste.

Il calcolo quantistico è stato invocato a sostegno di una delle posizioni. Deutsch ha chiesto dove venga eseguito il calcolo quando l’algoritmo di Shor fattorizza un numero impiegando più ampiezze di quanti siano gli atomi dell’universo visibile, e ha risposto che esso si distribuisce fra i mondi di Everett. Andrew Steane ha replicato, in un articolo pubblicato nel 2003, che la sovrapposizione non equivale all’esecuzione simultanea di molti calcoli: l’informazione elaborata in un dato tempo sarebbe la stessa di un calcolatore classico, e la differenza risiederebbe nel genere più flessibile delle operazioni disponibili. Si aggiunga che anche una distribuzione di probabilità classica su $n$ bit contiene $2^n$ numeri, senza che alcuno ne deduca altrettanti mondi. L’argomento di Deutsch ha avuto un ruolo storico, poiché il suo autore dichiarò di essere giunto al calcolatore quantistico riflettendo su Everett; come prova esso non è conclusivo, dal momento che tutte le interpretazioni della tabella prevedono per l’algoritmo il medesimo comportamento.

## Domanda: Identificazione delle ipotesi interpretative {#riconoscere}

Un manuale scrive: «Un qubit è contemporaneamente 0 e 1, e la misura lo costringe a scegliere». Si individuino le tesi interpretative contenute nella frase, e se ne proponga una versione neutrale.

```risposta
La prima parte interpreta la sovrapposizione come possesso simultaneo di due valori, tesi che nessuna delle proposte esaminate sostiene in questa forma; quella più vicina, di Everett, si applica agli esiti registrati e non al qubit isolato. La seconda parte presenta la misura come un’azione fisica che produce il valore, in accordo con la riduzione dei manuali e in contrasto con Everett e con de Broglie e Bohm. Al verbo scegliere, infine, non corrisponde alcun contenuto fisico.

Una versione neutrale è la seguente: lo stato di un qubit è una combinazione di $\ket{0}$ e $\ket{1}$, e i quadrati dei moduli dei coefficienti danno le probabilità dei due esiti di una misura. La frase enuncia soltanto ciò che si verifica in laboratorio, ed è quella adottata in questo libro.
```

## Domanda: Equivalenza delle previsioni sperimentali {#identiche}

Se due interpretazioni forniscono le stesse previsioni per ogni esperimento, si dica se esista una ragione per preferirne una.

```risposta
Poiché l’esperimento, per ipotesi, non può decidere, restano i criteri che la scienza impiega abitualmente: la semplicità, la compatibilità con altre teorie, la capacità di suggerire sviluppi. Il loro impiego è ragionevole, ma conduce a risultati discordi, giacché chi misura la semplicità dal numero delle leggi preferisce Everett, e chi la misura dal numero degli enti lo respinge.

Per lo strumentalista l’accordo delle previsioni esaurisce il confronto fra le teorie. Per il realista, invece, la possibilità che più teorie siano compatibili con gli stessi dati sperimentali giustifica la ricerca di ulteriori criteri di scelta.

La storia della meccanica quantistica offre due esempi di come interpretazioni empiricamente equivalenti possano orientare la ricerca in direzioni diverse. Lo studio della teoria di Bohm contribuì alla formulazione della disuguaglianza di Bell, mentre l’interesse di Deutsch per l’interpretazione di Everett influì sulle sue ricerche sul calcolatore quantistico universale.
```

## Domanda: Il ruolo della decoerenza nel problema della misura {#decoerenza_basta}

Si spieghi perché la decoerenza venga considerata da alcuni la soluzione del problema della misura, e quale obiezione le si rivolga.

```risposta
La decoerenza rende conto in primo luogo del fatto che l’interferenza fra stati macroscopicamente diversi non si osserva, perché l’ambiente ne registra la differenza in tempi brevissimi, e in secondo luogo del fatto che gli stati che resistono a questa registrazione sono quelli che ci appaiono classici, con posizioni definite. Per chi si limiti al qubit e all’apparecchio, la matrice densità che ne risulta, definita nella lezione 10 di Algebra, è identica a quella di una mescolanza di esiti, ciascuno con la propria probabilità.

Dall’identità delle due matrici non segue però che esse ammettano la stessa interpretazione. Una mescolanza ordinaria descrive un sistema che si trova in uno degli stati, ignoto; la matrice ottenuta trascurando l’ambiente descrive una parte di un insieme che contiene ancora tutti i termini. Il passaggio da un termine e l’altro a un termine oppure l’altro richiede un’ipotesi ulteriore.

La decoerenza rende conto quindi dell’assenza di interferenza, mentre per l’unicità dell’esito occorre un’interpretazione.
```
