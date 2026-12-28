---
titolo: Matrici densità
obiettivo: Descrivere miscele statistiche e sottosistemi mediante la matrice densità e calcolarne la purezza e l’entropia.
simbolo: ambiente
fonti: L. Landau, Das Dämpfungsproblem in der Wellenmechanik, 1927 | J. von Neumann, Wahrscheinlichkeitstheoretischer Aufbau der Quantenmechanik, 1927 | J. von Neumann, Thermodynamik quantenmechanischer Gesamtheiten, 1927 | E. Schrödinger, Probability Relations between Separated Systems, 1936 | C. W. Helstrom, Quantum Detection and Estimation Theory, 1976 | L. P. Hughston, R. Jozsa, W. K. Wootters, A Complete Classification of Quantum Ensembles Having a Given Density Matrix, 1993 | B. Schumacher, Quantum Coding, 1995 | N. J. Cerf, C. Adami, Negative Entropy and Information in Quantum Mechanics, 1997 | D. Aharonov, A. Kitaev, N. Nisan, Quantum Circuits with Mixed States, 1998 | E. Knill, R. Laflamme, Power of One Bit of Quantum Information, 1998 | M. Horodecki, J. Oppenheim, A. Winter, Partial Quantum Information, 2005 | A. Duncan, M. Janssen e altri, traduzioni commentate degli articoli di von Neumann del 1927, 2024 | Lay, §§7.1, 7.5 | Wilde, §§4.1–4.3
---
Un apparato può preparare stati puri diversi con probabilità note, senza che sia possibile identificare lo stato prodotto in ciascuna prova. Una descrizione statistica si rende necessaria anche quando si osserva soltanto una parte di un sistema in uno stato puro entangled, del quale si conosce esattamente il vettore di stato. Le due situazioni ammettono la medesima rappresentazione matematica, introdotta nel 1927 da John von Neumann per le miscele e da Lev Landau nello studio di un atomo che emette radiazione.

La lezione dimostra che le due situazioni sono descritte dalla stessa matrice, e che nessuna misura eseguita sul sistema le distingue. Ne derivano la nozione di entropia per gli stati quantistici, che von Neumann definì circa vent’anni prima di quella di Claude Shannon, e gli strumenti con i quali il modulo 1 descriverà la decoerenza.

## Miscele statistiche di stati puri {#incerte}

Un apparecchio fornisca lo stato $\ket{\psi_j}$ con probabilità $w_j$. La probabilità che una misura dia il risultato associato al proiettore $P$ è la media

$$\sum_j w_j\,\bra{\psi_j}P\ket{\psi_j} = \text{Tr}(\rho P), \quad \rho = \sum_j w_j\,\ket{\psi_j}\bra{\psi_j},$$

dove $\text{Tr}$ indica la traccia, e si è usata l’uguaglianza $\bra{\psi}P\ket{\psi} = \text{Tr}(\ket{\psi}\bra{\psi}P)$. Tutte le previsioni dipendono dalla sola matrice $\rho$, detta **matrice densità**. Essa è hermitiana, ha traccia 1, e il numero $\bra{\phi}\rho\ket{\phi}$, che è una probabilità, non è mai negativo. Viceversa, una matrice con queste tre proprietà ha per il teorema spettrale autovalori $\lambda_k$ non negativi e di somma 1, e descrive l’apparecchio che produce i suoi autovettori con quelle frequenze.

Se lo stato è uno solo, $\rho = \ket{\psi}\bra{\psi}$ è un proiettore e si dice **puro**; negli altri casi è **misto**. La differenza si riconosce confrontando una sovrapposizione e una miscela con le stesse probabilità:

$$\ket{+}\bra{+} = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1}, \quad \frac{\ket{0}\bra{0} + \ket{1}\bra{1}}{2} = \frac{1}{2}\pmatrix{1 & 0 \\ 0 & 1}.$$

La diagonale contiene le probabilità di lettura, che sono uguali. Gli elementi fuori dalla diagonale, chiamati **coerenze**, stabiliscono il risultato delle altre misure: nella base di $\ket{+}$ e $\ket{-}$ la prima matrice dà un risultato certo, la seconda è ancora del tutto casuale.

```figura nome=coerenze
Nel passaggio dalla sovrapposizione alla miscela si annullano le coerenze fuori diagonale, mentre le probabilità sulla diagonale restano invariate.
```

## Preparazioni con la stessa matrice densità {#indistinguibili}

