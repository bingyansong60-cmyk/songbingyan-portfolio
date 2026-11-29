(() => {
  const viewer = document.querySelector('.ui-viewer');
  const image = viewer.querySelector('img');
  const close = viewer.querySelector('button');
  document.addEventListener('click', event => {
    const link = event.target.closest('.screen-link');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const title = link.closest('figure').querySelector('figcaption').textContent;
    viewer.querySelector('strong').textContent = title;
    viewer.querySelector('a').href = link.href;
    image.src = link.href;
    image.alt = title;
    viewer.showModal();
    viewer.scrollTop = 0;
    close.focus({preventScroll: true});
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  const links = [...document.querySelectorAll('.contents a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const compact = matchMedia('(max-width:790px)');
  function mark() {
    const limit = compact.matches ? 154 : 106;
    const active = sections.filter(section => section.getBoundingClientRect().top <= limit).at(-1) || sections[0];
    for (const link of links) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; mark(); });
  }, {passive:true});
  addEventListener('resize', mark);
  mark();

  const marquee = document.querySelector('.marquee');
  if (!marquee) return;
  const group = marquee.querySelector('.strip-group');
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden','true');
  for (const link of copy.querySelectorAll('a')) link.tabIndex = -1;
  group.after(copy);
  const control = document.querySelector('.gallery-heading button');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches;
  let visible = false;
  let touching = false;
  let hover = false;
  let previous = 0;
  let remainder = 0;
  let frame = 0;
  function step(time) {
    const elapsed = previous ? Math.min(time - previous,64) : 0;
    previous = time;
    remainder += elapsed * 0.033;
    if (remainder >= 1) {
      const whole = Math.floor(remainder);
      remainder -= whole;
      const next = marquee.scrollLeft + whole;
      marquee.scrollLeft = group.offsetWidth ? next % group.offsetWidth : 0;
    }
    frame = requestAnimationFrame(step);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    control.textContent = paused ? '播放轮播' : '暂停轮播';
    if (!paused && visible && !touching && !hover && !marquee.matches(':focus-within') && !viewer.open && !document.hidden) frame = requestAnimationFrame(step);
  }
  new IntersectionObserver(entries => {visible = entries[0].isIntersecting; sync();}).observe(marquee);
  control.addEventListener('click', () => { paused = !paused; sync(); });
  reduce.addEventListener('change', () => { paused = reduce.matches; sync(); });
  marquee.addEventListener('pointerenter', e => { hover = e.pointerType === 'mouse'; sync(); });
  marquee.addEventListener('pointerleave', () => { hover = false; sync(); });
  marquee.addEventListener('pointerdown', () => { touching = true; sync(); });
  const release = () => { touching = false; sync(); };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  marquee.addEventListener('focusin', sync);
  marquee.addEventListener('focusout', () => requestAnimationFrame(sync));
  new MutationObserver(sync).observe(viewer,{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',sync);
  sync();
})();
