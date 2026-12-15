'use strict';

(() => {
  // Gli estremi in secondi sono arrotondati al campione più vicino.
  // L'estremo finale è escluso, così due segmenti consecutivi non si sovrappongono.
  function encode({ samples, rate }, firstSeconds = 0, endSeconds = samples.length / rate) {
    if (!Number.isInteger(rate) || rate <= 0 || rate > 0x7fffffff) {
      throw new RangeError('Frequenza di campionamento non valida');
    }
    function index(seconds) {
      if (!Number.isFinite(seconds)) throw new RangeError('Tempo non valido');
      return Math.min(samples.length, Math.max(0, Math.round(seconds * rate)));
    }

    const first = index(firstSeconds);
    const count = Math.max(0, index(endSeconds) - first);
    const size = count * 2;
    if (size > 0xffffffff - 36) throw new RangeError('Traccia troppo lunga per un file WAV');

    const bytes = new Uint8Array(44 + size);
    const view = new DataView(bytes.buffer);
    function label(offset, text) {
      for (let i = 0; i < text.length; i++) bytes[offset + i] = text.charCodeAt(i);
    }

    label(0, 'RIFF');
    view.setUint32(4, 36 + size, true);
    label(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    label(36, 'data');
    view.setUint32(40, size, true);

    for (let i = 0; i < count; i++) {
      const sample = Math.max(-1, Math.min(1, samples[first + i]));
      const pcm = Math.round(sample * (sample < 0 ? 32768 : 32767));
      view.setInt16(44 + i * 2, pcm, true);
    }
    return bytes;
  }

  const api = Object.freeze({ encode });
  if (typeof window !== 'undefined') window.DemoWav = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
