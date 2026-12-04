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

  const root = new URL('.', document.currentScript.src);
  let registryReady;
  function appendProjectActions(header, id) {
    if (!id) return;
    if (!window.portfolioDemoFiles) {
      if (!registryReady) registryReady = new Promise(resolve => {
        const script = document.createElement('script');
        script.src = new URL('demos/available.js', root);
        script.onload = resolve;
        document.head.append(script);
      });
      registryReady.then(() => { if (window.portfolioDemoFiles) appendProjectActions(header, id); });
      return;
    }
    const demo = window.portfolioDemoFiles[id];
    const stores = window.portfolioAppStores?.[id] || demo?.stores || {};
    const store = stores[storePlatform()] || stores.apple || Object.values(stores)[0];
    const group = document.createElement('div');
    group.className = 'project-actions';
    function link(url, label) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.title = label;
      a.setAttribute('aria-label', label + '（在新标签页打开）');
      group.append(a);
      return a;
    }
    if (demo?.url || demo?.entry) {
      link(demo.url || new URL('demos/' + demo.entry, root), '在线演示').textContent = '在线演示';
    }
    if (store) {
      const a = link(store.url, '在' + store.name + '查看应用');
      a.className = 'project-store-icon';
      a.innerHTML = store.name === 'App Store'
        ? '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9.6 3.8 2.4 4m2.5-4.1L6.7 17M4 15.8h11M4.8 20l1-1.7m7.8-8.4 6 10.1M17.1 15.8h3.5"/></svg>'
        : '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9h16l-1 12H5L4 9Z"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
    }
    if (group.childElementCount) header.append(group);
  }

  const {caseTitle, caseId, backHref} = document.currentScript.dataset;
  if (caseTitle) {
    document.documentElement.classList.add('portfolio-case-document');
    const navigationStyles = new URL('portfolio-nav.css', root);
    const hasNavigationStyles = [...document.querySelectorAll('link[rel="stylesheet"]')]
      .some(link => new URL(link.href).pathname === navigationStyles.pathname);
    if (!hasNavigationStyles) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = navigationStyles.href;
      document.head.append(link);
    }
    const header = createDetailHeader(caseTitle, backHref || '../../#projects', 'span');
    header.classList.add('standalone-detail-header');
    appendProjectActions(header, caseId || location.pathname.match(/\/cases\/([^/]+)/)?.[1]);
    document.body.prepend(header);
  }

  const chapterProjects = new Set(['installment','auto','arcade-h5','charge-h5','local','pos','vertical','wine','retail','oppo-powerbank','smartwatch','work-enterprise','work-platform']);
  if (chapterProjects.has(caseId)) {
    const main = document.querySelector('main');
    if (main) {
      if (!document.querySelector('link[href$="project-chapters.css"]')) {
        const sheet = document.createElement('link');
        sheet.rel = 'stylesheet';
        sheet.href = new URL('project-chapters.css', root);
        document.head.append(sheet);
      }
      const compactHardware = ['oppo-powerbank','smartwatch'].includes(caseId);
      const targets = [...main.querySelectorAll(compactHardware ? 'h1,img[data-art]' : 'h1,h2')];
      const layout = document.createElement('div');
      layout.className = 'chapter-layout';
      const nav = document.createElement('nav');
      nav.className = 'chapter-rail';
      nav.setAttribute('aria-label','案例章节');
      main.before(layout);
      layout.append(nav,main);
      const links = targets.map((target,index) => {
        target.id ||= 'chapter-' + (index+1);
        const link = document.createElement('a');
        link.href = '#' + target.id;
        link.textContent = target.matches('h1') ? '项目介绍' : target.alt || target.textContent.trim();
        nav.append(link);
        return link;
      });
      function markChapter() {
        let active = 0;
        targets.forEach((el,index) => { if (el.getBoundingClientRect().top <= 145) active = index; });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) active = targets.length - 1;
        links.forEach((link,index) => { if(index===active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
      }
      window.addEventListener('scroll',markChapter,{passive:true});
      window.addEventListener('resize',markChapter);
      markChapter();
    }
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
    const record = typeof workbookProjects !== 'undefined' ? workbookProjects[projectId] : null;
    if(record){
      const overview=document.createElement('section');overview.className='case-quick-overview';
      const heading=document.createElement('h2');heading.textContent='30 秒项目速览';overview.append(heading);
      const fields=[['项目背景',record.background],['个人职责',record.responsibility],['产品类型',record.type || record.platform],['交付状态',record.status]];
      const grid=document.createElement('div');grid.className='case-quick-grid';
      for(const [label,value] of fields){if(!value)continue;const item=document.createElement('div');const h=document.createElement('h3');h.textContent=label;const p=document.createElement('p');p.textContent=value;item.append(h,p);grid.append(item);}overview.append(grid);
      const link=document.createElement('a');link.href='#contact';link.textContent='联系我 ↗';overview.append(link);
      (root.querySelector('.portfolio-case-paper')||root).prepend(overview);
    }
    appendProjectActions(header, projectId);
    const progress = document.createElement('div');
    progress.className = 'case-reading-progress';
    progress.setAttribute('aria-hidden','true');
    header.append(progress);
    const scroller = root.matches('.portfolio-case') ? root : window;
    const updateProgress = () => {
      const el = scroller === window ? document.documentElement : root;
      progress.style.transform = 'scaleX(' + Math.min(1,Math.max(0,el.scrollTop / Math.max(1,el.scrollHeight-el.clientHeight))) + ')';
    };
    scroller.addEventListener('scroll',updateProgress,{passive:true});
    window.addEventListener('resize',updateProgress);
    updateProgress();
    const sections = [...root.querySelectorAll('.case-quick-overview,.portfolio-case-panel,.portfolio-intro,.portfolio-neighbors')];
    if(sections.length > 1){
      const nav=document.createElement('nav');nav.className='case-reading-nav';nav.setAttribute('aria-label','项目阅读导航');
      let artwork=0;
      sections.forEach(section=>{
        const button=document.createElement('button');button.type='button';
        button.textContent=section.matches('.case-quick-overview')?'速览':section.matches('.portfolio-intro')?'项目介绍':section.matches('.portfolio-neighbors')?'更多项目':(++artwork===1?'设计展示':'详细设计');
        button.addEventListener('click',()=>section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
        nav.append(button);
      });
      (root.querySelector('.portfolio-case-paper')||root).prepend(nav);
    }
    window.cleanupDetailShell = () => {
      scroller.removeEventListener('scroll',updateProgress);
      window.removeEventListener('resize',updateProgress);
      header.remove();
      document.body.classList.remove('detail-shell-page');
      window.cleanupDetailShell = null;
    };
  };
})();
