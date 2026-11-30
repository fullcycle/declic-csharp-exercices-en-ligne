'use strict';
(function () {
  const openExternal = window.open.bind(window);
  let worker = null, ready = null, readyResolve, readyReject, sequence = 0, timer = null, loadingTimer = null, busy = false;
  const pending = new Map();
  function status(text, phase) { dispatchEvent(new CustomEvent('declic-engine-status', { detail: { text, phase } })); }
  function settleAll(result) { for (const { resolve } of pending.values()) resolve(result); pending.clear(); clearTimeout(timer); }
  function destroy(result) { clearTimeout(loadingTimer); readyReject?.(Object.assign(new Error(result.error || 'Moteur arrêté.'), { cancelled: result.cancelled === true })); worker?.terminate(); worker = null; ready = null; settleAll(result); }
  function limit(milliseconds, id, phase) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      destroy({ compiled: phase === 'running', success: false, timedOut: true, error: 'Exécution arrêtée automatiquement. Vérifie les boucles et réduis le programme avant de réessayer.' });
      status('Le programme a été arrêté. Ton code est conservé.', 'stopped');
    }, milliseconds);
  }
  function ensureWorker() {
    if (ready) return ready;
    status('Préparation du moteur C# local…', 'loading');
    ready = new Promise((resolve, reject) => { readyResolve = resolve; readyReject = reject; });
    worker = new Worker(new URL('runtime/runtime-worker.js', document.baseURI), { type: 'module', name: 'Declic-CSharp' });
    loadingTimer = setTimeout(() => fail('Le moteur C# ne peut pas démarrer. Recharge la page après avoir enregistré ton travail.'), 120000);
    function fail(message) { clearTimeout(loadingTimer); readyReject?.(new Error(message)); destroy({ compiled: false, success: false, error: message }); status(message, 'error'); }
    worker.onerror = event => fail(event.message || 'Le moteur C# a été interrompu.');
    worker.onmessage = event => {
      const message = event.data;
      if (message.type === 'ready') { clearTimeout(loadingTimer); readyResolve(); status('Moteur C# prêt · exécution locale et hors ligne.', 'ready'); }
      else if (message.type === 'fatal') fail(message.error);
      else if (message.type === 'stage' && pending.has(message.id)) {
        if (message.phase === 'compiling') { limit(60000, message.id, 'compiling'); status('Compilation du vrai C#…', 'compiling'); }
        else if (message.phase === 'running') { limit(5000, message.id, 'running'); status('Programme C# en cours…', 'running'); }
        else if (message.phase === 'idle') clearTimeout(timer);
      } else if (message.type === 'result') {
        clearTimeout(timer); const request = pending.get(message.id); pending.delete(message.id);
        request?.resolve(message.result); status('Moteur C# prêt · ton code reste sur cet appareil.', 'ready');
      }
    };
    return ready;
  }
  async function execute(payload, action) {
    if (busy) return { compiled: false, success: false, error: 'Arrête le programme en cours avant un autre essai.' };
    if (typeof payload?.code !== 'string' || payload.code.length > 500000 || String(payload.input || '').length > 100000) return { compiled: false, success: false, error: 'Le programme ou les entrées dépassent la taille prévue.' };
    busy = true;
    try {
      await ensureWorker();
      const id = ++sequence;
      return await new Promise(resolve => { pending.set(id, { resolve }); limit(60000, id, 'compiling'); worker.postMessage({ id, payload: { ...payload, action } }); });
    } catch (error) { return { compiled: false, success: false, cancelled: error.cancelled === true, error: error.cancelled ? 'Exécution arrêtée. Ton code est conservé.' : 'Moteur C# indisponible : ' + error.message }; }
    finally { busy = false; }
  }
  window.declicCSharp = Object.freeze({
    available: true, browser: true,
    run: payload => execute(payload, 'run'), compile: payload => execute(payload, 'compile'), tests: payload => execute(payload, 'tests'),
    stop: async () => { destroy({ compiled: true, success: false, cancelled: true, error: 'Exécution arrêtée. Ton code est conservé.' }); status('Programme arrêté. Tu peux modifier ton code.', 'stopped'); return { stopped: true }; },
    info: async () => ({ native: false, browser: true, platform: 'WebAssembly', engine: '.NET 10 / Roslyn', local: true, offline: true }),
    ready: () => ensureWorker()
  });
  window.declicOfficialLinks = { open: async url => { const parsed = new URL(url); if (parsed.protocol !== 'https:' || !['learn.microsoft.com', 'visualstudio.microsoft.com'].includes(parsed.hostname)) return { ok: false }; openExternal(parsed.href, '_blank', 'noopener'); return { ok: true }; } };
})();
