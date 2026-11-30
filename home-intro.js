const interviewEntries = new Map(portfolioInterviewData.entries.map(entry => [entry.id, entry]));
const interviewProjects = {
  '恒智易 AI': 'ai3', '恒智易 Work': 'work', '恒智影 AI': 'studio', 'EZvend': 'ezvend',
  '劲来电': 'charging', '恒生活': 'life', '恒掌柜': 'merchant', 'Grabot': 'grabot',
  '海外经销商管理系统': 'overseas-admin', '海外智能售货 POS': 'pos'
};
const projectNamesByLength = Object.entries(portfolioInterviewData.project_notes)
  .flatMap(([id, note]) => note.aliases.map(name => ({id, name: normalizeInterview(name)})))
  .sort((a, b) => b.name.length - a.name.length);
function mentionedProject(key) {
  if (key === 'work') return 'work';
  return projectNamesByLength.find(item => key.includes(item.name))?.id;
}
function normalizeInterview(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, '');
}
function interviewTerms(text) {
  const core = text.replace(/请问|能不能|能否|可以|一下|请你|你们|你是|你会|你怎么|你如何|你平时|如何|怎么|为什么|什么|这个项目|这个|有没有|吗|呢|呀|的|了/g, '');
  return new Set((core.match(/[a-z]+|[0-9]+|[\p{Script=Han}]+/gu) || []).flatMap(word => {
    if (!/\p{Script=Han}/u.test(word) || word.length < 2) return [word];
    return Array.from({length: word.length - 1}, (_, i) => word.slice(i, i + 2));
  }));
}
const interviewExact = new Map();
const interviewIndex = portfolioInterviewData.entries.map(entry => {
  const variants = [entry.question, ...entry.aliases, ...(entry.homepage_label ? [entry.homepage_label] : [])];
  return {entry, variants: variants.map(variant => {
    const key = normalizeInterview(variant);
    interviewExact.set(key, entry);
    return {key, terms: interviewTerms(key)};
  })};
});
const interviewIntents = [
  ['Q005', /设计稿.*(地址|链接|在哪|哪里|看看|有吗|给吗)|(?:原稿|源稿|figma).*(地址|链接|在哪|哪里|看)|(?:发|看|有).*(?:原稿|源稿|设计稿)|^(?:原稿|设计稿|figma)$/],
  ['Q009', /怎么学习|如何学习|(?:平时|平常).*(学习|学设计|提升|充电)|学习.*(方法|方式|习惯)|自学/],
  ['Q017', /(?:需求|目标).*(?:不清晰|不清楚|不明确|模糊)/],
  ['Q003', /(?:接到|拿到|接手)需求.*(?:先|通常|一般|怎么|如何)|^你怎么做设计$/],
  ['Q003', /(?:完成|接到|拿到|接手|处理|对接|做).*(?:一项|一个|新的?)需求|(?:你的|平时的)?设计流程|从需求到交付/],
  ['Q006', /可点击.*演示|在线体验|交互演示|演示版|有演示|看演示|demo/],
  ['Q018', /简历|履历|^cv$|resume/], ['Q043', /薪资|薪水|到岗|薪酬/],
  ['Q019', /邮箱|邮件地址|微信号|^微信$|加.{0,3}微信|联系方式|怎么联系|约面试|约个面试/],
  ['Q044', /(?:多端|跨端).*(?:项目|经验|案例)|(?:项目|经验).*(?:多端|跨端)/],
  ['Q002', /全部项目|所有项目|负责哪些设计|(?:项目|作品).*(?:职责范围|职责分工)/],
  ['Q007', /怎么用ai|如何用ai|使用ai|用ai做|ai做的|ai工作流|codex|chatgpt/],
  ['Q021', /ipad.*适配|适配.*ipad|平板.*适配|恒智易.*(?:ipad|平板)/],
  ['Q029', /(?:ezvend|商户端|运营端).*补货流程|补货.*(?:两种|模式区别)/],
  ['Q001', /代表作|推荐.*(?:案例|项目|作品)|有什么作品|作品.*可以看/],
  ['Q008', /自我介绍|几年经验|^你好$|^您好$/]
];
function matchInterview(question, previous) {
  const key = normalizeInterview(question);
  if (!key) return null;
  const exact = interviewExact.get(key);
  const explicitProject = mentionedProject(key);
  const contextProject = explicitProject || previous?.project;
  if (explicitProject && !exact && /(?:做了什么|做过什么|怎么做的|设计重点|设计范围|介绍|讲讲|职责|分工|负责)/.test(key)
      && !/适配|补货|权限|生成|导入|为什么/.test(key)) return {roleProject: explicitProject};
  if (explicitProject && projectNamesByLength.some(item => item.name === key)) return {roleProject: explicitProject};
  if (contextProject && /(?:这个项目|该项目|这款|其中|在.{1,18}(?:项目|里|中)|具体|你).*(?:负责|职责|分工|做了什么)|(?:负责|职责).*(?:哪|什么)/.test(key) &&
      (!exact || exact.id === 'Q002') && (explicitProject || /这个|该项目|其中|这款|那你/.test(key))) {
    return {roleProject: contextProject};
  }
  if (exact) return {entry: exact, project: explicitProject};
  const intent = interviewIntents.find(([, pattern]) => pattern.test(key));
  if (intent) {
    const refersBack = /它|这个|这款|该项目|刚才|上面/.test(key);
    return {entry: interviewEntries.get(intent[0]), project: explicitProject || (refersBack ? contextProject : null)};
  }
  const keyTerms = interviewTerms(key);
  let best = null, bestScore = 0;
  for (const {entry, variants} of interviewIndex) {
    const projectFits = entry.projects.some(name => interviewProjects[name] === contextProject && contextProject);
    if (explicitProject && !projectFits) continue;
    for (const {key: variant, terms} of variants) {
      const shared = [...keyTerms].filter(term => terms.has(term)).length;
      const contained = variant.length >= 4 && key.includes(variant);
      if (!contained && (shared < 2 || !terms.size || !keyTerms.size)) continue;
      const score = (contained ? .91 : 2 * shared / (terms.size + keyTerms.size)) +
        (projectFits ? .08 : 0) + (previous?.next?.includes(entry.id) ? .045 : 0);
      if (score >= .60 && score > bestScore) { best = entry; bestScore = score; }
    }
  }
  return best ? {entry: best, project: explicitProject} : null;
}

