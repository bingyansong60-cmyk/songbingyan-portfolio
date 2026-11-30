(() => {
  const viewer = document.getElementById('art-view');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const viewport = viewer.querySelector('.view-body');
  const image = viewport.querySelector('img');
  const caption = viewer.querySelector('#art-label');
  const original = viewer.querySelector('.original');
  const dismiss = viewer.querySelector('.dismiss');
  const zoom = document.createElement('button');
  zoom.className = 'view-zoom';
  zoom.type = 'button';
  zoom.setAttribute('aria-label', '原图大小');
  dismiss.before(zoom);

  const error = document.createElement('p');
  error.className = 'view-error';
  error.textContent = '原图暂时无法载入。';
  error.setAttribute('role', 'status');
  error.hidden = true;
  viewport.append(error);

  let opener = null;

  function syncZoom() {
    const enlarged = viewer.classList.contains('is-enlarged');
    const bounds = image.getBoundingClientRect();
    const available = image.complete && image.naturalWidth > 0 &&
      (enlarged || image.naturalWidth > bounds.width + 1 || image.naturalHeight > bounds.height + 1);
    zoom.disabled = !available;
    zoom.textContent = enlarged ? '适应屏幕' : '放大';
    zoom.setAttribute('aria-pressed', String(enlarged));
    image.classList.toggle('can-enlarge', available);
  }

  function toggleZoom(point) {
    if (zoom.disabled) return;
    const before = image.getBoundingClientRect();
    const targetX = point ? point.clientX : before.left + before.width / 2;
    const targetY = point ? point.clientY : before.top + before.height / 2;
    const relativeX = (targetX - before.left) / before.width;
    const relativeY = (targetY - before.top) / before.height;
    const enlarged = viewer.classList.toggle('is-enlarged');
    if (enlarged) {
      const after = image.getBoundingClientRect();
      viewport.scrollLeft += after.left + relativeX * after.width - targetX;
      viewport.scrollTop += after.top + relativeY * after.height - targetY;
    } else {
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    }
    syncZoom();
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('a[data-art]');
    if (!trigger || event.defaultPrevented || event.button !== 0 ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    opener = trigger;
    caption.textContent = trigger.dataset.art || '原稿预览';
    original.href = trigger.href;
    image.alt = caption.textContent;
    image.hidden = false;
    error.hidden = true;
    viewer.classList.remove('is-enlarged');
    image.src = trigger.href;
    viewer.showModal();
    document.documentElement.classList.add('gb-art-open');
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
    dismiss.focus({preventScroll: true});
    syncZoom();
  });

  image.addEventListener('load', syncZoom);
  image.addEventListener('error', () => {
    if (!viewer.open) return;
    image.hidden = true;
    error.hidden = false;
    syncZoom();
  });
  image.addEventListener('click', toggleZoom);
  zoom.addEventListener('click', () => toggleZoom());
  dismiss.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('cancel', event => {
    event.preventDefault();
    viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('gb-art-open');
    viewer.classList.remove('is-enlarged');
    image.removeAttribute('src');
    original.removeAttribute('href');
    if (opener?.isConnected) opener.focus({preventScroll: true});
    opener = null;
  });
  window.addEventListener('resize', () => { if (viewer.open) syncZoom(); }, {passive: true});
})();
