# 1.9.25 · Stato delle verifiche

Il collaudo locale del 31 dicembre 2026 ha riguardato la versione 1.9.25, che comprende le tappe 52–54 della rilettura italiana. Le prove si sono svolte su Linux con Node.js 24.24.0, Python 3.12.16, Playwright 1.62 e Chromium 131.0.6778.0.

I sette gruppi di prove nel browser hanno utilizzato gli stessi file in sessioni distinte. Per il controllo dell’accessibilità si sono mantenute aperte le connessioni HTTP fra richieste successive e si è consentito al browser di conservare le risorse per quindici minuti. In questa sessione il tempo massimo di attesa per le verifiche di Playwright è stato di 18 secondi.

## Verifiche

| Verifica | Esito e perimetro |
|---|---|
| Forma del codice | Prettier, ESLint e Ruff non hanno rilevato errori. |
| Prove unitarie | Le 155 prove hanno dato esito positivo. Coprono il linguaggio, il simulatore, gli esperimenti, le figure, i contenuti delle due edizioni, i rimandi, le traduzioni e le dipendenze fra moduli. |
| Lezioni ed esempi | Per ciascuna lingua si sono confrontati i risultati di 100 programmi con le tabelle del testo e quelli dei tre programmi privi di tabella con un calcolo indipendente. Per i 35 esercizi il correttore ha accettato le soluzioni e respinto i programmi iniziali e le risposte errate sottoposte alla prova. |
| Laboratorio | Dalle pagine del laboratorio si sono eseguiti i 74 programmi delle 68 lezioni e i 29 delle raccolte di esempi. La prova ha riguardato anche le cinque viste del circuito, l’editor, i file, i collegamenti, gli esercizi, 30 domande con risposta, 66 problemi con svolgimento e i comandi dei 19 esperimenti. |
| Figure | In ciascuna lingua i 559 fotogrammi delle 142 figure rientrano nelle rispettive cornici. Si sono provati anche l’avvio, la pausa e la ripresa delle animazioni. |
| Glossario | In ciascuna lingua si sono controllate le 141 voci, comprese le 121 figure con 471 fotogrammi e i 20 circuiti. Si sono provati la ricerca, i filtri per modulo, i due indici, i rinvii fra le voci e le lezioni e la lettura su schermi stretti. |
| Inglese | La prova `english.py` non ha rilevato parole italiane nelle pagine, nelle lezioni, nelle viste del laboratorio, negli esercizi, nella guida e negli esperimenti. |
| Accessibilità | In `accessibility.py` axe-core 4.14.1 ha esaminato 44 schermate con due temi e a due larghezze, senza rilevare violazioni. Con la tastiera si sono provati il passaggio fra le schede, l’avanzamento nel circuito e l’uscita dall’editor. |
| Sicurezza | La prova `attacks.py` ha verificato il trattamento di testi non attendibili e di 11 valori in cinque posizioni dell’indirizzo, oltre al rifiuto di uno script alterato. Fra le pagine esterne provate, soltanto il sito personale di Marzio De Corato ha potuto incorporare il laboratorio. |
| Uso senza rete | Su un server HTTPS locale `offline.py` ha verificato la disponibilità dei 393 file memorizzati alla prima visita, il ripristino delle copie alterate o mancanti e il passaggio a una nuova versione. |
| Sito pubblicato | Dopo il merge in `main` resta da verificare su GitHub Pages la pubblicazione della 1.9.25, confrontando con la copia locale le pagine iniziali, i crediti, il glossario e un campione di lezioni nelle due lingue. |
| Integrità | Sono state verificate le impronte SHA-256 di 394 file e gli attributi di integrità di 98 risorse locali. |

## Documentazione, raccordi e terminologia nella 1.9.25

