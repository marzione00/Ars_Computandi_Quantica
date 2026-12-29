# Politica di sicurezza

Le correzioni di sicurezza riguardano soltanto la versione pubblicata sul sito. Il [rapporto di collaudo](../docs/collaudo/rapporto.md) indica a quale versione si riferiscono le prove e ne riporta gli esiti.

Il laboratorio ha finalità didattiche. Il generatore di numeri casuali, gli esempi di BB84 e RSA e la cifratura con errori sono inadatti a proteggere dati reali.

## Segnalazione di una vulnerabilità

Se nel repository è disponibile la funzione **Security → Report a vulnerability**, la segnalazione va inviata in forma privata tramite GitHub. In alternativa si può scrivere all’autore ai recapiti istituzionali. Finché il problema rimane aperto, i dettagli della vulnerabilità devono restare riservati e vanno omessi dalle discussioni pubbliche, comprese le issue.

Per consentire a chi cura il sito di riprodurre il problema, nella segnalazione si indicano la versione del laboratorio, il browser e il sistema operativo, le operazioni compiute, il risultato osservato e quello atteso. Le prove vanno condotte su una copia locale, senza generare traffico su GitHub.

## Verifica e correzione

Una volta riprodotto il difetto in locale, si prepara la correzione su un ramo separato e si aggiunge una prova che rilevi l’eventuale ricomparsa del problema. La pubblicazione della nuova versione segue il superamento di tutte le verifiche. Non è previsto un termine di risposta garantito.

Il [modello delle minacce](../docs/sicurezza/minacce.md) descrive i rischi considerati nel progetto. Le [istruzioni di configurazione](../docs/sicurezza/configurazione.md) riguardano le impostazioni del repository e dell’account GitHub.