La seconda delle (2) è un multiplo dell’identità, e si ottiene ugualmente mescolando in parti uguali $\ket{+}$ e $\ket{-}$. Chi riceva i qubit prodotti da due apparecchi, uno che emette a caso $\ket{0}$ e $\ket{1}$ e uno che emette a caso $\ket{+}$ e $\ket{-}$, non può distinguerli con alcuna misura, poiché ogni previsione dipende soltanto da $\rho$. Affermare che il sistema si trovi in realtà in uno degli stati della miscela equivale dunque ad aggiungere un’informazione sulla preparazione che nel sistema è assente.

Schrödinger dimostrò nel 1936 un enunciato generale, ritrovato più volte e noto soprattutto dal lavoro del 1993 di Lane Hughston, Richard Jozsa e William Wootters. Due miscele, con stati $\ket{\psi_j}$ e $\ket{\phi_i}$ e pesi $w_j$ e $q_i$, hanno la stessa matrice densità se e soltanto se

$$\sqrt{q_i}\,\ket{\phi_i} = \sum_j V_{ij}\,\sqrt{w_j}\,\ket{\psi_j},$$

dove $V$ è una matrice unitaria, e alla miscela con meno elementi se ne aggiungono di nulli. Che la condizione sia sufficiente si verifica sostituendo; la necessità si ottiene confrontando ciascuna miscela con quella degli autovettori.

Per un qubit il fatto ha una rappresentazione geometrica. Ogni matrice hermitiana con traccia 1 si scrive

$$\rho = \frac{1}{2}\left(I + \mathbf{r} \cdot \boldsymbol{\sigma}\right), \quad \lambda = \frac{1 \pm |\mathbf{r}|}{2},$$

e gli autovalori sono non negativi quando $\mathbf{r}$ ha lunghezza al più 1. Gli stati puri occupano la superficie della sfera, quelli misti l’interno, e mescolare due stati significa prendere un punto del segmento che li unisce. Per ogni punto interno passano infinite corde, e ciascuna è una preparazione diversa dello stesso stato.

```figura nome=palla
Le tre corde della sfera individuano altrettante decomposizioni della matrice densità rappresentata dal vettore blu nel loro punto d’incontro.
```

## La matrice densità ridotta {#parte}

Si consideri un sistema composto nello stato $\ket{\Psi} = \sum_{jk} C_{jk}\ket{jk}$, e si misuri una grandezza $A$ del solo primo sistema. Il valore medio è

$$\bra{\Psi}(A \otimes I)\ket{\Psi} = \text{Tr}(\rho_AA), \quad \rho_A = CC^\dagger.$$

La matrice $\rho_A$ ha le tre proprietà enunciate sopra, e si chiama matrice densità **ridotta**. Si ottiene dalla matrice complessiva dividendola in blocchi e sostituendo ogni blocco con la sua traccia, operazione detta **traccia parziale**.

```figura nome=traccia
Dalla matrice densità dello stato a due qubit con tre ampiezze uguali, a sinistra, si ricava per traccia parziale la matrice ridotta del primo qubit, a destra.
```

La dimostrazione del teorema di Schmidt, nella lezione precedente, era fondata proprio su $CC^\dagger$. I suoi autovalori sono i quadrati $s_k^2$, e lo stesso vale per il secondo sistema. Due parti di uno stato puro hanno dunque gli stessi autovalori, e la parte è pura soltanto se lo stato è un prodotto. Nel caso opposto, quello di una coppia con due coefficienti uguali, $\rho_A$ è metà dell’identità: ogni misura su un solo qubit ha esito casuale, benché lo stato della coppia sia noto perfettamente.

Il programma verifica gli autovalori per lo stato con tre ampiezze uguali. Letto nella base di partenza il primo qubit dà 0 con probabilità 2/3; nella base degli autovettori di $\rho_A$ la probabilità sale a 0,873, il valore più alto che una misura su quel solo qubit possa raggiungere.

```esempio vista=results
// Legge una parte di un sistema composto nella base in cui la sua matrice densità è diagonale.

// La parte che verrà letta.
qubit a;
// La parte che verrà ignorata.
qubit b;
// Il risultato della lettura.
bit c;
// Assegna alla prima parte le probabilità 2/3 e 1/3.
ry(2 * arccos(sqrt(2 / 3))) a;
// Comincia una rotazione della seconda, che dipenderà dal valore della prima.
ry(pi / 4) b;
// La prima porta condizionata inverte la seconda metà della rotazione quando la prima parte vale 1.
cx a, b;
// Completa la rotazione.
ry(pi / 4) b;
// Riporta a 0 la seconda parte quando la prima vale 1: le ampiezze di 00, 01 e 10 sono uguali.
cx a, b;
// Porta nella base di lettura gli autovettori della matrice densità ridotta.
ry(-arctan(2)) a;
// Legge la prima parte.
c = measure a;
```
```uscita
0 0.8726779962
1 0.1273220038
```

