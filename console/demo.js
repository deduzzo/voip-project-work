'use strict';

// Inventario di fantasia. Gli indirizzi di documentazione servono solo per la visualizzazione.
(function () {
  function inventario() {
    const gruppi = ['Nord', 'Sud', 'Centro'];
    return Array.from({length: 12}, (_, indice) => {
      const n = indice + 1;
      const serie = 'ABC'[Math.floor(indice / 4)];
      return {
        id: 'T-' + String(n).padStart(2, '0'),
        modello: 'Linea ' + serie,
        gruppo: gruppi[indice % gruppi.length],
        interno: String(200 + n),
        indirizzo: '192.0.2.' + (10 + n),
        firmware: serie + (n % 2 ? '.2.1' : '.2.3')
      };
    });
  }

  function seleziona(telefoni, id) {
    return telefoni.find(t => t.id === id) || telefoni.find(t => t.id === 'T-02') || telefoni[0];
  }

  // Vocabolario chiuso. L'input viene confrontato per intero con stringhe fisse.
  function risposta(input, t, audio) {
    switch (input.trim().replace(/\s+/g, ' ')) {
      case 'help': return 'whoami   hostname   uname -a   date\npwd   ls   cat telefono   cat audio\nclear   help';
      case 'whoami': return 'studente';
      case 'hostname': return t.id.toLowerCase();
      case 'pwd': return '/home/studente';
      case 'date': return new Date().toLocaleString('it-IT');
      case 'uname': return 'DemoOS';
      case 'uname -a': return 'DemoOS ' + t.id.toLowerCase() + ' ' + t.firmware + ' (simulazione)';
      case 'ls': return 'telefono  audio';
      case 'cat telefono': return [t.id + ' · ' + t.modello, 'Interno ' + t.interno + ' · ' + t.gruppo, 'Firmware ' + t.firmware].join('\n');
      case 'cat audio':
        if (!audio) return 'Prova audio da avviare';
        return [
          t.id + ' · ' + audio.scenario,
          'Prova ' + audio.stato,
          'Ricevuti ' + audio.ricevuti + ' · Persi ' + audio.persi
        ].join('\n');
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
