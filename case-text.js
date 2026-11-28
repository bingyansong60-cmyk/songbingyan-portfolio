// Provide selectable, searchable source text on image-rich Figma sections.
async function enableCaseText(root,id) {
  try {
    const response = await fetch('assets/case-text/'+id+'.json');
    if (!response.ok) return;
    const sections = await response.json();
    if (!root.isConnected) return;
    const ns = 'http://www.w3.org/2000/svg';
    const tiles = root.querySelectorAll('.portfolio-art-tile');
    sections.forEach((lines,index) => {
      if (!lines.length || !tiles[index]) return;
      const overlay = document.createElementNS(ns,'svg');
      overlay.classList.add('portfolio-text-layer');
      overlay.setAttribute('viewBox','0 0 1920 '+tiles[index].dataset.artHeight);
      overlay.setAttribute('preserveAspectRatio','none');
      overlay.setAttribute('focusable','false');
      for (const [x,y,width,height,value] of lines) {
        const line = document.createElementNS(ns,'text');
        line.setAttribute('x',x);
        line.setAttribute('y',y + height*.81);
        line.setAttribute('font-size',height*.85);
        line.setAttribute('textLength',width);
        line.setAttribute('lengthAdjust','spacingAndGlyphs');
        line.textContent = value;
        overlay.append(line);
      }
      tiles[index].append(overlay);
    });
  } catch { /* The artwork also contains all of the text. */ }
}

function bindArtworkZoom(root) {
  const paper = root.querySelector('.portfolio-case-paper');
  const full = document.createElement('dialog');
  full.className = 'portfolio-zoom';
  full.setAttribute('aria-label','高清设计稿');
  full.innerHTML = '<div class="portfolio-zoom-tools"><button type="button" class="zoom-level">查看原像素</button><button type="button" class="zoom-close" aria-label="关闭高清设计稿">关闭 ×</button></div><div class="zoom-scroll" tabindex="0" aria-label="放大后的设计稿"><img alt=""></div>';
  root.append(full);
  const stage = full.querySelector('.zoom-scroll');
  const image = stage.querySelector('img');
  const level = full.querySelector('.zoom-level');
  let anchor,relativeX,relativeY,pixelSize;
  function fit() {
    const width = pixelSize ? Number(anchor.querySelector('img').getAttribute('width')) : Math.max(stage.clientWidth,Math.min(1920,stage.clientWidth*2));
    image.style.width = width+'px';
    stage.scrollLeft = width*relativeX - stage.clientWidth/2;
    stage.scrollTop = image.getBoundingClientRect().height*relativeY - stage.clientHeight/2;
    level.textContent = pixelSize ? '适合阅读' : '查看原像素';
  }
  paper.addEventListener('click',event => {
    const link = event.target.closest('.artwork-zoom-link');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!window.getSelection().isCollapsed) return;
    anchor=link; pixelSize=false;
    const bounds=link.getBoundingClientRect();
    relativeX = event.detail ? (event.clientX-bounds.left)/bounds.width : .5;
    relativeY = event.detail ? (event.clientY-bounds.top)/bounds.height : .5;
    const source=link.querySelector('img');
    image.alt=source.alt; image.width=Number(source.getAttribute('width')); image.height=Number(source.getAttribute('height'));
    image.src=link.href;
    full.showModal(); fit();
  });
  level.onclick = () => {
    relativeX = (stage.scrollLeft+stage.clientWidth/2)/image.getBoundingClientRect().width;
    relativeY = (stage.scrollTop+stage.clientHeight/2)/image.getBoundingClientRect().height;
    pixelSize = !pixelSize; fit();
  };
  full.querySelector('.zoom-close').onclick = () => full.close();
  full.addEventListener('close', () => { image.removeAttribute('src'); anchor?.focus({preventScroll:true}); });
}