Ne segue un risultato sui sistemi distanti. Qualunque operazione si esegua sul secondo sistema, comprese le misure, $\rho_A$ resta la stessa, come dimostra il secondo esercizio, sicché chi possiede il primo non può accorgersi di ciò che accade al secondo, e l’entanglement non trasmette messaggi.

Si può anche procedere in senso opposto, poiché ogni matrice densità è la riduzione di uno stato puro di un sistema più grande: basta prendere $\ket{\Psi} = \sum_k \sqrt{\lambda_k}\,\ket{u_k}\ket{k}$, con i suoi autovalori e autovettori. Le due origini dello stato misto, l’ignoranza e l’appartenenza a un intero, sono perciò intercambiabili nella descrizione.

## Evoluzione e coerenze {#evoluzione}

In un sistema isolato ogni stato della miscela evolve con lo stesso operatore, e la matrice densità diventa $U\rho U^\dagger$. Gli autovalori restano invariati: sulla sfera la freccia ruota conservando la propria lunghezza, e nessuna porta può trasformare uno stato misto in uno puro.

La lunghezza cambia quando il sistema interagisce con ciò che lo circonda. Un qubit nello stato $\alpha\ket{0} + \beta\ket{1}$ incontri un secondo sistema, che passa nello stato $\ket{e_0}$ oppure $\ket{e_1}$ secondo la cifra e che in seguito nessuno osserva. Lo stato complessivo è $\alpha\ket{0}\ket{e_0} + \beta\ket{1}\ket{e_1}$, e la traccia parziale dà

$$\rho = \pmatrix{|\alpha|^2 & \alpha\beta^*\braket{e_1}{e_0} \\ \alpha^*\beta\braket{e_0}{e_1} & |\beta|^2}.$$

Le probabilità sono quelle di prima, le coerenze sono moltiplicate per un fattore di modulo al più 1. Se gli incontri si susseguono con sistemi sempre nuovi i fattori si moltiplicano, e le coerenze decrescono esponenzialmente: con un fattore 0,99, dopo mille incontri ne rimangono quattro centomillesimi. Questo meccanismo, detto decoerenza, sarà esaminato nel modulo 1 in un interferometro. La sovrapposizione si conserva nelle correlazioni fra il qubit e tutti i sistemi incontrati, e per recuperarla occorrerebbe agire su ciascuno di essi.

## L’entropia di von Neumann {#entropia}

La quantità di incertezza si misura con l’entropia della distribuzione degli autovalori,

$$S(\rho) = -\sum_k \lambda_k\log_2\lambda_k = -\text{Tr}(\rho\log_2\rho).$$

È zero per gli stati puri, e per un qubit raggiunge al più 1 bit. Von Neumann la ricavò da un argomento termodinamico, mentre il significato per la comunicazione fu trovato nel 1995 da Benjamin Schumacher, in un articolo che introduceva anche la parola qubit: una lunga successione di $N$ segnali, prodotti secondo $\rho$, si può registrare fedelmente in circa $NS(\rho)$ qubit, e in un numero minore è impossibile.

Applicata alla matrice ridotta, l’entropia misura l’entanglement di uno stato puro. Per lo stato con tre ampiezze uguali è 0,550 bit, per la coppia con coefficienti uguali 1 bit, mentre l’entropia dell’insieme è in entrambi i casi zero. La differenza fra l’entropia di un sistema composto e quella di una sua parte è nella teoria di Shannon l’incertezza rimanente sull’altra, e non può essere negativa, laddove in questi esempi vale $-0{,}550$ e $-1$. Nicolas Cerf e Christoph Adami richiamarono l’attenzione su questo segno nel 1997, e nel 2005 Michał Horodecki, Jonathan Oppenheim e Andreas Winter ne diedero l’interpretazione: quando è positiva indica quanti qubit si devono inviare per completare l’informazione di chi possiede già una parte, quando è negativa quanti se ne potranno trasmettere in seguito grazie all’entanglement rimasto.

```esperimento nome=miscela
```

## Distribuzioni classiche e matrici densità diagonali {#classico}

