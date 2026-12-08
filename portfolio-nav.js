(() => {
  const script = document.currentScript;
  const root = new URL('.', script.src);
  const isCase = script.hasAttribute('data-case');
  if (isCase) document.documentElement.classList.add('portfolio-case-document');

  const projectIcons = {
    "ai3": "demos/media/ai3-login/app-icon.png",
    "ezvend": "cases/ezvend/assets/app-icon.webp",
    "studio": "assets/case-intro/studio-imgZhiYingLogoColor1.svg",
    "grabot": "assets/tabs/grabot.svg",
    "work": "assets/tabs/work.png"
};
  const iconPath = projectIcons[location.pathname.split('/cases/')[1]?.split('/')[0]];
  if (iconPath) {
    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.href = new URL(iconPath, root);
    document.head.append(icon);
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
  if (isCase && document.querySelector('main.hd-plates')) {
    const oldHeader = document.querySelector('body > header');
    const shell = document.createElement('script');
    shell.src = new URL('detail-shell.js?v=project-actions', root).href;
    shell.dataset.caseTitle = document.title.split(' · ')[0];
    shell.dataset.backHref = new URL('#projects', root).href;
    shell.onload = () => oldHeader?.remove();
    document.head.append(shell);
  }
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
})();
