# Come si legge la scheda di un telefono

Il telefono **T-02** dovrebbe usare il profilo P-02. Al collaudo il tecnico trova proprio quel valore. Al rinnovo rileva P-01, anche se la chiamata di prova riesce. Per rendere visibile il cambiamento, la scheda tiene separato il profilo atteso da quelli rilevati nelle singole verifiche.

## I dati prima della classificazione

Questa è la scheda che [esempio.js](../esempio.js) prepara per T-02. Le due voci in `sessioni` appartengono allo stesso telefono.

```json
{
  "id": "T-02",
  "modello": "Linea A",
  "gruppo": "Sud",
  "profilo": "P-02",
  "sessioni": [
    { "fase": "collaudo", "profilo": "P-02", "servizio": true },
    { "fase": "rinnovo", "profilo": "P-01", "servizio": true }
  ]
}
```

| Campo | Significato |
| --- | --- |
| `id` | Identifica un solo telefono nel registro. |
| `modello` | Distingue tre modelli fittizi, Linea A, Linea B e Linea C. Il filtro del browser e il report usano questo campo. |
| `gruppo` | Indica l’area di assegnazione fittizia, Nord, Centro o Sud. Telefoni dello stesso modello possono appartenere a gruppi diversi. |
| `profilo` | È il valore atteso per l’intero intervento. |
| `sessioni[].fase` | Indica se l’osservazione appartiene al collaudo o al primo rinnovo. |
| `sessioni[].profilo` | È il valore rilevato sul telefono in quella fase. |
| `sessioni[].servizio` | Vale `true` se la prova di servizio è riuscita e `false` se è fallita. |

**Un controllo mancante è diverso da una prova fallita.** Se il tecnico deve ancora registrare il rinnovo, la scheda contiene soltanto la sessione di collaudo. Assegnare `false` al servizio in quella seconda fase significherebbe dichiarare che una prova è stata eseguita ed è fallita.

## Come il registro sceglie l’esito

La funzione `classifica` in [core.js](../core.js) legge le condizioni nell’ordine della tabella. Appena ne trova una soddisfatta, assegna l’esito e si ferma.

| Ordine | Condizione | Esito nella scheda | Campo nel riepilogo JSON |
| ---: | --- | --- | --- |
| 1 | Almeno una prova di servizio è fallita. | Da rivedere | `da_rivedere` |
| 2 | Il servizio ha funzionato, ma almeno un profilo rilevato è diverso da quello atteso. | Difforme | `difforme` |
| 3 | Il collaudo è riuscito con il profilo previsto e manca il controllo al rinnovo. | In attesa | `in_attesa` |
| 4 | Il servizio ha funzionato e il profilo era quello previsto in entrambe le fasi. | Confermato | `confermato` |

L’ordine conta quando più cose vanno storte. Se al rinnovo di T-02 fosse fallita anche la chiamata, la scheda riporterebbe «Da rivedere». Nello storico resterebbe visibile anche la differenza tra P-02 e P-01.

L’esito riassume l’intero ciclo. Un profilo errato al collaudo lascia la scheda «Difforme» anche se al rinnovo arriva quello corretto. Per descrivere un intervento successivo sullo stesso telefono servirebbe un nuovo ciclo.

## Come si leggono i conteggi

Ogni telefono compare in una sola delle quattro categorie. La loro somma coincide con `totale`. Il campo `rinnovati` conta invece le schede che contengono la seconda osservazione, indipendentemente dal risultato.

Per la Linea A, ad esempio, il report indica **4 telefoni e 4 rinnovi registrati**. Solo 2 telefoni risultano confermati. Gli altri due sono T-02, con un profilo difforme, e T-04, con una prova di servizio fallita.

## Quali dati vengono accettati

Il registro ammette un solo collaudo e al massimo un rinnovo per telefono. Ordina le fasi anche se arrivano in ordine inverso. Interrompe il calcolo se trova un identificativo duplicato, un rinnovo senza collaudo, una fase duplicata o sconosciuta, un campo testuale obbligatorio vuoto o un esito di servizio diverso da un valore booleano.

[Torna alla presentazione](../README.md) · [Leggi come funziona il registro](percorso.md) · [Verifica i risultati](verifica.md)
