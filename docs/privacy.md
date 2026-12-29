# Informazioni tecniche sul trattamento dei dati

Il laboratorio esegue i programmi nel browser. Il sito è statico, non richiede un account e non usa cookie, banche dati remote o strumenti di analisi delle visite. Il servizio che distribuisce i file, [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection), registra per ragioni di sicurezza l’indirizzo IP di chi visita il sito. Il trattamento dei dati da parte di GitHub è descritto nella sua [informativa sulla privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Dati sul dispositivo

| Dato | Posizione nel browser |
|---|---|
| Tema chiaro o scuro | Chiave `lab-tema` di `localStorage` |
| File per la consultazione senza rete | Archivio di Cache Storage il cui nome inizia con `computandi-quantica` |

Per rimuovere entrambi gli elementi, cancellare i dati del sito nelle impostazioni del browser. Le pagine che condividono la stessa origine, come *Ars Computandi Quantica* e *Ars Programmandi* su `https://marzione00.github.io`, hanno accesso allo stesso archivio. La scelta del tema vale per entrambi i siti.

## Programmi e collegamenti

Il programma che si sta modificando rimane nell’editor finché la pagina è aperta. Per conservarlo si può scaricare un file con **Scarica .qasm** oppure usare **Copia collegamento**. Il secondo comando inserisce il programma nel frammento dell’indirizzo, dopo il segno `#`. Il browser omette il frammento dalla richiesta HTTP, ma chi riceve il collegamento può leggere l’intero programma.

Le slide e le opere citate possono rinviare a siti esterni, ciascuno con la propria informativa. La direttiva `no-referrer` impedisce al browser di comunicare a questi siti l’indirizzo della pagina di provenienza.

Questa nota descrive il funzionamento del sito. Per l’impiego in un corso universitario, l’informativa di competenza dell’ateneo spetta al titolare del trattamento.
