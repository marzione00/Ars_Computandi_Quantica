# Provenienza e licenze dei componenti

Il linguaggio del laboratorio, il simulatore, le viste e gli esperimenti sono stati sviluppati per *Ars Computandi Quantica*. Per alcuni elementi dell’interfaccia e per gli strumenti di sviluppo gli autori hanno adattato componenti di due loro progetti precedenti. Il sito distribuisce con le pagine tutte le risorse necessarie alla consultazione.

## Ars Programmandi

I file indicati nella tabella derivano dalla versione 5.0.1 di [*Ars Programmandi*](https://github.com/marzione00/Ars_Programmandi) di Marzio De Corato, pubblicata nel 2026 con licenza [CC BY-NC-SA 4.0](../LICENSE).

| File o gruppo di file | Adattamento per il laboratorio |
|---|---|
| `site/assets/common/theme.css`, `fonts.css`, `signature.css` | La tavolozza comprende i colori delle fasi e l’intestazione è suddivisa in tre sezioni. |
| `site/assets/common/markdown.mjs`, `math.mjs` | La composizione delle formule comprende ket, bra e matrici. |
| `site/assets/common/i18n.mjs`, `dom.mjs`, `theme.js`, `theme-button.mjs`, `guard.js` | Dei moduli originali si sono conservate le funzioni utilizzate dalle pagine del volume. |
| `site/assets/lab/page/lab.css`, `site/assets/lab/lessons/lessons.css`, `notes.mjs` | I fogli di stile e le annotazioni dei programmi sono stati adattati a un laboratorio con un solo linguaggio. |
| `tools/translations.mjs`, `english_pages.mjs`, `version.mjs`, `verify_release.py`, `check.py` | Gli strumenti di traduzione, gestione delle versioni e verifica operano sulle pagine del volume. |
| Configurazione di Prettier, ESLint e Ruff, flussi in `.github/workflows/`, prove e documentazione | La configurazione degli strumenti e l’organizzazione delle prove e dei documenti riprendono quelle del progetto originario. |

## SistemiLab

Lo sfondo a esagoni, definito in `site/assets/common/background.js`, proviene da [*SistemiLab*](https://github.com/marzione00/Archittetura_PUB_) di Marzio De Corato e Danilo Bruschi, 2026, distribuito con licenza [CC BY-NC-SA 4.0](../LICENSE).

I simboli di `site/assets/images/symbols.svg` sono disegni originali che lo script `tools/symbols.py` genera secondo le convenzioni grafiche di *SistemiLab*. Al progetto appartengono anche il marchio originale `mark.svg` e le icone che ne derivano.

## Caratteri

Chakra Petch, IBM Plex Sans e IBM Plex Mono sono distribuiti con licenza SIL Open Font License 1.1. I testi delle licenze si trovano nella [cartella dei caratteri](../site/assets/fonts/) e in [LICENSES/](../LICENSES).

## Strumenti di sviluppo

Chi modifica il progetto installa i pacchetti elencati in [package.json](../package.json) e in [tests/requirements.txt](../tests/requirements.txt) per lo sviluppo e il collaudo. Il repository e il sito pubblicato non includono i pacchetti installati. Fra gli strumenti di verifica, axe-core è impiegato nelle prove di accessibilità ed è distribuito con licenza MPL 2.0.

## Marchi

OpenQASM è un progetto indipendente. I nomi citati nelle lezioni appartengono ai rispettivi titolari, che non hanno approvato questo sito.
