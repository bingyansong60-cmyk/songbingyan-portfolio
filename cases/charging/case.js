(() => {
  document.querySelectorAll('[data-state]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('[data-state-img]').forEach(span=>span.hidden=span.dataset.stateImg!==button.dataset.state);
  }));
  const stateTray = document.querySelector('.state-tray');
  stateTray.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const options = [...stateTray.querySelectorAll('[data-state]')];
    const current = options.indexOf(event.target);
    if (current < 0) return;
    const next = {Home:0, End:options.length - 1,
      ArrowRight:(current + 1) % options.length,
      ArrowLeft:(current + options.length - 1) % options.length}[event.key];
    event.preventDefault();
    options[next].focus({preventScroll:true});
    options[next].click();
  });
  for (const phone of document.querySelectorAll('[data-demo]')) {
    const panes = [...phone.querySelectorAll('[data-pane]')];
    const triggers = new Map();
    phone.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.filter) {
        const filter = button.dataset.filter;
        for (const option of phone.querySelectorAll('[data-filter="' + filter + '"]')) {
          option.setAttribute('aria-pressed', String(option === button));
        }
        const selected = name => phone.querySelector('[data-filter="' + name + '"][aria-pressed="true"]').dataset.value;
        const status = selected('status');
        const vehicle = selected('vehicle');
        const records = [...phone.querySelectorAll('[data-record]')];
        for (const row of records) {
          row.hidden = (status !== 'all' && row.dataset.status !== status) ||
                       (vehicle !== 'all' && row.dataset.vehicle !== vehicle);
        }
        phone.querySelector('.no-orders').hidden = records.some(row => !row.hidden);
        return;
      }
      const choice = button.hasAttribute('data-amount') ? 'data-amount' : 'data-method';
      if (button.hasAttribute(choice)) {
        for (const option of phone.querySelectorAll('[' + choice + ']')) {
          option.setAttribute('aria-pressed', String(option === button));
        }
        return;
      }
      const next = panes.find(pane => pane.dataset.pane === button.dataset.open);
      if (!next) return;
      const current = button.closest('[data-pane]');
      triggers.set(current.dataset.pane, button);
      if (next.dataset.pane === 'started') {
        next.querySelector('.demo-charge-result').textContent =
          '预付 ' + phone.querySelector('[data-amount][aria-pressed="true"]').dataset.amount + ' 元';
        next.querySelector('.demo-method-result').textContent =
          phone.querySelector('[data-method][aria-pressed="true"]').dataset.method;
      }
      current.hidden = true;
      next.hidden = false;
      const focus = triggers.get(next.dataset.pane) || next;
      focus.focus({preventScroll:true});
    });
  }
  const gallery = document.querySelector('.gallery-tabs');
  const groupLinks = [...gallery.querySelectorAll('[data-group]')];
  const defaultGroup = groupLinks[0].dataset.group;
  gallery.setAttribute('role', 'tablist');
  for (const link of groupLinks) {
    link.setAttribute('role', 'tab');
    link.setAttribute('aria-controls', link.dataset.group);
    document.getElementById(link.dataset.group).setAttribute('role', 'tabpanel');
  }
  function chooseGroup(group) {
    for (const link of groupLinks) {
      const selected = link.dataset.group === group;
      link.setAttribute('aria-selected', String(selected));
      link.tabIndex = selected ? 0 : -1;
      document.getElementById(link.dataset.group).hidden = !selected;
    }
  }
  function groupFromHash() {
    return groupLinks.find(link => link.hash === location.hash);
  }
  function activate(link) {
    chooseGroup(link.dataset.group);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('[data-group]');
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    activate(link);
  });
  gallery.addEventListener('keydown', event => {
    const current = groupLinks.indexOf(document.activeElement);
    if (current < 0) return;
    const positions = {
      ArrowLeft: (current - 1 + groupLinks.length) % groupLinks.length,
      ArrowRight: (current + 1) % groupLinks.length,
      Home: 0,
      End: groupLinks.length - 1
    };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const link = groupLinks[positions[event.key]];
    activate(link);
    link.focus();
  });
  chooseGroup(groupFromHash()?.dataset.group || defaultGroup);
  window.addEventListener('hashchange', () => {
    const link = groupFromHash();
    if (link) { chooseGroup(link.dataset.group); gallery.scrollIntoView({block:'start'}); }
  });
  const chapters = [...document.querySelectorAll('.chapter')];
  const nav = document.querySelector('.side nav');
  const navLinks = [...nav.querySelectorAll('[data-nav]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width:1024px)');
  let scheduled = false;

  function paint() {
    const offset = wide.matches ? 160 : 70;
    let current = chapters[0].id;
    for (const chapter of chapters) {
      if (chapter.getBoundingClientRect().top <= offset + 1) current = chapter.id;
    }
    const limit = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= limit - 1) current = chapters[chapters.length - 1].id;
    for (const link of navLinks) {
      if (link.dataset.nav === current) {
        link.setAttribute('aria-current', 'location');
        nav.style.setProperty('--active-y', link.offsetTop + 'px');
        nav.style.setProperty('--active-height', link.offsetHeight + 'px');
      } else {
        link.removeAttribute('aria-current');
      }
    }
    scheduled = false;
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(paint);
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  paint();

  if ('IntersectionObserver' in window && !motion.matches) {
    const targets = document.querySelectorAll('.toc-inner,h1,.facts,.brief,.chapter>h2,.story-copy,.panel-title,.highlight,.compare,.map-board,.state-lab,.receipt,.gallery-tabs,.figma-board');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.enter = 'shown';
        observer.unobserve(entry.target);
      }
    }, {rootMargin:'0px 0px -12px 0px'});
    for (const target of targets) {
      target.dataset.enter = 'waiting';
      observer.observe(target);
    }
    document.documentElement.classList.add('case-motion');
    motion.addEventListener('change', () => {
      if (motion.matches) {
        observer.disconnect();
        document.documentElement.classList.remove('case-motion');
      }
    });
  }

  // Advance visible state studies at the same pace as the BOX case study.
  function rotateStates(stage, buttons) {
    let visible = false;
    let timer;
    function update() {
      clearTimeout(timer);
      if (!visible || motion.matches || document.hidden || stage.matches(':hover, :focus-within')) return;
      timer = setTimeout(() => {
        const current = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
        buttons[(current + 1) % buttons.length].click();
        update();
      }, 6500);
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, {threshold:.1}).observe(stage);
    for (const event of ['pointerenter','pointerleave','click','focusin']) stage.addEventListener(event, update);
    stage.addEventListener('focusout', () => requestAnimationFrame(update));
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
  }
  rotateStates(document.querySelector('.state-lab'), [...document.querySelectorAll('[data-state]')]);

  function enableRail(rail) {
    const originals = [...rail.children];
    // A second visual copy keeps the strip continuous. Only originals receive focus.
    for (const figure of originals) {
      const copy = figure.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for (const child of copy.querySelectorAll('[tabindex]')) child.tabIndex = -1;
      rail.append(copy);
    }
    let cycle = 0;
    let visible = false;
    let touching = false;
    let frame = 0;
    let previous = 0;
    let fraction = 0;
    function tick(now) {
      if (previous) {
        fraction += Math.min(now - previous,80) * .032;
        const step = Math.floor(fraction);
        if (step) {
          rail.scrollLeft = (rail.scrollLeft + step) % cycle;
          fraction -= step;
        }
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && cycle && !motion.matches && !document.hidden && !touching &&
          !rail.matches(':hover, :focus-within')) frame = requestAnimationFrame(tick);
    }
    new ResizeObserver(() => {
      cycle = originals[0].offsetWidth ? rail.children[originals.length].offsetLeft - originals[0].offsetLeft : 0;
      sync();
    }).observe(rail);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(rail);
    // The gallery accepts a vertical mouse wheel, while long phone screens scroll first.
    let wheelTarget = 0;
    let lastWheel = -Infinity;
    rail.addEventListener('wheel', event => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const screen = event.target.closest('.phone-glass, .charge-scroll');
      if (screen && (event.deltaY < 0 ? screen.scrollTop > 1 :
          screen.scrollTop + screen.clientHeight < screen.scrollHeight - 1)) return;
      const now = performance.now();
      const max = Math.max(0, cycle - rail.clientWidth);
      if (!max) return;
      const position = now - lastWheel < 200 ? wheelTarget : rail.scrollLeft;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1;
      const target = Math.min(Math.max(max, position), Math.max(0, position + event.deltaY * unit));
      if ((event.deltaY > 0 && target <= position) || (event.deltaY < 0 && target >= position)) return;
      event.preventDefault();
      wheelTarget = target;
      lastWheel = now;
      rail.scrollTo({left:target, behavior:motion.matches ? 'instant' : 'smooth'});
    }, {passive:false});
    rail.addEventListener('keydown', event => {
      if (event.target !== rail) return;
      const step = originals[1].offsetLeft - originals[0].offsetLeft;
      const options = {ArrowRight:rail.scrollLeft + step, ArrowLeft:rail.scrollLeft - step, Home:0, End:cycle-step};
      if (!(event.key in options)) return;
      event.preventDefault();
      rail.scrollLeft = Math.max(0, options[event.key]) % Math.max(1,cycle);
    });
    rail.addEventListener('pointerdown', () => {touching = true; sync()});
    const release = () => {if (touching) {touching = false; sync()}};
    addEventListener('pointerup',release);
    addEventListener('pointercancel',release);
    for (const event of ['pointerenter','pointerleave','focusin']) rail.addEventListener(event, sync);
    rail.addEventListener('focusout', () => requestAnimationFrame(sync));
    document.addEventListener('visibilitychange',sync);
    motion.addEventListener('change',sync);
  }
  for (const rail of document.querySelectorAll('.screen-grid')) enableRail(rail);
})();
