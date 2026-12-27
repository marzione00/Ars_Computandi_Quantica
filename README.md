# Ars Computandi Quantica 1.9.4

**Sito: <https://marzione00.github.io/Ars_Computandi_Quantica/>** · **In English: <https://marzione00.github.io/Ars_Computandi_Quantica/en/>**

Libro online sul calcolo quantistico e sulla crittografia post-quantum, con un laboratorio nel browser, su computer, tablet e telefono. Chi lo usa scrive un circuito in OpenQASM 3 e lo segue una porta alla volta: ampiezze, interferenza, sfere di Bloch, matrici, legami fra i qubit. I calcoli avvengono sul dispositivo, senza account e senza installazioni. Il sito è in italiano e in inglese: pagine, lezioni, programmi e commenti.

*Ars Computandi Quantica is an online book on quantum computing and post-quantum cryptography, with a laboratory in the browser. The whole site is available in Italian and in English: pages, lessons, programs and comments. The documents of the project are in Italian.*

| Modulo | Argomenti |
|---|---|
| 0. I fondamenti classici | macchina di Turing, automi, circuiti booleani, complessità, informazione |
| Origini. Dalla meccanica classica alla meccanica quantistica | stato, campo, probabilità, quanti, indeterminazione, interpretazioni |
| Algebra. L’algebra della teoria quantistica | numeri complessi, basi, Fourier, teorema spettrale, prodotto tensoriale, matrici densità, gruppi, bit |
| Meccanica. Dalle onde ai livelli di energia | hamiltoniana, equazione di Schrödinger, effetto tunnel, oscillatore, postulati, spin |
| 1. Dai fenomeni al qubit | ampiezze, sfera di Bloch, realizzazione fisica dei qubit, decoerenza |
| 2. Gli strumenti matematici | vettori, matrici unitarie, osservabili, misura, entanglement |
| 3. Dal qubit al programma | circuiti, calcolo reversibile, Deutsch–Jozsa |
| 4. L’informazione nascosta in una funzione | oracoli, Bernstein–Vazirani, Simon |
| 5. Dalla periodicità a Shor | trasformata di Fourier, periodo, frazioni continue, RSA |
| 6. La ricerca quantistica | Grover, amplificazione di ampiezza |
| 7. Comunicare e proteggere | BB84, codifica superdensa, teletrasporto, codici di correzione |
| 8. Resistere a un calcolatore quantistico | effetto di Shor e di Grover sui cifrari, reticoli, equazioni con errori, tesi di Church–Turing |

- **Lezioni.** 68 lezioni in nove moduli e tre parti introduttive, con 35 esercizi e 29 esempi, ai quali si aggiungono 66 esercizi teorici con lo svolgimento completo. Ogni programma ha una spiegazione iniziale e un commento per ogni istruzione.
- **Glossario e indici.** 141 voci illustrate, con figure animate e circuiti, l’indice analitico e l’indice dei nomi.
- **Figure animate.** Scene isometriche che mostrano come funziona ciò di cui la lezione parla, dalla macchina di Turing all’interferenza delle ampiezze, un momento alla volta.
- **Al rallentatore.** Qualunque circuito, anche scritto da chi usa il sito, si segue un passo alla volta, con una frase che dice che cosa è cambiato. Dopo una misura si può seguire anche l’altro esito.
- **Esperimenti.** Diciannove, fra cui due fenditure con un rivelatore, un elettrone contro una barriera, uno spin in risonanza, gli autovettori di una matrice, BB84 con un intercettatore, un reticolo e la cifratura con errori.

I moduli da 1 a 7 seguono le slide del corso «Quantum e post-quantum computing» dell’Università degli Studi di Milano, di Marzio De Corato e Danilo Bruschi. I fondamenti classici, le parti Origini, Algebra e Meccanica, il teletrasporto e il modulo 8 sono aggiunte di questo sito.

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | il sito, cioè tutto ciò che viene pubblicato |
| [`docs/`](docs) | documentazione |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | comandi per controllare e aggiornare |

[Il linguaggio](docs/laboratorio/linguaggio.md) · [Che cosa calcola il laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

Per provarlo sul proprio computer:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Dati e sicurezza

I programmi restano nella pagina e il sito non raccoglie dati. [Privacy](docs/privacy.md) · [Come è protetto](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autori e licenza

Marzio De Corato e Danilo Bruschi, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE): si possono riprodurre e modificare citando gli autori, senza scopi commerciali e con la stessa licenza. [Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
