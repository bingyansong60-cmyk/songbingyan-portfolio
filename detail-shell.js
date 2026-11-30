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

  function storePlatform() {
    const device = navigator.userAgent + ' ' + (navigator.userAgentData?.platform || navigator.platform || '');
    let platform;
    if (/HarmonyOS|OpenHarmony|Harmony OS|ArkWeb/i.test(device)) platform = 'harmony';
    else if (/Android/i.test(device)) platform = 'android';
    else if (/iPhone|iPad|iPod|Macintosh|MacIntel|Mac OS/i.test(device)) platform = 'apple';

    return platform;
  }
  window.portfolioStorePlatform = storePlatform;

  function appendStoreLink(header, stores) {
    const store = stores?.[storePlatform()];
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

  const {caseTitle, caseId, backHref} = document.currentScript.dataset;
  if (caseTitle) {
    const header = createDetailHeader(caseTitle, backHref || '../../#projects', 'span');
    header.classList.add('standalone-detail-header');
    appendStoreLink(header, window.portfolioAppStores?.[caseId]);
    document.body.prepend(header);
  }

  const grabotBack = document.querySelector('[data-grabot-back]')
    || (caseId === 'grabot' && document.querySelector('.standalone-detail-header .detail-shell-back'));
  if (grabotBack) {
    const from = new URLSearchParams(location.search).get('from');
    if (/^(?:home|about(?:\/workflows)?|contact|projects(?:\/[a-z0-9-]+)?|project\/[a-z0-9-]+)$/.test(from) && from !== 'project/grabot') {
      grabotBack.href = '../../#' + from;
      grabotBack.addEventListener('click', event => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const navigation = window.navigation;
        const current = navigation?.currentEntry;
        const prior = current && navigation.entries()[current.index - 1];
        if (!prior?.url) return;
        const previous = new URL(prior.url);
        if (!previous.hash) previous.hash = 'home';
        if (previous.href === grabotBack.href) {
          event.preventDefault();
          history.back();
        }
      });
    }
  }

  window.mountDetailShell = function ({root, projectId, title, backHref = '#projects'}) {
    window.cleanupDetailShell?.();
    document.body.classList.add('detail-shell-page');
    root.classList.add('detail-shell-content');
    const header = createDetailHeader(title, backHref, 'h1');
    root.before(header);
    appendStoreLink(header, window.portfolioAppStores?.[projectId]);
    window.cleanupDetailShell = () => {
      header.remove();
      document.body.classList.remove('detail-shell-page');
      window.cleanupDetailShell = null;
    };
  };
})();
