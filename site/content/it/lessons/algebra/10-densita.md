---
titolo: Matrici densità
obiettivo: Ricavare la matrice densità di una miscela e quella di un sottosistema, stabilire quando lo stato è puro e calcolarne l’entropia.
simbolo: ambiente
fonti: L. Landau, Das Dämpfungsproblem in der Wellenmechanik, 1927 | J. von Neumann, Wahrscheinlichkeitstheoretischer Aufbau der Quantenmechanik, 1927 | J. von Neumann, Thermodynamik quantenmechanischer Gesamtheiten, 1927 | E. Schrödinger, Probability Relations between Separated Systems, 1936 | C. W. Helstrom, Quantum Detection and Estimation Theory, 1976 | L. P. Hughston, R. Jozsa, W. K. Wootters, A Complete Classification of Quantum Ensembles Having a Given Density Matrix, 1993 | B. Schumacher, Quantum Coding, 1995 | N. J. Cerf, C. Adami, Negative Entropy and Information in Quantum Mechanics, 1997 | D. Aharonov, A. Kitaev, N. Nisan, Quantum Circuits with Mixed States, 1998 | E. Knill, R. Laflamme, Power of One Bit of Quantum Information, 1998 | M. Horodecki, J. Oppenheim, A. Winter, Partial Quantum Information, 2005 | A. Duncan, M. Janssen e altri, traduzioni commentate degli articoli di von Neumann del 1927, 2024 | Lay, §§7.1, 7.5 | Wilde, §§4.1–4.3
---
Si confrontino due sorgenti che forniscono all’osservatore un qubit per volta. La prima prepara con uguale probabilità lo stato 0 o lo stato 1, senza conservare traccia della scelta. La seconda prepara una coppia di qubit nello stato di Bell della lezione precedente e ne consegna all’osservatore soltanto il primo. Nel primo caso si ignora quale stato sia stato preparato, nel secondo si conosce esattamente lo stato della coppia. Qualunque misura si esegua sul qubit ricevuto, le due sorgenti danno la stessa distribuzione degli esiti.

Per calcolare queste probabilità si usa la *matrice densità*, introdotta nel 1927 da John von Neumann nello studio delle miscele statistiche e da Lev Landau in quello di un atomo che emette radiazione. L’equivalenza fra preparazioni diverse dipende dall’uguaglianza delle rispettive matrici densità sul sistema accessibile all’osservatore. Lo spettro di questa matrice permette inoltre di definire l’entropia di uno stato quantistico, come fece von Neumann circa vent’anni prima che Claude Shannon introducesse l’entropia nella teoria dell’informazione.

## Matrice densità di una miscela statistica {#incerte}

Si consideri una sorgente che prepari lo stato normalizzato $\ket{\psi_j}$ con probabilità $w_j$. A ogni stato emesso la regola di Born associa una probabilità per ciascun esito di una misura. Quando l’indice della preparazione è ignoto, la probabilità dell’esito associato al proiettore $P$ è la media ponderata

$$\sum_j w_j\,\bra{\psi_j}P\ket{\psi_j} = \text{Tr}(\rho P), \quad \rho = \sum_j w_j\,\ket{\psi_j}\bra{\psi_j},$$

dove $\text{Tr}$ indica la traccia e si è usata l’identità $\bra{\psi}P\ket{\psi} = \text{Tr}(\ket{\psi}\bra{\psi}P)$. La matrice $\rho$, detta **matrice densità**, contiene dunque tutte le informazioni necessarie per calcolare le probabilità di misura.

Poiché i proiettori della (1) sono hermitiani e hanno traccia uno, la loro media ponderata è ancora hermitiana e ha traccia uno. È inoltre positiva semidefinita, perché per ogni vettore unitario il numero $\bra{\phi}\rho\ket{\phi}$ è una probabilità e quindi non può essere negativo.

Viceversa, una matrice hermitiana positiva semidefinita di traccia uno ha autovalori $\lambda_k$ non negativi di somma uno. La sua decomposizione spettrale indica come realizzare una sorgente con la matrice densità assegnata. Basta preparare ciascun vettore di una base ortonormale di autovettori con probabilità pari al rispettivo autovalore.

Uno stato è **puro** se e solo se la sua matrice densità è un proiettore di rango uno, $\rho = \ket{\psi}\bra{\psi}$. In ogni altro caso lo stato è **misto**. Per confrontare una sovrapposizione coerente con una miscela statistica si considerino le matrici

