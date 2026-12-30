# Modello di simulazione e limiti del laboratorio

Per rappresentare lo stato puro di un registro di n qubit, il simulatore conserva la parte reale e quella immaginaria di ciascuna delle 2ⁿ ampiezze complesse. Ciascuna delle due parti occupa otto byte in doppia precisione. Per il solo vettore di stato occorrono quindi 32.768 byte con 11 qubit e 65.536 con 12.

## Distribuzione degli esiti e singola esecuzione

Il [simulatore](../../site/assets/circuit/run.mjs) calcola la distribuzione degli esiti tenendo conto dei diversi rami dell’esecuzione. Se una misura intermedia ammette due esiti, la probabilità di ciascun nuovo ramo è il prodotto della probabilità del ramo di provenienza per la probabilità condizionata dell’esito. Alla fine del calcolo si sommano i contributi dei rami che danno lo stesso risultato classico.

Per una successione di misure terminali su qubit distinti, il simulatore può ricavare le probabilità direttamente dallo stato che precede la prima di queste misure, purché siano tutte incondizionate e ciascun bit di destinazione compaia una sola volta nella successione. Se il programma non registra alcun esito in un bit classico, la distribuzione si riferisce alla misura finale di tutti i qubit nella base di calcolo.

Nella scheda **Risultati** la colonna **Probabilità esatta** riporta i valori calcolati a partire dalle ampiezze. Il numero di occorrenze dipende invece dal campione. Nell’[esempio della guida](../../site/content/it/guida.md), dopo l’applicazione di H allo stato |0⟩ la probabilità di leggere 1 è 1/2. Impostando **Ripetizioni** su 100 e lasciando invariate le altre impostazioni iniziali, si ottengono 47 occorrenze di 1 nel primo campione e 51 nel secondo, generato con **Ripeti il campione**. Il generatore pseudocasuale `mulberry32` permette di riprodurre i campioni ed è inadatto a impieghi crittografici.

Con **Passo** si segue una singola esecuzione. Dopo una misura il simulatore conserva le componenti compatibili con l’esito estratto e normalizza il vettore risultante. Per confrontare le due possibili evoluzioni successive alla misura, si può riprendere il calcolo dall’altro ramo con **Segui l’esito**.

### Soglie numeriche e arrotondamenti

Nel calcolo della distribuzione il simulatore trascura gli esiti di probabilità condizionata inferiore a 10⁻¹². La stessa soglia si applica ai singoli contributi alla tabella finale. Per offrire la scelta fra i due rami, l’[interfaccia](../../site/assets/lab/page/steps.mjs) richiede che entrambi gli esiti abbiano probabilità almeno pari a 10⁻⁹.

Si consideri il programma `qubit q; bit c; ry(0.00002) q; c = measure q;`. La probabilità di leggere 1 è circa 10⁻¹⁰. L’esito compare quindi nella tabella dei risultati, ma durante l’esecuzione per passi il laboratorio non propone di seguirne il ramo. Nelle distribuzioni con più esiti, le percentuali che a due decimali si arrotonderebbero a 0% o a 100% sono espresse mediante disuguaglianze. Nell’esempio si leggono `<0,01%` per l’esito 1 e `>99,99%` per l’esito 0.

## Le viste

La scheda **Risultati** riassume l’intera esecuzione. Le altre cinque consentono di esaminare la medesima operazione e gli stati del registro che la precedono e la seguono.

