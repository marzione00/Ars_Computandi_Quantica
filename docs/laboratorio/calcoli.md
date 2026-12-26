# Che cosa calcola il laboratorio

Il laboratorio è un simulatore classico di qubit ideali. Conserva tutte le ampiezze dello stato, 2ⁿ numeri complessi in doppia precisione, e applica le porte una alla volta. Le probabilità mostrate sono quindi esatte, a meno degli arrotondamenti dei numeri a 64 bit; le frequenze sono estratte da quelle probabilità con un generatore riproducibile (mulberry32), inadatto a qualunque uso crittografico.

## Le viste

| Vista | Che cosa mostra | Come si ottiene |
|---|---|---|
| Risultati | probabilità di ogni risultato classico e frequenze su un numero scelto di ripetizioni | ogni misura intermedia divide il calcolo in due casi; le misure finali si leggono dalle probabilità |
| Ampiezze | modulo e fase di ogni stato di base | lo stato, senza altri calcoli |
| Interferenza | da quali ampiezze precedenti viene ciascuna di quelle nuove | gli addendi del prodotto fra la matrice e lo stato |
| Sfere | il vettore di Bloch di ogni qubit preso da solo | dalla matrice densità ridotta; la lunghezza minore di 1 indica entanglement con il resto |
| Matrice | la porta in corso, come matrice di frecce | dalla definizione della porta |
| Legami | entropia di ogni qubit e informazione mutua fra due qubit | dagli autovalori delle matrici densità ridotte, in bit |

Una misura estratta a sorte proietta lo stato e lo normalizza; il pulsante «Segui l’esito» ripete l’esecuzione con l’altro valore.

## Gli esperimenti

| Esperimento | Modello | Limiti dichiarati nella pagina o qui |
|---|---|---|
| Due fenditure | figura di Fraunhofer di due fenditure uguali; la sovrapposizione dei due stati del rivelatore moltiplica il termine di interferenza | onda piana monocromatica, schermo lontano, posizioni estratte in intervalli di mezzo millimetro |
| BB84 | qubit singoli, intercettazione con misura e rinvio di una parte scelta, errori degli apparati come inversioni del bit letto | nessuna perdita, canale classico autenticato, nessuna correzione degli errori o amplificazione della riservatezza |
| Codici di correzione | algebra degli operatori di Pauli per i codici a 3, 5, 7 e 9 qubit | errori di Pauli e misura perfetta dei controlli; un errore continuo si riduce a questi casi, come mostra la lezione sulla sindrome |
| Reticolo | punto più vicino in un reticolo del piano, cercato arrotondando le coordinate in due basi (Babai) | due dimensioni: il problema è facile, l’esperimento mostra il ruolo della base |
| Equazioni con errori | cifratura di un bit di Regev, con modulo 97, segreto di 4 numeri e 10 equazioni | dimensioni minuscole, senza alcuna sicurezza |

## Come sono verificati

Le prove in `tests/unit/circuit.test.mjs` controllano che ogni porta sia unitaria, che la porta inversa riporti allo stato di partenza, che valgano le identità note fra porte e che il teletrasporto restituisca lo stato per ogni esito. `tests/unit/experiments.test.mjs` confronta gli esperimenti con la teoria: il tasso di errore di BB84, la commutazione dei controlli e la correzione di ogni errore singolo, l’area uguale delle due basi del reticolo, il recupero del segreto quando mancano gli errori. `tests/unit/lessons.test.mjs` esegue tutti i programmi e confronta i risultati con quelli scritti nelle lezioni.

## Fonti

I moduli da 1 a 7 seguono le slide del corso «Quantum e post-quantum computing»; ogni lezione indica la pagina da cui comincia l’argomento. I libri di riferimento sono:

- N. D. Mermin, *Quantum Computer Science: An Introduction*, Cambridge University Press, 2007;
- M. M. Wilde, *Quantum Information Theory*, 2ª ed., Cambridge University Press, 2017;
- S. Haroche, J.-M. Raimond, *Exploring the Quantum: Atoms, Cavities, and Photons*, Oxford University Press, 2006.

Per il modulo 8 le fonti sono gli standard del NIST (FIPS 203, 204 e 205, IR 8547) e i lavori di Regev e di Micciancio e Regev, indicati in ogni lezione.
