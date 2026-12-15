# Come verificare la simulazione

Apri la [console VoIP](https://deduzzo.github.io/voip-project-work/console/) oppure estrai lo ZIP del progetto e apri `console/index.html` senza connessione. La [guida alla prova](console.md) descrive il percorso.

## Nel browser

| Azione | Risultato atteso |
| --- | --- |
| Ripeti la scansione | Le cinque righe conservano IP, modello, nome sul display, interno e firmware. |
| Seleziona DEMO 05 e apri Dati telefono | Compaiono il modello 6940, l’interno 9005 e l’indirizzo 192.0.2.15. |
| Seleziona DEMO 03 e avvia Show | Compaiono le due viste originali, le spie si animano e si sente *Für Elise*. |
| Attendi la fine del secondo passaggio | La musica si ferma, le spie si spengono e la scritta rimane visibile. |
| Cambia telefono, torna su DEMO 03 e riavvialo | La scritta appartiene solo alla scheda scelta e scompare al riavvio. |
| Simula una chiamata, rispondi e termina | Compare il cronometro e poco dopo la chiusura ricompare l’orologio. |
| Apri la tastiera e correggi una cifra | Il display segue la composizione. |
| Confronta la melodia e il silenzio | Il contatore raggiunge 400 in entrambi i casi. Il silenzio ha livello zero. |
| Riproduci la traccia con perdite e scegli `cat audio` | La shell riporta 360 pacchetti ricevuti e 40 persi. |
| Registra una parte della traccia | Salva WAV produce un file PCM mono a 8 kHz, limitato all’intervallo scelto. |
| Esporta i dati | La stampa, Markdown e JSON riportano le cinque schede. Il diario elenca gli eventi in ordine cronologico. |
| Apri le icone informative e le voci storiche | Le finestre riportano i riferimenti alla tesi e si chiudono con Esc. |

## Test automatici

Dalla radice del progetto esegui `npm test` con Node.js 22 o successivo. Non occorre installare dipendenze.

- [Inventario, shell e tracce sintetiche](../test/console.test.js) verificano le cinque schede, le risposte previste, i conteggi parziali e finali e i campioni dei blocchi mancanti.
- [Salvataggio WAV](../test/wav.test.js) controlla intestazione, conversione dei campioni e limiti del segmento.
- [Media e pagina offline](../test/media.test.js) controlla dimensioni e impronte delle due immagini, formato e durata della musica e riferimenti alle risorse locali.

Questi controlli descrivono il comportamento della simulazione. I riscontri raccolti sui telefoni della sede sono documentati separatamente nella tesi.
