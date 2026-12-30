# Ars Computandi Quantica 1.9.18

**Sito: <https://marzione00.github.io/Ars_Computandi_Quantica/>** · **In English: <https://marzione00.github.io/Ars_Computandi_Quantica/en/>**

*Ars Computandi Quantica* è un manuale di calcolo quantistico e crittografia post-quantistica con un laboratorio interattivo. Dalle lezioni si possono aprire i circuiti nell’editor ed eseguirli un’operazione alla volta, seguendo l’evoluzione delle ampiezze e delle correlazioni fra qubit. Il laboratorio interpreta un [sottoinsieme di OpenQASM 3](docs/laboratorio/linguaggio.md) ed esegue le simulazioni nel browser, anche su tablet e telefono. Il volume e il laboratorio sono disponibili in italiano e in inglese, senza registrazione né installazione.

*Ars Computandi Quantica is a textbook on quantum computing and post-quantum cryptography with an interactive laboratory. The book and laboratory are available in Italian and English. Project documentation is in Italian.*

## Contenuti del volume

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

Nelle figure animate si può seguire, per esempio, la successione dei simboli sul nastro di una macchina di Turing. Nei 19 esperimenti interattivi si possono variare i parametri del modello e osservare come cambiano i risultati. Nell’esperimento delle due fenditure, al variare della distanza fra le aperture cambia la spaziatura delle frange, mentre la possibilità di distinguere i cammini ne modifica il contrasto.

Nel laboratorio **Esegui** calcola la distribuzione degli esiti. Con **Passo** si esamina una singola operazione e con **Al rallentatore** si segue l’intera sequenza. Quando entrambi gli esiti di una misura hanno probabilità positiva, si può scegliere il ramo alternativo e confrontare gli stati che ne risultano.

I moduli da 1 a 7 seguono le dispense del corso «Quantum e post-quantum computing» di Marzio De Corato e Danilo Bruschi, Università degli Studi di Milano. Il volume integra il programma del corso con i moduli 0 e 8, le parti dedicate alle origini della teoria, all’algebra e alla meccanica e la lezione sul teletrasporto.

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | file pubblicati su GitHub Pages |
| [`docs/`](docs) | guide per autori e sviluppatori, fonti e rapporti di collaudo |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | strumenti per generare gli indici e verificare il sito |

[Il linguaggio](docs/laboratorio/linguaggio.md) · [Modello di simulazione e limiti del laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

## Consultazione locale

Dalla cartella principale del progetto si può avviare un server locale con Python.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Aprire <http://127.0.0.1:8000/> nel browser. Per provare la copia senza rete occorre una connessione HTTPS, come quella del sito pubblicato.

## Dati e sicurezza

Il laboratorio esegue i programmi nel browser. Il comando **Copia collegamento** inserisce il testo del programma nell’indirizzo, rendendolo leggibile a chi riceve il collegamento. I [crediti](https://marzione00.github.io/Ars_Computandi_Quantica/crediti.html#dati) e la [nota sui dati](docs/privacy.md) distinguono le informazioni conservate sul dispositivo dai dati registrati da GitHub Pages.

[Protezioni del sito](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autori e licenza

Marzio De Corato e Danilo Bruschi, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE). La licenza ne consente la riproduzione e la modifica per fini non commerciali, con attribuzione agli autori e condivisione delle opere derivate alle stesse condizioni.

[Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