Quando tutte le matrici densità considerate sono diagonali nella stessa base, i loro elementi diagonali definiscono distribuzioni di probabilità su un insieme comune di esiti. In queste condizioni le principali operazioni sugli stati ammettono una descrizione probabilistica classica.

| Distribuzioni | Matrici densità |
|---|---|
| probabilità non negative, di somma 1 | autovalori non negativi, traccia uguale a 1 |
| distribuzione marginale | traccia parziale |
| matrice stocastica | $\rho \mapsto \sum_k M_k\rho M_k^\dagger$ |
| entropia di Shannon | entropia di von Neumann |
| la parte è incerta al più quanto l’intero | la parte può essere più incerta dell’intero |

La trasformazione della terza riga è quella delle misure generali della lezione 9 di Meccanica, sommata sui risultati, e descrive anche i disturbi. Si può costruire l’intera teoria del calcolo quantistico con questi oggetti, e Dorit Aharonov, Alexei Kitaev e Noam Nisan dimostrarono nel 1998 che i circuiti così generalizzati hanno la stessa potenza di quelli unitari: gli stati misti e le operazioni irreversibili si riproducono aggiungendo qubit che poi si ignorano.

Il risultato vale per qubit iniziali in uno stato noto. Emanuel Knill e Raymond Laflamme studiarono nello stesso anno una macchina con un solo qubit in uno stato noto e tutti gli altri nello stato completamente misto, che da soli non contengono informazione. In presenza di oracoli essa è meno potente di un calcolatore quantistico ordinario, e tuttavia stima la traccia di una matrice unitaria di ordine $2^n$, divisa per $2^n$, un compito per il quale non si conoscono metodi classici efficienti. Il risultato risponde in parte alla questione, esposta alla fine della lezione 10 di Meccanica, di quale risorsa sia responsabile del vantaggio quantistico: uno stato quasi del tutto disordinato può ancora servire al calcolo, per quanto l’entanglement presente sia molto ridotto.

## Problema: Due preparazioni di uno stesso stato {#due_preparazioni}

Un apparecchio produce $\ket{0}$ con probabilità 3/4 e $\ket{1}$ con probabilità 1/4. Se ne costruisca un altro, indistinguibile, che emetta due stati con la stessa frequenza. Si dica se ne esista uno che emetta $\ket{0}$ con probabilità superiore a 3/4.

```svolgimento
La matrice densità è diagonale, con elementi 3/4 e 1/4. Si provi con gli stati $\ket{\phi_\pm} = \sqrt{3/4}\,\ket{0} \pm \sqrt{1/4}\,\ket{1}$. La media dei due proiettori è

$$\frac{1}{2}\left(\ket{\phi_+}\bra{\phi_+} + \ket{\phi_-}\bra{\phi_-}\right) = \pmatrix{3/4 & 0 \\ 0 & 1/4},$$

perché i termini fuori dalla diagonale hanno segno opposto. È la (3) della lezione con $V$ uguale alla matrice della porta H.

Sulla sfera lo stato è il punto dell’asse verticale ad altezza $3/4 - 1/4 = 1/2$. I due nuovi stati si trovano alla stessa altezza, da parti opposte, e il punto è a metà della corda orizzontale che li unisce. Le corde per quel punto sono infinite, e tutte forniscono una preparazione.

Per la seconda domanda si scriva $\rho = q\ket{0}\bra{0} + (1 - q)\rho'$, dove $\rho'$ riunisce gli altri stati emessi. L’elemento $\bra{0}\rho\ket{0} = 3/4$ deve essere uguale a $q$ più una quantità non negativa, e quindi $q \leq 3/4$. Il valore massimo si raggiunge soltanto se $\rho' = \ket{1}\bra{1}$, cioè con l’apparecchio di partenza. Per ogni altro stato $\ket{\phi}$ il peso massimo è $1/\bra{\phi}\rho^{-1}\ket{\phi}$, che per $\ket{+}$ vale $3/8$ e per $\ket{1}$ il minimo possibile, 1/4.
```

## Problema: Impossibilità di trasmettere informazione con operazioni locali {#messaggio}

Due persone possiedono ciascuna una parte di un sistema composto. Si dimostri che nessuna operazione eseguita dalla seconda modifica la matrice densità della prima. Si esamini il caso in cui la seconda misuri il proprio qubit di una coppia $(\ket{00} + \ket{11})/\sqrt{2}$ in una base oppure in un’altra.

