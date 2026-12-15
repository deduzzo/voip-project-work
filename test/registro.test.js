'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { elenca, riepiloga } = require('../core.js');
const dati = require('../esempio.js');
const righe = elenca(dati);

function stato(id) {
  return righe.find(r => r.id === id).stato;
}

test('il conteggio riguarda 12 telefoni anche con 20 osservazioni', () => {
  assert.equal(righe.flatMap(r => r.sessioni).length, 20);
  assert.deepEqual(riepiloga(righe), {
    totale: 12, confermato: 5, difforme: 2, in_attesa: 4, da_rivedere: 1, rinnovati: 8
  });
});

test('T-01 conserva il profilo e il servizio', () => {
  assert.equal(stato('T-01'), 'confermato');
});

test('T-02 funziona ma riceve un profilo diverso', () => {
  assert.equal(stato('T-02'), 'difforme');
});

test('T-04 ha il profilo atteso ma perde il servizio', () => {
  assert.equal(stato('T-04'), 'da_rivedere');
});

test('la Linea C resta interamente in attesa', () => {
  const c = riepiloga(righe.filter(r => r.modello === 'Linea C'));
  assert.equal(c.totale, 4);
  assert.equal(c.rinnovati, 0);
  assert.equal(c.in_attesa, 4);
  assert.equal(c.confermato, 0);
});

test('un rinnovo positivo completa la scheda senza creare un altro telefono', () => {
  const copia = structuredClone(dati);
  const t = copia.find(r => r.id === 'T-09');
  t.sessioni.push({ fase: 'rinnovo', profilo: t.profilo, servizio: true });
  assert.deepEqual(riepiloga(elenca(copia)), {
    totale: 12, confermato: 6, difforme: 2, in_attesa: 3, da_rivedere: 1, rinnovati: 9
  });
});

test('il servizio negativo ha precedenza su una difformità', () => {
  const t = structuredClone(dati[1]);
  t.sessioni[1].servizio = false;
  assert.equal(elenca([t])[0].stato, 'da_rivedere');
});

test('una difformità iniziale resta visibile dopo un rinnovo corretto', () => {
  const t = structuredClone(dati[0]);
  t.sessioni[0].profilo = 'P-03';
  assert.equal(elenca([t])[0].stato, 'difforme');
});

test('l’ordine dei record non altera la lettura e l’input resta invariato', () => {
  const copia = structuredClone(dati).reverse();
  for (const t of copia) t.sessioni.reverse();
  const prima = structuredClone(copia);
  assert.deepEqual(elenca(copia), righe);
  assert.deepEqual(copia, prima);
});

test('un telefono duplicato rende ambiguo il conteggio', () => {
  assert.throws(() => elenca([...dati, dati[0]]), /Telefono duplicato/);
});

test('una fase duplicata viene rifiutata', () => {
  const t = structuredClone(dati[0]);
  t.sessioni.push(t.sessioni[0]);
  assert.throws(() => elenca([t]), /Fase duplicata/);
});

test('un rinnovo isolato non sostituisce il collaudo', () => {
  const t = structuredClone(dati[0]);
  t.sessioni.shift();
  assert.throws(() => elenca([t]), /Collaudo mancante/);
});

test('il testo false non equivale a un valore booleano', () => {
  const t = structuredClone(dati[0]);
  t.sessioni[0].servizio = 'false';
  assert.throws(() => elenca([t]), /Esito di servizio mancante/);
});

test('un filtro senza risultati produce tutti conteggi nulli', () => {
  assert.deepEqual(Object.values(riepiloga([])), [0, 0, 0, 0, 0, 0]);
});

test('il report da terminale coincide con i conteggi della tabella', () => {
  const raw = execFileSync(process.execPath, [require.resolve('../report.js')]);
  const report = JSON.parse(raw.toString());
  assert.deepEqual(report.riepilogo, riepiloga(righe));
  assert.equal(report.perModello.length, 3);
  assert.deepEqual(report.perModello.map(m => m.rinnovati), [4, 4, 0]);
});
