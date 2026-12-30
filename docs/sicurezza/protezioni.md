# Protezioni del laboratorio

## Lettura dei programmi

All’apertura di un [collegamento condiviso](../privacy.md), il laboratorio inserisce nell’editor il programma contenuto nel frammento dell’indirizzo. Se la compilazione riesce, il laboratorio disegna il circuito e prepara la sequenza di stati che si può esaminare con **Passo**. Con **Esegui** si calcola la distribuzione degli esiti.

Il compilatore opera nel browser e interpreta il testo secondo le regole del linguaggio del laboratorio, senza eseguirlo come JavaScript, trattarlo come HTML o trasmetterlo in rete. Il laboratorio limita il numero di qubit e di operazioni e la profondità di annidamento delle espressioni e dei blocchi.

Se il programma è troppo lungo per essere incluso nell’indirizzo, **Copia collegamento** suggerisce di scaricarlo in un file. All’apertura di un indirizzo, se il frammento supera il limite consentito o non si può decodificare, il laboratorio carica il programma iniziale.

## Risorse e contenuti delle pagine

Tutte le pagine adottano la stessa *Content Security Policy*. Gli script, i fogli di stile, le immagini e i caratteri devono provenire dalla stessa origine della pagina, alla quale sono limitate anche le connessioni. La politica vieta di inserire script e stili direttamente nel testo della pagina, di inviare moduli e di incorporare oggetti o cornici.

Nei browser che supportano *Trusted Types*, la direttiva `require-trusted-types-for 'script'` impone ulteriori vincoli alle funzioni che interpretano stringhe come codice o marcatura. La regola definita in [guard.js](../../site/assets/common/guard.js) ammette come indirizzo di script soltanto quello del service worker `sw.js` e consente di passare la marcatura al solo analizzatore `DOMParser`.

Per comporre la pagina della lezione, [dom.mjs](../../site/assets/common/dom.mjs) ricostruisce il testo a partire dagli elementi ammessi e conserva soltanto gli attributi previsti per la composizione delle formule in MathML.

## Integrità dei file e copie locali

Per gli script e i fogli di stile richiamati direttamente dalle pagine, il browser confronta l’impronta della risorsa con quella dichiarata nella pagina (*Subresource Integrity*, SRI). Il file [SHA256SUMS](../../site/SHA256SUMS) raccoglie le impronte dei file pubblicati.

Il service worker [sw.js](../../site/sw.js) verifica l’impronta di ogni copia conservata nel browser prima di riutilizzarla. Se l’impronta differisce da quella prevista, il service worker tenta di recuperare il file dalla rete.

## Apertura all’interno di un’altra pagina

Se un’altra pagina incorpora il laboratorio, [portal.mjs](../../site/assets/common/portal.mjs) ne consente l’avvio a due condizioni. La pagina che contiene direttamente il laboratorio deve essere quella principale e deve provenire da una delle due origini ammesse per il sito personale di Marzio De Corato.

Il [modello delle minacce](minacce.md) riassume i limiti di queste protezioni. Le [istruzioni di configurazione](configurazione.md) descrivono gli interventi a carico di chi amministra il repository.