| Scheda | Grandezze e convenzioni | Limiti della rappresentazione |
|---|---|---|
| Risultati | La barra rappresenta la probabilità dell’esito e il tratto che la accompagna indica la frequenza relativa nel campione. | Fino a 16 esiti si usa una tabella. Per distribuzioni più estese il grafico riporta in ascissa il valore intero della sequenza binaria. |
| Ampiezze | Il raggio del disco rappresenta il modulo dell’ampiezza, mentre la direzione della freccia e il colore ne indicano la fase. | Oltre cinque qubit si considerano nulle, ai fini della visualizzazione, le probabilità non superiori a 10⁻⁹. Se al termine del passo rimangono più di 128 stati, si mostrano i 128 più probabili e la probabilità complessiva degli altri. |
| Interferenza | Ciascuna ampiezza in uscita è la somma dei prodotti fra gli elementi di una riga della matrice della porta e le corrispondenti ampiezze in ingresso. | Si rappresentano al massimo 16 stati di base, dando precedenza a quelli che ricevono due contributi. |
| Sfere | La matrice densità ridotta di ogni qubit determina il suo vettore di Bloch. | Poiché lo stato dell’intero registro è puro, una lunghezza inferiore a uno indica entanglement fra il qubit e il resto del registro. |
| Matrice | Le colonne corrispondono agli stati in ingresso e le righe a quelli in uscita. Per le misure si mostrano i proiettori associati agli esiti. | Si visualizza la matrice completa delle porte che coinvolgono fino a tre qubit, inclusi i controlli. |
| Legami | Gli autovalori delle matrici densità ridotte permettono di calcolare l’entropia di ciascun qubit e l’informazione mutua di ogni coppia, espresse in bit. | La scheda è disponibile fino a otto qubit. |

## Gli esperimenti

Per interpretare i grafici di ciascun esperimento occorre tenere conto delle ipotesi del modello e delle approssimazioni introdotte nel calcolo.

| Esperimento | Modello | Ipotesi e limiti |
|---|---|---|
| Due fenditure | Nella figura di Fraunhofer la sovrapposizione fra gli stati del rivelatore determina il peso del termine di interferenza. | Un’onda piana monocromatica incide su due fenditure uguali. Lo schermo in campo lontano è suddiviso in intervalli di mezzo millimetro. |
| Due pendoli | Il metodo di Runge–Kutta del quarto ordine integra le equazioni di due pendoli smorzati soggetti alla stessa forza periodica. | I due angoli iniziali differiscono di una quantità regolabile. L’indicatore riporta il primo istante campionato in cui la distanza supera 1. Nelle unità adottate la lunghezza del pendolo e l’accelerazione di gravità valgono uno. |
| Corpo nero | Si confrontano gli spettri previsti dalle leggi di Planck e di Wien e dal principio di equipartizione dell’energia. | Al variare della temperatura la scala verticale si adatta al massimo della curva di Planck. |
| Forme e sinusoidi | La somma parziale della serie di Fourier approssima il profilo scelto. | Il grafico riporta i valori assoluti dei primi quaranta coefficienti, calcolati analiticamente. |
| Pacchetto libero | La soluzione analitica descrive la dispersione di un pacchetto gaussiano. | L’elettrone si muove in una dimensione in assenza di forze. |
| Barriera | La matrice di trasferimento determina lo stato stazionario e il coefficiente di trasmissione. | Il potenziale unidimensionale comprende una o due barriere rettangolari alte 1 eV. |
| Parabola | L’evoluzione di un pacchetto gaussiano nel potenziale armonico si confronta con le probabilità di occupazione dei livelli. | Il grafico dei livelli si estende da 0 a 23. Le unità di lunghezza e quantità di moto sono √(ħ/mω) e √(ħmω). |
| Autovettori | Si applica una matrice a un vettore unitario del piano e si confrontano le direzioni del vettore e della sua immagine. | La matrice è reale e simmetrica, di ordine 2. Quando l’immagine è nulla, l’autovalore è zero e l’angolo è indefinito. |
| Passi di Trotter | Una successione di rotazioni alternate approssima la rotazione attorno alla bisettrice di due assi. | Per un solo qubit si confrontano la distanza dalla rotazione esatta e il suo limite superiore, da 1 a 24 passi. |
| Risonanza | Alla risonanza un impulso di durata π/Ω trasferisce lo spin dal livello 0 al livello 1 e un impulso di durata 2π/Ω lo riporta al livello 0. | Il campo magnetico rotante è uniforme e si trascura la decoerenza. |
| Due buche | Una griglia spaziale permette di approssimare i livelli energetici e le autofunzioni dell’elettrone. | Il modello è unidimensionale, con passo di 0,025 nm. L’evoluzione considera soltanto i due livelli inferiori. |
| Rango | La ricostruzione dell’immagine conserva i termini associati ai valori singolari maggiori. | Per una matrice di 32 righe e 32 colonne, con 15 termini si memorizzano 960 numeri e con 16 se ne memorizzano 1.024. La percentuale indica la frazione della somma dei quadrati dei valori singolari conservata nella ricostruzione. |
| Miscele | Si confrontano lo stato ridotto del primo qubit e gli stati condizionati agli esiti di una misura sul secondo. | La preparazione iniziale comprende soltanto le componenti 00 e 11. |
| Congruenze | cicli della moltiplicazione per un numero fra i resti invertibili | moduli piccoli |
| Sistemi disturbati | eliminazione e ricerca esaustiva su equazioni fra bit con termini noti errati | poche incognite, perché la ricerca sia possibile |
| BB84 | qubit singoli, intercettazione con misura e rinvio di una parte scelta, errori degli apparati come inversioni del bit letto | nessuna perdita, canale classico autenticato, nessuna correzione degli errori o amplificazione della riservatezza |
| Codici di correzione | Gli operatori di Pauli descrivono gli errori, i controlli e il recupero nei codici a 3, 5, 7 e 9 qubit. | Si assumono misure perfette dei controlli. Nel codice a tre qubit la misura della parità rileva le inversioni di bit e lascia inosservati gli errori di sola fase. |
| Reticolo | punto più vicino in un reticolo del piano, cercato arrotondando le coordinate in due basi (Babai) | due dimensioni: il problema è facile, l’esperimento mostra il ruolo della base |
| Equazioni con errori | cifratura di un bit di Regev, con modulo 97, segreto di 4 numeri e 10 equazioni | dimensioni minuscole, senza alcuna sicurezza |

