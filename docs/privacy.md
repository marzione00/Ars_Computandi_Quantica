# Informazioni tecniche sul trattamento dei dati

Il browser scarica i file del sito ed esegue localmente i programmi del laboratorio. Per la consultazione non occorre un account. Il sito non usa cookie, banche dati remote o strumenti di analisi delle visite. Il servizio che distribuisce i file, [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection), registra per ragioni di sicurezza l’indirizzo IP di chi visita il sito. Il trattamento dei dati da parte di GitHub è descritto nella sua [informativa sulla privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Dati sul dispositivo

| Dato | Posizione nel browser |
|---|---|
| Tema chiaro o scuro | Chiave `lab-tema` di `localStorage` |
| File per la consultazione senza rete | Archivio di Cache Storage il cui nome inizia con `computandi-quantica` |

Poiché *Ars Computandi Quantica* e *Ars Programmandi* hanno la stessa origine (`https://marzione00.github.io`), le loro pagine accedono agli stessi archivi del browser. La scelta del tema vale per entrambi i siti. Cancellando i dati di questa origine nelle impostazioni del browser si eliminano anche la preferenza per il tema e i file per la consultazione senza rete.

## Programmi e collegamenti

Per conservare il programma prima di chiudere la pagina o sostituire il contenuto dell’editor, si può salvarlo in un file con **Scarica .qasm** oppure copiarne l’indirizzo con **Copia collegamento**. Nel secondo caso il programma è contenuto nel frammento dell’indirizzo, dopo il segno `#`. Il browser omette il frammento dalla richiesta HTTP, ma chi riceve il collegamento può leggere l’intero programma.

Le slide e le opere citate possono rinviare a siti esterni, ciascuno con la propria informativa. La direttiva `no-referrer` impedisce al browser di comunicare a questi siti l’indirizzo della pagina di provenienza.

Questa nota descrive il funzionamento del sito. Per l’impiego in un corso universitario, l’informativa di competenza dell’ateneo spetta al titolare del trattamento.
