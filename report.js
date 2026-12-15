'use strict';

const { elenca, riepiloga } = require('./core.js');
const righe = elenca(require('./esempio.js'));
const modelli = [...new Set(righe.map(r => r.modello))];
const perModello = modelli.map(modello => ({
  modello, ...riepiloga(righe.filter(r => r.modello === modello))
}));

const rapporto = { dati: 'sintetici', riepilogo: riepiloga(righe), perModello };
console.log(JSON.stringify(rapporto, null, 2));