$$\ket{+}\bra{+} = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1}, \quad \frac{\ket{0}\bra{0} + \ket{1}\bra{1}}{2} = \frac{1}{2}\pmatrix{1 & 0 \\ 0 & 1}.$$

Nella base di calcolo entrambe assegnano probabilità 1/2 a ciascun esito, come si legge sulla diagonale. Gli elementi fuori diagonale, detti **coerenze** in quella base, contribuiscono alle probabilità di misura in altre basi. Nella base formata da $\ket{+}$ e $\ket{-}$, per esempio, il primo stato dà con certezza l’esito positivo, mentre per il secondo i due esiti rimangono equiprobabili.

```figura nome=coerenze
Quando le due coerenze reali scendono da 1/2 a 1/4 e infine a zero, la probabilità dell’esito + passa dal 100% al 75% e poi al 50%. Le probabilità nella base di calcolo rimangono entrambe pari a 1/2.
```

## Decomposizioni di uno stato misto e sfera di Bloch {#indistinguibili}

La seconda matrice della (2) è metà dell’identità. Poiché i proiettori sui vettori di qualunque base ortonormale hanno per somma l’identità, si ottiene la stessa matrice mescolando in parti uguali $\ket{+}$ e $\ket{-}$. Se una sorgente sceglie con uguale probabilità fra $\ket{0}$ e $\ket{1}$ e l’altra fra $\ket{+}$ e $\ket{-}$, entrambe producono dunque la stessa $\rho$. Per distinguere le due procedure occorre un’informazione ulteriore, per esempio il registro delle scelte compiute dalla sorgente.

La relazione generale fra le decomposizioni di uno stesso stato risale a Erwin Schrödinger, che la studiò nel 1936. Nella formulazione di Lane Hughston, Richard Jozsa e William Wootters del 1993, due miscele finite di stati $\ket{\psi_j}$ e $\ket{\phi_i}$, con pesi rispettivamente $w_j$ e $q_i$, hanno la stessa matrice densità se e solo se

$$\sqrt{q_i}\,\ket{\phi_i} = \sum_j V_{ij}\,\sqrt{w_j}\,\ket{\psi_j},$$

dove $V$ è unitaria e le due liste sono state portate alla stessa lunghezza aggiungendo, ove occorra, stati di peso nullo. La sufficienza segue sostituendo la (3) nella (1), perché i prodotti scalari fra colonne distinte della matrice unitaria sono nulli.

Per dimostrare la necessità della condizione si costruisca per ciascuna lista una matrice le cui colonne siano i vettori della lista moltiplicati per la radice quadrata del rispettivo peso. Moltiplicando ciascuna matrice per la propria aggiunta si ottiene la stessa matrice densità. Le due famiglie di righe hanno dunque gli stessi prodotti scalari.

Combinazioni lineari di righe omologhe con gli stessi coefficienti hanno perciò la stessa norma. In particolare, ogni relazione di dipendenza fra le righe della prima matrice vale anche fra quelle della seconda. La corrispondenza fra le righe si estende quindi per linearità a un’isometria fra i sottospazi che esse generano. Completando nei due spazi le basi ortonormali corrispondenti si estende l’isometria a una trasformazione unitaria che, scritta per colonne, dà la (3).

Per un qubit le diverse decomposizioni si possono rappresentare nella sfera di Bloch. Sviluppando una matrice hermitiana di traccia uno nella base dell’identità e delle tre matrici di Pauli e applicando la formula (6) della lezione A.8 si ottiene

$$\rho = \frac{1}{2}\left(I + \mathbf{r} \cdot \boldsymbol{\sigma}\right), \quad \lambda = \frac{1 \pm |\mathbf{r}|}{2},$$

da cui segue che la positività equivale alla condizione che il vettore $\mathbf{r}$ abbia norma al più uno. Sulla superficie della sfera uno degli autovalori è nullo e lo stato è puro. All’interno entrambi gli autovalori sono positivi e lo stato è misto.

Per la linearità della (1), il vettore di Bloch di una miscela di due stati è la media ponderata dei loro vettori. Ogni corda che passa per un punto interno individua quindi due stati puri la cui miscela realizza lo stato assegnato. Il peso di ciascun estremo è il rapporto fra la distanza del punto dall’estremo opposto e la lunghezza della corda.

