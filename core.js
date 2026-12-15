'use strict';

// Unico motore di calcolo per browser, report da terminale e test.
(function () {
  const stati = ['confermato', 'difforme', 'in_attesa', 'da_rivedere'];

  function verifica(condizione, motivo) {
    if (!condizione) throw new TypeError(motivo);
  }

  function campo(valore) {
    verifica(typeof valore === 'string' && valore.trim(), 'Campo testuale mancante');
    return valore.trim();
  }

  function classifica(profilo, sessioni) {
    if (sessioni.some(s => !s.servizio)) return 'da_rivedere';
    if (sessioni.some(s => s.profilo !== profilo)) return 'difforme';
    if (sessioni.length === 1) return 'in_attesa';
    return 'confermato';
  }

  function elenca(dati) {
    verifica(Array.isArray(dati), 'Registro mancante');
    const identificativi = new Set();
    const righe = dati.map(telefono => {
      const id = campo(telefono.id);
      verifica(!identificativi.has(id), 'Telefono duplicato');
      identificativi.add(id);
      const modello = campo(telefono.modello);
      const gruppo = campo(telefono.gruppo);
      const profilo = campo(telefono.profilo);
      verifica(Array.isArray(telefono.sessioni), 'Sessioni mancanti');
      const fasi = new Map();
      for (const s of telefono.sessioni) {
        const fase = campo(s.fase);
        verifica(['collaudo', 'rinnovo'].includes(fase), 'Fase sconosciuta');
        verifica(!fasi.has(fase), 'Fase duplicata');
        verifica(typeof s.servizio === 'boolean', 'Esito di servizio mancante');
        fasi.set(fase, { fase, profilo: campo(s.profilo), servizio: s.servizio });
      }
      verifica(fasi.has('collaudo'), 'Collaudo mancante');
      const sessioni = [fasi.get('collaudo')];
      if (fasi.has('rinnovo')) sessioni.push(fasi.get('rinnovo'));
      const stato = classifica(profilo, sessioni);
      return { id, modello, gruppo, profilo, stato, sessioni };
    });
    return righe.sort((a, b) => a.id.localeCompare(b.id, 'it', { numeric: true }));
  }

  function riepiloga(righe) {
    const conteggi = {
      totale: righe.length, confermato: 0, difforme: 0,
      in_attesa: 0, da_rivedere: 0, rinnovati: 0
    };
    for (const r of righe) {
      verifica(stati.includes(r.stato), 'Stato sconosciuto');
      conteggi[r.stato] += 1;
      if (r.sessioni.some(s => s.fase === 'rinnovo')) conteggi.rinnovati += 1;
    }
    return conteggi;
  }

  const registro = Object.freeze({ elenca, riepiloga });
  if (typeof module !== 'undefined') module.exports = registro;
  else window.Registro = registro;
})();
