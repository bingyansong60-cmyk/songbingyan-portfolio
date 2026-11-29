const featuredCovers = [
  ['ai3',null], ['studio',3], ['work',4], ['ezvend',5], ['haieasy',2],
  ['merchant',6], ['life',7], ['charge-h5',8], ['charging',9], ['box',10],
  ['pinball',11], ['installment',12], ['auto',13], ['local',14], ['box-saas',15],
  ['loan',16], ['book',21], ['drama',22], ['arcade',19], ['grabot',23],
  ['cabinet',24], ['pos',null], ['vertical',null], ['wine',null], ['arcade-h5',null],
  ['work-enterprise',29], ['work-platform',30]
];
const projectPlatformLabels = ['精选项目','全部项目','APP','小程序','H5','终端硬件','后台管理','官网','UI运营活动','平面物料'];
// Match business domains from each project's structured type, independent of its platform.
const projectTopicRules = [
  ['AI 产品', /\bAI(?:GC)?\b|人工智能|智能体/i],
  ['金融产品', /金融|分期|融资|贷款/],
  ['电商产品', /电商|商城|零售|货柜|售货/],
  ['海外产品', /海外|国际化|多语言本地化/],
  ['医疗健康', /医疗|健康|心理|医护/],
  ['娱乐潮玩', /娱乐|潮玩|游艺|弹珠|短剧|数字阅读|小说/],
  ['生活方式', /本地生活|生活服务|数字生活|充电|汽车服务|新能源出行/],
  ['运营工具', /渠道推广|运营工具|B端管理工具/]
];
let projectPlatform = '精选项目';
let projectTopic = '所有类别';

const catalogCovers = new Map(featuredCovers);

function getPortfolioCatalog() {
  const rows = new Map(projects.map(project => [project[0], project]));
  const order = new Set([...catalogCovers.keys(), ...workOrder, ...archiveProjects.map(p => p[0]), ...rows.keys()]);
  return [...order].map(id => rows.get(id)).filter(Boolean);
}

function getPortfolioCover(project) {
  const id = project[0];
  const featured = catalogCovers.get(id);
  if (featured) return 'assets/project-list/' + (typeof featured === 'number' ? 'imgRectangle' + featured : featured) + '.webp';
  return workbookProjects[id]?.cover?.src || (project[6] ? 'assets/' + project[6] + '.webp' : '') ||
    (typeof caseEvidence !== 'undefined' ? caseEvidence.screens[id]?.[0]?.src : '');
}

const portfolioCategoryRoutes = {campaigns: 'UI运营活动', print: '平面物料'};

