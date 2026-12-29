# Ars Computandi Quantica 1.9.13

**Sito: <https://marzione00.github.io/Ars_Computandi_Quantica/>** · **In English: <https://marzione00.github.io/Ars_Computandi_Quantica/en/>**

*Ars Computandi Quantica* è un volume di calcolo quantistico e crittografia post-quantistica corredato da un laboratorio interattivo. I circuiti descritti in OpenQASM 3 si possono eseguire porta per porta, seguendo l’evoluzione delle ampiezze e delle correlazioni fra qubit. Le lezioni e il laboratorio sono disponibili in italiano e in inglese. La simulazione avviene nel browser su computer, tablet e telefono, senza registrazione né installazione.

*Ars Computandi Quantica is a textbook on quantum computing and post-quantum cryptography with an interactive laboratory. The book and laboratory are available in Italian and English. Project documentation is in Italian.*

| Modulo | Argomenti |
|---|---|
| 0. Teoria classica della computazione | macchina di Turing, automi, circuiti booleani, complessità, informazione |
| O. Origini della meccanica quantistica | stato, campo, probabilità, quanti, indeterminazione, interpretazioni |
| A. Algebra lineare e teoria dei gruppi | numeri complessi, basi, Fourier, teorema spettrale, prodotto tensoriale, matrici densità, gruppi, bit |
| M. Dinamica e quantizzazione dei sistemi fisici | hamiltoniana, equazione di Schrödinger, effetto tunnel, oscillatore, postulati, spin |
| 1. Il qubit e i fenomeni di interferenza | ampiezze, sfera di Bloch, realizzazione fisica dei qubit, decoerenza |
| 2. Stati, operatori e misure | vettori, matrici unitarie, osservabili, misura, entanglement |
| 3. Circuiti quantistici e calcolo reversibile | circuiti, calcolo reversibile, Deutsch–Jozsa |
| 4. Complessità degli algoritmi a oracolo | oracoli, Bernstein–Vazirani, Simon |
| 5. Trasformata di Fourier e algoritmo di Shor | trasformata di Fourier, periodo, frazioni continue, RSA |
| 6. La ricerca quantistica | Grover, amplificazione di ampiezza |
| 7. Comunicazione quantistica e correzione degli errori | BB84, codifica superdensa, teletrasporto, codici di correzione |
| 8. Crittografia post-quantistica | effetto di Shor e di Grover sui cifrari, reticoli, equazioni con errori, tesi di Church–Turing |

Il volume comprende 68 lezioni in nove moduli e tre parti introduttive, con 35 esercizi e 29 esempi, ai quali si aggiungono 66 esercizi teorici con svolgimento completo. Il glossario raccoglie 141 voci illustrate ed è affiancato dall’indice analitico e dall’indice dei nomi.

Le figure animate permettono di esaminare le fasi di un procedimento, dalla lettura del nastro della macchina di Turing alla formazione delle frange di interferenza. Nel laboratorio il comando **Al rallentatore** mostra l’effetto di ciascuna porta anche nei circuiti scritti dal lettore. Dopo una misura si può confrontare l’evoluzione del sistema nei due rami del calcolo.

I 19 esperimenti interattivi comprendono la diffrazione da due fenditure con un rivelatore, il passaggio di un elettrone attraverso una barriera, la risonanza di uno spin e lo studio degli autovettori di una matrice.

I moduli da 1 a 7 seguono le dispense del corso «Quantum e post-quantum computing» di Marzio De Corato e Danilo Bruschi, Università degli Studi di Milano. Il volume integra il programma del corso con i moduli 0 e 8, le parti dedicate alle origini della teoria, all’algebra e alla meccanica e la lezione sul teletrasporto.

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | il sito, cioè tutto ciò che viene pubblicato |
| [`docs/`](docs) | documentazione |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | comandi per controllare e aggiornare |

[Il linguaggio](docs/laboratorio/linguaggio.md) · [Modello di simulazione e limiti del laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

Per provarlo sul proprio computer:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Dati e sicurezza

I programmi restano nella pagina e il sito non raccoglie dati. [Privacy](docs/privacy.md) · [Come è protetto](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autori e licenza

Marzio De Corato e Danilo Bruschi, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE): si possono riprodurre e modificare citando gli autori, senza scopi commerciali e con la stessa licenza. [Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
