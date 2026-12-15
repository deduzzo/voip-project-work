(() => {
  'use strict';

  const perId = id => document.getElementById(id);
  const modello = perId('modello');
  const esito = perId('esito');
  const scheda = perId('scheda');
  const corpo = perId('righe');

  const stati = {
    confermato: 'Confermato',
    difforme: 'Difforme',
    in_attesa: 'In attesa',
    da_rivedere: 'Da rivedere'
  };

  const spiegazioni = {
    confermato: 'Il telefono ha mantenuto il profilo previsto e ha superato entrambe le prove di servizio.',
    difforme: 'Il servizio ha funzionato anche con un profilo diverso da quello atteso. Verifica se la modifica era prevista.',
    in_attesa: 'Il telefono ha superato il collaudo. Per confermare l’esito manca il controllo al primo rinnovo del profilo.',
    da_rivedere: 'Almeno una prova di servizio è fallita. Controlla se il telefono può effettuare e ricevere chiamate.'
  };

  function elemento(tag, testo) {
    const nodo = document.createElement(tag);
    nodo.textContent = testo;
    return nodo;
  }

  function indicatore(nodo, stato) {
    nodo.className = 'status';
    nodo.dataset.stato = stato;
    nodo.textContent = stati[stato];
    return nodo;
  }

  function mostraRiepilogo(numeri, totaleRegistro) {
    const { totale, rinnovati } = numeri;
    perId('totale').textContent = totale;
    perId('rinnovi').textContent = totale ? 'Telefoni con due verifiche · ' + rinnovati + ' su ' + totale : '';
    perId('risultati').textContent = totale + ' di ' + totaleRegistro;
    const barra = perId('barra');
    const conteggi = perId('conteggi');
    barra.replaceChildren();
    conteggi.replaceChildren();
    for (const stato of Object.keys(stati)) {
      const gruppo = document.createElement('div');
      gruppo.append(indicatore(document.createElement('dt'), stato), elemento('dd', numeri[stato]));
      conteggi.append(gruppo);
      if (numeri[stato] > 0) {
        const tratto = document.createElement('span');
        tratto.dataset.stato = stato;
        tratto.style.flexGrow = numeri[stato];
        barra.append(tratto);
      }
    }
  }

  function mostraScheda(telefono) {
    perId('telefono').textContent = telefono.id;
    indicatore(perId('stato'), telefono.stato);
    perId('identita').textContent = telefono.modello + ' · Gruppo ' + telefono.gruppo;
    perId('atteso').textContent = telefono.profilo;
    const storico = perId('storico');
    storico.replaceChildren();
    for (const sessione of telefono.sessioni) {
      const passo = document.createElement('li');
      passo.append(elemento('strong', sessione.fase === 'collaudo' ? 'Collaudo' : 'Primo rinnovo'));
      const profilo = elemento('p', 'Profilo rilevato ' + sessione.profilo);
      if (sessione.profilo !== telefono.profilo) {
        profilo.className = 'mismatch';
        profilo.append(' · diverso dal profilo atteso');
      }
      const prova = elemento('p', sessione.servizio ? 'Prova di servizio superata' : 'Prova di servizio fallita');
      if (!sessione.servizio) prova.className = 'failure';
      passo.append(profilo, prova);
      storico.append(passo);
    }
    if (!telefono.sessioni.some(sessione => sessione.fase === 'rinnovo')) {
      const attesa = document.createElement('li');
      attesa.className = 'pending';
      attesa.append(elemento('strong', 'Primo rinnovo'), elemento('p', 'Manca il risultato del secondo controllo'));
      storico.append(attesa);
    }
    perId('lettura').textContent = spiegazioni[telefono.stato];
  }

  function scarica(report) {
    const json = JSON.stringify(report, null, 2) + '\n';
    const file = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'riepilogo-voip.json';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function avvia() {
    const telefoni = window.Registro.elenca(window.Esempio);
    const modelli = [...new Set(telefoni.map(t => t.modello))].sort((a, b) => a.localeCompare(b, 'it'));
    for (const nome of modelli) modello.add(new Option(nome, nome));
    for (const [codice, nome] of Object.entries(stati)) esito.add(new Option(nome, codice));

    const richiesto = new URLSearchParams(location.search).get('telefono');
    let selezionato = telefoni.find(t => t.id === richiesto)?.id;
    let report;
    function scegli(telefono, pulsante) {
      selezionato = telefono.id;
      perId('console').href = 'console/index.html?telefono=' + telefono.id;
      const prima = corpo.querySelector('[aria-current]');
      if (prima) {
        prima.removeAttribute('aria-current');
        prima.closest('tr').classList.remove('selected');
      }
      pulsante.setAttribute('aria-current', 'true');
      pulsante.closest('tr').classList.add('selected');
      mostraScheda(telefono);
    }

    function aggiorna() {
      const filtri = { modello: modello.value || null, stato: esito.value || null };
      const visibili = telefoni.filter(t =>
        (!filtri.modello || t.modello === filtri.modello) && (!filtri.stato || t.stato === filtri.stato)
      );
      const riepilogo = window.Registro.riepiloga(visibili);
      report = { dati: 'sintetici', filtri, riepilogo };
      mostraRiepilogo(riepilogo, telefoni.length);
      perId('filtri-stampa').textContent = (filtri.modello || 'Tutti i modelli') + ' · ' +
        (stati[filtri.stato] || 'Tutti gli esiti');
      corpo.replaceChildren();
      scheda.hidden = !visibili.length;
      perId('vuoto').hidden = visibili.length > 0;
      const corrente = visibili.find(t => t.id === selezionato) || visibili[0];
      for (const telefono of visibili) {
        const riga = document.createElement('tr');
        const nome = document.createElement('th');
        nome.scope = 'row';
        const pulsante = elemento('button', telefono.id);
        pulsante.type = 'button';
        pulsante.setAttribute('aria-controls', 'scheda');
        pulsante.setAttribute('aria-label', 'Mostra le verifiche di ' + telefono.id);
        nome.append(pulsante);
        const gruppo = elemento('td', telefono.gruppo);
        gruppo.className = 'group';
        const stato = document.createElement('td');
        stato.append(indicatore(document.createElement('span'), telefono.stato));
        riga.append(nome, elemento('td', telefono.modello), gruppo, stato);
        corpo.append(riga);
        if (corrente === telefono) scegli(telefono, pulsante);
        riga.addEventListener('click', () => {
          scegli(telefono, pulsante);
          perId('annuncio').textContent = 'Storico di ' + telefono.id + '. ' + spiegazioni[telefono.stato];
          if (window.matchMedia('(max-width: 860px)').matches) {
            scheda.focus({ preventScroll: true });
            scheda.scrollIntoView({ block: 'start' });
          }
        });
      }
    }

    modello.addEventListener('change', aggiorna);
    esito.addEventListener('change', aggiorna);
    perId('ripristina').addEventListener('click', () => {
      modello.value = '';
      esito.value = '';
      aggiorna();
    });
    perId('torna').addEventListener('click', () => corpo.querySelector('[aria-current]')?.focus());
    perId('stampa').addEventListener('click', () => window.print());
    perId('esporta').addEventListener('click', () => scarica(report));
    aggiorna();
    perId('esporta').disabled = false;
    perId('app').hidden = false;
    if (richiesto === selezionato && window.matchMedia('(max-width: 860px)').matches) {
      scheda.focus({ preventScroll: true });
      scheda.scrollIntoView({ block: 'start' });
    }
  }

  try {
    avvia();
  } catch (errore) {
    perId('errore').hidden = false;
    console.error(errore);
  }
})();
