# Pubblicazione e controlli

## Pubblicazione su GitHub Pages

A ogni aggiornamento di `main`, il flusso [Pubblica](../.github/workflows/pubblica.yml) verifica lo stile del codice e l’integrità dei file ed esegue le prove unitarie. GitHub Actions pubblica il contenuto di `site/` solo se tutte le verifiche riescono. In caso di errore rimane disponibile la versione precedente.

Alla prima configurazione del repository aprire **Settings → Pages** e, nella sezione **Build and deployment**, selezionare **GitHub Actions** come **Source**. Dalla scheda **Actions** si può avviare manualmente il flusso **Pubblica**.

## Consultazione locale

Dalla cartella principale del progetto avviare il server HTTP e aprire <http://127.0.0.1:8000/> nel browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Perché il browser possa caricare i moduli, aprire l’indirizzo del server locale ed evitare l’apertura diretta dei file con `file://`. Per verificare anche la copia senza rete occorre HTTPS, poiché il laboratorio registra il *service worker* solo con questo protocollo. La prova `offline` avvia a tale scopo un server HTTPS locale.

## Verifiche

Dopo la [preparazione dell’ambiente](sviluppo.md#preparazione), il comando seguente esegue le prove unitarie e verifica le impronte SHA-256 e gli attributi di integrità delle risorse (SRI).

```sh
python3 tools/check.py
```

Con `--style` si aggiungono i controlli di Prettier, ESLint e Ruff. L’opzione `--browser` avvia anche le prove in Chromium, che richiedono Playwright e OpenSSL. Indicando i nomi di uno o più gruppi di prove dopo `--browser` si limita a quei gruppi la sola parte del collaudo eseguita nel browser. Se manca un programma necessario, la verifica si interrompe e ne indica il nome.

[Esiti e limiti del collaudo](collaudo/rapporto.md) · [Protocollo manuale](collaudo/protocollo.md)

## Preparazione di una versione

Il numero della versione identifica anche la copia conservata dal browser. Per distribuire i file aggiornati a chi ha già consultato il sito, occorre assegnare alla nuova pubblicazione un numero distinto.

1. Aggiornare i sorgenti in `site/` e le traduzioni secondo le [convenzioni del progetto](struttura.md#le-due-lingue).
2. Sostituire `X.Y.Z` con il nuovo numero di versione ed eseguire `node tools/version.mjs X.Y.Z`. Il comando aggiorna `package.json`, `CITATION.cff`, il README, `site/sw.js` e i crediti italiani.
3. In `package-lock.json` riportare lo stesso numero nei due campi `version` del progetto, alla radice e in `packages[""]`. Registrare le modifiche nella [cronologia](cronologia.md) sotto il titolo `## X.Y.Z`, con il numero scelto.
4. Eseguire `npm run format` e quindi `npm run refresh`. Il secondo comando rigenera anche i crediti inglesi e calcola le impronte sul contenuto definitivo dei file.
5. Con `python3 tools/check.py --style --browser` eseguire il collaudo completo e riportarne gli esiti nel [rapporto](collaudo/rapporto.md).
6. Aprire una pull request verso `main`. Dopo il merge, controllare che il flusso **Pubblica** abbia completato sia le verifiche sia la pubblicazione. Confrontare il numero di versione nei crediti italiani e inglesi del sito con quello di `package.json`.

Durante il trasferimento della nuova copia, le schede già aperte continuano a usare la versione precedente. Completato il trasferimento, chiudere tutte le schede del sito e riaprirlo. Per verificare l’avvenuto aggiornamento anche senza rete, disattivare la connessione e controllare il numero di versione nei crediti delle due edizioni.
