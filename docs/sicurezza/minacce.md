# Modello delle minacce

## Ambito della verifica

Il browser scarica da GitHub Pages i file statici del sito ed esegue localmente i programmi del laboratorio. Il progetto non dispone di server propri, di un sistema di autenticazione o di un archivio remoto per i dati di chi studia. Il codice non contiene segreti.

Per valutare l’integrità delle pagine e dei programmi occorre considerare sia i controlli eseguiti dal browser sia la gestione dell’account GitHub con cui si pubblica il sito. A ciascuna minaccia la tabella associa le [protezioni del laboratorio](protezioni.md) e le condizioni che ne limitano l’efficacia.

| Minaccia | Controlli | Rischi residui |
|---|---|---|
| Accesso non autorizzato all’account o al repository | I flussi di lavoro dispongono dei soli permessi necessari e identificano ciascuna azione mediante il commit corrispondente. | La protezione dell’account e le regole per il ramo `main` dipendono dalla [configurazione di GitHub](configurazione.md). |
| Alterazione dei file sul server o durante il trasferimento | Il sito usa HTTPS, le pagine dichiarano le impronte SRI degli script e dei fogli di stile e `sw.js` controlla le copie locali. | L’attendibilità del confronto dipende dall’integrità delle impronte pubblicate con le pagine. Per i moduli importati da altri moduli la verifica delle copie è affidata a `sw.js`. |
| Programma o collegamento di provenienza incerta | Il compilatore interpreta il programma nel linguaggio del laboratorio. Il sito limita le risorse del calcolo e applica le regole di *Trusted Types* nei browser compatibili. | Con un numero di qubit prossimo al massimo consentito il calcolo può impegnare il processore per alcuni secondi. |
| Incorporazione del sito in una pagina esterna | Il laboratorio si avvia in una cornice soltanto alle condizioni previste per il sito personale di Marzio De Corato. | La pagina di ingresso e i crediti, dai quali si accede ad altre pagine tramite collegamenti, rimangono visibili anche in una cornice. |
| Interferenze fra siti della stessa origine | Il service worker verifica l’impronta delle copie prima di riutilizzarle. | Altri siti della stessa origine possono incidere sulla disponibilità delle copie, sulla scelta del tema e sull’ambito di azione dei service worker. Un dominio dedicato consentirebbe di separare i siti. |
| Alterazione degli strumenti di sviluppo | Le versioni delle dipendenze sono fissate e `package-lock.json` ne riporta le impronte. I flussi eseguono `npm ci --ignore-scripts`. | Ogni aggiornamento delle dipendenze richiede una valutazione prima di essere accettato. |
| Uso improprio degli esperimenti di crittografia | Le lezioni e i crediti spiegano la finalità didattica degli esempi, che impiegano valori numerici molto piccoli. | Chi utilizza gli esempi al di fuori del laboratorio potrebbe ritenerli adatti a proteggere dati reali. |

Nei browser privi di *Trusted Types* rimangono in vigore le altre direttive della *Content Security Policy*, comprese quelle che vietano gli script inseriti nel testo della pagina e l’esecuzione di codice costruito da stringhe.

## Prove

Le prove unitarie verificano i [vincoli comuni alle pagine](../../tests/unit/pages.test.mjs) e la [gestione dei dati in ingresso](../../tests/unit/robustness.test.mjs). In Chromium si esaminano il [comportamento delle pagine](../../tests/browser/attacks.py) e la [consultazione senza rete](../../tests/browser/offline.py). I risultati riguardano le condizioni e i dati di prova descritti nei singoli controlli. In condizioni diverse possono manifestarsi difetti che il collaudo non ha rilevato.
