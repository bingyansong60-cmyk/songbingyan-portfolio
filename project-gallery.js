// Twelve project covers move around the central caption. Only animate while the gallery is open.
function createProjectGallery(dialog, opener) {
  const projectIds = ['ai3', 'box', 'work', 'wine', 'studio', 'ezvend', 'charging', 'life', 'pos', 'grabot', 'cabinet', 'arcade'];
  dialog.className = 'play-sheet';
  dialog.setAttribute('aria-label', '项目画廊');
  dialog.innerHTML = `<div class="orbit-stage">
    <div class="orbit-caption"><h2>项目画廊 <span></span></h2><p></p></div>
    <div class="orbit-cards"></div>
    <form method="dialog"><button class="orbit-close" aria-label="关闭项目画廊" autofocus>关闭 <span aria-hidden="true">×</span></button></form>
    <div class="orbit-tools"><span>滚动或滑动探索</span><button class="orbit-pause" type="button" aria-label="暂停旋转">暂停旋转</button></div>
  </div>`;
  const stage = dialog.querySelector('.orbit-stage');
  const cards = dialog.querySelector('.orbit-cards');
  const title = dialog.querySelector('h2');
  const subtitle = dialog.querySelector('.orbit-caption p');
  const pauseButton = dialog.querySelector('.orbit-pause');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const links = [];
  let angle = -Math.PI / 2, impulse = 0, frame = 0, previousTime = 0;
  let width = 0, height = 0, tile = 0, paused = reduceMotion.matches;
  let hoverLink = null, focusLink = null, firstTouch = null;

  function caption() {
    const selected = focusLink || hoverLink;
    title.firstChild.textContent = selected ? selected.dataset.title : '项目画廊 ';
    title.lastElementChild.textContent = selected ? '' : String(links.length);
    subtitle.textContent = selected ? selected.dataset.platform : '';
  }
  function render() {
    const radiusX = Math.max(0, (width - tile) * .43);
    const radiusY = Math.max(0, (height - tile - 104) * .46);
    links.forEach((link, index) => {
      const phase = angle + index * Math.PI * 2 / links.length;
      const offset = 1 + impulse * .045 * Math.sin(index * 1.8 + phase);
      const x = Math.cos(phase) * radiusX * offset;
      const y = Math.sin(phase) * radiusY * offset;
      link.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${(8*Math.sin(phase+index)).toFixed(2)}deg)`;
    });
  }
  function resize() {
    if (!dialog.open) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    tile = links[0]?.offsetWidth || 0;
    render();
  }
  function step(time) {
    frame = 0;
    if (!dialog.open || document.hidden || paused) return;
    const dt = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    if ((!hoverLink && !focusLink) || Math.abs(impulse) > .015) {
      angle += dt * (.067 + impulse);
      impulse *= Math.exp(-dt * 3.4);
      render();
    }
    frame = requestAnimationFrame(step);
  }
  function syncAnimation() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    pauseButton.textContent = paused ? '开始旋转' : '暂停旋转';
    pauseButton.setAttribute('aria-label', pauseButton.textContent);
    if (dialog.open && !document.hidden && !paused) frame = requestAnimationFrame(step);
  }
  function move(delta) {
    if (paused) {
      angle += Math.max(-.16, Math.min(.16, delta * .0018));
      render();
    } else impulse = Math.max(-2.8, Math.min(2.8, impulse + delta * .007));
  }
  function populate() {
    for (const id of projectIds) {
      const project = workbookProjects[id];
      if (!project?.cover?.src) continue;
      const link = document.createElement('a');
      link.className = 'orbit-card';
      link.href = standaloneDetails.get(id) || '#project/' + id;
      link.dataset.title = project.name;
      link.dataset.platform = project.platform;
      link.setAttribute('aria-label', '查看' + project.name);
      const cover = new Image();
      cover.alt = ''; cover.src = project.cover.src; cover.decoding = 'async';
      link.append(cover);
      link.addEventListener('pointerenter', e => {
        if (e.pointerType === 'touch') return;
        hoverLink = link; caption();
      });
      link.addEventListener('pointerleave', () => { hoverLink = null; caption(); });
      link.addEventListener('focus', () => { focusLink = link; caption(); });
      link.addEventListener('blur', () => { focusLink = null; caption(); });
      cards.append(link); links.push(link);
    }
  }
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    move((Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit);
  }, { passive: false });
  stage.addEventListener('touchstart', e => {
    firstTouch = [e.touches[0].clientX, e.touches[0].clientY];
  }, { passive: true });
  stage.addEventListener('touchmove', e => {
    if (!firstTouch || e.touches.length !== 1) return;
    const next = [e.touches[0].clientX, e.touches[0].clientY];
    const dx = firstTouch[0] - next[0], dy = firstTouch[1] - next[1];
    if (!dx && !dy) return;
    e.preventDefault(); move((Math.abs(dy) > Math.abs(dx) ? dy : dx) * 2);
    firstTouch = next;
  }, { passive: false });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 96 : -96);
    }
  });
  pauseButton.addEventListener('click', () => { paused = !paused; impulse = 0; syncAnimation(); });
  reduceMotion.addEventListener('change', () => { paused = reduceMotion.matches; impulse = 0; syncAnimation(); });
  const observer = new ResizeObserver(resize);
  dialog.addEventListener('close', () => {
    observer.disconnect(); hoverLink = focusLink = firstTouch = null; impulse = 0;
    document.documentElement.classList.remove('orbit-open');
    syncAnimation();
    if (!opener.hidden) opener.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange', syncAnimation);
  return function openGallery() {
    if (dialog.open || opener.hidden) return;
    if (!links.length) populate();
    caption(); dialog.showModal();
    document.documentElement.classList.add('orbit-open');
    observer.observe(stage); resize(); syncAnimation();
  };
}
