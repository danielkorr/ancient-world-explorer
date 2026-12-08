// Mobile detail sheet: opens as a short "peek", drags or taps up to full.
// Only adds a handle and a class to #info-panel; showPanel/closePanel are unchanged.
(function () {
  const panel = document.getElementById('info-panel');
  const title = document.getElementById('panel-name');
  if (!panel || !title) return;

  const handle = document.createElement('button');
  handle.id = 'sheet-handle';
  handle.type = 'button';
  panel.prepend(handle);

  function set(full) {
    panel.classList.toggle('sheet-peek', !full);
    handle.setAttribute('aria-expanded', String(full));
    handle.setAttribute('aria-label', full ? 'Show less detail' : 'Show more detail');
    if (!full) panel.scrollTop = 0;
  }
  set(false);

  // A new selection, or closing the panel, returns it to peek. Closed panels are
  // already in peek, so the map pan on open measures the right height.
  new MutationObserver(() => set(false)).observe(title, { childList: true, characterData: true, subtree: true });
  new MutationObserver(() => {
    if (!panel.classList.contains('open') && !panel.classList.contains('sheet-peek')) set(false);
  }).observe(panel, { attributes: true, attributeFilter: ['class'] });

  let startY = null, dragged = false;
  handle.addEventListener('pointerdown', e => {
    startY = e.clientY; dragged = false;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointerup', e => {
    if (startY === null) return;
    const dy = e.clientY - startY;
    startY = null;
    if (Math.abs(dy) < 30) return;
    dragged = true;
    if (dy < 0) set(true);
    else if (!panel.classList.contains('sheet-peek')) set(false);
    else closePanel();
  });
  handle.addEventListener('pointercancel', () => { startY = null; });
  handle.addEventListener('click', e => {
    e.stopPropagation();
    if (dragged) { dragged = false; return; }
    set(panel.classList.contains('sheet-peek'));
  });
})();