## Verifica dei calcoli

Le [prove sui circuiti](../../tests/unit/circuit.test.mjs) verificano l’unitarietà delle porte, il ripristino dello stato iniziale dopo l’applicazione della porta inversa e le identità fra circuiti. Nel teletrasporto si controlla che il destinatario recuperi lo stato iniziale per ciascun esito della misura.

Le [prove di Algebra e Meccanica](../../tests/unit/algebra-mechanics.test.mjs) confrontano i valori della simulazione con i risultati teorici, fra cui le energie dei livelli della buca e le probabilità di transizione dello spin. Il file `tests/unit/experiments.test.mjs` confronta gli esperimenti con la teoria: il tasso di errore di BB84, la commutazione dei controlli e la correzione di ogni errore singolo, l’area uguale delle due basi del reticolo, il recupero del segreto quando mancano gli errori.

Per ciascun programma di una lezione o di una raccolta, le [prove sugli esempi](../../tests/unit/lessons.test.mjs) confrontano gli esiti e le probabilità con i valori del blocco `uscita`. Quando la distribuzione è troppo estesa per essere riportata nel testo, si verifica la sola esecuzione.

## Fonti

I moduli da 1 a 7 seguono le slide del corso «Quantum e post-quantum computing». Dove la lezione corrisponde a un argomento del corso, la sezione **Fonti** rinvia alla pagina delle slide in cui ne inizia la trattazione. Per gli argomenti integrativi, fra cui il teletrasporto, si rimanda alle opere citate nella lezione. I riferimenti generali del corso comprendono i seguenti volumi.

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007.
- M. M. Wilde, *Quantum Information Theory*, 2ª ed., Cambridge University Press, 2017.
- S. Haroche, J.-M. Raimond, *Exploring the Quantum: Atoms, Cavities, and Photons*, Oxford University Press, 2006.

Per le parti Algebra e Meccanica si aggiungono i manuali di Lay, di Zee e di Halliday, descritti in [fonti/algebra-e-meccanica.md](../fonti/algebra-e-meccanica.md).

Per il modulo 8 le fonti sono gli standard del NIST (FIPS 203, 204 e 205, IR 8547) e i lavori di Regev e di Micciancio e Regev, indicati in ogni lezione.
