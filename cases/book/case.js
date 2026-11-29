const shots = [...document.querySelectorAll('.shot')];
const viewer = document.querySelector('dialog');
const enlarged = viewer.querySelector('iframe');
const caption = viewer.querySelector('strong');
const resize = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) target.firstElementChild.style.transform = 'scale(' + contentRect.width / 375 + ')';
});
for (const shot of shots) {
  resize.observe(shot);
  shot.querySelector('button').addEventListener('click', () => {
    const screen = shot.firstElementChild;
    caption.textContent = screen.title;
    enlarged.title = screen.title;
    enlarged.src = screen.getAttribute('src');
    viewer.showModal();
  });
}
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => enlarged.removeAttribute('src'));
const links = [...document.querySelectorAll('.contents a')];
const chapters = links.map(link => document.querySelector(link.hash));
function markChapter() {
  const limit = window.matchMedia('(max-width:790px)').matches ? 155 : 104;
  const current = chapters.filter(section => section.getBoundingClientRect().top <= limit).at(-1) || chapters[0];
  for (const link of links) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
let scheduled = false;
addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; markChapter(); });
}, {passive:true});
addEventListener('resize', markChapter);
markChapter();
