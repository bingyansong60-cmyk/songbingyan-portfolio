const viewer = document.querySelector('.viewer');
const body = viewer.querySelector('.viewer-body');
const caption = viewer.querySelector('strong');
const resize = new ResizeObserver(entries => {
  for (const {target,contentRect} of entries) {
    const canvas = target.querySelector('.canvas');
    const scale = contentRect.width / 1920;
    if (CSS.supports('zoom','1')) canvas.style.zoom = scale;
    else canvas.style.transform = 'scale('+scale+')';
  }
});
document.querySelectorAll('.board').forEach(board => resize.observe(board));
function openViewer(title) {
  caption.textContent = title;
  body.replaceChildren();
  if (!viewer.open) viewer.showModal();
  body.scrollTo(0,0);
}
window.showCaseDemo = () => {
  openViewer('恒智易 AI · 交互演示');
  const frame = document.createElement('iframe');
  frame.src = '../../demos/ai3.screen.html';
  frame.title = '恒智易 AI 可操作演示';
  frame.addEventListener('load', () => {
    const style = frame.contentDocument.createElement('link');
    style.rel = 'stylesheet';
    style.href = new URL('type.css?v=1', document.baseURI).href;
    frame.contentDocument.head.append(style);
  }, {once:true});
  body.append(frame);
};
function showScreens(board,index) {
  const screens = Array.from(board.querySelectorAll('.ui-slice'));
  const draw = i => {
    const screen = screens[i].cloneNode(true);
    const title = screen.querySelector('button').getAttribute('aria-label').replace(/^体验/,'');
    openViewer(title);
    screen.querySelector('.screen-hit').remove();
    screen.classList.add('focused-screen');
    const controls = document.createElement('nav');
    controls.className='screen-controls';
    for (const [label,offset] of [['上一屏',-1],['下一屏',1]]) {
      const button=document.createElement('button');
      button.textContent=label;
      button.disabled=i+offset<0 || i+offset>=screens.length;
      button.onclick=()=>draw(i+offset);
      controls.append(button);
    }
    body.append(screen,controls);
  };
  draw(index);
}
document.addEventListener('click',event=>{
  const action=event.target.closest('.expand,.open-demo,.screen-hit');
  if (!action) return;
  const board=action.closest('.board');
  if(action.matches('.open-demo,[data-screen="6"]')) {window.showCaseDemo();return}
  if(action.matches('.screen-hit')){
    showScreens(board,[...board.querySelectorAll('.screen-hit')].indexOf(action));return;
  }
  openViewer(board.getAttribute('aria-label'));
  const copy=board.cloneNode(true);
  copy.classList.remove('enter');
  copy.querySelector('.expand').remove();
  const accounts=copy.querySelector('.accounts');
  if(accounts){accounts.replaceChildren();window.mountAccountScreens(accounts)}
  body.append(copy);
  resize.observe(copy);
});
viewer.querySelector('.close').onclick=()=>viewer.close();
viewer.onclose=()=>{body.querySelectorAll('.board').forEach(b=>resize.unobserve(b));body.replaceChildren()};
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.add('enter');observer.unobserve(target)}
  });
  document.querySelectorAll('.board').forEach(board=>observer.observe(board));
}
window.mountDetailShell({root:document.querySelector('main'),projectId:'ai3',title:'恒智易 AI',backHref:'../../#projects'});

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