```figura nome=palla
Il vettore azzurro ha lunghezza 1/2. Il diametro che lo contiene individua la miscela dei due autostati con pesi 3/4 e 1/4. La corda perpendicolare al vettore dà due stati equiprobabili e la corda verticale una terza preparazione dello stesso stato.
```

## Traccia parziale e stato di un sottosistema {#parte}

Sia $\ket{\Psi} = \sum_{jk} C_{jk}\ket{jk}$ lo stato puro di un sistema composto, scritto nella base delle coppie della lezione A.9. A un’osservabile $A$ del primo sottosistema corrisponde sul sistema composto il suo prodotto tensoriale con l’identità del secondo. Nel calcolo del valore medio, per l’ortonormalità della seconda base, contribuiscono soltanto i termini con lo stesso secondo indice. La somma su tale indice dà

$$\bra{\Psi}(A \otimes I)\ket{\Psi} = \text{Tr}(\rho_AA), \quad \rho_A = CC^\dagger.$$

La **matrice densità ridotta** $\rho_A$ è hermitiana e positiva semidefinita per la forma del prodotto nella (5). La traccia è uno perché coincide con la somma dei quadrati dei moduli delle ampiezze.

La stessa somma sull’indice del secondo sistema si può eseguire direttamente sulla matrice densità complessiva, anche quando lo stato è misto. Se nella base delle coppie il secondo indice varia più rapidamente del primo, basta sostituire ogni blocco con la sua traccia. L’operazione prende il nome di **traccia parziale** sul secondo sistema.

```figura nome=traccia
Per lo stato con tre ampiezze uguali della (8) della lezione A.9, la traccia del blocco in alto a sinistra vale 2/3 e quella di ciascuno degli altri tre blocchi vale 1/3. I quattro numeri sono gli elementi della matrice densità del primo qubit.
```

La matrice $CC^\dagger$ che si è diagonalizzata nella dimostrazione del teorema di Schmidt è dunque la matrice densità ridotta del primo sottosistema. I suoi autovalori non nulli sono i quadrati $s_k^2$ dei coefficienti di Schmidt. Nella (7) della lezione A.9 gli stessi coefficienti moltiplicano le coppie di vettori delle due basi. Perciò, scambiando i due sottosistemi, si ritrovano gli stessi autovalori non nulli con le stesse molteplicità. Se gli spazi hanno dimensioni diverse, i due spettri differiscono soltanto per il numero degli zeri.

Per uno stato complessivo puro, lo stato ridotto è dunque puro se e solo se nella decomposizione di Schmidt compare un solo termine, ossia se lo stato complessivo è un prodotto. Per la coppia di Bell, che ha due coefficienti di Schmidt uguali, $\rho_A$ è metà dell’identità. Ogni misura proiettiva del primo qubit in una base ortonormale dà quindi due esiti equiprobabili, come per la miscela dell’esempio iniziale.

Per lo stato della figura una misura diretta del primo qubit nella base di calcolo darebbe 0 con probabilità 2/3. Il programma fa precedere la misura da una rotazione che porta gli autovettori di $\rho_A$ sui vettori della base di calcolo. La probabilità di 0 sale così a circa 0,873, il maggiore dei due autovalori.

Per verificare che nessun altro proiettore di rango uno possa dare una probabilità maggiore, si sviluppi il vettore unitario associato all’esito nella base degli autovettori. La probabilità è allora una media degli autovalori con pesi pari ai quadrati dei moduli delle coordinate.

```esempio vista=results
// Il circuito misura il primo qubit nella base degli autovettori del suo stato ridotto.

// Il qubit a è il sottosistema su cui si esegue la misura.
qubit a;
// Il qubit b completa la coppia e rimane inosservato.
qubit b;
// Il bit c registra l’esito della misura.
bit c;
// La rotazione assegna ai valori 0 e 1 di a le probabilità 2/3 e 1/3.
ry(2 * arccos(sqrt(2 / 3))) a;
// Il qubit b ruota di un ottavo di giro attorno all’asse y.
ry(pi / 4) b;
// Se a vale 1, la porta CNOT scambia le due ampiezze di b.
cx a, b;
// La seconda rotazione si somma alla prima nel ramo in cui a vale 0.
ry(pi / 4) b;
// La seconda CNOT completa la preparazione con ampiezze uguali per 00, 01 e 10.
cx a, b;
// La rotazione inversa allinea gli autovettori della matrice ridotta alla base di calcolo.
ry(-arctan(2)) a;
// Le probabilità di ottenere 0 e 1 misurando a coincidono con i due autovalori.
c = measure a;
```
```uscita
0 0.8726779962
1 0.1273220038
```