function mountHomeIntro(frame, featured) {
  const portraitUrl = 'assets/figma/about-imgD1950C1Fd521C533Ccf4A454487F5Af61.webp';
  const hero = document.createElement('section');
  hero.className = 'home-intro';
  hero.setAttribute('aria-label', '认识宋冰艳');
  hero.innerHTML = `
    <div class="intro-inner">
      <header class="intro-heading">
        <span class="intro-portrait"><img src="${portraitUrl}" width="40" height="40" alt=""></span>
        <h1 tabindex="-1">我是<span class="intro-selection">宋冰艳</span>，一名 UI 设计师。<br>我做 AI 产品与多端体验设计，<em>从构思到上线。</em></h1>
      </header>
      <div class="intro-chat">
        <div class="intro-thread" aria-label="对话记录">
          <div class="intro-stack">
            <div class="intro-messages"></div>
            <div class="intro-shortcuts" aria-label="快捷入口">
              <div class="intro-shortcut-row" data-interview-topics aria-label="推荐提问"></div>
              <div class="intro-shortcut-row">
                <a href="#contact">联系我 <span>↗</span></a>
                <a href="${portfolioInterviewData.actions.resume.url}" target="_blank" rel="noopener">看简历 <span>↗</span></a>
                <a href="#about">关于我 <span>↗</span></a>
              </div>
            </div>
          </div>
        </div>
        <form class="intro-question">
          <span class="intro-prompt" aria-hidden="true">›_</span>
          <input type="text" aria-label="向宋冰艳提问" placeholder="问问冰艳的作品或设计经历……" maxlength="220" autocomplete="off">
          <button type="submit" aria-label="发送问题" disabled>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.8 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </form>
        <p class="intro-credit">5 年设计经验 · 50 余个项目上线</p>
        <p class="intro-chat-note" hidden>回复来自我的作品集资料。<a href="#contact">联系我 ↗</a></p>
        <span class="intro-sr" role="status" aria-atomic="true"></span>
      </div>
    </div>`;
  frame.before(hero);
  featured.parentElement.replaceChildren(featured);
  const find = selector => hero.querySelector(selector);
  const thread = find('.intro-thread');
  const log = find('.intro-messages');
  const status = find('[role="status"]');
  const input = find('input');
  const form = find('form');
  const send = find('[type="submit"]');
  const note = find('.intro-chat-note');
  const topics = find('[data-interview-topics]');
  const placeholder = input.placeholder;
  let focused = false;
  let thinking = false;
  let pinned = true;
  let pending = null;
  let timer;
  let previous = null;

  function projectLink(project) {
    if (!projects.some(([id]) => id === project)) return {label: '浏览全部作品', href: '#projects/all'};
    return {label: '查看项目', href: '#project/' + project};
  }
  function demoLink(project) {
    const demo = window.portfolioDemoFiles?.[project];
    if (!demo) return null;
    if (window.portfolioAccess.locked(project)) return projectLink(project);
    const href = demo.url || (demo.entry && 'demos/' + demo.entry);
    return href ? {label: '体验' + demo.name, href} : null;
  }
  function entryAnswer(entry, explicitProject) {
    const firstProject = interviewProjects[entry.projects[0]];
    const showPortfolio = entry.id === 'Q002' || entry.id === 'Q044';
    const project = explicitProject || (showPortfolio ? null : firstProject);
    if (entry.id === 'Q006' && explicitProject) {
      const demo = demoLink(explicitProject);
      const name = projects.find(([id]) => id === explicitProject)?.[1]?.split('｜')[0] || '这个项目';
      return {text: demo ? '可以，点下面的入口就能体验' + name + '的交互演示。' : '可以先看' + name + '的设计案例，详情页会列出可用的体验入口。',
        links: [demo || projectLink(explicitProject)], next: entry.follow_ups, project};
    }
    const links = entry.actions.map(action => {
      const item = portfolioInterviewData.actions[action];
      if (action === 'projects') return project ? projectLink(project) : {label: showPortfolio ? '浏览全部作品' : item.label, href: '#projects'};
      if (action === 'video' || action === 'ez') {
        const demo = demoLink(action === 'video' ? 'studio' : 'ezvend');
        if (demo) return demo;
      }
      if (action === 'resume') return {label: item.label, href: item.url};
      const url = new URL(item.url);
      const internal = url.hostname === new URL(portfolioInterviewData.actions.projects.url).hostname;
      return {label: item.label, href: internal ? (url.pathname === '/' && url.hash ? url.hash : url.pathname + url.search + url.hash) : item.url};
    });
    if (entry.id === 'Q007') links.push({label:'看我的设计工作流', href:'#about/workflows'});
    return {text:entry.answer, links, next:entry.follow_ups, project, showPortfolio};
  }
  function answerFor(question) {
    const match = matchInterview(question, previous);
    if (match?.entry) return entryAnswer(match.entry, match.project);
    const key = normalizeInterview(question);
    const projectId = match?.roleProject || mentionedProject(key);
    const project = projects.find(([id]) => id === projectId) || projects.find(([,title]) => key.includes(normalizeInterview(title)));
    if (project) {
      const text = portfolioInterviewData.project_notes[project[0]]?.answer || cardDescriptions[project[0]] || project[5];
      const next = portfolioInterviewData.entries.filter(e => interviewProjects[e.projects[0]] === project[0] && e.priority >= 20).slice(0,2).map(e => e.id);
      return {text, links:[projectLink(project[0])], next, project:project[0]};
    }
    const legacy = [[/职责|分工|主导|擅长/, 'Q002'], [/工作流|用什么工具/, 'Q007'], [/经验|经历|年限/, 'Q008'],
      [/想看作品|推荐作品/, 'Q001'], [/联系|档期|合作/, 'Q019']];
    const id = legacy.find(([pattern]) => pattern.test(key))?.[1];
    if (id) return entryAnswer(interviewEntries.get(id));
    const fallback = portfolioInterviewData.routing.fallback;
    return {text:fallback.answer, links:[{label:'联系我',href:'#contact'}], next:fallback.follow_ups, project:null};
  }
  function el(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text) item.textContent = text;
    return item;
  }
  function message(side, text) {
    const row = el('div', 'intro-message intro-' + side);
    if (side === 'received') {
      const portrait = el('img', 'intro-avatar');
      portrait.src = portraitUrl;
      portrait.alt = '';
      portrait.width = portrait.height = 32;
      row.append(portrait);
    }
    const body = el('div', 'intro-bubble');
    body.append(el('span', 'intro-sr', side === 'received' ? '宋冰艳：' : '访客：'));
    const paragraph = el('p', '', text);
    body.append(paragraph);
    row.append(body);
    log.append(row);
    return {row, body, paragraph};
  }
  const greeting = message('received', '你好，我是宋冰艳，一名做 AI 产品与多端体验的 UI 设计师。想先看看作品，还是聊聊我在项目里负责的部分？');
  greeting.row.classList.add('intro-greeting');

  function replyLink(label, href) {
    const link = el('a', 'intro-reply-link');
    link.href = href;
    const id = href.startsWith('#project/') && href.slice(9);
    const project = id && projects.find(([key]) => key === id);
    const covers = {studio: 3, work: 4, ezvend: 5, life: 7};
    const cover = covers[id] ? 'assets/project-list/imgRectangle' + covers[id] + '.webp' : workbookProjects[id]?.cover?.src;
    if (project && window.portfolioAccess.locked(id)) {
      link.textContent = project[1] + ' · 解锁查看';
    } else if (project && cover) {
      link.className = 'intro-case-card';
      const art = el('img');
      art.src = cover;
      art.alt = '';
      art.loading = 'lazy';
      const caption = el('div', 'intro-case-caption');
      caption.append(el('small', '', '项目案例 · ' + project[2]), el('strong', '', project[1]), el('span', '', label + ' ↗'));
      link.append(art, caption);
    } else {
      link.textContent = label + ' ↗';
      if (!href.startsWith('#')) { link.target = '_blank'; link.rel = 'noopener'; }
    }
    return link;
  }
  function projectDirectory() {
    const details = el('details', 'intro-project-directory');
    const groups = new Map();
    const platforms = {'APP':'App','macOS / Windows':'桌面应用','macOS / Win':'桌面应用','WEB':'Web','硬件大屏':'硬件终端'};
    for (const project of projects) {
      const [id, name, platform] = project;
      const note = portfolioInterviewData.project_notes[id];
      if (!note) continue;
      const group = platforms[platform] || platform;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push({id, name, note});
    }
    const count = [...groups.values()].reduce((sum, entries) => sum + entries.length, 0);
    details.append(el('summary', '', '按端查看全部 ' + count + ' 个项目'));
    for (const [group, entries] of groups) {
      details.append(el('h3', '', group));
      const list = el('ul');
      for (const {id, name, note} of entries) {
        const row = el('li');
        const link = el('a', '', name);
        link.href = '#project/' + id;
        row.append(link, el('p', '', window.portfolioAccess.locked(id) ? '解锁查看' : note.answer));
        list.append(row);
      }
      details.append(list);
    }
    return details;
  }
  function followThread() {
    if (focused && pinned) thread.scrollTop = thread.scrollHeight;
  }
  function openChat() {
    if (focused) return;
    focused = true;
    pinned = true;
    hero.classList.add('is-chatting');
    thread.tabIndex = 0;
    followThread();
  }
  function syncControls() {
    send.disabled = thinking || !input.value.trim();
    input.placeholder = thinking ? '冰艳的作品集正在回复……' : placeholder;
    for (const button of topics.children) button.disabled = thinking;
  }
  function setTopics(ids, home = false) {
    const buttons = ids.map(id => {
      const entry = interviewEntries.get(id);
      const button = el('button', '', home ? entry.homepage_label : entry.question);
      button.type = 'button';
      button.dataset.question = id;
      return button;
    });
    if (!home) {
      const more = el('button', 'intro-more-questions', '返回热门问题');
      more.type = 'button';
      more.dataset.home = '';
      buttons.push(more);
    }
    topics.replaceChildren(...buttons);
    topics.setAttribute('aria-label', home ? '热门问题' : '继续追问');
  }
  function complete() {
    if (!pending) return;
    clearTimeout(timer);
    const {reply, answer} = pending;
    reply.paragraph.textContent = answer.text;
    if (answer.showPortfolio) reply.body.append(projectDirectory());
    for (const {label,href} of answer.links) reply.body.append(replyLink(label, href));
    previous = answer;
    setTopics(answer.next);
    status.textContent = '宋冰艳：' + answer.text;
    pending = null;
    thinking = false;
    syncControls();
    followThread();
  }
  function ask(question, answer, typed = false) {
    if (thinking || !question) return;
    openChat();
    pinned = true;
    message('sent', question);

    const reply = message('received', '');
    const dots = el('span', 'intro-typing');
    dots.setAttribute('aria-hidden', 'true');
    dots.append(el('i'), el('i'), el('i'));
    reply.paragraph.append(dots);
    pending = {reply, answer};
    thinking = true;
    note.hidden = false;
    status.textContent = '正在回复';
    input.value = '';
    syncControls();
    followThread();
    if (motion.matches) { complete(); return; }
    const chars = Array.from(answer.text);
    let count = 0;
    function type() {
      if (!hero.isConnected) return;
      count += 2;
      if (count >= chars.length) { complete(); return; }
      reply.paragraph.textContent = chars.slice(0, count).join('');
      followThread();
      timer = setTimeout(type, 32);
    }
    timer = setTimeout(type, 720);
  }
  function closeChat() {
    focused = false;
    complete();
    hero.classList.remove('is-chatting');
    thread.removeAttribute('tabindex');
    find('h1').focus({preventScroll:true});
    hero.scrollIntoView({block:'start', behavior:motion.matches ? 'instant' : 'smooth'});
  }
  thread.addEventListener('scroll', () => {
    pinned = thread.scrollHeight - thread.clientHeight - thread.scrollTop < 32;
    thread.classList.toggle('is-scrolled', thread.scrollTop > 12);
  }, {passive:true});
  setTopics(portfolioInterviewData.homepage, true);
  topics.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || thinking) return;
    if (button.hasAttribute('data-home')) {
      setTopics(portfolioInterviewData.homepage, true);
      topics.firstElementChild?.focus({preventScroll:true});
      followThread();
      return;
    }
    const entry = interviewEntries.get(button.dataset.question);
    if (entry) ask(entry.question, entryAnswer(entry));
  });
  input.addEventListener('focus', openChat);
  input.addEventListener('input', syncControls);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && (event.isComposing || event.keyCode === 229)) event.preventDefault();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (question && !thinking) ask(question, answerFor(question), true);
  });
  hero.addEventListener('keydown', event => {
    if (focused && event.key === 'Escape' && !event.isComposing) { event.preventDefault(); closeChat(); }
  });
}
