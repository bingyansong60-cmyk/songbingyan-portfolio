// The full directory stays mounted. Scrolling wraps the stack without cloning its links.
function createProjectGallery(dialog, opener) {
  dialog.className = 'play-sheet';
  dialog.setAttribute('aria-labelledby', 'gallery-title');
  dialog.innerHTML = `<div class="wave-gallery">
    <header class="wave-heading"><h2 id="gallery-title">项目画廊 <span></span></h2>
      <div><button type="button" class="wave-view" aria-pressed="false">平铺浏览</button>
      <form method="dialog"><button class="wave-close" aria-label="关闭项目画廊" autofocus>关闭 ×</button></form></div></header>
    <div class="wave-stage"><div class="wave-cards"></div></div>
    <div class="wave-footer"><p class="wave-selected"></p><span class="wave-guide">滚动或拖动浏览 · 点击封面查看项目</span></div>
  </div>`;
  const stage = dialog.querySelector('.wave-stage');
  const cards = dialog.querySelector('.wave-cards');
  const count = dialog.querySelector('h2 span');
  const caption = dialog.querySelector('.wave-selected');
  const toggle = dialog.querySelector('.wave-view');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = [];
  let offset = 0, target = 0, ripple = 0, spread = 0, frame = 0, last = 0;
  let tileWidth = 0, tileHeight = 0, trackX = 0, trackY = 0;
  let hovered = null, focused = null, drag = null, grid = false, dragged = false;

  function wrap(value, length) { return ((value % length) + length) % length; }
  function showTitle() {
    const selected = focused ?? hovered;
    caption.textContent = selected == null ? '' : tiles[selected].getAttribute('aria-label');
  }
  function paint(time) {
    frame = 0;
    if (!dialog.open || grid) return;
    const dt = last ? Math.min(time - last, 40) : 16;
    last = time;
    const ease = reduce.matches ? 1 : 1 - Math.exp(-dt / 90);
    const shift = (target - offset) * ease;
    offset += shift;
    ripple += ((reduce.matches ? 0 : Math.max(-1, Math.min(1, shift * 5))) - ripple) * ease;
    const selected = focused ?? hovered;
    spread += ((selected == null || drag ? 0 : 1) - spread) * ease;
    const n = tiles.length;
    const active = selected == null ? null : wrap(selected - offset, n);
    tiles.forEach((tile, i) => {
      const pos = wrap(i - offset, n);
      const t = n > 1 ? pos / n : .5;
      const diff = active == null ? 0 : pos - active;
      const aside = active == null ? 0 : Math.sign(diff) * Math.exp(-Math.abs(diff) / 3.1) * spread;
      const wave = Math.sin(t * Math.PI * 3.8 - offset * .32) * ripple;
      const x = (t - .5) * trackX + aside * tileWidth * .48;
      const y = (.5 - t) * trackY - aside * tileHeight * .25 + wave * tileHeight * .27;
      const lift = selected === i && !drag ? spread : 0;
      tile.style.zIndex = String(lift > .04 ? n + 2 : n - Math.floor(pos));
      tile.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px,${y.toFixed(2)}px) skewY(${(14 - lift*9 + wave*2).toFixed(2)}deg) scale(${(1+lift*.12).toFixed(3)})`;
    });
    if (Math.abs(target-offset) > .001 || Math.abs(ripple) > .003 || Math.abs(spread - (selected == null || drag ? 0 : 1)) > .003) schedule();
    else last = 0;
  }
  function schedule() {
    if (!frame && dialog.open && !grid) frame = requestAnimationFrame(paint);
  }
  function measure() {
    if (!dialog.open || grid) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    tileWidth = Math.min(244, Math.max(78,w * .15),h * .43);
    tileHeight = tileWidth * 1.19;
    stage.style.setProperty('--tile-width', tileWidth+'px');
    trackX = Math.max(0,w - tileWidth * 1.45);
    trackY = Math.max(0,h - tileHeight * 1.55);
    schedule();
  }
  function populate() {
    for (const project of getPortfolioCatalog()) {
      const [id, title, platform] = project;
      const tile = document.createElement('a');
      tile.className = 'wave-tile';
      tile.href = standaloneDetails.get(id) || '#project/'+id;
      tile.setAttribute('aria-label', title);
      const visual = document.createElement('span');
      visual.className = 'wave-cover';
      const src = getPortfolioCover(project);
      if (src) {
        const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = src;
        visual.append(img);
      } else {
        visual.classList.add('wave-type-cover');
        const format = document.createElement('small'); format.textContent = platform;
        const name = document.createElement('strong'); name.textContent = title;
        visual.append(format,name);
      }
      const label = document.createElement('span');
      label.className = 'wave-tile-title'; label.textContent = title;
      tile.append(visual,label);
      const i = tiles.length;
      tile.addEventListener('pointerenter',e => {
        if(e.pointerType==='touch' || drag || grid) return;
        hovered = i; showTitle(); schedule();
      });
      tile.addEventListener('pointerleave',() => {
        if(hovered===i) hovered = null;
        showTitle(); schedule();
      });
      tile.addEventListener('focus',() => {
        if (!tile.matches(':focus-visible')) return;
        focused = i; showTitle(); schedule();
      });
      tile.addEventListener('blur',() => { focused=null; showTitle(); schedule(); });
      tile.addEventListener('dragstart',e => e.preventDefault());
      tiles.push(tile); cards.append(tile);
    }
    count.textContent = String(tiles.length);
  }
  function advance(amount) {
    target += amount;
    hovered = focused = null; showTitle(); schedule();
  }
  stage.addEventListener('wheel', e => {
    if(grid) return;
    e.preventDefault();
    const unit = e.deltaMode===1 ? 16 : e.deltaMode===2 ? stage.clientHeight : 1;
    const delta = Math.abs(e.deltaY)>=Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    advance(delta * unit / 88);
  }, {passive:false});
  stage.addEventListener('pointerdown',e => {
    if(grid || !e.isPrimary || e.button!==0) return;
    dragged=false;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:target};
  });
  stage.addEventListener('pointermove',e => {
    if(!drag || drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!dragged && Math.hypot(dx,dy)<6) return;
    if(!dragged){stage.setPointerCapture(e.pointerId);stage.classList.add('is-dragging');}
    dragged=true; hovered=focused=null;
    target=drag.start+(dy-dx)/Math.max(20,trackX/tiles.length);
    showTitle();schedule();
  });
  function release() {
    if(!drag) return;
    if(stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
    drag=null;stage.classList.remove('is-dragging');schedule();
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  stage.addEventListener('click',e => {
    if(dragged){e.preventDefault();dragged=false;}
  },true);
  dialog.addEventListener('keydown', e => {
    if(!grid && (e.key==='ArrowRight'||e.key==='ArrowLeft')){
      e.preventDefault();advance(e.key==='ArrowRight'?1:-1);
    }
  });
  function setGrid(value) {
    grid=value; hovered=focused=null;showTitle();
    dialog.classList.toggle('wave-grid',grid);
    toggle.setAttribute('aria-pressed',String(grid));
    toggle.textContent=grid?'返回画廊':'平铺浏览';
    cards.scrollTop=0;
    if(!grid) measure();
  }
  toggle.addEventListener('click',()=>setGrid(!grid));
  const observer=new ResizeObserver(measure);
  dialog.addEventListener('close',()=>{
    observer.disconnect();cancelAnimationFrame(frame);frame=last=0;
    release();dragged=false;
    document.documentElement.classList.remove('gallery-open');
    if(!opener.hidden) opener.focus({preventScroll:true});
  });
  return () => {
    if(dialog.open || opener.hidden) return;
    if(!tiles.length) populate();
    target=offset=ripple=spread=0;
    dialog.showModal();document.documentElement.classList.add('gallery-open');
    setGrid(false);observer.observe(stage);
  };
}
