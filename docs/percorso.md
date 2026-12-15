# Dal singolo telefono al resoconto di un gruppo

Nel lavoro sulla telefonia IP una difficoltà ricorrente è stata mantenere il legame fra un apparecchio e le osservazioni raccolte in momenti diversi. Il modello del telefono può rimanere invariato mentre le impostazioni cambiano. Il registro riprende questa idea e la applica a un caso didattico di manutenzione.

## Due osservazioni, una sola scheda

Nel caso di T-02 il tecnico ha annotato il profilo atteso P-02. Alla riconsegna il telefono presenta P-02 e il servizio funziona. Al primo rinnovo riceve P-01. La chiamata di prova riesce anche questa volta. Chi consulta solo la colonna del servizio perde il cambiamento. Chi guarda soltanto l’ultimo valore del profilo perde il momento in cui è comparso.

La scheda affianca il valore atteso e le due osservazioni. Il report riassume ciascun telefono una volta sola. È così che venti osservazioni diventano dodici righe.

## Architettura

```mermaid
flowchart LR
  A["Esempio sintetico"] --> B["Validazione e ordinamento"]
  B --> C["Schede per telefono"]
  C --> D["Filtri nel browser"]
  D --> E["Storico e stampa"]
  D --> F["Riepilogo della selezione"]
  C --> G["Report per modello"]
  F --> H["JSON"]
  G --> H
```

| Componente | Responsabilità |
| --- | --- |
| [esempio.js](../esempio.js) | Crea in memoria i dodici telefoni e le rispettive sessioni. |
| [core.js](../core.js) | Controlla la struttura, ordina le fasi, assegna lo stato e calcola i conteggi. |
| [index.html](../index.html), [style.css](../style.css), [app.js](../app.js) | Mostrano i risultati e permettono di filtrare, stampare ed esportare un riepilogo. |
| [report.js](../report.js) | Applica lo stesso calcolo all’intera serie e a ciascun modello. |
| [test/registro.test.js](../test/registro.test.js) | Controlla esiti, gestione dei dati incompleti e coerenza del report. |

L’applicazione carica file locali e calcola i risultati in memoria. Non richiede un server, un account o un collegamento a dispositivi. Le selezioni si azzerano alla riapertura. Per conservare una vista si può esportare il riepilogo o stampare la pagina.

## Legame con il project work

La console di lavoro descritta nella tesi raccoglieva le informazioni relative alle singole sessioni. Questo esempio pubblico è stato sviluppato separatamente per illustrare come interpretare il successivo rinnovo di un profilo. Le fasi e gli esiti sono ipotetici. La presenza di un record di rinnovo indica che è disponibile una seconda osservazione. Un profilo diverso richiede un approfondimento e, da solo, non identifica la causa.

Il registro classifica l’esito di servizio di un apparecchio e la corrispondenza del profilo. Un rilievo tecnico può restare aperto anche per un apparecchio che supera entrambi i controlli.
