/**
 * Strona "w budowie": animacja terminala i paska postępu.
 */
(function () {
  'use strict';

  const CONFIG = {
    targetProgress: 73,  // procent, na którym zatrzymuje się pasek
    charDelayMs: 28,     // opóźnienie między znakami
    lineDelayMs: 350,    // pauza między liniami
  };

  const LINES = [
    { prompt: '> inicjalizacja jądra...', result: ' [OK]' },
    { prompt: '> wczytywanie neonów...', result: ' [OK]' },
    { prompt: '> łączenie z siecią...', result: ' [OK]' },
    { prompt: "> wstrzykiwanie hype'u...", result: ' [W TOKU]' },
    { prompt: '> status: ', result: 'BĘDZIE SIĘ DZIAŁO' },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setYear(el) {
    el.textContent = String(new Date().getFullYear());
  }

  function setProgress(fill, label, percent) {
    fill.style.width = percent + '%';
    label.textContent = percent + '%';
  }

  function createLine(log) {
    const row = document.createElement('div');
    const prompt = document.createElement('span');
    const result = document.createElement('span');
    prompt.className = 'p';
    result.className = 'ok';
    row.append(prompt, result);
    log.appendChild(row);
    return { prompt, result };
  }

  function typeLine(log, line) {
    const { prompt, result } = createLine(log);

    if (prefersReducedMotion) {
      prompt.textContent = line.prompt;
      result.textContent = line.result;
      return Promise.resolve();
    }

    const full = line.prompt + line.result;
    return new Promise((resolve) => {
      let i = 0;
      const timer = setInterval(() => {
        i++;
        prompt.textContent = full.slice(0, Math.min(i, line.prompt.length));
        result.textContent = i > line.prompt.length ? full.slice(line.prompt.length, i) : '';
        if (i >= full.length) {
          clearInterval(timer);
          resolve();
        }
      }, CONFIG.charDelayMs);
    });
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, prefersReducedMotion ? 0 : ms));
  }

  async function runBootSequence(log, fill, label) {
    for (let i = 0; i < LINES.length; i++) {
      await typeLine(log, LINES[i]);
      setProgress(fill, label, Math.round((CONFIG.targetProgress * (i + 1)) / LINES.length));
      await wait(CONFIG.lineDelayMs);
    }
  }

  function init() {
    const year = document.getElementById('year');
    const log = document.getElementById('log');
    const fill = document.getElementById('progress-fill');
    const label = document.getElementById('progress-value');

    if (year) setYear(year);
    if (log && fill && label) runBootSequence(log, fill, label);
  }

  init();
})();
