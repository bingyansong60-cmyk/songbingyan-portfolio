(() => {
  const base = new URL('.', document.currentScript.src);
  const projects = window.portfolioDemoFiles || {};

  function mountWork(container, demo, onClose) {
    const desktop = document.createElement('div');
    desktop.className = 'work-desktop';
    desktop.innerHTML = `
      <div class="work-area">
        <section class="work-window" aria-label="恒智易 Work 应用窗口">
          <header class="work-titlebar">
            <div class="work-controls">
              <a class="work-control work-close viewer-return" aria-label="关闭窗口，返回作品" title="关闭窗口，返回作品"><span aria-hidden="true">×</span></a>
              <button type="button" class="work-control work-minimize" aria-label="最小化窗口" title="最小化窗口"><span aria-hidden="true">−</span></button>
              <button type="button" class="work-control work-enlarge" aria-label="放大窗口" title="放大窗口" aria-pressed="false"><span aria-hidden="true">⤢</span></button>
            </div>
            <h2>恒智易 Work</h2>
          </header>
          <div class="work-display"></div>
        </section>
      </div>
      <footer class="work-desktop-footer">
        <button class="work-restore" type="button" hidden><b aria-hidden="true">W</b>重新打开 Work</button>
        <small>本演示依据设计稿制作，便于体验主要流程。界面细节以设计稿为准。</small>
      </footer>`;
    const find = selector => desktop.querySelector(selector);
    const back = find('.work-close');
    back.href = new URL('../index.html#project/work',base);
    if (onClose) back.addEventListener('click', event => { event.preventDefault(); onClose(); });
    const appWindow = find('.work-window');
    const restore = find('.work-restore');
    const minimize = find('.work-minimize');
    const enlarge = find('.work-enlarge');
    const app = document.createElement('iframe');
    app.title = '恒智易 Work 整套交互演示';
    app.src = new URL(demo.screen,base);
    find('.work-display').append(app);
    minimize.addEventListener('click', () => {
      appWindow.hidden = true;
      restore.hidden = false;
      restore.focus();
    });
    restore.addEventListener('click', () => {
      appWindow.hidden = false;
      restore.hidden = true;
      minimize.focus();
    });
    enlarge.addEventListener('click', () => {
      const expanded = desktop.classList.toggle('work-expanded');
      enlarge.setAttribute('aria-pressed',String(expanded));
      enlarge.title = expanded ? '还原窗口' : '放大窗口';
      enlarge.setAttribute('aria-label',enlarge.title);
    });
    container.replaceChildren(desktop);
    return () => desktop.remove();
  }

  function mount(container, id, onClose) {
    const demo = projects[id];
    if (id === 'work') return mountWork(container, demo, onClose);
    const viewer = document.createElement('div');
    viewer.className = 'demo-viewer';
    viewer.innerHTML = `
      <header class="viewer-bar">
        <a class="viewer-return"><span aria-hidden="true">←</span> 返回作品</a>
        <p class="viewer-title"></p>
        <div class="viewer-options"></div>
      </header>
      <div class="viewer-stage">
        <div class="viewer-device">
          <div class="viewer-browserbar" aria-hidden="true">
            <span class="viewer-lights"><i></i><i></i><i></i></span>
            <span class="viewer-tab"></span>
          </div>
          <div class="viewer-display"></div>
        </div>
      </div>
      <footer class="viewer-caption">本演示依据设计稿制作，供体验主要流程。界面细节以设计稿为准。</footer>`;
    const find = selector => viewer.querySelector(selector);
    const back = find('.viewer-return');
    back.href = new URL('../index.html#project/' + id, base);
    if (onClose) back.addEventListener('click', event => { event.preventDefault(); onClose(); });
    find('.viewer-title').textContent = demo.name;
    const device = find('.viewer-device');
    device.classList.add(demo.web ? 'viewer-browser' : 'viewer-phone');
    find('.viewer-tab').textContent = demo.name.split(' · ')[0];
    const frame = document.createElement('iframe');
    frame.title = demo.name + '交互演示';
    const screenUrl = new URL(demo.screen, base);
    if (id === 'ai3') screenUrl.searchParams.set('v','login-flow-1');
    frame.src = screenUrl;
    let tools;
    if (id === 'studio') {
      tools = document.createElement('button');
      tools.type = 'button';
      tools.disabled = true;
      tools.className = 'viewer-tools';
      tools.setAttribute('aria-haspopup','dialog');
      tools.textContent = '演示导航';
      tools.addEventListener('click', () => frame.contentDocument?.querySelector('#demo-navigation')?.showModal());
      find('.viewer-options').append(tools);
    }
    frame.addEventListener('load', () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      if (tools) {
        const panel = doc.querySelector('#demo-navigation');
        tools.disabled = !panel;
        panel?.addEventListener('close', () => tools.focus({preventScroll:true}));
      }
      if (onClose) doc.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !event.defaultPrevented && !doc.querySelector('dialog[open]')) onClose();
      });
    });
    find('.viewer-display').append(frame);
    container.replaceChildren(viewer);
    let observer;
    if (!demo.web) {
      const stage = find('.viewer-stage');
      const fit = () => {
        const {width,height} = stage.getBoundingClientRect();
        if (width && height) device.style.setProperty('--device-scale', Math.min(1,(width-8)/395,(height-8)/832));
      };
      observer = new ResizeObserver(fit);
      observer.observe(stage);
      fit();
    }
    return () => { observer?.disconnect(); viewer.remove(); };
  }
  window.portfolioDemoViewer = {projects, mount};
  const standalone = document.querySelector('main[data-demo]');
  if (standalone) mount(standalone, standalone.dataset.demo);
})();
