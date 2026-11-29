(() => {
  function createDetailHeader(title, backHref, titleElement) {
    const header = document.createElement('header');
    header.className = 'detail-shell-header';
    header.innerHTML = '<a class="detail-shell-back"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m11 5-7 6 7 6M5 11h9a6 6 0 0 1 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>返回</span></a>';
    header.firstElementChild.href = backHref;
    if (title) {
      const name = document.createElement(titleElement);
      name.className = 'portfolio-detail-title';
      name.textContent = title.split('｜')[0];
      header.append(name);
    }
    return header;
  }

  function demoLink(href, name, external) {
    const link = document.createElement('a');
    link.className = 'detail-shell-trial';
    link.href = href;
    link.textContent = external ? '试用演示版 ↗' : '试用演示版 ↓';
    link.setAttribute('aria-label', name + (external ? ' 演示版（在新标签页打开）' : ' 页面内交互演示'));
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }

  const {caseTitle, caseId, previewSection} = document.currentScript.dataset;
  if (caseTitle) {
    const header = createDetailHeader(caseTitle, '../../#projects', 'span');
    header.classList.add('standalone-detail-header');
    const demo = window.portfolioDemoFiles?.[caseId];
    if (demo?.url) header.append(demoLink(demo.url, caseTitle, true));
    else if (previewSection && document.getElementById(previewSection)) {
      header.append(demoLink('#' + previewSection, caseTitle, false));
    }
    document.body.prepend(header);
  }

  window.mountDetailShell = function ({root, projectId, title, backHref = '#projects'}) {
    window.cleanupDetailShell?.();
    document.body.classList.add('detail-shell-page');
    root.classList.add('detail-shell-content');
    const header = createDetailHeader(title, backHref, 'h1');
    root.before(header);
    const demo = window.portfolioDemoViewer.projects[projectId];
    let dialog;
    let unmountViewer;
    if (demo?.url) {
      header.append(demoLink(demo.url, demo.name, true));
    } else if (demo?.screen) {
      const trial = document.createElement('button');
      trial.type = 'button';
      trial.className = 'detail-shell-trial';
      trial.textContent = '试用演示版 ↓';
      header.append(trial);
      trial.setAttribute('aria-haspopup', 'dialog');
      dialog = document.createElement('dialog');
      dialog.className = 'detail-shell-demo';
      dialog.setAttribute('aria-label', demo.name + '交互演示');
      document.body.append(dialog);
      trial.addEventListener('click', () => {
        if (dialog.open) return;
        unmountViewer = window.portfolioDemoViewer.mount(dialog, projectId, () => dialog.close());
        dialog.showModal();
        dialog.querySelector('.viewer-return').focus({preventScroll:true});
      });
      dialog.addEventListener('close', () => {
        unmountViewer?.();
        unmountViewer = null;
        trial.focus({preventScroll:true});
      });
    }
    if (!header.querySelector('.detail-shell-trial')) {
      const gallery=root.querySelector('.interface-section, .portfolio-case-panel:nth-last-of-type(1), .portfolio-case-panel, #overview');
      if (gallery) {
        const button=document.createElement('button');
        button.type='button'; button.className='detail-shell-trial'; button.textContent='查看设计稿 ↓';
        button.addEventListener('click',()=>gallery.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
        header.append(button);
      }
    }
    window.cleanupDetailShell = () => {
      unmountViewer?.();
      header.remove(); dialog?.remove();
      document.body.classList.remove('detail-shell-page');
      window.cleanupDetailShell = null;
    };
  };
})();
