'use strict';

(() => {
  const rate = 8000;
  const block = rate / 50; // 20 ms di PCM mono
  const tau = 2 * Math.PI;
  const gaps = [[30, 40], [125, 140], [205, 210], [355, 365]];

  // Attacco e rilascio brevi per evitare scatti all'inizio e alla fine delle note.
  function tone(samples, start, duration, wave) {
    const offset = Math.round(start * rate);
    for (let i = 0; i < Math.round(duration * rate); i++) {
      const t = i / rate;
      const envelope = Math.min(1, t / 0.012, (duration - t) / 0.045);
      samples[offset + i] = envelope * wave(t);
    }
  }

  function signal(mode) {
    if (!['clean', 'gaps', 'silent'].includes(mode)) throw new RangeError('Scenario audio sconosciuto');
    const samples = new Float32Array(8 * rate);
    const missing = [];
    if (mode === 'silent') return { samples, rate, missing };

    // Quattro frasi. Le frequenze, in multipli di 5 Hz, fanno coincidere
    // i bordi delle lacune con un passaggio per lo zero del segnale.
    const notes = [[525, 660, 785], [660, 880, 785], [585, 700, 880], [785, 660, 525]];
    notes.forEach((phrase, bar) => {
      phrase.forEach((hz, beat) => {
        tone(samples, 2 * bar + beat / 2, beat === 2 ? 0.8 : 0.4, t => {
          const phase = tau * hz * t;
          const bell = 0.16 * Math.sin(phase) + 0.04 * Math.sin(2 * phase) * Math.exp(-7 * t);
          return bell * Math.exp(-2.8 * t);
        });
      });
    });

    // Si conserva l'asse del tempo sostituendo con zeri i blocchi assenti.
    // Le pause della melodia rimangono blocchi ricevuti, anche se silenziosi.
    if (mode === 'gaps') {
      for (const [first, end] of gaps) {
        samples.fill(0, first * block, end * block);
        for (let i = first; i < end; i++) missing.push(i);
      }
    }
    return { samples, rate, missing };
  }

  let context;

  function start({ samples, rate }, loop, onEnd) {
    let source, gain, clock;
    let finished = false;
    let position = 0;
    const duration = samples.length / rate;
    const elapsed = () => finished || clock === undefined
      ? position : Math.min(duration, context.currentTime - clock);

    function release() {
      if (source) {
        source.onended = null;
        source.disconnect();
      }
      gain?.disconnect();
    }

    function finish(error, cancelled = false) {
      if (finished) return;
      position = cancelled || error ? elapsed() : duration;
      finished = true;
      if (cancelled && clock !== undefined && context.state === 'running') {
        source.onended = release;
        gain.gain.linearRampToValueAtTime(0, context.currentTime + 0.008);
        source.stop(context.currentTime + 0.008);
      } else {
        release();
        if (clock !== undefined && (error || cancelled)) source.stop();
      }
      if (!cancelled) onEnd(error);
    }

    try {
      if (!context || context.state === 'closed') {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error('Questo browser non supporta Web Audio.');
        context = new Audio();
      }
      const buffer = context.createBuffer(1, samples.length, rate);
      buffer.getChannelData(0).set(samples);
      source = context.createBufferSource();
      gain = context.createGain();
      source.buffer = buffer;
      source.loop = loop;
      source.connect(gain).connect(context.destination);
      source.onended = () => finish();
      source.start();
      clock = context.currentTime;
      if (context.state !== 'running') context.resume().catch(error => finish(error));
    } catch (error) {
      queueMicrotask(() => finish(error));
    }
    return { elapsed, stop: () => finish(undefined, true) };
  }

  function play(track, onEnd = () => {}) {
    return start(track, false, onEnd);
  }

  function ring() {
    const samples = new Float32Array(3 * rate);
    for (const offset of [0, 0.52]) {
      tone(samples, offset, 0.35, t => 0.065 * (Math.sin(tau * 440 * t) + Math.sin(tau * 480 * t)));
    }
    const { stop } = start({ samples, rate }, true, () => {});
    return { stop };
  }

  const api = { signal, play, ring };
  if (typeof window !== 'undefined') window.DemoAudio = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
