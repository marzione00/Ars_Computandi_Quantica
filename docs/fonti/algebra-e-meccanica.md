# Manuali di riferimento per Algebra e Meccanica

Le tabelle associano a ciascuna lezione i paragrafi dei manuali usati per controllare le definizioni, le dimostrazioni, i valori numerici e la successione degli argomenti. La numerazione delle pagine è quella delle edizioni a stampa. Le lezioni, gli esempi, gli esercizi e le figure sono originali. Il repository contiene i riferimenti bibliografici e rinvia ai volumi per la consultazione dei testi.

- **Lay**: D. C. Lay, S. R. Lay, J. J. McDonald, *Linear Algebra and Its Applications*, 5ª ed., 2016.
- **Zee**: A. Zee, *Group Theory in a Nutshell for Physicists*, 2016.
- **Halliday**: D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12ª ed. estesa.
- **Mermin**, **Wilde**, **Haroche e Raimond**: già citati nella pagina dei crediti.

## Algebra

I numeri nella colonna dedicata a Lay indicano i paragrafi del manuale. Il [prospetto analitico](lay.md) ne riporta anche le pagine e distingue gli argomenti trattati nel volume dalle integrazioni delle lezioni. Per esempio, nella lezione A.3 il passaggio dal prodotto scalare reale a quello complesso richiede di precisare quale dei due fattori venga coniugato.

| Lezione | Lay | Zee | Altri |
|---|---|---|---|
| A1 Numeri complessi | app. B; 5.5 | radici dell’unità, pp. 115–116 | |
| A2 Spazi vettoriali e basi | 1.3, 1.7; 4.1, 4.3–4.7 | notazione di Dirac, pp. 29–31 | Mermin, app. A, pp. 159–168 |
| A3 Prodotto scalare e proiezioni | 6.1–6.4, 6.7 | prodotto scalare complesso, pp. 22–23 | |
| A4 Analisi di Fourier | 6.8; 4.7 | ortogonalità dei caratteri di un gruppo ciclico, pp. 104, 116 | |
| A5 Applicazioni lineari e commutatori | 1.8, 1.9; 2.1–2.4; 3.1–3.3; 5.4 | determinanti, pp. 9–19; commutatore, p. 25 | |
| A6 Spazi di funzioni | 4.1; 6.7 | | |
| A7 Autovalori e teorema spettrale | 5.1–5.3, 5.8; 7.1–7.3; 4.9 | matrici hermitiane, pp. 20–25; matrici che commutano, pp. 25–26; perline e simmetria, III.2, pp. 168–175 | |
| A8 Operatori unitari ed esponenziale | 5.7; 6.2 | funzioni di una matrice, p. 27; rotazioni e generatori, I.3, pp. 70–88 | |
| A9 Prodotto tensoriale | 2.4; 7.4 | prodotto diretto di matrici, p. 29; di rappresentazioni, pp. 98–99 | Wilde, 3.5–3.8, pp. 73–100 |
| A10 Matrici densità | 7.1, 7.5 | | Wilde, 4.1–4.3, pp. 102–129 |
| A11 Gruppi e aritmetica modulare | | gruppi, sottogruppi, teorema di Lagrange, I.1, pp. 37–54; classi laterali e quozienti, pp. 64–66; teoremi di Eulero e di Fermat, II.i2, pp. 150–153 | Mermin, 3.2–3.3, pp. 64–68, e app. I e J, pp. 193–197 |
| A12 Algebra lineare sui bit | 1.1, 1.2, 1.5; 4.2, 4.6 | | Mermin, 2.5 e 5.6, pp. 54–57 e 121–124 |

## Meccanica

Per ogni argomento si distingue la trattazione di Halliday, Resnick e Walker dai contributi degli altri manuali. L’ultima colonna indica quali passaggi richiedono uno sviluppo ulteriore nella lezione.