Se sul secondo sistema si esegue un’operazione locale che conserva la traccia, la matrice $\rho_A$ del primo rimane invariata. Nel caso di una misura, questa conclusione riguarda l’insieme di tutte le prove. Se si selezionano soltanto le prove in cui si è ottenuto un certo esito, lo stato condizionato del primo sistema può differire dallo stato medio, come mostra il secondo problema.

Viceversa, ogni matrice densità si può ottenere per traccia parziale da uno stato puro di un sistema più ampio. Dati gli autovalori e una base ortonormale di autovettori della matrice, si introduce un sistema ausiliario con una base ortonormale indicizzata nello stesso modo e si costruisce lo stato $\ket{\Psi} = \sum_k \sqrt{\lambda_k}\,\ket{u_k}\ket{k}$. La traccia parziale sul sistema ausiliario restituisce la decomposizione spettrale della matrice di partenza. Questa costruzione si chiama *purificazione*.

## Evoluzione unitaria e perdita di coerenza {#evoluzione}

In un sistema isolato ciascuno stato della miscela evolve con lo stesso operatore unitario. Per la (1) la matrice densità si trasforma quindi in $U\rho U^\dagger$. Gli autovalori si conservano e, nel caso di un qubit, il vettore di Bloch ruota senza cambiare lunghezza. In particolare, una successione di porte unitarie applicate al solo qubit conserva la purezza dello stato.

Il vettore di Bloch può invece accorciarsi quando il qubit interagisce con l’ambiente. Si supponga che all’inizio il qubit sia nello stato $\alpha\ket{0} + \beta\ket{1}$ e l’ambiente in uno stato puro indipendente dal qubit. L’interazione lasci invariati i vettori 0 e 1 della base di calcolo e porti in loro corrispondenza l’ambiente rispettivamente negli stati $\ket{e_0}$ e $\ket{e_1}$. Per linearità lo stato complessivo diventa $\alpha\ket{0}\ket{e_0} + \beta\ket{1}\ket{e_1}$. Eseguendo la traccia parziale sull’ambiente si ottiene

$$\rho = \pmatrix{|\alpha|^2 & \alpha\beta^*\braket{e_1}{e_0} \\ \alpha^*\beta\braket{e_0}{e_1} & |\beta|^2}.$$

Nella base di calcolo le probabilità rimangono invariate, mentre il modulo delle coerenze viene moltiplicato per il modulo del prodotto scalare fra i due stati dell’ambiente. Se questi sono ortogonali, le coerenze si annullano. Se differiscono soltanto per una fase, il modulo delle coerenze rimane invariato.

Per interazioni successive con sistemi indipendenti preparati ogni volta nello stesso stato, i fattori si moltiplicano. A parità di interazione, se il loro modulo è minore di uno e diverso da zero, il decadimento è esponenziale. Con un fattore pari a 0,99, dopo mille interazioni rimangono circa 43 milionesimi della coerenza iniziale. Nel modello qui descritto la fase relativa rimane nello stato complessivo e può influire sulle misure congiunte. Il modulo 1 esamina questo processo di **decoerenza** in un interferometro.

## Entropia di von Neumann e informazione condizionata {#entropia}

Gli autovalori della matrice densità formano una distribuzione di probabilità indipendente dalla scelta della base. L’entropia di Shannon di questa distribuzione, espressa in bit, è l’**entropia di von Neumann**

$$S(\rho) = -\sum_k \lambda_k\log_2\lambda_k = -\text{Tr}(\rho\log_2\rho).$$

Agli autovalori nulli si assegna per continuità un contributo nullo. L’entropia si annulla per gli stati puri e, per un qubit, raggiunge il massimo di un bit quando i due autovalori sono uguali.

Von Neumann giunse a questa grandezza per via termodinamica. Nel 1995 Benjamin Schumacher, nell’articolo in cui introdusse il termine *qubit*, stabilì quale limite imponesse l’entropia alla compressione dei messaggi di una sorgente quantistica senza memoria. Un blocco di $N$ segnali puri indipendenti, emessi con la stessa distribuzione e con stato medio $\rho$, si può codificare in circa $NS(\rho)$ qubit.

