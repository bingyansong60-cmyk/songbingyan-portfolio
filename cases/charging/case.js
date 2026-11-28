(() => {
  'use strict';
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const source = (name) => window.chargingCaseAssets?.[name] || 'assets/' + name + '.webp';
  const portfolio = 'https://bingyan-design-portfolio.abcgajgwhb.chatgpt.site/#projects';
  const localFile = location.protocol === 'file:';
  const shellEntry = document.referrer ? new URL(document.referrer) : null;
  const cameFromPortfolio = shellEntry?.origin === location.origin && /\/(index\.html)?$/.test(shellEntry.pathname);

  const caseRoot = one('#content');
  window.mountDetailShell({root:caseRoot,projectId:'charging',title:'劲来电',backHref:localFile || window.chargingCaseAssets ? portfolio : '../../#projects'});
  all('[data-return], .detail-shell-back').forEach(link => {
    if (localFile) link.href = portfolio;
    link.addEventListener('click', event => {
      if (!localFile && cameFromPortfolio && history.length > 1 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        history.back();
      }
    });
  });

  const journeyButtons = all('[data-journey]');
  journeyButtons.forEach(button => button.addEventListener('click', () => {
    for (const item of journeyButtons) {
      const selected = item === button;
      item.setAttribute('aria-pressed', String(selected));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
  }));

  const scenarioButtons=all('[data-scenario]');
  const scenarios={bike:one('#bike-panel'),car:one('#car-panel')};
  scenarioButtons.forEach(button => button.addEventListener('click', () => {
    const choice=button.dataset.scenario;
    one('.scenario-grid').dataset.mode=choice;
    for (const [key,panel] of Object.entries(scenarios)) panel.hidden=choice!=='both' && choice!==key;
    scenarioButtons.forEach(item => item.setAttribute('aria-pressed',String(item===button)));
  }));
  const feeToggle=one('#fee-toggle'), feeDetail=one('#fee-detail');
  function toggleFee() {
    const open=feeDetail.hidden;
    feeDetail.hidden=!open;
    feeToggle.setAttribute('aria-expanded',String(open));
    feeToggle.innerHTML=open?'收起收费标准 <span aria-hidden="true">−</span>':'展开收费标准 <span aria-hidden="true">＋</span>';
  }
  feeToggle.addEventListener('click',toggleFee);
  const viewer = one('#viewer');
  const picture = one('#viewer-img');
  const sizeButton = one('#zoom-size');
  let opener;
  function openImage(button) {
    opener = button;
    const title = button.dataset.title;
    const full = button.hasAttribute('data-full') || ['charging','unplugged','plugged'].includes(button.dataset.image);
    one('#viewer-title').textContent = title;
    picture.className = full ? 'tall' : '';
    picture.src = source(button.dataset.image);
    picture.alt = title + '，Figma 原稿三倍图';
    sizeButton.textContent = '原尺寸';
    sizeButton.setAttribute('aria-pressed','false');
    viewer.showModal();
    document.body.classList.add('viewing');
    const canvas = one('.viewer-canvas');
    canvas.scrollTop = canvas.scrollLeft = 0;
    one('#close-view').focus({preventScroll:true});
  }
  all('.inspect').forEach(button => button.addEventListener('click', () => openImage(button)));
  one('#close-view').addEventListener('click', () => viewer.close());
  sizeButton.addEventListener('click', () => {
    const actual = picture.classList.toggle('actual');
    sizeButton.textContent = actual ? '适应宽度' : '原尺寸';
    sizeButton.setAttribute('aria-pressed',String(actual));
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewing');
    opener?.focus({preventScroll:true});
  });

  const stateData = {
    off:{page:'unplugged', name:'未插枪', strip:'灰色连接状态条', cta:'浅橙色开启充电按钮', result:'还未插好，启动入口呈浅橙色。'},
    on:{page:'plugged', name:'已插枪', strip:'绿色连接状态条', cta:'亮橙色开启充电按钮', result:'枪已连接，亮橙色按钮提示可以启动。'}
  };
  const stateButtons = all('[data-state]');
  function selectState(key) {
    const state=stateData[key];
    const strip=one('#state-strip'), cta=one('#state-cta'), screen=one('#pay-screen');
    const phone=one('.pay-device');
    strip.src=source('status-'+key); strip.alt=state.name+'，'+state.strip;
    cta.src=source('start-'+key); cta.alt=state.cta;
    screen.src=source(state.page);screen.alt='确认支付原稿，'+state.name;
    phone.dataset.image=state.page;phone.dataset.title='汽车确认支付 · '+state.name;
    one('#pay-caption').textContent='确认支付 · '+state.name;
    one('#state-description').textContent=state.result;
    stateButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.state===key)));
  }
  stateButtons.forEach(button => button.addEventListener('click', () => selectState(button.dataset.state)));
  one('.pay-stage').addEventListener('click', event => {
    if (event.target.closest('button')) return;
    if (window.matchMedia('(max-width:680px)').matches) openImage(one('.pay-device'));
  });

  const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)');
  all('.contents a').forEach(link => link.addEventListener('click',event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = one(link.hash);
    if (!target) return;
    event.preventDefault();
    history.replaceState(history.state,'',link.hash);
    target.scrollIntoView({behavior:prefersStill.matches?'instant':'smooth'});
    const heading=target.querySelector('h2');
    if (heading) { heading.tabIndex=-1; heading.focus({preventScroll:true}); }
  }));
})();
