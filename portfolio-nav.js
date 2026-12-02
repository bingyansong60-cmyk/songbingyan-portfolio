(() => {
  const script = document.currentScript;
  const root = new URL('.', script.src);
  const isCase = script.hasAttribute('data-case');
  if (isCase) document.documentElement.classList.add('portfolio-case-document');

  const nav = document.createElement('nav');
  nav.className = 'site-nav portfolio-main-nav';
  nav.setAttribute('aria-label', '主导航');
  const links = [
    ['首页', 'home'], ['项目', 'projects'], ['关于我', 'about'],
    ['简历&作品集', 'resume'], ['联系我', 'contact']
  ];
  for (const [label, route] of links) {
    const link = document.createElement('a');
    link.dataset.route = route;
    link.textContent = label;
    link.href = isCase ? new URL('#' + route, root).href : '#' + route;
    if (route === 'resume') {
      if (!isCase) link.href = portfolioInterviewData.actions.resume.url;
      link.target = '_blank';
      link.rel = 'noopener';
    }
    nav.append(link);
  }
  function syncBackground() {
    nav.classList.toggle('is-scrolled', window.scrollY > 1);
  }
  if (!isCase) {
    window.addEventListener('scroll', syncBackground, {passive:true});
    window.addEventListener('pageshow', syncBackground);
  }
  function selectPage() {
    const [page,id]=(location.hash.slice(1)||'home').split('/');
    const detail=isCase || (page==='project' && projects.some(p=>p[0]===id));
    document.documentElement.classList.toggle('portfolio-home-page', !detail && page === 'home');
    document.documentElement.classList.toggle('portfolio-nav-page', !detail);
    syncBackground();
    if(detail){nav.remove();return;}
    if(!nav.isConnected) document.body.prepend(nav);
    const active=page==='project' || page==='work'?'projects':page;
    for (const link of nav.children) {
      if (link.dataset.route === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  class PortfolioFooter extends HTMLElement {
    connectedCallback() {
      if (this.childElementCount) return;
      this.setAttribute('role','contentinfo');
      const email='Sliu6de@163.com';
      const icon=name=>new URL('assets/detail-'+name+'.svg',root).href;
      this.innerHTML=`<div class="folio-footer-row"><span class="folio-rule"></span><div class="folio-social"><button type="button" class="folio-email" aria-label="复制邮箱 ${email}"><img src="${icon('mail')}" alt="">${email}</button><a href="https://www.xiaohongshu.com/user/profile/6170d20f000000000201dafa" target="_blank" rel="noopener" aria-label="小红书"><img src="${icon('xiaohongshu')}" alt=""></a><a href="https://space.bilibili.com/1215267068" target="_blank" rel="noopener" aria-label="哔哩哔哩"><img src="${icon('bilibili')}" alt=""></a><a href="https://github.com/bingyansong60-cmyk" target="_blank" rel="noopener" aria-label="GitHub"><img src="${icon('github')}" alt=""></a></div><span class="folio-rule"></span></div><span class="folio-farewell">感谢你的访问，保持好奇，认真设计。</span><small>© 宋冰艳 2026</small>`;
      const emailButton=this.querySelector('button');
      emailButton.addEventListener('click',async()=>{
        try {
          await navigator.clipboard.writeText(email);
          emailButton.lastChild.textContent='邮箱已复制';
          setTimeout(()=>emailButton.lastChild.textContent=email,1600);
        } catch { location.href='mailto:'+email; }
      });
    }
  }
  customElements.define('portfolio-footer',PortfolioFooter);
  if(isCase) document.body.append(document.createElement('portfolio-footer'));
  document.addEventListener('click',event=>{
    const card=event.target.closest('.career-flip');
    if(!card) return;
    const flipped=card.getAttribute('aria-pressed')!=='true';
    if(!card.dataset.frontLabel)card.dataset.frontLabel=card.getAttribute('aria-label');
    card.setAttribute('aria-pressed',String(flipped));
    card.querySelector('.career-front').setAttribute('aria-hidden',String(flipped));
    const back=card.querySelector('.career-back');
    back.setAttribute('aria-hidden',String(!flipped));
    card.setAttribute('aria-label',flipped?back.textContent+'，点击翻回':card.dataset.frontLabel);
  });
  if (!isCase) {
    const corner=document.createElement('button');
    corner.hidden=true;corner.type='button';corner.className='play-corner';corner.setAttribute('aria-label','揭开页角，进入项目画廊');corner.setAttribute('aria-haspopup','dialog');
    corner.innerHTML='<span class="play-hint" aria-hidden="true">揭开看看<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5c0 6 11 2 8-1C7 1 3 6 8 10s12 3 17 6m-6-1 6 1-1-6"/></svg></span><span class="play-fold" aria-hidden="true"></span>';
    const play=document.createElement('dialog');
    document.body.append(corner,play);
    const openPlay=createProjectGallery(play,corner);
    corner.addEventListener('click',openPlay);
    let start;
    corner.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];corner.setPointerCapture(e.pointerId);});
    corner.addEventListener('pointermove',e=>{if(start){const delta=Math.max(0,Math.min(95,(start[0]-e.clientX+start[1]-e.clientY)/2));corner.style.setProperty('--stretch',delta+'px');}});
    corner.addEventListener('pointerup',e=>{if(start && ((start[0]-e.clientX)+(start[1]-e.clientY)>42))openPlay();start=null;corner.style.removeProperty('--stretch');});
    corner.addEventListener('pointercancel',()=>{start=null;corner.style.removeProperty('--stretch');});
    function syncCorner(){
      if(play.open) return;
      const route=location.hash.slice(1).split('/')[0]||'home';
      const page=document.scrollingElement;
      const ready=document.querySelector('#app portfolio-footer');
      const atEnd=ready && page && page.scrollHeight-page.clientHeight-page.scrollTop<=2;
      corner.hidden=!(['home','about','contact'].includes(route) && atEnd);
    }
    function routeChanged(){
      corner.hidden=true;
      if(play.open) play.close();
      requestAnimationFrame(syncCorner);
    }
    const pageSize=new ResizeObserver(syncCorner);
    pageSize.observe(document.body);
    pageSize.observe(document.getElementById('app'));
    document.addEventListener('scroll',syncCorner,{passive:true});
    window.addEventListener('resize',syncCorner,{passive:true});
    window.addEventListener('pageshow',syncCorner);
    window.addEventListener('hashchange',routeChanged);
    play.addEventListener('close',syncCorner);
    syncCorner();
  }

  selectPage();
  window.addEventListener('hashchange', selectPage);
})();
