const dialog = document.querySelector('dialog');
const preview = dialog.querySelector('img');
const pan = dialog.querySelector('.pan');
const scale = dialog.querySelector('.scale');
for (const button of document.querySelectorAll('.sheet')) {
  button.addEventListener('click', () => {
    preview.src = button.dataset.full;
    preview.alt = button.querySelector('img').alt;
    dialog.querySelector('.tools span').textContent = preview.alt;
    dialog.showModal();
    pan.scrollTo(0, 0);
  });
}
scale.onclick = () => {
  scale.textContent = pan.classList.toggle('zoom') ? '适应宽度' : '放大';
};
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.onclose = () => {
  pan.classList.remove('zoom');
  scale.textContent = '放大';
  preview.removeAttribute('src');
};
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('enter');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.board').forEach(board => observer.observe(board));
}
window.mountDetailShell({root:document.querySelector('main'),projectId:'ai3',title:'恒智易 AI',backHref:'../../#projects'});
