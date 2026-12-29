# Modello di simulazione e limiti del laboratorio

Il simulatore rappresenta lo stato puro di un registro di n qubit mediante un vettore di 2ⁿ ampiezze complesse. Per ogni ampiezza conserva in doppia precisione la parte reale e quella immaginaria. L’aggiunta di un qubit raddoppia quindi lo spazio necessario per ciascun vettore di stato.

## Distribuzione degli esiti e singola esecuzione

Il [simulatore](../../site/assets/circuit/run.mjs) calcola la distribuzione degli esiti seguendo i possibili rami del programma. Quando una misura intermedia ammette due esiti, a ciascuno corrispondono uno stato successivo e una probabilità condizionata. Si moltiplica questa probabilità per quella del ramo di provenienza e si sommano i contributi che danno lo stesso risultato classico. Per le misure terminali su qubit distinti, quando ciascun bit viene scritto una sola volta e la misura è incondizionata, il simulatore può ricavare le probabilità direttamente dallo stato che precede le misure.

Nella scheda **Risultati** la dicitura **Probabilità esatta** distingue la probabilità calcolata dalla frequenza relativa stimata su un campione. Il calcolo è soggetto agli arrotondamenti della rappresentazione numerica. Nel seguire i rami si trascurano gli esiti di probabilità condizionata inferiore a 10⁻¹². La stessa soglia si applica ai singoli contributi alla tabella finale.

Il campionamento usa il generatore pseudocasuale riproducibile `mulberry32`, inadatto a impieghi crittografici. Nell’[esempio della guida](../../site/content/it/guida.md) la probabilità di leggere 1 dopo una porta H applicata allo stato zero è 1/2. Con le impostazioni iniziali del laboratorio si osservano 47 occorrenze di 1 nel primo campione di cento misure e 51 nel secondo.

Con **Passo** si segue invece una singola esecuzione. Dopo una misura il simulatore conserva le componenti compatibili con l’esito estratto e normalizza il vettore risultante. Se entrambi gli esiti sono possibili, il comando **Segui l’esito** permette di esaminare la prosecuzione del calcolo nell’altro ramo.

## Le viste

La prima scheda riguarda l’intero programma. Le altre cinque descrivono lo stato del registro o l’operazione nel passo selezionato.

| Scheda | Grandezze e convenzioni | Limiti della rappresentazione |
|---|---|---|
| Risultati | La barra rappresenta la probabilità dell’esito e il tratto che la accompagna indica la frequenza relativa nel campione. | Fino a 16 esiti si usa una tabella. Per distribuzioni più estese il grafico riporta in ascissa il valore intero della sequenza binaria. |
| Ampiezze | Il raggio del disco rappresenta il modulo dell’ampiezza, la direzione della freccia e il colore ne indicano la fase. | Oltre cinque qubit si considerano nulle, ai fini della visualizzazione, le probabilità non superiori a 10⁻⁹. Se al termine del passo rimangono più di 128 stati, si mostrano i 128 più probabili e la probabilità complessiva degli altri. |
| Interferenza | Gli addendi del prodotto fra la matrice della porta e il vettore iniziale si sommano per formare ciascuna ampiezza in uscita. | Si rappresentano al massimo 16 stati di base, dando precedenza a quelli che ricevono due contributi. |
| Sfere | La matrice densità ridotta di ogni qubit determina il suo vettore di Bloch. | Poiché lo stato dell’intero registro è puro, una lunghezza inferiore a uno indica entanglement fra il qubit e il resto del registro. |
| Matrice | Le colonne corrispondono agli stati in ingresso e le righe a quelli in uscita. Per le misure si mostrano i proiettori associati agli esiti. | Si visualizza la matrice completa delle porte che coinvolgono fino a tre qubit, inclusi i controlli. |
| Legami | Gli autovalori delle matrici densità ridotte permettono di calcolare l’entropia di ciascun qubit e l’informazione mutua di ogni coppia, espresse in bit. | La scheda è disponibile fino a otto qubit. |

## Gli esperimenti

Per interpretare i grafici di ciascun esperimento occorre tenere conto delle ipotesi del modello e delle approssimazioni introdotte nel calcolo.

| Esperimento | Modello | Ipotesi e limiti |
|---|---|---|
| Due fenditure | Nella figura di Fraunhofer la sovrapposizione fra gli stati del rivelatore determina il peso del termine di interferenza. | Un’onda piana monocromatica incide su due fenditure uguali. Lo schermo in campo lontano è suddiviso in intervalli di mezzo millimetro. |
| Due pendoli | Il metodo di Runge–Kutta del quarto ordine integra le equazioni di due pendoli smorzati soggetti alla stessa forza periodica. | Varia l’angolo iniziale. Nelle unità adottate la lunghezza del pendolo e l’accelerazione di gravità valgono uno. |
| Corpo nero | Si confrontano gli spettri previsti dalle leggi di Planck e di Wien e dal principio di equipartizione dell’energia. | Al variare della temperatura la scala verticale si adatta al massimo della curva di Planck. |
| Forme e sinusoidi | La somma parziale della serie di Fourier approssima il profilo scelto. | Il grafico riporta i valori assoluti dei primi quaranta coefficienti, calcolati analiticamente. |
| Pacchetto libero | La soluzione analitica descrive la dispersione di un pacchetto gaussiano. | L’elettrone si muove in una dimensione in assenza di forze. |
| Barriera | La matrice di trasferimento determina lo stato stazionario e il coefficiente di trasmissione. | Il potenziale unidimensionale comprende una o due barriere rettangolari alte 1 eV. |
| Parabola | L’evoluzione di un pacchetto gaussiano nel potenziale armonico si confronta con le probabilità di occupazione dei livelli. | Il grafico dei livelli si estende da 0 a 23. Le unità di lunghezza e quantità di moto sono √(ħ/mω) e √(ħmω). |
| Autovettori | Si applica una matrice a un vettore unitario del piano e si confrontano le direzioni del vettore e della sua immagine. | La matrice è reale e simmetrica, di ordine 2. Quando l’immagine è nulla, l’autovalore è zero e l’angolo è indefinito. |
| Passi di Trotter | Una successione di rotazioni alternate approssima la rotazione attorno alla bisettrice di due assi. | Per un solo qubit si confrontano la distanza dalla rotazione esatta e il suo limite superiore, da 1 a 24 passi. |
| Risonanza | La probabilità di transizione fra due livelli dipende dalla durata dell’impulso e dallo scarto dalla risonanza. | Il campo magnetico rotante è uniforme e si trascura la decoerenza. |
| Due buche | Una griglia spaziale permette di approssimare i livelli energetici e le autofunzioni dell’elettrone. | Il modello è unidimensionale, con passo di 0,025 nm. L’evoluzione considera soltanto i due livelli inferiori. |
| Rango | La ricostruzione dell’immagine conserva i termini associati ai valori singolari maggiori. | La matrice ha 32 righe e 32 colonne. La percentuale si riferisce alla somma dei quadrati dei valori singolari. |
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
