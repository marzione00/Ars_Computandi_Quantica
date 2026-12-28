---
titolo: I reticoli
obiettivo: Descrivere i problemi geometrici su cui si fonda la crittografia dei nuovi standard e lo stato delle conoscenze sulla loro difficoltà.
simbolo: reticolo
fonti: H. Minkowski, Geometrie der Zahlen, 1896 | A. K. Lenstra, H. W. Lenstra, L. Lovász, Factoring Polynomials with Rational Coefficients, 1982 | M. Ajtai, Generating Hard Instances of Lattice Problems, 1996 | D. Micciancio, O. Regev, Lattice-Based Cryptography, 2009 | Anthropic, Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices, 2026 | Cryptography Incident Review Group, valutazione del 30 novembre 2026
---
I reticoli entrarono nella matematica come strumento della teoria dei numeri. Lagrange e Gauss li impiegarono nello studio delle forme quadratiche, e alla fine dell’Ottocento Hermann Minkowski ne fece l’oggetto di una disciplina autonoma, la geometria dei numeri. In crittografia il loro primo impiego fu offensivo: nel 1982 Arjen Lenstra, Hendrik Lenstra e László Lovász pubblicarono un algoritmo efficiente per trovare basi abbastanza corte, e per oltre un decennio i reticoli servirono a violare cifrari. Nel 1996 Miklós Ajtai dimostrò che la parte del problema che l’algoritmo lascia irrisolta può costituire, al contrario, il fondamento di costruzioni sicure.

## Definizioni {#definizioni}

Dati $n$ vettori linearmente indipendenti $\mathbf{b}_1, \ldots, \mathbf{b}_n$ di uno spazio reale, il **reticolo** che essi generano è l’insieme delle combinazioni a coefficienti interi

$$L = \left\{ \sum_{i=1}^{n} z_i\, \mathbf{b}_i \;:\; z_i \; \text{interi} \right\}.$$

I vettori ne costituiscono una **base**, e il loro numero è la dimensione. Lo stesso reticolo possiede infinite basi: due di esse sono legate da una matrice a elementi interi con determinante $\pm 1$, la cui inversa ha anch’essa elementi interi. Il volume della cella delimitata dai vettori di una base è identico per tutte, sicché una base di vettori lunghi è necessariamente formata da vettori quasi paralleli.

Due problemi sui reticoli interessano la crittografia. Il primo chiede il **vettore non nullo più corto** del reticolo; il secondo, assegnato un punto dello spazio, chiede il **punto del reticolo più vicino**. Di entrambi si considera anche la versione approssimata, che ammette una soluzione più lunga o più lontana di quella ottimale per un fattore prefissato, dal cui valore dipende la difficoltà.

## La scelta della base e la decifrazione {#vicino}

Un metodo semplice per il secondo problema, dovuto a László Babai, consiste nello scrivere il punto nelle coordinate della base e nell’arrotondarle agli interi. La sua efficacia dipende dalla forma della cella: se i vettori sono corti e quasi perpendicolari l’arrotondamento conduce al punto corretto, purché il disturbo sia piccolo; se sono lunghi e quasi paralleli la cella è una striscia sottile, uno spostamento minimo ne attraversa il bordo, e il risultato è lontano.

```figura nome=reticolo
Le due rappresentazioni dello stesso reticolo permettono di confrontare i risultati dell’arrotondamento nelle rispettive basi.
```

Una base corta può dunque svolgere la funzione di chiave segreta e una lunga quella di chiave pubblica. Chiunque è in grado di scegliere un punto e aggiungervi un disturbo; soltanto chi possiede la base corta sa eliminarlo. Il passaggio dalla prima alla seconda è elementare, perché è sufficiente combinare i vettori con una matrice intera scelta a caso, e quello inverso è il problema difficile. L’esperimento permette di modificare il disturbo e di confrontare le due basi.

```esperimento nome=reticolo
```

## La difficoltà al crescere della dimensione {#dimensioni}

In due dimensioni una chiave di questo genere non offre alcuna protezione, perché un procedimento noto a Lagrange e a Gauss, analogo all’algoritmo di Euclide, riduce rapidamente qualsiasi base alla più corta. L’algoritmo del 1982 lo estende a ogni dimensione $n$ in tempo polinomiale, ma garantisce soltanto un’approssimazione il cui fattore è esponenziale:

$$\Vert \mathbf{b} \Vert \leq 2^{(n-1)/2}\, \lambda_1,$$

dove $\lambda_1$ è la lunghezza minima. Le sue generalizzazioni a blocchi migliorano la qualità a prezzo di un tempo esponenziale nella dimensione dei blocchi, e forniscono la stima della sicurezza dei cifrari. Per fattori di approssimazione molto piccoli il problema è NP-difficile; per quelli polinomiali, che interessano la crittografia, esistono indicazioni che non lo sia, e la sua difficoltà è una congettura sostenuta dall’assenza di algoritmi migliori.

La scelta degli esempi richiede una cautela ulteriore, perché un problema difficile nel caso peggiore può essere facile per quasi tutti gli esempi generati a caso, mentre un cifrario richiede il contrario, ed è questo l’oggetto del contributo di Ajtai. Egli dimostrò che, per una famiglia di reticoli casuali, trovare vettori corti in un esempio medio è difficile almeno quanto risolvere un problema approssimato in **ogni** reticolo di una dimensione collegata. Una garanzia di questo genere non è nota per la fattorizzazione.

## Gli algoritmi quantistici {#quantistici}

L’algoritmo di Shor sfrutta un sottogruppo nascosto in un gruppo commutativo, e per i reticoli generali non se ne conosce una riduzione a questo schema. Il gruppo che vi compare naturalmente, come si è accennato nel modulo 4, è quello diedrale, per il quale il metodo di Fourier fornisce informazioni insufficienti. I miglioramenti quantistici conosciuti per i reticoli privi di struttura riducono il coefficiente dell’esponente, che resta proporzionale alla dimensione.

I cifrari in uso impiegano tuttavia reticoli dotati di una **struttura algebrica** aggiuntiva, descritta nella prossima lezione, che ne rende le chiavi più compatte. Tale struttura si presta ad attacchi che nei reticoli generali non sono possibili. Fra il 2016 e il 2017 fu dimostrato che nei reticoli associati a un solo ideale di un anello ciclotomico un algoritmo quantistico trova in tempo polinomiale vettori con un’approssimazione migliore di quella nota nel caso generale. Il 30 novembre 2026 l’azienda Anthropic ha reso pubblici quattro lavori, ottenuti con un proprio modello di intelligenza artificiale e accompagnati da una verifica formale delle dimostrazioni; il principale presenta algoritmi quantistici che risolvono alcuni problemi sui reticoli strutturati, fra i quali una versione delle equazioni con errori, in un tempo quasi polinomiale, dell’ordine di

$$n^{O(\log n)}$$

nel grado $n$ dell’anello. Gli stessi autori precisano che il risultato ha carattere asintotico e nessuna conseguenza pratica: negli standard il grado è fissato a 256 e la sicurezza si accresce per altra via, e con quei parametri il costo supera di gran lunga ogni calcolo realizzabile. Un gruppo indipendente di crittografi, consultato prima della pubblicazione, è giunto alla medesima conclusione, e il NIST ha dichiarato di mantenere la propria fiducia negli standard. I lavori non riguardano i reticoli privi di struttura e, alla data di questa lezione, non hanno ancora superato una revisione paritaria.

Se ne ricava che la sicurezza di un cifrario è una conoscenza provvisoria, e che sono giustificate due indicazioni ricorrenti fra gli specialisti: scegliere parametri con un margine ampio e disporre di alternative fondate su problemi diversi.

## Ottimizzazione e complessità sui reticoli {#classico}

Il rapporto fra ottimizzazione e complessità si presenta nei reticoli in tutta la sua varietà, poiché lo stesso oggetto geometrico, secondo la dimensione e la precisione richiesta, dà luogo a problemi risolubili in tempo polinomiale, a problemi NP-difficili e a problemi di difficoltà intermedia. Con dimensione fissata si ottiene la programmazione lineare intera in un numero costante di variabili, che Hendrik Lenstra dimostrò trattabile nel 1983 proprio mediante i reticoli; con dimensione variabile, la programmazione intera generale, che è NP-completa. La crittografia utilizza la zona intermedia, nella quale la difficoltà appare sufficiente a proteggere un segreto e la struttura è abbastanza ricca da consentirne l’uso a chi lo possiede.