Il significato di questa stima si precisa fissando il numero di qubit per segnale. Se il tasso scelto supera l’entropia, al crescere della lunghezza del blocco si può far tendere a uno la fedeltà della ricostruzione. Se il tasso è strettamente inferiore all’entropia, la fedeltà non può tendere a uno.

Se lo stato complessivo di due sistemi è puro, le rispettive matrici ridotte hanno la stessa entropia perché coincidono i loro autovalori non nulli. L’entropia dello stato ridotto fornisce in questo caso una misura dell’**entanglement** fra le due parti. Per lo stato con tre ampiezze uguali si ottengono circa 0,550 bit e per la coppia di Bell un bit. In entrambi i casi l’entropia della coppia è nulla.

Sottraendo dall’entropia della coppia quella di una delle due parti si ottiene l’entropia condizionata dell’altra. Per due variabili casuali classiche questa differenza è sempre non negativa, mentre negli esempi precedenti vale rispettivamente $-0{,}550$ e $-1$ bit. Nicolas Cerf e Christoph Adami studiarono nel 1997 le conseguenze di questo segno.

Nel 2005 Michał Horodecki, Jonathan Oppenheim e Andreas Winter ne diedero un’interpretazione operativa. Si consideri il trasferimento di una parte dello stato a chi possiede già l’altra, preservando le correlazioni con un eventuale sistema esterno. Nel limite di molte copie indipendenti, se la comunicazione classica è gratuita, l’entropia condizionata esprime il costo netto di entanglement per copia, in unità di coppie di Bell. Se il valore è positivo, esso indica quante coppie si consumano in media. Se è negativo, il suo valore assoluto indica quante se ne ricavano.

Nell’esperimento si fissi la probabilità di 00 a 0,75 e si ruoti la direzione di misura del secondo qubit. Variano i due stati condizionati del primo e i loro pesi, mentre il vettore di Bloch medio conserva lunghezza 1/2. Portando poi la probabilità di 00 a 0,5 e a 1 si confrontino le entropie del primo qubit con quella della coppia iniziale.

```esperimento nome=miscela
```

## Distribuzioni classiche e trasformazioni delle matrici densità {#classico}

Quando gli stati sono diagonali in una stessa base, le loro diagonali definiscono distribuzioni di probabilità su un unico insieme di esiti. Una trasformazione fisica che conservi la traccia e mandi ogni matrice diagonale in una matrice diagonale agisce su tali distribuzioni mediante una matrice stocastica. La tabella confronta le operazioni classiche con le loro estensioni a stati quantistici arbitrari.

| Descrizione probabilistica classica | Descrizione mediante matrici densità |
|---|---|
| Probabilità non negative di somma uno | Autovalori non negativi e traccia uno |
| Somma sugli esiti di un sottosistema | Traccia parziale su quel sottosistema |
| Azione di una matrice stocastica | Trasformazione $\rho \mapsto \sum_k M_k\rho M_k^\dagger$ |
| Entropia di Shannon | Entropia di von Neumann |
| Entropia condizionata non negativa | Entropia condizionata anche negativa |

Per le misure generali della lezione M.9, la trasformazione della terza riga si ottiene sommando i contributi di tutti gli esiti. Quando gli operatori soddisfano la relazione di completezza usata nel secondo problema, la trasformazione conserva la traccia. La stessa forma descrive anche l’effetto del rumore.

Nel 1998 Dorit Aharonov, Alexei Kitaev e Noam Nisan dimostrarono l’equivalenza, a meno di un costo polinomiale, fra i circuiti con stati misti e operazioni locali di questa forma e quelli unitari con misura finale. Per riprodurre le probabilità di uscita si introducono qubit ausiliari in uno stato puro fissato e si omette di misurarli al termine del calcolo.

Nello stesso anno Emanuel Knill e Raymond Laflamme studiarono un modello in cui soltanto un qubit è inizialmente puro e il resto del registro è nello stato massimamente misto. In alcuni problemi con accesso a un oracolo questa restrizione comporta una perdita di potenza di calcolo. Il modello permette tuttavia di stimare la traccia di una matrice unitaria di ordine $2^n$, divisa per $2^n$, quando la trasformazione è assegnata mediante un circuito efficiente. Per una precisione additiva fissata il numero delle ripetizioni richieste è indipendente dalla dimensione della matrice. Per circuiti arbitrari non si conosce un algoritmo classico efficiente che offra la stessa garanzia. La relazione fra purezza dello stato iniziale e possibilità di ottenere un vantaggio quantistico si ripresenta nella lezione M.10, a proposito degli esperimenti con gli spin nucleari.

