# Dal collaudo al rinnovo del profilo

La segreteria di un reparto si trasferisce in un altro ufficio e mantiene il proprio numero. Il tecnico assegna l’interno al telefono che si trova già nella nuova stanza e aggiorna il nome sul display. Poi chiama un collega e gli chiede di richiamare. Il telefono squilla, l’audio si sente in entrambe le direzioni e sul display compare il nome del reparto.

**Che cosa succederà quando il telefono riceverà di nuovo le impostazioni dal server?**

Se il tecnico ha aggiornato il nome solo sul telefono, al rinnovo potrebbe ricomparire quello del precedente occupante della stanza. La segreteria potrebbe continuare a ricevere chiamate regolarmente. È per questo che nella scheda ho affiancato l’esito della prova di servizio al profilo osservato prima e dopo il rinnovo.

## Che cosa ho scelto di rappresentare

Per rendere leggibile il confronto ho ridotto il profilo a un codice e la prova di servizio a un esito positivo o negativo. Il codice rappresenta l’insieme delle impostazioni assegnate alla postazione. Se il codice rilevato è diverso da quello atteso, la scheda evidenzia la differenza. Per sapere quale singola impostazione sia cambiata servirebbe la configurazione completa.

Ogni scheda conserva il profilo atteso e le osservazioni relative a un solo intervento. Il collaudo è sempre presente. Il controllo al rinnovo può mancare. Nella serie di esempio ci sono dodici collaudi e otto controlli successivi, per un totale di venti osservazioni distribuite su dodici schede.

| Telefono | Profilo atteso | Al collaudo | Al rinnovo | Esito |
| --- | --- | --- | --- | --- |
| T-01 | P-01 | P-01, servizio attivo | P-01, servizio attivo | Confermato |
| T-02 | P-02 | P-02, servizio attivo | P-01, servizio attivo | Difforme |
| T-04 | P-01 | P-01, servizio attivo | P-01, prova fallita | Da rivedere |
| T-09 | P-03 | P-03, servizio attivo | Dato assente | In attesa |

Conservare soltanto l’ultimo valore di T-02 farebbe perdere un’informazione utile. Il telefono aveva ricevuto il profilo previsto alla riconsegna. La differenza compare nella seconda osservazione. Il registro permette quindi di circoscrivere il periodo da esaminare, mentre la causa del cambiamento resta da accertare.

## Come il programma costruisce le schede

```mermaid
flowchart TD
  A["12 telefoni e 20 osservazioni sintetiche"] --> B["Controllo dei dati e ordine delle fasi"]
  B --> C["12 schede con un esito ciascuna"]
  C --> D["Browser"]
  C --> E["Terminale"]
  D --> F["Filtri, storico e stampa"]
  D --> G["JSON della selezione"]
  E --> H["JSON complessivo e per modello"]
```

[esempio.js](../esempio.js) costruisce le schede in memoria. In [core.js](../core.js), la funzione `elenca` controlla gli identificativi e riordina le sessioni. La funzione `classifica` decide quale esito mostrare per ogni telefono. Infine `riepiloga` conta gli apparecchi per esito e indica quanti dispongono di una seconda verifica.

Il browser e il programma da terminale richiamano queste stesse funzioni. Un telefono riceve così lo stesso esito nella scheda e nel report, secondo le [regole di classificazione](dati.md).

## Quale risultato si può conservare

- **Stampa** include il riepilogo, l’elenco filtrato e la scheda selezionata. È utile per discutere un singolo caso insieme agli altri telefoni dello stesso modello.
- **Esporta JSON** salva in `riepilogo-voip.json` i filtri attivi e i conteggi della selezione. Le singole schede rimangono nel browser.
- **Il report da terminale** elabora tutti i telefoni e produce anche i totali per modello. Il [report di esempio](report-esempio.json) mostra il risultato completo.

Il registro è consultabile offline. Le osservazioni sono già predisposte e il programma non effettua chiamate. Un esito «Confermato» riguarda il profilo e il servizio nelle due fasi considerate. Per stabilire se una specifica correzione di sicurezza sia efficace occorre una verifica dedicata.

[Torna alla presentazione](../README.md) · [Esamina una scheda](dati.md) · [Ripeti le verifiche](verifica.md)
