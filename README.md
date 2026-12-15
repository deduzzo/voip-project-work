# Console VoIP

Simulatore di telefonia IP in HTML, CSS e JavaScript. Inventario, chiamate, display, audio e terminale funzionano nel browser con dati di esempio. La pagina non contatta telefoni o centrali SIP e non richiede accesso a microfono o fotocamera.

[Apri la console](https://deduzzo.github.io/voip-project-work/console/) · [Guida ai comandi](docs/console.md) · [Verifiche nel browser](docs/verifica.md)

## Avvio locale

1. [Scarica il progetto in formato ZIP](https://github.com/deduzzo/voip-project-work/archive/refs/heads/main.zip) ed estrai la cartella.
2. Apri `console/index.html` in un browser con supporto per Canvas e Web Audio.

Tutte le risorse della simulazione sono incluse nel progetto. Per l’avvio offline non servono un server HTTP, Node.js o una fase di compilazione.

![Inventario, log degli eventi e contatori della prova audio con perdita del 10%.](docs/console.png)

## Funzioni e dati

| Modulo | Comportamento |
| --- | --- |
| Inventario | La scansione simulata mostra cinque schede predefinite con IP, modello, nome sul display, interno e firmware. La selezione iniziale è DEMO 03, modello 6867i, interno 9003. |
| Display e tastiera | Canvas visualizza le cifre digitate, lo squillo, la risposta, la durata della conversazione e la chiusura. |
| Audio | Web Audio genera tre segnali di prova. Il comando **Salva WAV** esporta il segmento registrato in PCM mono a 16 bit e 8 kHz. |
| Terminale | La shell interpreta un elenco chiuso di comandi. `cat telefono` mostra la scheda selezionata e `cat audio` restituisce i contatori della prova corrente. |
| Esportazione | L’inventario è disponibile in JSON, Markdown e PDF tramite stampa. Il diario esporta in JSON gli ultimi 200 eventi della sessione. |

## Scenari audio

Ogni traccia dura 8 secondi. Il simulatore divide il segnale in 400 blocchi da 20 ms, ciascuno di 160 campioni. Ogni blocco rappresenta un pacchetto RTP simulato.

| Scenario | Ricevuti | Persi | Segnale |
| --- | ---: | ---: | --- |
| Melodia completa | 400 | 0 | Melodia con pause |
| Perdita del 10% | 360 | 40 | Blocchi mancanti sostituiti da zeri per conservare la durata |
| Silenzio digitale | 400 | 0 | Tutti i campioni a zero |

## Display e LED

**Show** riproduce due volte un estratto di *Für Elise* di 13,5 secondi. L’animazione dei LED segue la riproduzione. Al termine, l’immagine rimane sul display fino al riavvio del telefono virtuale.

Le due viste derivano dallo stesso file grafico di 307.200 byte. Il display usa 320 × 240 pixel a 32 bit e l’anteprima verticale usa 320 × 480 pixel a 16 bit.

![Display virtuale e anteprima verticale durante la riproduzione audio.](docs/show.png)

## Test automatici

I test richiedono Node.js 22 o successivo. Avviali dalla radice del progetto.

```sh
npm test
```

La [suite di test](test/) usa `node:test` senza dipendenze esterne e verifica l’inventario, le risposte del terminale, i segnali audio, l’esportazione WAV e le risorse multimediali.