Fra la 1.9.24 e la 1.9.25 sono cambiati 71 dei 395 file del sito. Il confronto ha riguardato 54 lezioni italiane, cinque raccolte di esempi, il glossario e le guide delle due edizioni. Le formule, le tabelle e i riferimenti bibliografici coincidono con quelli della versione precedente, così come gli identificatori di sezione, le istruzioni eseguibili e gli esiti attesi. In entrambi gli indici analitici la voce «Dimensione e profondità» rimanda ora anche alla sezione conclusiva di 8.4. Il [registro della rilettura](../rilettura-italiana.md#tappa-52--seconda-lettura-del-readme-e-della-documentazione-del-progetto) distingue i testi rivisti dai brani che conservano la formulazione precedente.

La [prova sulle lezioni](../../tests/unit/lessons.test.mjs) confronta con un calcolo indipendente le probabilità dei sedici esiti di ciascuno dei tre programmi privi di tabella. In entrambe le edizioni lo scarto assoluto è risultato inferiore a 10⁻¹² per ogni esito. Per accertare che la prova segnalasse eventuali errori, si è introdotta una modifica in una copia temporanea di ciascun programma. Nel primo si è variata la [fase da stimare](../../site/content/it/examples/5.md), nel secondo si è ridotto il [numero di iterazioni](../../site/content/it/examples/6.md) e nel terzo si è eliminata una porta CZ dal [circuito di campionamento](../../site/content/it/lessons/8/04-conclusione.md). La prova ha rilevato tutte e tre le modifiche in ciascuna lingua.

Nell’esempio della guida la probabilità di leggere 1 è pari a 1/2. Eseguendo il programma in entrambe le lingue si sono riprodotti i conteggi indicati nel testo, con 47 occorrenze di 1 nel primo campione di cento misure e 51 nel secondo. Nella lezione 3.1, a partire dalla scheda **Risultati**, il comando **Passo** ha permesso di ripercorrere la preparazione e la misura della coppia di Bell. Anche scegliendo l’esito alternativo della prima misura, la seconda ha restituito con certezza la stessa cifra.

Per la prova di aggiornamento si sono resi disponibili su un server HTTPS locale, nel percorso `/Ars_Computandi_Quantica/`, prima i file della [versione 1.9.24](https://github.com/marzione00/Ars_Computandi_Quantica/tree/1c7aec1f9bbab6cd6a3512e1ef006efc80c12449/site) e poi quelli della 1.9.25. Le due schede dei crediti, una per lingua, hanno continuato a mostrare la 1.9.24 anche dopo il trasferimento della nuova versione. Ciascuna delle due copie conteneva 393 risorse, tutte con impronte SHA-256 corrispondenti agli originali. Alla riapertura del sito senza rete, dopo la chiusura di entrambe le schede, rimaneva la sola 1.9.25. In entrambe le lingue si sono aperti i crediti e si è eseguito il primo esempio di 3.1, ottenendo 00 e 11 con probabilità 1/2 ciascuno.

## Animazioni e laboratorio nella 1.9.24

Rispetto alla 1.9.23 sono cambiati 72 dei 395 file del sito. Il confronto dei 65 moduli JavaScript delle [tappe 50 e 51](../rilettura-italiana.md#tappa-50--seconda-lettura-delle-animazioni-di-meccanica-e-dei-moduli-da-1-a-8) ha individuato 320 testi italiani modificati. Sono rimasti invariati i calcoli, le espressioni che inseriscono i valori numerici nelle frasi e i testi delle lezioni, degli esempi e del glossario. Nel dizionario inglese sono cambiati cinque messaggi.

Nelle due lingue si sono controllate le percentuali dell’effetto Zenone nella figura e nello svolgimento della lezione M.9. Nel laboratorio si è verificato che il compilatore segnali la ripetizione di un qubit fra gli operandi di una porta e distingua le selezioni di lunghezze diverse all’interno di uno stesso registro. La prova della scheda **Ampiezze** controlla che, per 256 stati equiprobabili, la figura mostri 128 stati e attribuisca agli altri una probabilità complessiva del 50%.

Per verificare l’aggiornamento della copia locale si sono aperti i crediti della 1.9.23 in due schede, una per lingua. Mentre le schede utilizzavano ancora la versione precedente, il browser ha completato il trasferimento della 1.9.24. Le due copie contenevano 393 file ciascuna. Chiuse entrambe le schede, si è riaperto il sito senza rete e si è verificato che rimanesse soltanto la 1.9.24. Le impronte dei 393 file coincidevano con quelle dei file locali. A 320 pixel di larghezza si sono controllati in entrambe le lingue il fotogramma con sedici misure dell’effetto Zenone, l’indicatore dei pendoli e il suggerimento per un qubit ripetuto fra gli operandi di `swap`.

Per le verifiche di sicurezza e di uso senza rete si è impiegato il server del progetto. Per gli altri gruppi di prove si sono usate connessioni HTTP persistenti con memorizzazione locale, attendendo il caricamento dei caratteri nelle lezioni. Per le figure si sono eseguiti direttamente nella pagina i comandi di avanzamento e ritorno, confrontando i contatori e i testi nei due sensi e controllando la disposizione dei disegni con la funzione di `figures.py`.

## Guida, bibliografia e animazioni nella 1.9.23

Rispetto alla 1.9.22 sono cambiati 57 file del sito su 395. Restano invariati i testi delle lezioni e delle voci di glossario nelle due lingue. La [guida](../../site/content/it/guida.md) distingue la probabilità di leggere 1 dopo la porta di Hadamard, pari al 50%, dalle frequenze relative osservate in due campioni di cento misure. In entrambe le lingue il programma ha riprodotto i due valori indicati nella guida, 47% e 51%. Il [registro della rilettura](../rilettura-italiana.md#tappa-47--seconda-lettura-della-guida-e-delle-pagine-introduttive) descrive i confronti fra le note bibliografiche, i passi delle lezioni e le animazioni.

Per provare l’aggiornamento si sono aperti i crediti della 1.9.22 in due schede, una per lingua. Durante il primo tentativo si sono contati i file della nuova copia prima che il trasferimento fosse terminato. Ripetendo la prova dopo aver atteso la conclusione del trasferimento, si sono trovate due copie di 393 file ciascuna e nelle schede aperte risultava ancora attiva la 1.9.22. Alla riapertura senza rete rimaneva la sola 1.9.23. Le impronte dei 393 file coincidevano con quelle dei file locali. Si sono consultati nelle due lingue i crediti e la bibliografia e si è seguita fino all’ultima cifra la lettura di 10010 nell’automa della lezione 0.2.

Alla prima esecuzione delle prove unitarie mancava la voce della 1.9.23 nella cronologia. Inserita la voce, sono riuscite tutte le 152 prove. Per le verifiche di sicurezza e di uso senza rete si è impiegato il server del progetto. Per le altre prove in Chromium si sono usate connessioni HTTP persistenti con memorizzazione locale, attendendo il caricamento dei caratteri prima di interagire con le lezioni. Per le figure si sono eseguiti nella pagina i comandi di avanzamento e ritorno, verificando i contatori, i testi e la disposizione degli elementi nella cornice con la funzione di `figures.py`.

## Glossario italiano nella 1.9.22

Il confronto con la versione 1.9.21 riguarda le 132 definizioni e le 132 didascalie riviste nelle [tappe 44, 45 e 46](../rilettura-italiana.md#tappa-44--seconda-lettura-del-glossario-dai-fondamenti-classici-allalgebra). In queste voci sono rimasti invariati i titoli, gli identificatori, le 189 espressioni matematiche, i 299 rinvii alle lezioni, i 350 collegamenti fra voci e i 20 programmi. Le altre nove voci conservano per intero il testo precedente. L’indice analitico, l’indice dei nomi e il glossario inglese coincidono con quelli della 1.9.21.

Per la prova di aggiornamento si sono aperti i crediti italiani e inglesi della versione 1.9.21 in due schede. Durante l’attesa dell’attivazione della nuova versione si è verificata la presenza di due copie di 393 file ciascuna. Chiuse entrambe le schede, si sono riaperti i crediti senza rete e si è controllato che nel browser fosse rimasta la sola versione 1.9.22. Il testo integrale del glossario italiano coincide con quello preparato per la pubblicazione. A 320 pixel di larghezza si sono inoltre verificati l’apertura diretta di otto voci, la posizione del focus da tastiera, la visibilità delle figure e il testo delle didascalie.

Le prove di sicurezza e di funzionamento senza rete hanno usato il server previsto dal progetto. Per le altre prove si sono serviti i file della stessa versione su connessioni HTTP persistenti con memorizzazione locale. Per le figure delle lezioni e del glossario si sono eseguiti direttamente nella pagina l’avanzamento e il ritorno fra fotogrammi, il controllo dei contatori e la verifica geometrica delle cornici con la funzione di `figures.py`. Nel glossario si è atteso fino a 60 secondi per la comparsa di ciascun disegno.

Nella prima esecuzione del laboratorio, dopo l’apertura delle 68 lezioni, Chromium ha segnalato una richiesta non riuscita. Il messaggio non ne indicava l’indirizzo. Si è ripetuto l’intero gruppo di prove registrando le richieste interrotte e attendendo il caricamento dei caratteri e due fotogrammi prima di interagire con la pagina. L’errore non si è ripresentato. Non è stato necessario modificare il sito.

## Calcolabilità e costo della simulazione nella 1.9.21

Il [registro della tappa 43](../rilettura-italiana.md#tappa-43--seconda-lettura-del-modulo-8) delimita i passi rivisti nelle lezioni 8.1, 8.3 e 8.4. Rispetto alla versione 1.9.20 le tre lezioni mantengono le stesse 49 espressioni matematiche, i 17 identificatori di sezione, le fonti nelle intestazioni, le tabelle, i programmi e i risultati attesi. Gli indici analitici conservano in entrambe le lingue gli stessi rinvii.

Per simulare il passaggio dalla 1.9.20 alla 1.9.21 si sono aperte due schede sui crediti, una per lingua. Durante l’attesa dell’attivazione le due copie contenevano 393 file ciascuna e i crediti indicavano ancora la 1.9.20. Chiuse entrambe le schede, si sono riaperti i crediti senza rete e si è verificato che nel browser fosse rimasta soltanto la 1.9.21. A 320 pixel di larghezza, sempre senza rete, si sono controllati il titolo delle tre lezioni, la posizione del focus da tastiera all’apertura di nove collegamenti diretti e il titolo dell’esercizio sullo stato GHZ.

Nelle prime esecuzioni simultanee delle prove unitarie, i tempi di simulazione su dodici qubit e di arresto dei programmi di lunghezza eccessiva hanno superato le soglie in alcune sessioni. Alla ripetizione le 152 prove sono riuscite con le stesse soglie. Anche il passaggio dalla pagina iniziale al laboratorio, che nella prima prova aveva superato l’attesa di cinque secondi, è riuscito ripetendo il controllo senza modificare il sito o i tempi di attesa.

Nella prova in inglese il caricamento di una lezione ha superato i 15 secondi. Si è ripetuta la prova con lo stesso limite e con connessioni HTTP persistenti al server locale. Nel glossario le figure della sfera di Bloch e dello spazio delle fasi hanno superato in due esecuzioni distinte i 18 secondi previsti per la comparsa del disegno. Si sono quindi provate tutte le voci nelle due lingue con un’attesa massima di 60 secondi per disegno. L’avanzamento dei fotogrammi e i controlli geometrici sono stati eseguiti direttamente nella pagina, utilizzando le stesse funzioni di verifica delle cornici. Questa prova riguarda il funzionamento delle figure e non certifica il rispetto dei tempi di caricamento iniziali.

## Grover e Protocolli nella 1.9.20

Il confronto fra le [tappe 41 e 42](../rilettura-italiana.md#tappa-41--seconda-lettura-di-grover) e la versione 1.9.19 riguarda otto lezioni e due raccolte di esempi. Nei dieci testi coincidono le 219 espressioni matematiche, le fonti nelle intestazioni, i 50 identificatori di sezione, le tabelle, i programmi e gli esiti attesi. Gli indici analitici italiano e inglese conservano le stesse destinazioni. Il registro della tappa 42 specifica quali parti della lezione 7.1 sono rimaste invariate.

A 320 pixel di larghezza si sono controllati i 46 titoli modificati. Per i 36 paragrafi delle lezioni si è aperto il collegamento diretto e si è verificato che il titolo corretto risultasse visibile e che la navigazione da tastiera riprendesse da quel punto. I cinque titoli degli esercizi e i cinque degli esempi sono stati controllati nelle rispettive schede.

Durante il passaggio dalla 1.9.19 alla 1.9.20 le due schede aperte sui crediti italiani e inglesi hanno conservato la versione precedente fino alla chiusura. Alla riapertura, senza rete, erano disponibili soltanto i 393 file della nuova versione. Si sono verificati i crediti nelle due lingue e, a 320 pixel di larghezza, il titolo e almeno un’intestazione di sezione in ciascuna delle otto lezioni italiane.

## Matematica, Circuiti, Stringhe nascoste e trasformata di Fourier nella 1.9.19

Per le [tappe 37–40](../rilettura-italiana.md#tappa-37--seconda-lettura-di-matematica) si sono confrontati con la versione 1.9.18 i testi di tredici lezioni e quattro raccolte. Le formule, le fonti, gli identificatori di sezione, le tabelle, i programmi e i risultati attesi coincidono. In entrambe le lingue l’indice analitico conserva le stesse destinazioni. Il registro delle tappe 39 e 40 delimita i brani sottoposti a revisione.

Per i 41 titoli modificati si è ripetuto il controllo a 320 pixel di larghezza. Per i 34 paragrafi delle lezioni si è verificato che ciascun collegamento portasse il titolo corretto nell’area visibile e che la navigazione da tastiera riprendesse da quel punto. Si sono inoltre controllati i sei titoli nelle raccolte di esempi e quello dell’esercizio di 5.1.

Durante la prova di aggiornamento, le due schede aperte sui crediti italiani e inglesi hanno continuato a mostrare la versione 1.9.18 fino alla chiusura, anche dopo il completamento del download della 1.9.19. Alla riapertura, il browser conservava soltanto i 393 file della nuova versione. Senza connessione si sono controllati i crediti nelle due lingue e, a 320 pixel di larghezza, i titoli delle lezioni italiane 2.1, 3.2, 4.2 e 5.1 e un titolo di sezione per ciascuna lezione.

## Algebra, Meccanica e Fenomeni nella 1.9.18

Per le [tappe 34–36](../rilettura-italiana.md#tappa-34--seconda-lettura-di-algebra) si sono confrontati con la versione 1.9.17 i testi di 26 lezioni e tre raccolte. Le formule, le fonti, gli identificatori di sezione, i programmi e i risultati attesi coincidono. In entrambe le lingue il collegamento dalla bibliografia alla lezione 1.1 apre la pagina con il titolo riportato nel rinvio.

Nella prova di aggiornamento, le due schede aperte sulle pagine dei crediti in italiano e in inglese mostravano la versione 1.9.17 anche dopo il completamento del download dei 393 file della 1.9.18. Chiuse entrambe le schede, si è verificato che il browser conservasse la sola copia aggiornata. Senza rete si sono controllati i crediti in entrambe le lingue e, a 320 pixel di larghezza, i titoli e la larghezza delle lezioni italiane A.3, M.7 e 1.1.

## Fondamenti classici e Origini nella 1.9.17

Le [tappe 32 e 33](../rilettura-italiana.md#tappa-32--seconda-lettura-dei-fondamenti-classici) hanno interessato quindici lezioni e cinque esempi. Nelle due lingue una prova unitaria controlla i rimandi dell’indice analitico alle lezioni 0.1, 0.4, 1.4 e 3.1. La prova in Chromium ha verificato anche l’apertura delle 30 risposte commentate di Origini.

Per simulare l’aggiornamento si sono aperte due schede della versione 1.9.16, una per lingua. I crediti indicavano ancora la 1.9.16 quando il browser aveva già scaricato tutti i 393 file della 1.9.17. Dopo la chiusura di entrambe le schede è rimasta soltanto la copia nuova. Senza rete si sono verificati i crediti nelle due lingue e, a 320 pixel di larghezza, il titolo e la larghezza delle lezioni italiane 0.4, O.4 e O.9.

## Rinvii fra le lezioni e indice analitico nella 1.9.16

Nella [tappa 31](../rilettura-italiana.md#tappa-31--raccordi-titoli-e-terminologia) si sono aperte le 50 lezioni riviste a 320 pixel di larghezza e le sette con un nuovo titolo anche a 360, 390 e 1366 pixel. Nella lezione A.3 si è verificato che la formula della proiezione si possa leggere per intero senza spostare lateralmente la pagina. Le ricerche di «base computazionale» e «base di calcolo» conducono alla stessa voce, da cui si raggiungono i paragrafi pertinenti delle lezioni 1.2 e 2.1.

Nel glossario inglese il disegno della voce «Gram–Schmidt» non era comparso entro i cinque secondi previsti dalla prova iniziale. Ora la prova porta in vista lo spazio riservato al disegno e attende fino a diciotto secondi che la figura compaia. Lo stesso limite vale per la sfera di Bloch nella prova senza rete. Entrambe le prove sono riuscite.

In una simulazione locale del passaggio dalla 1.9.15 alla 1.9.16, alla prima riapertura senza rete il browser ha mostrato ancora i crediti della versione precedente. Si è quindi ripetuta la prova controllando lo stato dell’installazione. Quando entrambe le copie contenevano tutti i 393 file, le due schede aperte mostravano ancora la 1.9.15. Dopo la chiusura delle schede e l’attivazione della 1.9.16, il browser ha eliminato la copia precedente. Senza rete si sono verificati i crediti in italiano e in inglese, il rinvio dall’indice al nuovo titolo di 2.1 e la larghezza della lezione A.3 a 320 pixel.

## Testi del laboratorio e documentazione nella 1.9.15

Nelle [tappe 29 e 30](../rilettura-italiana.md) si sono confrontati i messaggi con le operazioni eseguite dal laboratorio e gli esempi della documentazione con i risultati del simulatore.

- Le nuove prove distinguono i parametri locali di una porta dai registri del programma e confrontano l’elenco dei tipi nel messaggio di errore con i tipi ammessi per le costanti. Un’altra prova distingue la variazione della fase globale da quella delle fasi relative.
- Per i 14 esperimenti rivisti si sono controllate in entrambe le lingue le indicazioni sui parametri e sui risultati a 320, 360, 390 e 1366 pixel di larghezza. Il dizionario inglese contiene 1590 voci, tutte tradotte. I cinque esperimenti rimasti invariati sono elencati nel registro della tappa 29.
- Nella prima prova di accessibilità, il nome accessibile dei pulsanti dell’esperimento sui codici di correzione separava l’indice del qubit dalla lettera dell’operatore. Ora il nome comincia con la stessa sequenza che si legge sul pulsante. Per i tre qubit del codice a ripetizione si è verificata in italiano e in inglese la corrispondenza per ciascuno degli operatori I, X, Y e Z.
- Nella prima esecuzione della prova sul glossario, la figura «Quanto di energia» non è comparsa entro cinque secondi. Il controllo della singola voce è poi riuscito nelle due lingue entro il limite iniziale. Nella prova senza rete lo stesso limite si è rivelato insufficiente per la figura della sfera di Bloch. Nelle ripetizioni delle due prove si è portata a diciotto secondi l’attesa massima delle asserzioni di Playwright, senza modificare il caricamento delle figure.
- Le istruzioni per la redazione delle lezioni sono state provate su una copia temporanea del sito. Il circuito di Bell ha dato probabilità del 50% per ciascuno degli esiti 00 e 11. Si sono aperti anche la risposta sul determinismo di Laplace, lo svolgimento del problema sul periodo dell’oscillatore e il terzo fotogramma della voce «Qubit». La prova è stata ripetuta senza rete a 320 e 360 pixel di larghezza.
- Nei 18 documenti si sono verificati 85 collegamenti interni. Il confronto con la versione precedente ha confermato che le tabelle delle tre note sulle fonti sono rimaste identiche.

## Guida, bibliografia e figure nella 1.9.14

Nelle [tappe 26–28](../rilettura-italiana.md) si sono confrontati i testi italiani e inglesi con i dati che compaiono nel laboratorio. Per ciascuna lingua il collaudo ha compreso le prove seguenti.

- Il programma della guida è stato eseguito due volte con le impostazioni iniziali del simulatore. Su cento misure l’esito 1 si è presentato 47 volte nel primo campione e 51 nel secondo, a parità di probabilità.
- Dopo la revisione di 67 note su 77, il confronto con la bibliografia della versione 1.9.13 ha confermato che i riferimenti, i 67 DOI e i 261 collegamenti sono rimasti invariati.
- Per le 159 figure esaminate si sono percorsi nei due sensi 604 fotogrammi a 320, 360, 390 e 1366 pixel di larghezza. Sono cambiati i testi di 602 fotogrammi e le descrizioni accessibili di 134 figure. Le prove sulle didascalie confrontano le date della cronologia di O.10 e i determinanti delle matrici di A.5 con i valori nelle animazioni.
- In M.9, con sedici misure, la probabilità di ottenere sempre zero è circa l’85,7%, mentre quella di ottenere zero all’ultima misura è circa l’86,7%. Una prova verifica anche che lo svolgimento distingua il minimo di 246 misure dalla stima di 247 ricavata con l’approssimazione al primo ordine.

Il registro della rilettura elenca le presentazioni, le note bibliografiche e le sei figure che conservano la formulazione precedente.

## Comunicazione quantistica, modelli di calcolo e glossario nella 1.9.13

Le [tappe 21–25 della rilettura italiana](../rilettura-italiana.md) comprendono 37 titoli di sezione dei moduli 7 e 8 e 133 voci del glossario su 141. Il registro precisa quali parti delle tappe 21, 22 e 25 conservano il testo precedente.

Nel laboratorio si sono verificate le correzioni del teletrasporto quantistico per ciascuno dei quattro esiti della misura e la codifica di uno stato arbitrario. Per lo scambio di entanglement si è controllato lo stato dei due qubit esterni dopo la correzione, anche in questo caso per tutti e quattro gli esiti.

Per ciascuna lingua le voci riviste comprendono 113 figure e 20 circuiti. Il confronto con i testi precedenti ha confermato che le 189 espressioni matematiche, i 301 rinvii espliciti alle lezioni, i 353 collegamenti fra voci e le istruzioni eseguibili sono rimasti invariati.

## Circuiti, oracoli, trasformata di Fourier e ricerca nella 1.9.12

Nelle [tappe 17–20 della rilettura italiana](../rilettura-italiana.md) si sono rivisti 64 titoli di sezione e i commenti di 24 programmi. La rilettura dei moduli 3 e 6 è completa. Il registro delle tappe 18 e 19 indica i passi dei moduli 4 e 5 rimasti invariati e i limiti dell’allineamento della prosa inglese.

Il confronto con la 1.9.11 nei passi rivisti conferma che le 388 espressioni in linea, le 46 formule isolate e i 65 identificatori di sezione conservano il testo e l’ordine originari. Le prove degli esercizi distinguono il conteggio delle porte da quello delle istruzioni sul registro. Quando la consegna richiede una trasformazione, il laboratorio verifica anche le fasi relative tra ingressi diversi. Le prove nelle due lingue comprendono soluzioni equivalenti e programmi che riproducono le probabilità richieste senza eseguire le operazioni assegnate.

Si sono eseguite le sette serie di prove in Chromium, ripartite fra quattro processi. I controlli specifici delle singole tappe, compresi quelli sulle figure a 320, 360, 390 e 1366 pixel di larghezza, sono descritti nel registro. Dopo la conclusione delle prove Playwright ha segnalato, alla chiusura di alcuni processi, che una connessione era ancora in fase di inizializzazione. I processi di controllo sono terminati con codice zero.

## Meccanica, Fenomeni e Matematica nella 1.9.11

Le [tappe 11–16 della rilettura italiana](../rilettura-italiana.md) comprendono 19 lezioni e tre raccolte con sette esempi. Dei 151 titoli di sezione ne sono cambiati 137. Il confronto con la 1.9.10 conferma che gli identificatori di sezione, le fonti, le istruzioni dei programmi e i risultati attesi sono invariati.

Su 1.431 espressioni in linea sono cambiate la disuguaglianza per la stima della soglia nell’effetto Zenone in M.9 e le parentesi di due rapporti in M.10. Delle 214 formule isolate è cambiato soltanto l’arrotondamento del campo magnetico in M.10. Nel registro delle singole tappe sono indicati i passi della traduzione inglese che conservano la formulazione precedente.

La prova su telefono controlla che a 320 pixel di larghezza il titolo di M.5 e il testo della lezione rientrino nella pagina. Le prove degli indici verificano anche la distinzione fra Scott Aaronson e Dana Scott e fra la degenerazione degli autovalori e quella dei codici.

Le sette suite in Chromium sono state eseguite in tre gruppi. Alla chiusura del processo di controllo, dopo il completamento delle prove, Playwright ha segnalato una connessione ancora in fase di inizializzazione. I processi hanno restituito il codice di uscita zero.

## Ultime lezioni ed esempi di Algebra nella 1.9.10

La [tappa 10 della rilettura italiana](../rilettura-italiana.md) comprende l’intera lezione A.10, parte di A.11 e A.12 e i tre esempi di Algebra. Il confronto con la 1.9.9 conferma che restano invariati le 379 espressioni in linea, le 33 formule isolate, i 30 identificatori di sezione, le fonti, le istruzioni eseguibili e i risultati attesi. Sono cambiati 24 titoli di sezione.

Nelle tre lezioni si sono controllati i nove svolgimenti in entrambe le lingue a 320, 360, 390 e 1366 pixel di larghezza. A 320 e 360 pixel si è verificato che si possa scorrere fino alla fine della formula più lunga di A.11 senza spostare il resto della lezione. La prova su telefono del laboratorio ora comprende l’apertura di tutti e tre gli svolgimenti di A.11.

## Prime nove lezioni di Algebra nella 1.9.9

Le [tappe 07–09 della rilettura italiana](../rilettura-italiana.md) comprendono le lezioni da A.1 ad A.9, le 29 didascalie, i commenti ai nove programmi e i 27 problemi con i relativi svolgimenti. Dei 91 titoli di sezione ne sono stati riformulati 88.

Il confronto con la 1.9.8 sui nove sorgenti conferma che le 1.291 espressioni matematiche in linea, le 161 formule isolate e i 91 identificatori di sezione compaiono nello stesso ordine. Restano invariati le fonti, le istruzioni eseguibili e i risultati attesi. Nelle singole tappe si sono controllate le probabilità dei programmi e l’apertura degli svolgimenti a 360 e 1366 pixel di larghezza. Si sono seguiti in entrambe le lingue i rinvii degli indici e si è verificato che le figure rientrino nelle cornici anche a 320 e 390 pixel.

## Origini della meccanica quantistica nella 1.9.8

Le [tappe 03–06 della rilettura italiana](../rilettura-italiana.md) comprendono le dieci lezioni di Origini, i tre esempi, ventisei didascalie e trenta domande con le rispettive risposte. Sono stati riformulati 74 titoli di sezione.

Il confronto con la 1.9.7 sugli undici sorgenti Markdown conferma che le 242 espressioni matematiche in linea, le 41 formule isolate e i 94 identificatori di sezione compaiono nello stesso ordine. Restano invariati le fonti, le istruzioni dei sette programmi e i risultati attesi. Si sono controllati in entrambe le lingue i rinvii degli indici per Simon, Howard e Robertson. Per le ultime tre lezioni si è verificato che le sette figure, compresa quella con i sedici valori della quantità S, rientrino nelle rispettive cornici a 320, 360, 390 e 1366 pixel di larghezza.

## Fondamenti classici nella 1.9.7

Le [prime due tappe della rilettura italiana](../rilettura-italiana.md) comprendono le cinque lezioni del modulo 0 e i due esempi della raccolta. La revisione ha interessato anche le undici didascalie, i commenti ai sette programmi e i cinque esercizi. Nelle tre lezioni finali e nella raccolta sono cambiati undici titoli di sezione.

Il confronto con la 1.9.6, condotto sui sei sorgenti Markdown del modulo, conferma che le 100 espressioni matematiche in linea, le 15 formule isolate, i 25 identificatori di sezione e le fonti coincidono nello stesso ordine. Sono rimasti invariati anche le istruzioni eseguibili e i risultati attesi. Gli indici delle due lingue sono stati rigenerati senza intervenire sulla prosa inglese.

## Revisione dell’edizione italiana nella 1.9.6

Il confronto con la 1.9.5 ha riguardato i 68 file delle lezioni, le 12 raccolte di esempi, la guida e il glossario. Nei 753 titoli e sottotitoli di questi file sono comprese le voci del glossario e le intestazioni degli esercizi. La revisione ha modificato 258 titoli nelle lezioni e 15 nelle raccolte di esempi. Le 59 sezioni dedicate al confronto con l’informatica classica hanno ora titoli specifici.

La revisione delle didascalie ha interessato tutte le 142 figure delle lezioni e 90 figure del glossario. Per le animazioni, una stessa didascalia accompagna le diverse fasi. Le brevi indicazioni sui singoli fotogrammi e i commenti del codice restano distinti dal testo espositivo.

Nel confronto fra i sorgenti delle due versioni coincidono, file per file e nello stesso ordine, le formule in linea, le 544 formule isolate, i 669 identificatori di sezione e le fonti delle lezioni. Sono rimasti invariati i blocchi di codice e i risultati attesi. Gli indici sono stati rigenerati a partire dai testi aggiornati. Il controllo si riferisce all’edizione italiana. L’edizione inglese conserva la propria redazione.

## Prove di regressione della 1.9.5

- `tests/unit/circuit.test.mjs` controlla la scelta del ramo durante le misure e nei cicli, anche con `else`. Confronta inoltre la registrazione di un circuito lungo con quella dello stesso programma su un solo qubit attivo. Gli stati intermedi vengono ricostruiti conservando gli esiti delle misure e i rami scelti in precedenza.
- `tests/browser/laboratory.py` verifica il risultato 0 sia nella tabella sia nell’esecuzione per passi quando il bit di controllo cambia durante il blocco. Controlla il segno di `inv @ s` nel racconto e nella matrice, le 128 ampiezze che passano alla metà alta del registro e l’avviso quando il pannello esclude il 50% della probabilità. Verifica anche che un cambio di lezione e un cambio di lingua annullato conservino il testo modificato.
- I cinque controesempi degli esercizi 2.2, 3.1, 7.2, 7.3 e 8.4 vengono respinti nelle due lingue, nel browser e nei test delle lezioni. Per ripetere la prova usare il secondo blocco `sbagliata` di ciascuna lezione. Le prove unitarie includono programmi equivalenti scritti in modo diverso e una correzione che funziona soltanto per lo stato proposto.
- L’indice dell’aggiunta di una matrice contiene sei rinvii matematici in entrambe le lingue. La prova in `tests/unit/glossary.test.mjs` esclude esplicitamente le quattro corrispondenze estranee.
- La prova senza rete controlla il messaggio di disponibilità nelle due lingue e l’apertura delle pagine dopo la disconnessione.

### Controlli supplementari eseguiti durante la revisione

Sono stati ripetuti i 206 programmi delle due lingue con otto semi. Su 16.384 passi lo scarto massimo della somma delle probabilità da 1 è inferiore a 1,2 × 10⁻¹⁴. Per 250 circuiti unitari di 24 porte, da uno a cinque qubit, il confronto con matrici dense in NumPy ha dato uno scarto massimo inferiore a 1,3 × 10⁻¹⁵ nelle ampiezze. Un controllo separato su 64 piccoli programmi condizionali ha verificato entrambi gli esiti di una misura interna.

Per misurare la memoria dei vettori, usare `node --expose-gc` e registrare `qubit[12] q; for int i in [0:2999] { x q[0]; }`. Tenendo viva la registrazione, confrontare `process.memoryUsage().arrayBuffers` prima e dopo `record`, chiamando `global.gc()` prima di ogni lettura. In questa prova l’incremento è passato da 187,6 a 15,7 MiB. La misura riguarda i buffer di Node.js ed esclude il resto della pagina. Su un secondo circuito con 2.742 passi e misure, il confronto con la registrazione integrale ha dato valori identici per le ampiezze e i bit, anche dopo 130 salti. In Chromium con schermo emulato di 360 × 740 pixel il motore ha restituito gli stati attesi in 14 punti del circuito da 3.000 porte. Resta da misurare il comportamento su un telefono fisico.

## Difetti delle versioni precedenti corretti durante il collaudo

- Un programma interrotto a metà di `OPENQASM` o con decine di migliaia di segni consecutivi causava un errore interno: ora riceve un messaggio.
- Tre tabelle e una serie di pulsanti avevano nomi mancanti o discordanti per i lettori di schermo.
- Sul telefono i nomi dei moduli sparivano dall’intestazione.
- Sul telefono la pagina dei crediti era più larga dello schermo. La prova non se ne accorgeva, perché confrontava la pagina con una larghezza che cresceva insieme a essa.
- Le scritte incise nelle figure avevano tutte la stessa dimensione, perché il foglio di stile prevaleva su quella indicata da ciascuna.
- In due figure del glossario le scritte dei termini non ancora trattati avevano un contrasto insufficiente.
- La sigla `s` e la sigla `t`, già nomi di porte, impedivano la compilazione di due circuiti del glossario: ora una prova li esegue tutti.
- Sul telefono il numero di una formula lunga si sovrapponeva alla formula: ora questa scorre e il numero la segue.
- Con una voce in più nel menu, fra 1430 e 1520 pixel di larghezza l’intestazione occupava due righe.
- Con i gruppi del menu, sul telefono il nome della parte aperta non era più al centro.
- Nell’indice dei nomi Reinhard Werner compariva nelle lezioni che nominano Werner Heisenberg.

## Limiti noti e parti non verificate

- La revisione della prosa delle versioni 1.9.1 e 1.9.2 è stata controllata automaticamente su programmi, formule isolate, tabelle, fonti e anni, che coincidono con quelli della 1.9.0. Con la 1.9.2 tutti i testi in italiano sono stati letti per esteso; di quelli in inglese sono stati riletti i soli passi modificati. I testi attendono la lettura degli autori.
- Con la 1.9.4 le lezioni italiane sono state rilette insieme a formule, dimostrazioni, programmi ed esercizi, confrontando i rinvii fra le parti. Sono stati ricalcolati con un programma separato i valori delle tabelle di Algebra 8 e di Meccanica 6 e 7, i salti del transmon, i tempi di decadimento, la polarizzazione dei nuclei; gli altri valori numerici sono stati controllati a mano o dalle prove unitarie. I passi modificati sono i soli riletti in inglese.
- La parte storica è fondata sulle opere indicate fra le fonti di ogni lezione, consultate in parte direttamente e in parte attraverso le voci della Stanford Encyclopedia of Philosophy, riassunti e rassegne storiografiche. Le posizioni degli storici su Planck provengono dalla rassegna di Olivier Darrigol; i libri di Klein, Kuhn, Bachelard e Lakatos non sono stati letti.
- Per «Origini» e per i moduli da 0 a 8 il controllo delle voci bibliografiche e delle notizie, con ciò che resta senza riscontro, è in [fonti/storia.md](../fonti/storia.md).
- La bibliografia comprende 77 opere e 67 collegamenti DOI, inclusi i due documenti NIST. Il precedente collaudo riporta 65 controlli su Crossref. Questa revisione distingue il conteggio dei collegamenti dalla verifica bibliografica, che non è stata ripetuta integralmente. I commenti si fondano sulle lezioni, sui riassunti e sulla conoscenza generale delle opere: la maggior parte non è stata riletta per intero, e i giudizi attendono la lettura degli autori.
- In Algebra e Meccanica le notizie storiche sono state riscontrate in parte sulle opere e in parte su fonti secondarie; quelle sul problema di Sun Zi e sull’attacco di Håstad provengono da fonti secondarie. Le lezioni attendono la lettura degli autori.
- Firefox, Safari e dispositivi veri: i passi sono nel [protocollo](protocollo.md).
- Le suite del browser sul sito pubblicato: sono state eseguite su un server locale con gli stessi file.
- La lettura dei file scaricati con Qiskit.
- I collegamenti alle slide e alle altre pagine esterne.
- axe-core decide soltanto una parte dei criteri di accessibilità.
