# Dati e regole del registro

La versione 1.0.0 genera un insieme chiuso di dati sintetici. Il formato qui descritto è quello dell’oggetto prodotto da [esempio.js](../esempio.js) prima della classificazione.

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

Il campo `profilo` della scheda indica il valore atteso. Dentro ciascuna sessione `profilo` indica il valore osservato. I codici sono etichette inventate, prive di configurazioni o identificativi reali. Il campo `servizio` riassume una prova fittizia come esito booleano.

L’identificativo deve essere univoco. Ogni telefono ha un collaudo e al massimo un rinnovo. Il programma respinge fasi duplicate o sconosciute, rinnovi isolati, campi testuali vuoti ed esiti diversi dai valori booleani. Ordina le fasi per significato, indipendentemente dall’ordine dei record in ingresso.

## Come si sceglie l’esito

La prima condizione soddisfatta determina lo stato. Il dettaglio conserva anche le osservazioni a priorità inferiore.

| Priorità | Condizione | Stato della scheda |
| ---: | --- | --- |
| 1 | La prova di servizio fallisce in almeno una fase. | `da_rivedere` |
| 2 | Almeno una fase ha un profilo diverso dall’atteso. | `difforme` |
| 3 | Il collaudo è positivo e manca il rinnovo. | `in_attesa` |
| 4 | Entrambe le prove sono positive con il profilo previsto. | `confermato` |

Una prima difformità resta visibile anche se la seconda osservazione è corretta. Questa scelta consente di rendicontare l’intera sequenza. Per gestire più interventi nel tempo servirebbe identificare separatamente ciascun ciclo.

## Come si contano i telefoni

La somma dei quattro stati coincide con `totale`. Il valore `rinnovati` attraversa le categorie e conta le schede con due osservazioni, qualunque sia l’esito. Un filtro senza corrispondenze dà conteggi pari a zero. Il programma evita di calcolare percentuali in assenza di osservazioni.
