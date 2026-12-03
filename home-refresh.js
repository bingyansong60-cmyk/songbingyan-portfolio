(() => {
  const root = document.getElementById('app');
  if (!root || typeof workbookProjects === 'undefined' || typeof projects === 'undefined') return;
  const featured = ['ai3','work','ezvend','life','studio','haieasy','merchant','charging'];
  const byId = new Map(projects.map(p => [p[0], p]));
  const resume = 'assets/song-bingyan-resume.pdf?v=29261fe4ca64';
  const email = 'Sliu6de@163.com', wechat = 'S1570124';
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rec = id => workbookProjects[id] || {};
  const title = id => rec(id).name || (byId.get(id) || [id,id])[1];
  const cover = id => rec(id).cover && rec(id).cover.src || '';
  const kind = id => (rec(id).type || (byId.get(id) || [])[4] || '').split(/[\n，、]/)[0];
  const card = id => {
    const img = cover(id);
    return '<a class="folio-project-card" href="#project/' + esc(id) + '"><div class="folio-project-image ' + (img ? '' : 'is-empty') + '">' +
      (img ? '<img src="' + esc(img) + '" alt="' + esc(title(id)) + '" loading="lazy">' : '<span>' + esc(title(id)) + '</span>') +
      '<span class="folio-project-open">↗</span></div><div class="folio-project-meta"><div><h3>' + esc(title(id)) + '</h3><p>' + esc(kind(id)) +
      '</p></div><span>' + esc(rec(id).status || '') + '</span></div></a>';
  };
  const top = '<div class="folio-refresh-topline"><a href="#home" class="folio-wordmark">SB<span>·</span></a><span>UI / PRODUCT DESIGN</span><a href="' + resume + '" target="_blank" rel="noopener">简历 PDF ↗</a></div>';
  const footer = '<footer class="folio-refresh-footer"><div><span>宋冰艳 · UI 设计师</span><span>把复杂的产品体验，设计得清晰而自然。</span></div><div class="folio-footer-links"><a href="mailto:' + email + '">' + email + '</a><a href="https://www.xiaohongshu.com/user/profile/6170d20f000000000201dafa" target="_blank" rel="noopener">小红书 ↗</a><a href="https://github.com/bingyansong60-cmyk" target="_blank" rel="noopener">GitHub ↗</a></div><small>© 2026 宋冰艳</small></footer>';
  function home() {
    root.innerHTML = '<div class="folio-refresh">' + top +
      '<section class="folio-hero"><div class="folio-hero-copy"><p class="folio-eyebrow"><i></i> OPEN TO OPPORTUNITIES · 2026</p><h1>你好，我是<br><span>宋冰艳。</span></h1><h2>资深 UI 设计师<br><em>专注 AI 产品与多端体验设计。</em></h2><p class="folio-hero-desc">拥有 5 年 UI 设计经验，覆盖 AI 应用、B 端运营平台、C 端产品与智能硬件。擅长从业务需求出发，梳理复杂流程，建立清晰一致的产品体验，并推动设计落地。</p><div class="folio-hero-actions"><a class="folio-button is-dark" href="#projects">浏览精选作品 <span>↗</span></a><a class="folio-text-link" href="' + resume + '" target="_blank" rel="noopener">查看简历 ↗</a></div><div class="folio-hero-stats"><div><strong>5<span>年</span></strong><small>UI 设计经验</small></div><div><strong>AI<span>+</span></strong><small>AI 产品设计实践</small></div><div><strong>多端</strong><small>从移动端到桌面端</small></div></div></div>' +
      '<div class="folio-hero-art"><div class="folio-art-card folio-art-back"><span>DESIGN SYSTEM</span><b>01—04</b><i></i><i></i><i></i></div><div class="folio-art-card folio-art-front"><span class="folio-art-label">SELECTED WORK / 2026</span><div class="folio-art-orbit"><b>UI</b><i></i><i></i><i></i></div><div class="folio-art-bottom"><strong>Ideas into<br>experiences.</strong><span>AI · PRODUCT<br>DESIGN</span></div></div><span class="folio-art-caption">从想法出发，让体验真正发生。</span></div><a class="folio-scroll-cue" href="#featured">SCROLL TO EXPLORE <span>↓</span></a></section>' +
      '<section class="folio-section folio-featured" id="featured"><div class="folio-section-heading"><div><p class="folio-eyebrow">01 / SELECTED WORK</p><h2>精选项目<span>。</span></h2></div><a href="#projects" class="folio-view-all">查看全部项目 ↗</a></div><p class="folio-section-intro">从 AI 产品到海外智能零售，从复杂业务流程到多端体验，呈现我在不同产品场景中的设计实践。</p><div class="folio-project-grid">' + featured.map(card).join('') + '</div></section>' +
      '<section class="folio-capabilities"><div class="folio-section-heading"><div><p class="folio-eyebrow">02 / WHAT I DO</p><h2>设计能力<span>。</span></h2></div><p class="folio-side-note">不止完成界面，更关注产品如何被理解、使用与持续迭代。</p></div><div class="folio-capability-grid"><article><span>01</span><h3>AI 产品设计</h3><p>智能对话、多模态创作、智能体工作流、生成反馈与复杂状态设计。</p><small>AI APP · AI AGENT · AIGC</small></article><article><span>02</span><h3>产品体验设计</h3><p>从业务目标和用户任务出发，梳理信息架构、关键路径与交互细节。</p><small>UX · FLOW · PROTOTYPE</small></article><article><span>03</span><h3>视觉与设计系统</h3><p>建立清晰的视觉语言、组件规范与设计变量，保障产品体验一致性。</p><small>UI · DESIGN SYSTEM · FIGMA</small></article><article><span>04</span><h3>多端与国际化</h3><p>覆盖移动端、iPad、桌面端及海外多语言场景，兼顾布局与内容适配。</p><small>IOS · IPAD · DESKTOP · GLOBAL</small></article></div></section>' +
      '<section class="folio-about-preview"><div class="folio-about-mark">S<span>B</span></div><div><p class="folio-eyebrow">03 / A LITTLE ABOUT ME</p><h2>认真理解问题，<br>也认真对待每一个细节。</h2><p>我是一名持续关注 AI 产品与数字体验的 UI 设计师。工作中习惯先理解业务和用户，再把复杂的信息与流程转化为清晰、易用的界面。AI 是我日常设计工作中的效率工具，但最终的体验判断、设计取舍与细节打磨，始终由设计师负责。</p><a href="#about" class="folio-text-link">更多关于我 ↗</a></div></section>' +
      '<section class="folio-contact-band"><p class="folio-eyebrow">04 / LET’S CONNECT</p><h2>期待一起，<br><em>做好有价值的产品。</em></h2><div><a class="folio-button is-light" href="#contact">联系我 <span>↗</span></a><a href="' + resume + '" target="_blank" rel="noopener">下载简历 ↗</a></div></section>' + footer + '</div>';
  }
  function projectsPage() {
    const ids = [...new Set([...featured,'cabinet','pos','wine','box','arcade','oppo-powerbank','smartwatch','grabot'])];
    root.innerHTML = '<div class="folio-refresh">' + top + '<section class="folio-subhero"><p class="folio-eyebrow">SELECTED & EXPLORED / 2022—2026</p><h1>项目作品<span>。</span></h1><p>围绕 AI 产品、数字生活、智能零售与多端体验展开的设计实践。</p></section><section class="folio-section folio-projects-page"><div class="folio-project-grid">' + ids.map(card).join('') + '</div></section>' + footer + '</div>';
  }
  function aboutPage() {
    root.innerHTML = '<div class="folio-refresh">' + top + '<section class="folio-subhero"><p class="folio-eyebrow">ABOUT / SONG BINGYAN</p><h1>关于我<span>。</span></h1><p>以用户体验为起点，以清晰、可靠、可落地的设计解决真实问题。</p></section><section class="folio-about-layout"><div class="folio-about-large"><span>SB</span><small>UI / PRODUCT DESIGNER</small></div><div class="folio-about-text"><p class="folio-eyebrow">HELLO, NICE TO MEET YOU</p><h2>我是宋冰艳，<br>一名资深 UI 设计师。</h2><p>拥有 5 年 UI 设计经验，长期参与 AI 产品、数字生活平台、海外智能零售及 IoT 相关项目。工作内容涵盖产品从 0 到 1、成熟产品改版、核心功能迭代、设计规范搭建与多端适配。</p><p>我重视设计背后的业务逻辑，也在意用户每一步操作是否清楚、顺畅。面对复杂产品，会先梳理目标、角色和任务，再通过信息架构、交互流程与视觉系统，让产品更容易理解和使用。</p><p>日常会使用 ChatGPT、Codex 等 AI 工具辅助资料整理、方案探索、规范梳理与原型验证；AI 提升效率，设计判断和最终交付由我把关。</p><a class="folio-button is-dark" href="' + resume + '" target="_blank" rel="noopener">查看个人简历 ↗</a></div></section><section class="folio-capabilities folio-about-skills"><div class="folio-section-heading"><div><p class="folio-eyebrow">HOW I WORK</p><h2>我的工作方式<span>。</span></h2></div></div><div class="folio-capability-grid"><article><span>01</span><h3>理解业务</h3><p>明确产品目标、用户角色、使用场景与核心问题。</p></article><article><span>02</span><h3>梳理体验</h3><p>拆解信息架构与关键流程，明确页面关系和交互状态。</p></article><article><span>03</span><h3>建立规范</h3><p>沉淀视觉规则、组件、变量与多端适配原则。</p></article><article><span>04</span><h3>推动落地</h3><p>协同产品与研发，跟进设计还原、细节走查与迭代。</p></article></div></section>' + footer + '</div>';
  }
  function contactPage() {
    root.innerHTML = '<div class="folio-refresh">' + top + '<section class="folio-contact-page"><p class="folio-eyebrow">CONTACT / SAY HELLO</p><h1>聊聊下一件<br><em>值得认真设计的事。</em></h1><p>如果你正在寻找有 AI 产品、复杂业务与多端设计经验的 UI 设计师，欢迎联系我。</p><div class="folio-contact-cards"><a href="mailto:' + email + '"><small>EMAIL</small><strong>' + email + '</strong><span>发送邮件 ↗</span></a><button type="button" data-copy="' + wechat + '"><small>WECHAT</small><strong>' + wechat + '</strong><span>复制微信号 ↗</span></button><a href="' + resume + '" target="_blank" rel="noopener"><small>RESUME</small><strong>个人简历 PDF</strong><span>查看简历 ↗</span></a></div></section>' + footer + '</div>';
    root.querySelector('[data-copy]')?.addEventListener('click', async e => { try { await navigator.clipboard.writeText(wechat); e.currentTarget.querySelector('span').textContent = '已复制 ✓'; } catch { window.prompt('复制微信号', wechat); } });
  }
  function render() {
    const route = (location.hash.slice(1).split('/')[0] || 'home').toLowerCase();
    if (['project','work','article'].includes(route)) return;
    if (route === 'projects') projectsPage();
    else if (route === 'about') aboutPage();
    else if (route === 'contact') contactPage();
    else if (route === 'home' || !route) home();
  }
  window.addEventListener('hashchange', render);
  render();
})();
