'use strict';
(function () {
  const appId = document.documentElement.dataset.declicApp;
  const allowed = appId === 'csharp-cours' ? ['declic-csharp-cours-profile-1'] : ['declic-csharp-exercices-v1', 'declic-csharp-projets-v1'];
  const toolbar = document.createElement('section'); toolbar.className = 'port-tools'; toolbar.setAttribute('aria-label', 'Travail sur cet appareil');
  toolbar.innerHTML = '<button type="button" id="port-nav-toggle" aria-expanded="false">Chapitres</button><button type="button" id="port-backup">Exporter mes essais</button><button type="button" id="port-import">Importer mes essais</button><button type="button" id="port-export-code" class="port-export-code">Exporter mon code C#</button><button type="button" id="port-offline">Préparer le mode hors ligne</button><p id="port-status" role="status" aria-live="polite">Tes essais sont enregistrés sur cet appareil. Exporte une copie pour changer d’appareil.</p><input type="file" id="port-file" accept="application/json,.json" hidden>';
  const header = document.querySelector('.topbar') || document.querySelector('body>header'); header.after(toolbar);
  const status = (text, phase = '') => { const node = document.querySelector('#port-status'); node.textContent = text; node.dataset.phase = phase; };
  addEventListener('declic-engine-status', event => status(event.detail.text, event.detail.phase));
  document.querySelector('#port-nav-toggle').onclick = event => { const open = document.body.classList.toggle('mobile-nav-open'); event.currentTarget.setAttribute('aria-expanded', String(open)); };
  document.querySelector('aside')?.addEventListener('click', event => { if (event.target.closest('[data-open],[data-lesson],[data-id],[data-world],[data-group],[data-project]')) { document.body.classList.remove('mobile-nav-open'); document.querySelector('#port-nav-toggle').setAttribute('aria-expanded', 'false'); } });
  function prepareEditors() { for (const editor of document.querySelectorAll('#code-input,#code-editor')) { editor.setAttribute('autocorrect', 'off'); editor.setAttribute('autocapitalize', 'off'); editor.setAttribute('autocomplete', 'off'); editor.spellcheck = false; } }
  new MutationObserver(prepareEditors).observe(document.querySelector('main'), { childList: true, subtree: true }); prepareEditors();
  async function saveFile(name, mime, content) {
    const blob = new Blob([content], { type: mime });
    if (window.DeclicAndroid?.saveBase64) {
      const buffer = new Uint8Array(await blob.arrayBuffer()); let binary = ''; for (const byte of buffer) binary += String.fromCharCode(byte);
      const written = await window.DeclicAndroid.saveBase64(name, mime, btoa(binary));
      status(written ? 'Copie enregistrée. Conserve ce fichier pour reprendre ailleurs.' : 'Enregistrement annulé. Les essais restent sur cet appareil.'); return written;
    }
    const url = URL.createObjectURL(blob), link = document.createElement('a'); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
    status('Téléchargement demandé. Vérifie le fichier dans tes téléchargements.'); return true;
  }
  document.querySelector('#port-backup').onclick = async () => {
    try { const storage = Object.fromEntries(allowed.map(key => [key, localStorage.getItem(key)]).filter(([, value]) => value !== null)); await saveFile('Declic-' + appId + '-mes-essais.json', 'application/json', JSON.stringify({ format: 'declic-csharp-portable', version: 1, app: appId, created: new Date().toISOString(), storage }, null, 2)); }
    catch (error) { status('La copie n’a pas pu être enregistrée : ' + error.message, 'error'); }
  };
  document.querySelector('#port-export-code').onclick = async () => {
    const editor = document.querySelector('#code-input') || document.querySelector('#code-editor') || document.querySelector('.editor textarea');
    if (!editor) { status('Ouvre d’abord un exemple ou un exercice dans l’éditeur.'); return; }
    try { await saveFile('Programme.cs', 'text/plain;charset=utf-8', editor.value); } catch (error) { status(error.message, 'error'); }
  };
  document.querySelector('#port-import').onclick = () => document.querySelector('#port-file').click();
  document.querySelector('#port-file').onchange = async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 10000000) throw Error('Ce fichier est trop grand.');
      const copy = JSON.parse(await file.text());
      if (copy.format !== 'declic-csharp-portable' || copy.version !== 1 || copy.app !== appId || !copy.storage || typeof copy.storage !== 'object' || Array.isArray(copy.storage)) throw Error('Choisis une sauvegarde de cette même application.');
      const entries = Object.entries(copy.storage);
      if (entries.some(([key, value]) => { if (!allowed.includes(key) || typeof value !== 'string') return true; const decoded = JSON.parse(value); return !decoded || typeof decoded !== 'object' || Array.isArray(decoded); })) throw Error('Le contenu de cette sauvegarde n’est pas valide.');
      const modal = document.createElement('dialog'); modal.className = 'port-dialog'; modal.innerHTML = '<h2>Reprendre ces essais ?</h2><p>Cette copie remplacera les brouillons et repères personnels de cette application sur cet appareil. Exporte d’abord tes essais actuels si tu veux les conserver.</p><div class="row"><button type="button" id="port-cancel-import">Conserver mes essais</button><button type="button" id="port-confirm-import" class="primary">Importer cette copie</button></div>';
      document.body.append(modal); modal.showModal(); modal.querySelector('#port-cancel-import').onclick = () => { modal.close(); modal.remove(); };
      modal.querySelector('#port-confirm-import').onclick = () => { const previous = Object.fromEntries(allowed.map(key => [key, localStorage.getItem(key)])); try { for (const key of allowed) localStorage.removeItem(key); for (const [key, value] of entries) localStorage.setItem(key, value); location.reload(); } catch (error) { for (const key of allowed) localStorage.removeItem(key); for (const [key, value] of Object.entries(previous)) if (value !== null) localStorage.setItem(key, value); status('Import interrompu : ' + error.message, 'error'); modal.close(); modal.remove(); } };
    } catch (error) { status('Import refusé : ' + error.message, 'error'); }
    finally { event.target.value = ''; }
  };
  const offlineButton = document.querySelector('#port-offline');
  let registration;
  async function offline() {
    if (!('serviceWorker' in navigator)) { status('Le moteur et les cours sont inclus dans l’application Android. Dans un navigateur, ouvre cette page en HTTPS pour préparer le mode hors ligne.'); return; }
    try { registration ||= await navigator.serviceWorker.register('./service-worker.js', { scope: './' }); const active = registration.active || (await navigator.serviceWorker.ready).active; active.postMessage({ type: 'CACHE_ALL' }); status('Préparation hors ligne : garde cette page ouverte.'); offlineButton.disabled = true; }
    catch (error) { status('Mode hors ligne à reprendre : ' + error.message, 'error'); offlineButton.disabled = false; }
  }
  offlineButton.onclick = offline;
  navigator.serviceWorker?.addEventListener('message', event => { if (event.data.type === 'CACHE_PROGRESS') status('Mode hors ligne : ' + event.data.done + ' fichiers enregistrés sur ' + event.data.total + '.'); if (event.data.type === 'CACHE_READY') { status('Les cours, ressources et le moteur C# sont prêts hors ligne.', 'ready'); offlineButton.disabled = false; offlineButton.textContent = 'Mode hors ligne prêt'; } if (event.data.type === 'CACHE_ERROR') { status('Préparation hors ligne incomplète : ' + event.data.error, 'error'); offlineButton.disabled = false; } });
  window.DeclicPortable = { appId, allowed, saveFile, prepareOffline: offline };
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js', { scope: './' }).catch(() => {});
})();
