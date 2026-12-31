# Politica di sicurezza

Il progetto applica le correzioni di sicurezza alla sola versione pubblicata sul sito. Per identificare la versione sottoposta alle prove e consultarne gli esiti si rimanda al [rapporto di collaudo](../docs/collaudo/rapporto.md).

Il laboratorio ha finalità didattiche. Il generatore di numeri casuali, gli esempi di BB84 e RSA e la cifratura con errori sono inadatti a proteggere dati reali.

## Segnalazione di una vulnerabilità

La segnalazione va inviata in forma privata tramite **Security → Report a vulnerability**, se la funzione è disponibile nel repository, oppure ai recapiti istituzionali dell’autore. Finché il problema rimane aperto, i dettagli della vulnerabilità devono restare riservati e vanno omessi dalle discussioni pubbliche, comprese le issue.

Per consentire a chi cura il sito di riprodurre il problema, indicare la versione del laboratorio, il browser e il sistema operativo utilizzati. Descrivere in ordine le operazioni compiute e precisare in che cosa il risultato osservato differisca da quello atteso. Le prove vanno condotte su una copia locale, senza generare traffico su GitHub.

## Verifica e correzione

Una volta riprodotto il difetto in locale, si prepara la correzione su un ramo separato e si aggiunge una prova che ne rilevi l’eventuale ricomparsa. La nuova versione viene pubblicata dopo il superamento di tutte le verifiche. Non è previsto un termine di risposta garantito.

Il [modello delle minacce](../docs/sicurezza/minacce.md) descrive i rischi considerati nel progetto. Le [istruzioni di configurazione](../docs/sicurezza/configurazione.md) riguardano le impostazioni del repository e dell’account GitHub.