function mountProjectBrowser(frame, categoryRoute) {
  if (Object.hasOwn(portfolioCategoryRoutes, categoryRoute)) {
    projectPlatform = portfolioCategoryRoutes[categoryRoute];
    projectTopic = '所有类别';
  }
  const base = 'assets/project-list/';
  frame.innerHTML = `<section class="project-browser">
    <header class="project-browser-intro"><h1>宋冰艳 UI/UX设计</h1><p>5 年设计经验，独立负责 50 余个上线项目的设计，专注 AI 产品与多端体验设计。</p></header>
    <div class="project-browser-filters"><div class="project-platforms" role="group" aria-label="项目类型"></div><div class="project-topics" role="group" aria-label="业务类别"></div></div>
    <div class="project-browser-grid"></div><p class="project-browser-empty" role="status" hidden>当前筛选下暂无项目</p>
    <div class="project-browser-contact"><p>需要一位认真负责的设计师吗？<br>很高兴能为您提供帮助，期待与您聊聊！</p><a href="#contact">联系我</a></div>
    ${portfolioFooterHtml}</section>`;
  const grid = frame.querySelector('.project-browser-grid');
  const allProjects = getPortfolioCatalog();
  const domains = new Map(allProjects.map(([id,title,,,type]) => [
    id, projectTopicRules.filter(([,match]) => match.test(type || title)).map(([label]) => label)
  ]));
  const topicGroup = frame.querySelector('.project-topics');
  let platformProjects = [];
  function alignFilter(button, behavior) {
    if (!button) return;
    const row = button.parentElement;
    const buttons = row.children;
    const first = buttons[0].getBoundingClientRect();
    const last = buttons[buttons.length - 1].getBoundingClientRect();
    const available = row.clientWidth;
    const inset = parseFloat(getComputedStyle(row).paddingLeft) || 0;
    const width = last.right - first.left;
    const offset = Math.max(0, button.getBoundingClientRect().left - first.left);
    const overflow = width + 2 * inset - available;
    const tail = Math.max(0, offset - overflow);
    row.classList.toggle('filter-with-tail', overflow > 0 && tail > 0);
    row.style.setProperty('--filter-tail', tail + 'px');
    row.scrollTo({left: overflow > 0 ? offset : 0, behavior});
  }
  function changePlatform(label) {
    projectPlatform = label;
    const formats = categories[label] || [label];
    platformProjects = allProjects.filter(([id,,format]) =>
      label === '全部项目' || (label === '精选项目' ? catalogCovers.has(id) : formats.includes(format))
    );
    const available = new Set(platformProjects.flatMap(([id]) => domains.get(id)));
    if (!available.has(projectTopic)) projectTopic = '所有类别';
    const labels = projectTopicRules.map(([name]) => name).filter(name => available.has(name));
    topicGroup.replaceChildren();
    topicGroup.hidden = labels.length === 0;
    if (labels.length) addFilters('.project-topics',['所有类别',...labels],false);
    renderCards();
    alignFilter(topicGroup.querySelector('[aria-pressed="true"]'), 'instant');
  }
  function renderCards() {
    grid.replaceChildren();
    for (const project of platformProjects) {
      const [id,title,,date] = project;
      if (projectTopic !== '所有类别' && !domains.get(id).includes(projectTopic)) continue;
      const src = getPortfolioCover(project);
      const link = document.createElement('a');
      link.href = standaloneDetails.get(id) || '#project/'+id;
      link.className = 'project-browser-card';
      const art = document.createElement('div');
      art.className = 'project-browser-cover';
      if (src) {
        const image = new Image();
        image.loading = grid.childElementCount < 3 ? 'eager' : 'lazy';
        image.decoding = 'async'; image.alt = ''; image.src = src;
        art.append(image);
      } else {
        art.classList.add('project-type-cover');
        art.textContent = title.split('｜')[0];
      }
      const info = document.createElement('div');
      info.className = 'project-browser-caption';
      const label = document.createElement('strong'); label.textContent = title;
      const when = document.createElement('span'); when.textContent = date;
      info.append(label,when); link.append(art,info); grid.append(link);
    }
    frame.querySelector('.project-browser-empty').hidden = grid.childElementCount > 0;
    frame.querySelectorAll('[data-filter]').forEach(b => {
      b.setAttribute('aria-pressed',String(b.dataset.filter === projectPlatform || b.dataset.filter === projectTopic));
    });
  }
  function addFilters(selector,labels,isPlatform) {
    const group = frame.querySelector(selector);
    labels.forEach((label,index) => {
      const b = document.createElement('button');
      b.type='button'; b.dataset.filter=label;
      const name = document.createElement('span'); name.textContent=label;
      b.append(name);
      if (isPlatform) {
        const background = index===9 ? 'print-category' : 'imgImage634659'+(index+1);
        b.style.backgroundImage='url('+base+background+'.webp)';
      }
      b.addEventListener('click',() => {
        if (isPlatform) changePlatform(label);
        else {
          projectTopic = label;
          renderCards();
        }
        const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        alignFilter(b, behavior);
      });
      group.append(b);
    });
  }
  addFilters('.project-platforms',projectPlatformLabels,true);
  changePlatform(projectPlatform);
  alignFilter(frame.querySelector('.project-platforms [aria-pressed="true"]'), 'instant');
}