```svolgimento
Un’operazione della seconda persona è descritta da operatori $I \otimes M_k$, con $\sum_k M_k^\dagger M_k = I$. Se gli esiti non vengono comunicati la matrice complessiva diventa $\rho' = \sum_k (I \otimes M_k)\,\rho\,(I \otimes M_k^\dagger)$. Per ogni grandezza $A$ della prima, spostando un fattore dentro la traccia,

$$\text{Tr}\left(\rho'(A \otimes I)\right) = \text{Tr}\left(\rho\,\sum_k (I \otimes M_k^\dagger)(A \otimes I)(I \otimes M_k)\right) = \text{Tr}\left(\rho\,(A \otimes I)\right).$$

Nel secondo passaggio si è usato il fatto che operatori su parti distinte commutano, così che i fattori $M_k^\dagger M_k$ si riuniscono e danno l’identità. I valori medi di tutte le grandezze della prima persona sono invariati, e con essi $\rho_A$.

Nel caso della coppia, se la seconda misura nella base ordinaria la prima si trova con $\ket{0}$ o con $\ket{1}$, ciascuno con probabilità 1/2. Se misura nella base di $\ket{+}$ e $\ket{-}$, la prima si trova con uno di questi due stati, perché la coppia si scrive ugualmente $(\ket{++} + \ket{--})/\sqrt{2}$. Le due miscele sono diverse e hanno la stessa matrice densità, metà dell’identità: la scelta della seconda persona determina quale delle preparazioni possibili si realizzi, e la prima non può rilevarlo.

La correlazione si manifesta quando le due persone confrontano i risultati, e per farlo devono comunicare con mezzi ordinari. Ogni protocollo del modulo 7 che impieghi l’entanglement, dalla codifica superdensa al teletrasporto, richiede l’invio di qualcosa che non superi la velocità della luce.
```

## Problema: Discriminazione di due stati con errore minimo {#meno_errori}

Un qubit è stato preparato, con uguale probabilità, nello stato $\rho_0$ o nello stato $\rho_1$. Si trovi la massima probabilità di indovinare quale con una sola misura, e la si esprima mediante la distanza fra i due punti nella sfera. Si applichi il risultato a $\ket{0}$ e $\ket{+}$, e a due spin orientati in versi opposti con la polarizzazione di $10^{-5}$ tipica dei nuclei a temperatura ambiente.

```svolgimento
La misura è descritta da due operatori non negativi $E_0$ ed $E_1 = I - E_0$. La probabilità di rispondere correttamente è

$$p = \frac{1}{2}\,\text{Tr}(\rho_0E_0) + \frac{1}{2}\,\text{Tr}(\rho_1E_1) = \frac{1}{2} + \frac{1}{2}\,\text{Tr}\left((\rho_0 - \rho_1)E_0\right).$$

La traccia è massima quando $E_0$ è il proiettore sugli autovettori di $\rho_0 - \rho_1$ con autovalore positivo, e vale allora la somma di quegli autovalori. Per un qubit la (4) della lezione dà $\rho_0 - \rho_1 = \frac{1}{2}(\mathbf{r}_0 - \mathbf{r}_1) \cdot \boldsymbol{\sigma}$, i cui autovalori sono $\pm\frac{1}{2}|\mathbf{r}_0 - \mathbf{r}_1|$. Quindi

$$p = \frac{1}{2}\left(1 + \frac{|\mathbf{r}_0 - \mathbf{r}_1|}{2}\right).$$

Il risultato generale è di Carl Helstrom. La misura migliore si esegue lungo la direzione che unisce i due punti.

Per $\ket{0}$ e $\ket{+}$ i vettori sono perpendicolari, la distanza è $\sqrt{2}$ e $p = 0{,}854$: lo stesso valore comparirà nella lezione 9 di Meccanica, espresso mediante l’angolo fra i due vettori di stato, che è di 45 gradi. Per due stati con la stessa matrice densità la distanza è zero, e la probabilità di riconoscerli non supera quella di una risposta data a caso.

Per i nuclei $|\mathbf{r}| = 10^{-5}$, i punti distano $2 \cdot 10^{-5}$ e $p = 0{,}500005$. Un singolo nucleo non dà quasi informazione. Un campione ne contiene però un numero enorme, e lo scarto della somma da quella di un sistema disordinato cresce come il loro numero, mentre le fluttuazioni crescono come la radice: con $10^{18}$ nuclei il primo supera le seconde di diecimila volte, e il segnale si osserva facilmente.
```