## Problema: Peso massimo di uno stato puro in una miscela {#due_preparazioni}

Una sorgente emette $\ket{0}$ con probabilità 3/4 e $\ket{1}$ con probabilità 1/4. Si trovi una preparazione con due stati equiprobabili che dia la stessa matrice densità. Si stabilisca inoltre se in una decomposizione di questa matrice lo stato $\ket{0}$ possa avere peso superiore a 3/4.

```svolgimento
La matrice densità assegnata è diagonale con elementi 3/4 e 1/4. Per riprodurli con due stati equiprobabili si scelgano le stesse probabilità nella base di calcolo e fasi relative che differiscano di mezzo giro. Con la scelta $\ket{\phi_\pm} = \sqrt{3/4}\,\ket{0} \pm \sqrt{1/4}\,\ket{1}$ si ha

$$\frac{1}{2}\left(\ket{\phi_+}\bra{\phi_+} + \ket{\phi_-}\bra{\phi_-}\right) = \pmatrix{3/4 & 0 \\ 0 & 1/4},$$

poiché le coerenze dei due proiettori sono opposte e si annullano nella media. La trasformazione delle preparazioni è quella della (3) con $V$ uguale alla matrice della porta H.

Nella sfera di Bloch la miscela è rappresentata dal punto dell’asse verticale di quota $3/4 - 1/4 = 1/2$. I due stati puri appena trovati sono gli estremi di una corda orizzontale che ha il centro in quel punto. Ruotando la corda attorno all’asse verticale si ottengono infinite altre preparazioni con pesi uguali.

Per determinare il peso massimo dello stato 0 si scriva $\rho = q\ket{0}\bra{0} + (1 - q)\rho'$, dove $\rho'$ descrive la miscela dei rimanenti. L’elemento diagonale $\bra{0}\rho\ket{0} = 3/4$ è la somma di $q$ e di un contributo non negativo, per cui $q \leq 3/4$. L’uguaglianza richiede $\rho' = \ket{1}\bra{1}$ e si realizza con la sorgente iniziale.

Per un vettore unitario arbitrario $\ket{\phi}$ si sottragga dalla matrice densità il proiettore corrispondente moltiplicato per il peso cercato. Il resto deve essere positivo semidefinito. Poiché in questo esempio la matrice densità è invertibile, si può moltiplicare il resto da entrambi i lati per l’inversa della sua radice quadrata senza alterare la condizione di positività. Si ottiene l’identità meno un operatore di rango uno il cui unico autovalore non nullo è il peso moltiplicato per la norma al quadrato del vettore trasformato. Imponendo che tale autovalore non superi uno si ricava il peso massimo $1/\bra{\phi}\rho^{-1}\ket{\phi}$. Per $\ket{+}$ si ottiene $3/8$, mentre per $\ket{1}$ si raggiunge il valore minimo di 1/4.
```

## Problema: Invarianza dello stato ridotto per operazioni locali {#messaggio}

Si dimostri che un’operazione sul secondo sottosistema che conservi la traccia lascia invariato lo stato ridotto del primo. Per la coppia $(\ket{00} + \ket{11})/\sqrt{2}$ si confrontino gli stati del primo qubit condizionati agli esiti di due diverse misure del secondo e le medie sugli esiti.

