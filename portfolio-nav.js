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
    ['简历', 'resume'], ['联系我', 'contact']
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
  document.body.prepend(nav);
  function selectPage() {
    const page = location.hash.slice(1).split('/')[0] || 'home';
    const active = isCase || page === 'project' || page === 'work' ? 'projects' : page;
    for (const link of nav.children) {
      if (link.dataset.route === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  class PortfolioFooter extends HTMLElement {
    connectedCallback() {
      if (this.childElementCount) return;
      this.setAttribute('role','contentinfo');
      const email='3107177196@qq.com';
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
    corner.type='button';corner.className='play-corner';corner.setAttribute('aria-label','揭开页角，进入设计游乐场');corner.setAttribute('aria-haspopup','dialog');
    corner.innerHTML='<span class="play-hint">揭开看看 ↴</span><span class="play-fold" aria-hidden="true"></span>';
    const play=document.createElement('dialog');play.className='play-sheet';play.setAttribute('aria-labelledby','play-sheet-title');
    play.innerHTML='<header><h2 id="play-sheet-title">设计游乐场</h2><form method="dialog"><button aria-label="关闭设计游乐场">关闭 ×</button></form></header><div class="play-cards"></div>';
    document.body.append(corner,play);
    const openPlay=()=>{
      if(play.open || corner.hidden)return;
      if(!play.querySelector('.play-cards').childElementCount){
        for(const id of ['ai3','work','studio','ezvend','life','grabot']){
          const demo=window.portfolioDemoFiles?.[id]; const project=workbookProjects[id];
          if(!project || !(demo?.url || demo?.entry))continue;
          const link=document.createElement('a');link.href=demo.url||new URL('demos/'+demo.entry,root).href;
          link.target='_blank';link.rel='noopener';
          const cover=new Image();cover.src=project.cover.src;cover.alt='';
          const label=document.createElement('strong');label.textContent=demo.name+' ↗';
          link.append(cover,label);play.querySelector('.play-cards').append(link);
        }
      }
      play.showModal();
    };
    corner.addEventListener('click',openPlay);
    let start;
    corner.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];corner.setPointerCapture(e.pointerId);});
    corner.addEventListener('pointermove',e=>{if(start){const delta=Math.max(0,Math.min(95,(start[0]-e.clientX+start[1]-e.clientY)/2));corner.style.setProperty('--stretch',delta+'px');}});
    corner.addEventListener('pointerup',e=>{if(start && ((start[0]-e.clientX)+(start[1]-e.clientY)>42))openPlay();start=null;corner.style.removeProperty('--stretch');});
    corner.addEventListener('pointercancel',()=>{start=null;corner.style.removeProperty('--stretch');});
    play.addEventListener('click',e=>{if(e.target===play)play.close();});
    function updateCorner(){
      const page=location.hash.slice(1).split('/')[0]||'home';
      corner.hidden=!['home','about','contact'].includes(page);
      if(play.open)play.close();
    }
    updateCorner();window.addEventListener('hashchange',updateCorner);
  }

  selectPage();
  window.addEventListener('hashchange', selectPage);
})();
