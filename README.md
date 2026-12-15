# Registro dei collaudi VoIP

**Un telefono continua a squillare. Ha conservato il profilo assegnato dopo l’intervento?**

Questa piccola applicazione mostra perché conviene controllare sia il funzionamento del servizio sia la configurazione ricevuta al primo rinnovo. Accompagna il project work sulla telefonia VoIP e rende ripetibile un esempio del piano di monitoraggio descritto nel capitolo 8.

Tutti i dati sono **sintetici**. Il registro funziona localmente e legge un esempio incluso nel progetto. La console operativa, le sessioni reali e i dati di esercizio restano fuori da questa pubblicazione.

![Il telefono T-02 riceve un profilo diverso al rinnovo, mentre il servizio continua a funzionare](docs/registro.png)

## Prova il caso in un minuto

1. [Scarica la versione 1.0.0](https://github.com/deduzzo/voip-project-work/archive/refs/tags/v1.0.0.zip), estrai la cartella e apri **index.html** nel browser. Per consultare il registro basta il browser.
2. Scegli **T-02**. Al collaudo il profilo era P-02. Al primo rinnovo è diventato P-01, con servizio ancora funzionante.
3. Confrontalo con **T-04**. Il profilo è corretto in entrambe le sessioni, ma la seconda prova di servizio è fallita.
4. Filtra per **Linea C**. Tutti i telefoni del gruppo attendono la seconda osservazione. Il loro esito resta incerto.
5. Con **Esporta JSON** ottieni i conteggi della selezione. Con **Stampa** puoi conservare anche il dettaglio del telefono scelto.

## I numeri da ritrovare

| Modello | Telefoni | Rinnovo osservato | Confermati | Difformi | In attesa | Da rivedere |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Linea A | 4 | 4 | 2 | 1 | 0 | 1 |
| Linea B | 4 | 4 | 3 | 1 | 0 | 0 |
| Linea C | 4 | 0 | 0 | 0 | 4 | 0 |
| **Totale** | **12** | **8** | **5** | **2** | **4** | **1** |

Cinque telefoni su otto con due osservazioni soddisfano entrambi i criteri. La copertura della seconda osservazione è di otto telefoni su dodici. La distinzione conta soprattutto per la Linea C, che manca interamente dal secondo controllo.

## Riproduci i risultati

Per eseguire i test e generare il report da terminale, usa Node.js 22 o successivo dalla cartella estratta. Il progetto usa le sole librerie incluse in Node.js.

```sh
node --test test/registro.test.js
node report.js
```

Confronta l’output con il [report atteso](docs/report-esempio.json). La versione da terminale elabora l’intera serie e mostra anche il dettaglio per modello. L’esportazione del browser tiene conto dei filtri attivi.

## Come è stato costruito

- [Percorso dal problema al risultato](docs/percorso.md) · scopo, architettura e limiti del caso didattico.
- [Dati e regole](docs/dati.md) · formato di una scheda e criterio di classificazione.
- [Verifica dei risultati](docs/verifica.md) · casi di prova e lettura dei conteggi.
- [Dati di esempio](esempio.js) · [Elaborazione](core.js) · [Interfaccia](app.js) · [Test](test/registro.test.js).

La versione 1.0.0 è il riferimento dell’allegato tecnico alla tesi. I test valutano il software dimostrativo. Le decisioni sul servizio, la verifica delle correzioni e l’eventuale chiusura dei rilievi richiedono riscontri propri.