| Lezione | Halliday | Altri | Integrazioni necessarie |
|---|---|---|---|
| M1 Stato e hamiltoniana | 8.3, curve dell’energia potenziale, p. 196; 15.1–15.4, pp. 436–452 | Zee, III.3, pp. 176–181 | spazio delle fasi, equazioni di Hamilton, parentesi di Poisson |
| M2 Onde e modi | 16.1–16.7, pp. 468–494 | Lay, 6.8 | analisi di Fourier, pacchetti, velocità di gruppo |
| M3 Ottica e meccanica | 33.5, 33.6, pp. 1050–1058; 35.1, pp. 1111–1117 | Zee, III.3, p. 178 | principi di Fermat e di Maupertuis, analogia di Hamilton |
| M4 Equazione di Schrödinger | 38.5, 38.6, pp. 1238–1243 | Haroche e Raimond, 2.1 | equazione dipendente dal tempo, conservazione della probabilità, teorema di Ehrenfest |
| M5 Particella libera e indeterminazione | 38.7, pp. 1244–1246 | | dispersione, disuguaglianza esatta |
| M6 Gradino e barriera | 38.8, 38.9, pp. 1246–1251 | | derivazione completa del coefficiente di trasmissione |
| M7 La buca | 16.7, p. 490; 39.1–39.3, pp. 1258–1270 | | soluzione della buca finita, doppia buca |
| M8 L’oscillatore | 15.1–15.6, pp. 436–457; 31.1, circuito LC, pp. 956–962 | Zee, operatori di salita e discesa, IV.2, pp. 203–215; Haroche e Raimond, 3.1 | livelli quantistici, stati coerenti |
| M9 I postulati | | Haroche e Raimond, 2.1 | intera lezione |
| M10 Lo spin | 11.9, giroscopio, p. 333; 28.7, 28.8, pp. 872–875; 40.2, 40.3, pp. 1300–1304 | Zee, IV.5 e IV.6, pp. 244–260; Haroche e Raimond, 3.3 | precessione quantistica, oscillazioni di Rabi |

## Convenzioni e limiti dei riferimenti

La formulazione del principio di corrispondenza in Halliday, p. 1265, esprime l’accordo con la fisica classica per numeri quantici elevati. La lezione O.5 distingue questa formulazione, comune nei manuali, dal significato che Bohr attribuiva al principio.

Per interpretare il limite di indeterminazione è essenziale precisare come si misurano le dispersioni. Halliday, § 38.7, identifica le incertezze con le deviazioni standard e indica il limite come $\hbar$. Con le deviazioni standard di posizione e quantità di moto la disuguaglianza dimostrata nella lezione M.5 ha invece per limite inferiore $\hbar/2$.

Per la barriera e la buca finita, i §§ 38.9 e 39.3 di Halliday enunciano i risultati senza ricavarli. Le lezioni M.6 e M.7 ne sviluppano la derivazione. Anche nel caso del teorema spettrale occorre integrare il riferimento a Lay, che a p. 398 omette la dimostrazione. Nella prefazione Zee precisa quale grado di rigore ritenga adeguato alla trattazione fisica. Per completare le dimostrazioni occorre esaminare separatamente i casi degeneri.

## Notizie corrette nella versione 1.9.4

| Notizia | Lezione | Fonte |
|---|---|---|
| L’operazione di 180 picosecondi fra due spin è la radice dello scambio | A9, secondo esercizio | J. R. Petta e altri, *Science* 309, 2005, introduzione |
| Differenza fra le probabilità dei due livelli di un protone in 3 tesla a 300 kelvin: $1{,}0 \cdot 10^{-5}$ | M10 | calcolo, $\tanh(h\nu/2kT)$ |

## Confronto dei livelli energetici della buca finita

Per una buca larga 100 picometri e profonda 450 elettronvolt, Halliday, § 39.3, riporta quattro livelli di energia pari a 27, 106, 233 e 393 elettronvolt. Le equazioni della lezione M.7 danno, nello stesso ordine, 26,7, 105,8, 232,9 e 392,8 elettronvolt. Arrotondando questi ultimi valori all’elettronvolt si ottengono i quattro risultati del manuale.
