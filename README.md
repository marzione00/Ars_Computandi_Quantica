# Ars Computandi Quantica 1.9.25

**[Edizione italiana](https://marzione00.github.io/Ars_Computandi_Quantica/)** · **[English edition](https://marzione00.github.io/Ars_Computandi_Quantica/en/)**

*Ars Computandi Quantica* è un manuale di calcolo quantistico e crittografia post-quantistica. I circuiti delle lezioni si aprono nel laboratorio che accompagna il volume, dove il lettore può modificare il programma e seguire, operazione per operazione, l’evoluzione delle ampiezze e delle correlazioni fra i qubit.

Il laboratorio interpreta un [sottoinsieme di OpenQASM 3](docs/laboratorio/linguaggio.md) ed esegue i calcoli nel browser. Entrambe le edizioni si possono consultare anche su tablet e telefono, senza registrazione né installazione.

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

Il volume comprende 68 lezioni in nove moduli e tre parti introduttive. I moduli da 1 a 7 seguono le dispense del corso «Quantum e post-quantum computing» di Marzio De Corato e Danilo Bruschi, Università degli Studi di Milano. Il volume integra il programma del corso con i moduli 0 e 8, le parti dedicate alle origini della teoria, all’algebra e alla meccanica e la lezione sul teletrasporto.

Alle lezioni si affiancano 29 esempi raccolti per argomento, 35 esercizi di programmazione, 30 domande con risposta commentata e 66 problemi teorici corredati di svolgimento. Il [glossario](https://marzione00.github.io/Ars_Computandi_Quantica/glossario.html) riunisce 141 voci illustrate. L’indice analitico e l’indice dei nomi rimandano ai paragrafi in cui si discutono i singoli argomenti e i contributi degli autori.

## Il laboratorio

Con **Esegui** si calcola la distribuzione degli esiti di misura del circuito. Per seguire una singola esecuzione si può avanzare di un’operazione alla volta con **Passo** oppure avviare la sequenza con **Al rallentatore**. Quando una misura con due esiti equiprobabili dà 0, il comando **Segui l’esito 1** permette di riprendere il calcolo dallo stato che si sarebbe ottenuto leggendo 1. La [guida del laboratorio](https://marzione00.github.io/Ars_Computandi_Quantica/lab.html?modulo=2&sezione=guida) illustra il procedimento.

Le figure animate consentono di ricostruire un procedimento nelle sue fasi successive, come avviene per la lettura e la scrittura dei simboli sul nastro di una macchina di Turing. Nei 19 esperimenti interattivi si studia la dipendenza dei risultati dai parametri del modello. Nell’esperimento delle due fenditure, a parità di lunghezza d’onda e di distanza dallo schermo, la separazione fra le aperture determina la spaziatura delle frange, mentre la possibilità di distinguere i cammini ne modifica il contrasto.

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | file pubblicati su GitHub Pages |
| [`docs/`](docs) | guide per autori e sviluppatori, fonti e rapporti di collaudo |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | strumenti per generare gli indici e verificare il sito |

[Il linguaggio](docs/laboratorio/linguaggio.md) · [Modello di simulazione e limiti del laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

## Consultazione locale

Per consultare una copia del volume sul proprio computer, eseguire il comando seguente dalla cartella principale del progetto e aprire <http://127.0.0.1:8000/> nel browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Il server locale usa HTTP. Per provare la consultazione senza rete, aprire il sito pubblicato su HTTPS e attendere la conferma che il browser abbia completato la copia.

## Dati e sicurezza

Con **Copia collegamento** il testo del programma viene incluso nella parte dell’indirizzo che segue il segno `#`. Chi riceve il collegamento può quindi leggere l’intero programma. I [crediti](https://marzione00.github.io/Ars_Computandi_Quantica/crediti.html#dati) e la [nota sui dati](docs/privacy.md) distinguono le informazioni conservate sul dispositivo dai dati registrati da GitHub Pages.

[Protezioni del sito](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autori e licenza

Marzio De Corato e Danilo Bruschi, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE). La licenza ne consente la riproduzione e la modifica per fini non commerciali, con attribuzione agli autori e condivisione delle opere derivate alle stesse condizioni.

[Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
