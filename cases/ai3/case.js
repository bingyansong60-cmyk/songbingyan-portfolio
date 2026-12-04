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
const actions = document.createElement('div');
actions.className = 'ai3-header-actions';
const demo = window.portfolioDemoFiles.ai3;
const stores = demo.stores;
const store = stores[window.portfolioStorePlatform()] || stores.apple;
for (const [label, url] of [['在线演示', '../../demos/' + demo.entry], ['应用商店', store.url]]) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  actions.append(link);
}
const detailHeader = document.querySelector('header.detail-shell-header');
detailHeader.querySelector('.detail-shell-store')?.remove();
detailHeader.append(actions);


function playWatch(face) {
  face.classList.remove('play');
  void face.offsetWidth;
  face.classList.add('play');
}
document.addEventListener('click', event => {
  const face = event.target.closest('.watch-face');
  if (face) playWatch(face);
});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watchObserver = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (isIntersecting) playWatch(target);
      else target.classList.remove('play');
    }
  }, {threshold:.6});
  document.querySelectorAll('main .watch-face').forEach(face=>watchObserver.observe(face));
}
