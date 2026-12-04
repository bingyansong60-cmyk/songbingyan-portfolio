const resize = new ResizeObserver(entries => {
  for (const {target,contentRect} of entries) {
    const canvas = target.querySelector('.canvas');
    const scale = contentRect.width / 1920;
    if (CSS.supports('zoom','1')) canvas.style.zoom = scale;
    else canvas.style.transform = 'scale('+scale+')';
  }
});
document.querySelectorAll('.board').forEach(board => resize.observe(board));
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.add('enter');observer.unobserve(target)}
  });
  document.querySelectorAll('.board').forEach(board=>observer.observe(board));
}
window.mountDetailShell({root:document.querySelector('main'),projectId:'ai3',title:'恒智易 AI',backHref:'../../#projects'});
const frames = new WeakMap();
function playWatch(face) {
  cancelAnimationFrame(frames.get(face));
  const dial = face.querySelector('.watch-dial');
  dial.style.cssText = 'opacity:0;background:#050505;gap:8px;padding:12px;color:white';
  dial.innerHTML = `<span>11月10日 周二</span><strong>10:08</strong>
    <span style="color:#36db8e">电量 <span data-value="69"></span>%</span>
    <span style="background:#261f11;border-radius:13px;padding:8px 16px">血压测量　<span data-value="138"></span>/<span data-value="88"></span>
    <span style="display:block;height:6px;margin-top:6px;border-radius:4px;background:linear-gradient(90deg,#f45238,#ffcb23,#22e07a)"></span></span>
    <span class="health-rings" style="display:flex;gap:7px"></span>`;
  const rings = dial.querySelector('.health-rings');
  for (const [label,value,color] of [['HRV',80,'#e7ab70'],['步数',8000,'#03d888'],['血氧',80,'#28cfdd']]) {
    const ring = document.createElement('span');
    ring.style.cssText='width:62px;height:62px;border-radius:50%;display:grid;place-items:center;font:600 13px system-ui';
    ring.dataset.color=color;
    ring.innerHTML=`<span style="background:#050505;width:52px;height:52px;border-radius:50%;display:grid;align-content:center"><span data-value="${value}"></span><span>${label}</span></span>`;
    rings.append(ring);
  }
  const values = [...dial.querySelectorAll('[data-value]')];
  const start = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    const elapsed = now-start;
    if (elapsed >= 1100 || reduced) {
      dial.style.opacity='1';
      const progress=reduced ? 1 : Math.min(1,(elapsed-1100)/1500);
      const eased=1-(1-progress)**3;
      for(const item of values) item.textContent=Math.round(Number(item.dataset.value)*eased).toLocaleString('en-US');
      for(const ring of rings.children) ring.style.background=`conic-gradient(${ring.dataset.color} ${eased*80}%,#26332f 0)`;
      if(progress===1) return;
    }
    frames.set(face,requestAnimationFrame(tick));
  }
  frames.set(face,requestAnimationFrame(tick));
}
document.querySelectorAll('.watch-face').forEach(face=>{
  face.addEventListener('click',()=>playWatch(face));
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){ observer.disconnect(); playWatch(face); }
  },{threshold:.6});
  observer.observe(face);
});
