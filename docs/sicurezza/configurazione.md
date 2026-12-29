# Configurazione del repository

La pubblicazione tramite GitHub Actions è attiva dal 26 dicembre 2026. Le altre impostazioni elencate di seguito si gestiscono su GitHub e le caselle vuote indicano che il loro stato resta da verificare.

## Pubblicazione su GitHub Pages

- [x] In **Settings → Pages**, alla voce **Source**, è selezionato **GitHub Actions**.

Quando si aggiorna `main`, il flusso [pubblica.yml](../../.github/workflows/pubblica.yml) esegue i controlli anche se Pages è disattivato. In tal caso la pubblicazione viene omessa. Se si avvia il flusso manualmente, al superamento dei controlli segue comunque un tentativo di pubblicazione.

## Impostazioni consigliate

- [ ] Attivare **Enforce HTTPS** in **Settings → Pages**.
- [ ] Proteggere l’account con una passkey o un secondo fattore e conservare a parte i codici di recupero.
- [ ] In **Settings → Rules → Rulesets**, definire per `main` una regola che impedisca di cancellare il ramo o di riscriverne la cronologia e richieda il superamento del controllo `verifica`. Prevedere una procedura che consenta al titolare di intervenire in caso di necessità.
- [ ] In **Settings → Security**, abilitare la segnalazione privata delle vulnerabilità, gli avvisi sulle dipendenze e la ricerca di segreti.
- [ ] In **Settings → Actions**, limitare alla sola lettura i permessi predefiniti.
- [ ] Assegnare alle applicazioni collegate e ai token i soli permessi necessari e revocare le autorizzazioni inutilizzate.

## Modifiche al sito

Ogni nuova pagina adotta la stessa politica di sicurezza delle altre, carica `site/assets/common/guard.js` prima di ogni altro script e riporta autore e licenza. Per includerla nei controlli occorre aggiungerla all’elenco `PAGES` in [pages.test.mjs](../../tests/unit/pages.test.mjs).

Se la politica impedisce di caricare una risorsa, occorre adeguare la risorsa ai vincoli della pagina, evitando di introdurre `'unsafe-inline'`, `'unsafe-eval'` o autorizzazioni per altre origini. Dopo ogni modifica a `site/` si esegue `npm run refresh`.

## Gestione di un incidente

In caso di compromissione si sospende la pubblicazione su Pages, si revocano le credenziali, si ripristina il sito a partire da un commit di provenienza accertata e si informa chi lo utilizza. Per le segnalazioni si segue la [politica di sicurezza](../../.github/SECURITY.md).
