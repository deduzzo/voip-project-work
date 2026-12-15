# Come verificare la console e il registro

Con Node.js 22 o successivo esegui `npm test` nella cartella estratta. La suite comprende i 15 test del registro descritti sotto e [10 test della console](../test/console.test.js). Questi ultimi verificano la corrispondenza fra i telefoni, le risposte della shell e il conteggio dei pacchetti nei tre scenari audio. Nessun test richiede un telefono.

## Verifica della console nel browser

Segui la [dimostrazione con T-02](console.md). Apri il diario con il pulsante di download e confronta gli eventi in ordine cronologico con quelli sullo schermo, dove il più recente compare in alto. Cambia telefono, apri la scheda nel registro e controlla che il codice coincida. Ricaricando la console inizi una nuova sessione.

## Verifica del registro

Il registro contiene dodici collaudi e otto verifiche al rinnovo. Poiché ogni riga corrisponde a un apparecchio, nella tabella devono comparire **12 telefoni**, anche se le osservazioni sono 20.

Puoi ripetere il confronto nel browser oppure eseguire i test da terminale. Le due verifiche coprono aspetti diversi dell’applicazione.

### Filtri ed esportazione nel browser

Apri `index.html` dalla cartella estratta. Lascia selezionati «Tutti i modelli» e «Tutti gli esiti».

| Passaggio | Risultato atteso |
| --- | --- |
| Seleziona T-02. | Al collaudo il profilo è P-02. Al primo rinnovo è P-01. Le due prove di servizio sono riuscite e la scheda indica «Difforme». |
| Seleziona T-04. | Il profilo è P-01 in entrambe le fasi. Al rinnovo la prova di servizio fallisce e la scheda indica «Da rivedere». |
| Seleziona Linea C nel filtro Modello. | Restano quattro telefoni, tutti «In attesa». Per nessuno è registrato il secondo controllo. |
| Premi **Esporta JSON**. | Il file `riepilogo-voip.json` riporta il modello selezionato, `totale` pari a 4, `in_attesa` pari a 4 e `rinnovati` pari a 0. |
| Lascia selezionata Linea C e scegli Confermato nel filtro Esito. | La tabella è vuota. Nessun telefono di questo modello ha una seconda osservazione. |
| Premi **Azzera filtri**. | Tornano visibili tutti e dodici i telefoni. |

## Risultati per modello

Questi valori si possono ricavare dalle [schede di esempio](../esempio.js) e confrontare con il [report di riferimento](report-esempio.json).

| Modello | Telefoni | Rinnovi registrati | Confermati | Difformi | In attesa | Da rivedere |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Linea A | 4 | 4 | 2 | 1 | 0 | 1 |
| Linea B | 4 | 4 | 3 | 1 | 0 | 0 |
| Linea C | 4 | 0 | 0 | 0 | 4 | 0 |
| **Totale** | **12** | **8** | **5** | **2** | **4** | **1** |

Il numero di rinnovi registrati indica quanti telefoni hanno una seconda osservazione. Per controllare il totale dei telefoni, somma soltanto le ultime quattro colonne.

## Test automatici e report da terminale

Usa Node.js 22 o successivo. Apri un terminale nella cartella che contiene `index.html` ed esegui i due comandi. Tutte le librerie necessarie sono incluse in Node.js.

```sh
node --test test/registro.test.js
node report.js
```

Il primo comando esegue [15 test automatici](../test/registro.test.js). Se tutte le verifiche riescono, nel riepilogo finale trovi 15 test superati e 0 falliti. Il secondo comando scrive nel terminale un documento JSON con i conteggi complessivi e il dettaglio per modello. L’esportazione del browser riporta invece i filtri attivi e i conteggi della selezione.

| Test | Che cosa verificano |
| ---: | --- |
| 5 | Conteggio iniziale e assegnazione dei quattro esiti. |
| 3 | Effetto di un nuovo rinnovo, precedenza di una prova fallita e conservazione di una difformità iniziale. |
| 1 | Il calcolo dà lo stesso risultato se si inverte l’ordine delle osservazioni e lascia intatti i dati di partenza. |
| 4 | Rifiuto di un telefono duplicato, di una fase duplicata, di un rinnovo isolato e del testo `"false"` al posto del valore booleano `false`. |
| 2 | Conteggi a zero per una selezione vuota e coerenza del report da terminale con il riepilogo. |

## Un caso da seguire nel codice

Il [test sul telefono T-09](../test/registro.test.js#L41-L48) lavora su una copia dei dati. Aggiunge a una scheda in attesa un rinnovo con servizio funzionante e profilo corretto. Le conferme passano da 5 a 6, le schede in attesa da 4 a 3 e i rinnovi registrati da 8 a 9. I telefoni restano 12.

Il risultato mostra che il programma sa aggiornare il conteggio quando arriva una nuova osservazione su un telefono già presente. Per valutare gli effetti di una manutenzione reale servirebbero gli esiti raccolti sulle postazioni interessate.

[Torna alla presentazione](../README.md) · [Leggi come funziona il registro](percorso.md) · [Consulta le regole](dati.md)
