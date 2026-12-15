'use strict';

// Solo dati illustrativi. Il registro e la console partono dagli stessi record.
(function () {
  function inventario(telefoni) {
    return telefoni.map(t => {
      const n = Number(t.id.slice(2));
      const serie = t.modello.slice(-1);
      return {
        ...t, interno: String(200 + n), indirizzo: '192.0.2.' + (10 + n),
        firmware: serie + (n % 2 ? '.2.1' : '.2.3')
      };
    });
  }

  function seleziona(telefoni, id) {
    return telefoni.find(t => t.id === id) || telefoni.find(t => t.id === 'T-02') || telefoni[0];
  }

  function profilo(t) {
    const [prima, dopo] = t.sessioni;
    return [
      'Atteso       ' + t.profilo,
      'Collaudo     ' + prima.profilo + '  · servizio ' + (prima.servizio ? 'OK' : 'KO'),
      'Rinnovo      ' + (dopo ? dopo.profilo + '  · servizio ' + (dopo.servizio ? 'OK' : 'KO') : 'in attesa')
    ].join('\n');
  }

  // Vocabolario chiuso. L'input viene confrontato per intero con stringhe fisse.
  function risposta(input, t, ora = new Date()) {
    switch (input.trim().replace(/\s+/g, ' ')) {
      case 'help': return 'whoami   hostname   uname -a   date\npwd   ls   cat telefono   cat profilo\nclear   help';
      case 'whoami': return 'studente';
      case 'hostname': return t.id.toLowerCase();
      case 'pwd': return '/home/studente';
      case 'date': return ora.toLocaleString('it-IT');
      case 'uname': return 'DemoOS';
      case 'uname -a': return 'DemoOS ' + t.id.toLowerCase() + ' ' + t.firmware + ' (simulazione)';
      case 'ls': return 'telefono  profilo';
      case 'cat telefono': return [t.id + ' · ' + t.modello, 'Interno ' + t.interno + ' · ' + t.gruppo, 'Firmware ' + t.firmware].join('\n');
      case 'cat profilo': return profilo(t);
      case 'clear': return null;
      case '': return '';
      default: return 'Comando non previsto. Digita help per vedere gli esempi.';
    }
  }

  function misura(segnale, tempo) {
    const dimensione = segnale.rate / 50;
    const attesi = Math.min(segnale.samples.length / dimensione, Math.max(0, Math.floor(tempo * 50)));
    const persi = segnale.missing.filter(i => i < attesi).length;
    const fine = attesi * dimensione;
    let picco = 0;
    for (let i = Math.max(0, fine - dimensione * 5); i < fine; i++) {
      picco = Math.max(picco, Math.abs(segnale.samples[i]));
    }
    return { attesi, persi, ricevuti: attesi - persi, picco };
  }

  const demo = Object.freeze({ inventario, seleziona, risposta, misura });
  if (typeof module !== 'undefined') module.exports = demo;
  else window.Demo = demo;
})();
