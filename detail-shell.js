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
    link.className = 'case-demo-launch';
    link.href = href;
    link.textContent = '试用演示版';
    link.setAttribute('aria-label', name + (external ? ' 演示版（在新标签页打开）' : ' 页面内交互演示'));
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }

  function appendStoreLink(header, stores) {
    const device = navigator.userAgent + ' ' + (navigator.userAgentData?.platform || navigator.platform || '');
    let platform;
    if (/HarmonyOS|OpenHarmony|Harmony OS|ArkWeb/i.test(device)) platform = 'harmony';
    else if (/Android/i.test(device)) platform = 'android';
    else if (/iPhone|iPad|iPod|Macintosh|MacIntel|Mac OS/i.test(device)) platform = 'apple';

    const store = stores?.[platform];
    if (!store) return;
    const link = document.createElement('a');
    link.className = 'detail-shell-trial detail-shell-store';
    link.textContent = store.name;
    link.href = store.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', '在' + store.name + '查看此应用（在新标签页打开）');
    header.append(link);
  }

  function coverActionsFor(root) {
    const existing = root.querySelector('.portfolio-cover-actions');
    if (existing) return existing;
    const cover = root.querySelector('[data-trial-cover], .editorial-hero, main > .hero, main > .case-cover, .cover-wrap, #cabinet-scene');
    if (!cover) return null;
    const actions = document.createElement('div');
    actions.className = 'portfolio-cover-actions';
    cover.after(actions);
    return actions;
  }

  const {caseTitle, caseId, previewSection, backHref} = document.currentScript.dataset;
  if (caseTitle) {
    const header = createDetailHeader(caseTitle, backHref || '../../#projects', 'span');
    header.classList.add('standalone-detail-header');
    const demo = window.portfolioDemoFiles?.[caseId];
    appendStoreLink(header, window.portfolioAppStores?.[caseId]);
    if (demo?.url) coverActionsFor(document)?.append(demoLink(demo.url, caseTitle, true));
    else if (previewSection && document.getElementById(previewSection)) {
      coverActionsFor(document)?.append(demoLink('#' + previewSection, caseTitle, false));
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
    const coverActions = demo ? coverActionsFor(root) : null;
    appendStoreLink(header, window.portfolioAppStores?.[projectId]);
    let dialog;
    let unmountViewer;
    if (coverActions && demo.url) {
      coverActions.append(demoLink(demo.url, demo.name, true));
    } else if (coverActions && demo.screen) {
      const trial = document.createElement('button');
      trial.type = 'button';
      trial.className = 'case-demo-launch';
      trial.textContent = '试用演示版';
      coverActions.append(trial);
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
    window.cleanupDetailShell = () => {
      unmountViewer?.();
      header.remove(); dialog?.remove();
      document.body.classList.remove('detail-shell-page');
      window.cleanupDetailShell = null;
    };
  };
})();
