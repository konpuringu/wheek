// This code runs only in the web build. The downloadable game is self-contained.
(() => {
  if (!window.isSecureContext || !('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const sw = navigator.serviceWorker;
  const scope = new URL('./', location.href);
  const script = new URL('sw.js', scope).href;
  const badge = document.createElement('div');
  badge.id = 'offlineStatus';
  badge.setAttribute('role', 'status');
  badge.innerHTML = '<svg viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" aria-hidden="true"><path d="M7 20a5.5 5.5 0 0 1-1-11A7.3 7.3 0 0 1 20 9a5.5 5.5 0 0 1-1 11Z"/><path class="tick" d="m9 13 3 3 5-6"/></svg><span></span>';
  document.getElementById('front').append(badge);

  // Some browsers send downloads straight to the network, even when the
  // service worker has the file. Fetch the cached game as a normal request.
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[download="Wheek.html"]');
    if (!link || !sw.controller) return;
    event.preventDefault();
    const copy = document.createElement('a');
    copy.download = link.download;
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw Error('Offline copy unavailable');
      copy.href = URL.createObjectURL(await response.blob());
      setTimeout(() => URL.revokeObjectURL(copy.href), 60000);
    } catch {
      copy.href = link.href;
    }
    copy.click();
  });

  function status(state) {
    badge.dataset.state = state;
    badge.lastElementChild.textContent = {
      saving: 'Saving for offline play…',
      ready: 'Ready offline',
      error: 'Offline save unavailable'
    }[state];
  }

  // Ask the controlling worker to check its own complete cache. This also
  // covers fresh Home Screen storage and relaunches without a connection.
  function check() {
    const worker = sw.controller;
    if (!worker || worker.scriptURL !== script) return;
    const channel = new MessageChannel();
    channel.port1.onmessage = event => {
      channel.port1.close();
      if (worker === sw.controller) status(event.data.ready ? 'ready' : 'error');
    };
    worker.postMessage('check-offline', [channel.port2]);
  }

  async function enable() {
    if (sw.controller?.scriptURL === script) check();
    try {
      const registration = await sw.register(script, { scope: scope.href, updateViaCache: 'none' });
      const installing = registration.installing;
      if (installing) installing.addEventListener('statechange', () => {
        if (installing.state === 'redundant' && sw.controller?.scriptURL !== script) status('error');
      });
      sw.ready.then(check);
    } catch {
      if (sw.controller?.scriptURL !== script) status('error');
    }
  }

  status('saving');
  sw.addEventListener('controllerchange', check);
  window.addEventListener('online', enable);
  window.addEventListener('pageshow', e => { if (e.persisted) check(); });
  enable();
})();
