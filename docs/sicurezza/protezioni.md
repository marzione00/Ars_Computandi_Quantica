# Protezioni del laboratorio

## Lettura dei programmi

Il compilatore traduce il programma dell’editor in una sequenza di operazioni sul registro. Quando si apre un [collegamento condiviso](../privacy.md), il laboratorio inserisce il testo nell’editor e, se il programma è valido, disegna il circuito e prepara la sequenza di stati che si può esaminare con **Passo**. Con **Esegui** si calcola la distribuzione degli esiti.

Il calcolo avviene nel browser. Il compilatore tratta il testo come sorgente nel linguaggio del laboratorio, senza interpretarlo come JavaScript o HTML né inviarlo in rete. Il numero di qubit e di operazioni, la profondità di annidamento e la lunghezza dei collegamenti sono soggetti a limiti. Se un limite viene superato, il laboratorio segnala il problema.

## Risorse e contenuti delle pagine

Tutte le pagine adottano la stessa *Content Security Policy*. Gli script, i fogli di stile, le immagini e i caratteri devono provenire dalla stessa origine della pagina, alla quale sono limitate anche le connessioni. La politica vieta di inserire script e stili direttamente nel testo della pagina, di inviare moduli e di incorporare oggetti o cornici.

Nei browser che supportano *Trusted Types*, la direttiva `require-trusted-types-for 'script'` impone ulteriori vincoli alle funzioni che interpretano stringhe come codice o marcatura. La regola definita in [guard.js](../../site/assets/common/guard.js) ammette come indirizzo di script soltanto quello del service worker `sw.js` e consente di passare la marcatura al solo analizzatore `DOMParser`.

Per visualizzare le lezioni, [dom.mjs](../../site/assets/common/dom.mjs) ricostruisce il testo a partire dagli elementi ammessi. Degli attributi presenti nel documento analizzato conserva soltanto quelli previsti per la composizione delle formule in MathML.

## Integrità dei file e copie locali

Per gli script e i fogli di stile richiamati direttamente dalle pagine, il browser confronta l’impronta della risorsa con quella dichiarata nella pagina (*Subresource Integrity*, SRI). Il file [SHA256SUMS](../../site/SHA256SUMS) raccoglie le impronte dei file pubblicati.

Il service worker [sw.js](../../site/sw.js) verifica l’impronta di ogni copia conservata nel browser prima di riutilizzarla. Se l’impronta differisce da quella prevista, il service worker tenta di recuperare il file dalla rete.

## Apertura all’interno di un’altra pagina

Quando il laboratorio si apre in una cornice, [portal.mjs](../../site/assets/common/portal.mjs) ne consente l’avvio solo se la pagina che lo contiene direttamente è quella principale e risponde da una delle due origini ammesse per il sito personale di Marzio De Corato.

Il [modello delle minacce](minacce.md) riassume i limiti di queste protezioni. Le [istruzioni di configurazione](configurazione.md) descrivono gli interventi a carico di chi amministra il repository.
