# Console VoIP

**[Apri la simulazione](https://deduzzo.github.io/voip-project-work/console/)** · [Segui una prova di tre minuti](docs/console.md) · [Consulta le verifiche](docs/verifica.md)

Il telefono sulla mia scrivania riceveva le chiamate destinate a me, ma sul display compariva ancora il nome di chi mi aveva preceduto. Cercando di capire chi potesse cambiarlo, ho cominciato a studiare come un telefono IP dialoga con la centrale e con i sistemi che lo gestiscono.

Durante il project work ho sviluppato una console web per seguire le prove. Quando tornavo a leggere gli appunti, mi serviva sapere su quale apparecchio avevo lavorato, con quale versione del software e in quale momento della chiamata. La simulazione pubblica permette di ripercorrere questi passaggi su dodici telefoni di fantasia.

![Una chiamata dalla Portineria sul telefono T-02. Accanto al display si vedono la shell e il diario della sessione.](docs/console.png)

## Una prova da cui cominciare

Seleziona **T-02**, fai squillare l’interno 202 e rispondi alla Portineria. Osserva il display, poi riproduci **Melodia completa** e **Silenzio digitale**. In otto secondi il contatore raggiunge 400 pacchetti in entrambi i casi. Che cosa puoi dire di una conversazione se conosci soltanto quel numero?

È una delle domande che mi sono posto durante le prove audio. Per interpretare la traccia mi servivano anche i campioni del segnale e un riscontro su ciò che stava succedendo accanto al telefono. Le icone **i** spiegano come ho lavorato, quali parti della dimostrazione sono ricostruite e dove approfondirle nella tesi.

## Come funziona

Il browser legge un inventario incluso nella pagina, disegna il telefono con Canvas e genera i suoni con Web Audio. La shell risponde a un insieme limitato di comandi didattici. Il diario esportabile in JSON descrive le azioni della sessione. Puoi provare tutto senza collegarti a telefoni o centrali e senza dare accesso al microfono o alla fotocamera.

Per una dimostrazione senza Internet, [scarica lo ZIP](https://github.com/deduzzo/voip-project-work/archive/refs/heads/main.zip), estrailo e apri `console/index.html`. I link alle fonti esterne richiedono una connessione. Per eseguire i [test](test/console.test.js) usa `npm test` con Node.js 22 o successivo.

## Il project work

Ho realizzato questa simulazione per la tesi *Sicurezza delle Infrastrutture IT e IoT - Vulnerabilità e strategie di difesa nel campo della telefonia VoIP*, preparata nell’ambito del Master di II livello in *Cybersecurity and Critical Infrastructure Protection* dell’Università di Genova.

La sezione 5.4 racconta lo sviluppo della console utilizzata nella sede. Nell’allegato B descrivo il passaggio dalle osservazioni raccolte durante il progetto alla dimostrazione pubblica. I [sorgenti qui disponibili](console/) riguardano la simulazione. La console operativa, le configurazioni e le registrazioni originali restano riservate.