```svolgimento
Gli operatori che descrivono l’operazione locale sul sistema composto hanno la forma $I \otimes M_k$ e soddisfano la relazione di completezza $\sum_k M_k^\dagger M_k = I$. Sommando su tutti gli esiti si ottiene $\rho' = \sum_k (I \otimes M_k)\,\rho\,(I \otimes M_k^\dagger)$. Per ogni osservabile $A$ del primo sottosistema, la proprietà ciclica della traccia dà

$$\text{Tr}\left(\rho'(A \otimes I)\right) = \text{Tr}\left(\rho\,\sum_k (I \otimes M_k^\dagger)(A \otimes I)(I \otimes M_k)\right) = \text{Tr}\left(\rho\,(A \otimes I)\right).$$

Nella seconda uguaglianza si è usata la commutatività degli operatori che agiscono su parti distinte per raccogliere i prodotti $M_k^\dagger M_k$, la cui somma è l’identità. Poiché sono invariati i valori medi di tutte le osservabili del primo sottosistema, anche la sua matrice densità $\rho_A$ è invariata.

Se si misura il secondo qubit nella base di calcolo, i due stati condizionati del primo sono $\ket{0}$ e $\ket{1}$, ciascuno con probabilità 1/2. Se invece si misura nella base di $\ket{+}$ e $\ket{-}$, gli stati condizionati coincidono con questi due vettori, ancora con probabilità uguali, perché lo stato della coppia si scrive anche $(\ket{++} + \ket{--})/\sqrt{2}$. In entrambi i casi la media dei due proiettori è metà dell’identità.

Chi ha accesso soltanto al primo qubit non può dunque risalire alla base scelta per la misura del secondo. Le correlazioni si possono verificare confrontando gli esiti attraverso un canale di comunicazione. Nei protocolli del modulo 7 il teletrasporto richiede l’invio di bit classici e la codifica superdensa quello di un qubit.
```

## Problema: Misura ottima per distinguere due stati di un qubit {#meno_errori}

Una sorgente prepara con uguale probabilità uno dei due stati $\rho_0$ e $\rho_1$. Si determini la massima probabilità di identificare lo stato mediante una sola misura e la si esprima in funzione della distanza fra i due vettori di Bloch. Si applichi il risultato agli stati $\ket{0}$ e $\ket{+}$ e a due stati di spin nucleare con polarizzazioni opposte di modulo $10^{-5}$.

```svolgimento
Ai due esiti della misura corrispondono due operatori positivi semidefiniti $E_0$ ed $E_1 = I - E_0$. Se a ciascun esito si associa lo stato con lo stesso indice, la probabilità di identificazione corretta è

$$p = \frac{1}{2}\,\text{Tr}(\rho_0E_0) + \frac{1}{2}\,\text{Tr}(\rho_1E_1) = \frac{1}{2} + \frac{1}{2}\,\text{Tr}\left((\rho_0 - \rho_1)E_0\right).$$

Nella base degli autovettori della differenza, gli elementi diagonali di $E_0$ sono compresi fra zero e uno. Nella traccia ciascuno moltiplica il corrispondente autovalore di $\rho_0 - \rho_1$. Per massimizzare la somma conviene quindi assegnare il valore uno agli elementi che moltiplicano autovalori positivi e zero agli altri. Questa scelta è realizzabile prendendo come primo operatore il proiettore sull’autospazio positivo della differenza. Per la (4) si ha $\rho_0 - \rho_1 = \frac{1}{2}(\mathbf{r}_0 - \mathbf{r}_1) \cdot \boldsymbol{\sigma}$, con autovalori $\pm\frac{1}{2}|\mathbf{r}_0 - \mathbf{r}_1|$. Sostituendo nella probabilità di successo si ottiene

$$p = \frac{1}{2}\left(1 + \frac{|\mathbf{r}_0 - \mathbf{r}_1|}{2}\right).$$

Questa espressione è il caso a un qubit del limite di Helstrom. Se i due vettori di Bloch sono distinti, la misura ottima ha l’asse parallelo alla loro differenza.

Per $\ket{0}$ e $\ket{+}$ i due vettori di Bloch sono perpendicolari, quindi la loro distanza vale $\sqrt{2}$ e si ottiene, arrotondando, $p = 0{,}854$. L’angolo fra i vettori di stato nello spazio di Hilbert è invece di 45°, come nella formulazione del problema della lezione M.9. Quando le matrici densità coincidono, la distanza si annulla e la probabilità massima di successo scende a 1/2.

Per i due stati nucleari con $|\mathbf{r}| = 10^{-5}$ i vettori distano $2 \cdot 10^{-5}$ e la probabilità massima è $p = 0{,}500005$. Per un campione di nuclei indipendenti preparati nello stesso stato, il valore medio della somma delle componenti di spin lungo l’asse di polarizzazione cresce in proporzione al numero dei nuclei, mentre la deviazione standard cresce con la sua radice quadrata. Con $10^{18}$ nuclei il modulo del valore medio supera quindi la deviazione standard di circa diecimila volte.
```
