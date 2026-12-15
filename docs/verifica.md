# Verifica dei risultati

I test in [registro.test.js](../test/registro.test.js) usano il modulo di test incluso in Node.js. Si possono eseguire localmente senza account e senza dipendenze aggiuntive.

```sh
node --test test/registro.test.js
node report.js
```

## Casi da controllare

| Casi | Risultato atteso |
| --- | --- |
| Unità di conteggio | 20 osservazioni, 12 telefoni, 8 secondi controlli. |
| T-01 e T-02 | Il primo è confermato, il secondo è difforme anche se entrambe le prove di servizio riescono. |
| T-04 e Linea C | Il primo richiede una revisione. Per la Linea C mancano i quattro rinnovi. |
| Una copia di T-09 con un nuovo rinnovo positivo | I confermati passano da 5 a 6 e i rinnovi da 8 a 9. I telefoni restano 12. |
| Esiti in conflitto | Il servizio fallito ha precedenza. Una difformità iniziale resta registrata anche dopo un rinnovo corretto. |
| Inversione dei record | L’ordine di arrivo è irrilevante e il programma lascia l’input intatto. |
| Scheda duplicata, fase duplicata, rinnovo isolato, valore booleano scritto come testo | Il programma respinge il dato ambiguo. |
| Filtro vuoto e report da terminale | Conteggi nulli per la selezione vuota. Il report completo coincide con il riepilogo e contiene i tre modelli. |

## Riscontro nell’interfaccia

1. Con tutti i telefoni visibili, verifica i dati del [report atteso](report-esempio.json).
2. Seleziona T-02 e leggi i due profili nello storico.
3. Filtra per Linea C ed esporta il JSON. Il riepilogo deve indicare quattro telefoni, quattro in attesa e zero rinnovi.
4. Mantieni Linea C e scegli Confermato. Nessuna scheda soddisfa i filtri.
5. Azzera i filtri. Devono riapparire i dodici telefoni.

Questi controlli sul browser sono distinti dai test automatici del motore di calcolo. Tutte le prove riguardano il comportamento del registro su dati sintetici.
