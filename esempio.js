'use strict';

// Serie inventata per il caso didattico. Ogni telefono ha un collaudo
// iniziale superato. Solo per le prime due linee esiste un secondo riscontro.
(function () {
  function telefono(id, modello, gruppo, profilo, ricevuto, servizio) {
    const sessioni = [{ fase: 'collaudo', profilo, servizio: true }];
    if (ricevuto !== undefined) {
      sessioni.push({ fase: 'rinnovo', profilo: ricevuto, servizio });
    }
    return { id, modello, gruppo, profilo, sessioni };
  }

  const esempio = [
    telefono('T-01', 'Linea A', 'Nord',   'P-01', 'P-01', true),
    telefono('T-02', 'Linea A', 'Sud',    'P-02', 'P-01', true),
    telefono('T-03', 'Linea A', 'Centro', 'P-03', 'P-03', true),
    telefono('T-04', 'Linea A', 'Nord',   'P-01', 'P-01', false),
    telefono('T-05', 'Linea B', 'Sud',    'P-02', 'P-02', true),
    telefono('T-06', 'Linea B', 'Centro', 'P-03', 'P-03', true),
    telefono('T-07', 'Linea B', 'Nord',   'P-01', 'P-03', true),
    telefono('T-08', 'Linea B', 'Sud',    'P-02', 'P-02', true),
    telefono('T-09', 'Linea C', 'Centro', 'P-03'),
    telefono('T-10', 'Linea C', 'Nord',   'P-01'),
    telefono('T-11', 'Linea C', 'Sud',    'P-02'),
    telefono('T-12', 'Linea C', 'Centro', 'P-03')
  ];

  if (typeof module !== 'undefined') module.exports = esempio;
  else window.Esempio = esempio;
})();
