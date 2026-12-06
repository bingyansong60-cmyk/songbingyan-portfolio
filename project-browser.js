const featuredCovers = [
  ['ai3',null], ['studio',3], ['work',4], ['ezvend',5], ['haieasy',2],
  ['merchant',6], ['life',7], ['charge-h5',8], ['charging',9], ['box',10],
  ['pinball',11], ['installment',12], ['auto',13], ['local',14], ['box-saas',15],
  ['loan',16], ['book',21], ['drama',22], ['arcade',19], ['grabot',23],
  ['cabinet',24], ['pos',null], ['vertical',null], ['wine',null], ['arcade-h5',null],
  ['work-enterprise',29], ['work-platform',30]
];
const projectPlatformLabels = ['精选项目','全部项目','APP','小程序 & H5','终端硬件','Web &桌面端','UI运营活动','平面物料'];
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

const categoryOrder = {
  APP: ['ai3','ezvend','life','merchant','studio','haieasy'],
  H5: ['installment','auto','drama','book','health','arcade-h5','charge-h5'],
  '小程序': ['cabinet','charging','arcade','box','box-saas','pinball']
};
function getPortfolioCatalog(platform) {
  const rows = new Map(projects.map(project => [project[0], project]));
  const homeIds = homeFeaturedProjects.map(([id]) => id);
  const showHomeFirst = platform === '精选项目' || platform === '全部项目';
  const priority = showHomeFirst ? homeIds : categoryOrder[platform] || [];
  const order = new Set([...priority, ...categoryOrder.APP, ...catalogCovers.keys(), ...workOrder, ...archiveProjects.map(p => p[0]), ...rows.keys()]);
  return [...order].map(id => rows.get(id)).filter(Boolean);
}

const exhibitCovers = {
"meeting-kv":["cases/meeting-kv/p1.webp",5760,"cases/meeting-kv/p1.webp",5760],
"grabot-manual":["cases/grabot-manual/p1.webp",1005,"cases/grabot-manual/p1.webp",1005],
"haibot-ppt":["cases/haibot-ppt/p1.webp",4320,"cases/haibot-ppt/p1.webp",4320],
"huicai-poster":["cases/huicai-poster/p1.webp",1125,"cases/huicai-poster/p1.webp",1125],
"g620h-label":["cases/g620h-label/p1.svg",600,"cases/g620h-label/p1.svg",600],
"m520-label":["cases/m520-label/p1.svg",600,"cases/m520-label/p1.svg",600],
"grabot-top":["cases/grabot-top/p1.webp",1620,"cases/grabot-top/p1.webp",1620],
"grabot-card":["cases/grabot-card/p1.svg", 800, "cases/grabot-card/p1.svg", 800],

  "life-register":["cases/life-register/art.webp",1125,"cases/life-register/art.webp",1125],
  "activity-popups":["cases/operations/assets/monthly-popup.webp",375,"cases/operations/assets/monthly-popup-3x.webp",1125],
  "campaign-h5":["cases/campaign-h5/cover.webp",1125,"cases/campaign-h5/cover.webp",1125],
  "vending-screen":["cases/vending-screen/machine.webp",3600,"cases/vending-screen/machine.webp",3600],
  "print-two": ["cases/equipment-decals/assets/two-installed.webp", 1280, "cases/equipment-decals/assets/two-installed-3x.webp", 5118],
  "print-ten": ["cases/equipment-decals/assets/ten-installed.webp", 1280, "cases/equipment-decals/assets/ten-installed-3x.webp", 5638],
  "print-twenty": ["cases/equipment-decals/assets/twenty-installed.webp", 1280, "cases/equipment-decals/assets/twenty-installed-3x.webp", 5004],
  "print-lake": ["cases/equipment-decals/assets/lake.webp", 757, "cases/equipment-decals/assets/lake-3x.webp", 2271],
  "print-orange": ["cases/equipment-decals/assets/orange.webp", 951, "cases/equipment-decals/assets/orange-3x.webp", 2853],
  "print-fridge": ["cases/equipment-decals/assets/fridge.webp", 951, "cases/equipment-decals/assets/fridge-3x.webp", 2853],
  "print-door": ["cases/equipment-decals/assets/door.webp", 997, "cases/equipment-decals/assets/door-3x.webp", 2990],
  "print-hotel": ["cases/equipment-decals/assets/hotel.webp", 951, "cases/equipment-decals/assets/hotel-3x.webp", 2853],
  "print-s60-hospital": ["cases/equipment-decals/assets/s60-hospital.webp", 1378, "cases/equipment-decals/assets/s60-hospital-3x.webp", 2990],
  "print-lynk": ["cases/equipment-decals/assets/lynk-black.webp", 1450, "cases/equipment-decals/assets/lynk-black-3x.webp", 7200],
  "print-qidian-box": ["cases/equipment-decals/assets/qidian-box.webp", 1450, "cases/equipment-decals/assets/qidian-box-3x.webp", 11742],
  "print-fighter-jul16": ["cases/equipment-decals/assets/fighter-jul16.webp", 971, "cases/equipment-decals/assets/fighter-jul16-3x.webp", 3783],
  "print-fighter-jul25": ["cases/equipment-decals/assets/fighter-jul25.webp", 1450, "cases/equipment-decals/assets/fighter-jul25-3x.webp", 6471],
  "print-jld": ["cases/brochures/assets/jld-cover.webp", 1280, "cases/brochures/assets/jld-cover-3x.webp", 2545],
  "print-grabot": ["cases/brochures/assets/grabot-cover.webp", 848, "cases/brochures/assets/grabot-cover-3x.webp", 2544],

  "red-coupon": [
    "cases/red-coupon/assets/red-1.webp",
    1600,
    "cases/red-coupon/assets/red-1-3x.webp",
    5766
  ],
  "app-coupon": [
    "cases/app-coupon/assets/cyan-1.webp",
    1600,
    "cases/app-coupon/assets/cyan-1-3x.webp",
    5766
  ],
  "newcomer-coupon": [
    "cases/newcomer-coupon/assets/blue-1.webp",
    1600,
    "cases/newcomer-coupon/assets/blue-1-3x.webp",
    5766
  ],
  "operations": [
    "assets/portfolio-media/campaign-cover.webp",
    1200,
    "assets/portfolio-media/campaign-cover-3x.webp",
    3600
  ],
  "company-profile": [
    "assets/portfolio-media/company-profile.webp",
    1000,
    "assets/portfolio-media/company-profile-3x.webp",
    3000
  ],
  "brochures": [
    "assets/portfolio-media/brochures.webp",
    1000,
    "assets/portfolio-media/brochures-3x.webp",
    3000
  ],
  "mobility-decals": [
    "cases/equipment-decals/assets/two-installed.webp",
    1280,
    "cases/equipment-decals/assets/two-installed-3x.webp",
    5118
  ],
  "vending-decals": [
    "cases/equipment-decals/assets/lake.webp",
    757,
    "cases/equipment-decals/assets/lake-3x.webp",
    2271
  ],
  "arcade-decals": [
    "cases/equipment-decals/assets/qidian-box.webp",
    1450,
    "cases/equipment-decals/assets/qidian-box-3x.webp",
    11742
  ],
  "overseas-posters": [
    "cases/posters/assets/g610-launch.webp",
    1100,
    "cases/posters/assets/g610-launch-3x.webp",
    1125
  ],
  "collectible-posters": [
    "cases/posters/assets/poster-01.webp",
    700,
    "cases/posters/assets/poster-01-3x.webp",
    1125
  ],
  "charging-posters": [
    "cases/posters/assets/free-charge.webp",
    932,
    "cases/posters/assets/free-charge-3x.webp",
    1125
  ],
  "retail-posters": [
    "cases/posters/assets/retail-poster.webp",
    1100,
    "cases/posters/assets/retail-poster-3x.webp",
    1125
  ]
};

function getPortfolioCover(project) {
  if (exhibitCovers[project[0]]) return exhibitCovers[project[0]][0];
  const id = project[0];
  const projectImage = {
    'figma-plugins':'cases/figma-plugins/cover.webp', 'figma-fonts':'cases/figma-fonts/cover.webp',
    'oppo-powerbank':'cases/oppo-powerbank/assets/cover.webp', smartwatch:'cases/smartwatch/assets/cover.webp'
  }[id];
  if (projectImage) return projectImage;
  const featured = catalogCovers.get(id);
  if (featured) return 'assets/project-list/' + (typeof featured === 'number' ? 'imgRectangle' + featured : featured) + '.webp';
  return workbookProjects[id]?.cover?.src || (project[6] ? 'assets/' + project[6] + '.webp' : '') ||
    (typeof caseEvidence !== 'undefined' ? caseEvidence.screens[id]?.[0]?.src : '');
}

const portfolioCategoryRoutes = {
  featured:'精选项目', all:'全部项目', app:'APP', mobile:'小程序 & H5', mini:'小程序 & H5', h5:'小程序 & H5',
  hardware:'终端硬件', desktop:'Web &桌面端', admin:'Web &桌面端', web:'Web &桌面端', campaigns:'UI运营活动', print:'平面物料'
};

function mountProjectBrowser(frame, categoryRoute) {
  if (!categoryRoute || Object.hasOwn(portfolioCategoryRoutes, categoryRoute)) {
    projectPlatform = portfolioCategoryRoutes[categoryRoute] || '精选项目';
    projectTopic = ({mini:'小程序',h5:'H5',admin:'后台管理系统',web:'品牌官网'})[categoryRoute] || '所有类别';
  }
  const base = 'assets/project-list/';
  frame.innerHTML = `<section class="project-browser">
    <header class="project-browser-intro"><h1>宋冰艳 UI/UX设计</h1><p>5 年设计经验，独立负责 50 余个上线项目的设计，专注 AI 产品与多端体验设计。</p></header>
    <div class="project-browser-filters"><div class="platform-carousel">
      <div id="project-type-track" class="project-platforms" role="group" aria-label="项目类型" tabindex="-1"></div>
      <button class="platform-arrow prev" type="button" aria-label="向左浏览项目分类" aria-controls="project-type-track" hidden><span aria-hidden="true"></span></button>
      <button class="platform-arrow next" type="button" aria-label="向右浏览项目分类" aria-controls="project-type-track" hidden><span aria-hidden="true"></span></button>
    </div></div>
    <div class="project-topics" role="group" aria-label="业务类别"></div>
    <div class="project-browser-grid"></div><p class="project-browser-empty" role="status" hidden>当前筛选下暂无项目</p>
    <p class="campaign-archive" hidden><a href="cases/operations/">查看活动设计原稿合集 ↗</a></p>
    <div class="project-browser-contact"><p>需要一位认真负责的设计师吗？<br>很高兴能为您提供帮助，期待与您聊聊！</p><a href="#contact">联系我</a></div>
    ${portfolioFooterHtml}</section>`;
  const grid = frame.querySelector('.project-browser-grid');
  const featuredIds = new Set(homeFeaturedProjects.map(([id]) => id));
  const domains = new Map(projects.map(([id,title,,,type]) => [
    id, projectTopicRules.filter(([,match]) => match.test(type || title)).map(([label]) => label)
  ]));
  const topicGroup = frame.querySelector('.project-topics');
  let platformProjects = [];
  const track = frame.querySelector('.project-platforms');
  const previous = frame.querySelector('.platform-arrow.prev');
  const next = frame.querySelector('.platform-arrow.next');
  const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

  function updateArrows() {
    const max = track.scrollWidth - track.clientWidth;
    previous.hidden = track.scrollLeft < 1;
    next.hidden = track.scrollLeft >= max - 1;
    if ([previous, next].includes(document.activeElement) && document.activeElement.hidden) {
      track.focus({preventScroll:true});
    }
  }
  function pageBy(direction) {
    const overlap = Math.min(track.firstElementChild.offsetWidth, track.clientWidth / 4);
    track.scrollBy({left:direction * (track.clientWidth - overlap), behavior:motion()});
  }
  previous.addEventListener('click', () => pageBy(-1));
  next.addEventListener('click', () => pageBy(1));
  track.addEventListener('scroll', updateArrows, {passive:true});
  function reveal(button, behavior) {
    if (!button) return;
    const row = button.parentElement;
    if (row.scrollWidth <= row.clientWidth) return;
    const rail = row.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    const left = rail.left + (row === track && !previous.hidden ? previous.offsetWidth : 0);
    const right = rail.right - (row === track && !next.hidden ? next.offsetWidth : 0);
    if (item.left >= left - 1 && item.right <= right + 1) return;
    row.scrollBy({left:(item.left + item.right - left - right) / 2, behavior});
  }
  const desktopTypes = {'work-enterprise':'后台管理系统','work-platform':'后台管理系统','saas-admin':'后台管理系统',grabot:'品牌官网',work:'桌面工作台'};
  function topicsFor(id,format) {
    if(projectPlatform==='Web &桌面端')return desktopTypes[id]?[desktopTypes[id]]:[];
    if(projectPlatform==='小程序 & H5')return ['小程序','H5'].includes(format)?[format]:[];
    return domains.get(id)||[];
  }
  function changePlatform(label) {
    projectPlatform = label;
    frame.querySelector('.campaign-archive').hidden = label !== 'UI运营活动';
    const formats = categories[label] || [label];
    platformProjects = getPortfolioCatalog(label).filter(([id,,format]) =>
      label === 'Web &桌面端' ? Boolean(desktopTypes[id]) : label === '小程序 & H5' ? ['小程序','H5'].includes(format) : label === '全部项目' || (label === '精选项目' ? featuredIds.has(id) : formats.includes(format))
    );
    const available = new Set(platformProjects.flatMap(([id,,format]) => topicsFor(id,format)));
    if (!available.has(projectTopic)) projectTopic = '所有类别';
    const labels = label === 'Web &桌面端' ? ['后台管理系统','品牌官网','桌面工作台'].filter(t=>available.has(t)) : label === '小程序 & H5' ? ['小程序','H5'].filter(t=>available.has(t)) : projectTopicRules.map(([name]) => name).filter(name => available.has(name));
    topicGroup.replaceChildren();
    topicGroup.hidden = labels.length === 0;
    if (labels.length) addFilters('.project-topics',['所有类别',...labels],false);
    renderCards();
    reveal(topicGroup.querySelector('[aria-pressed="true"]'), 'instant');
  }
  function renderCards() {
    grid.replaceChildren();
    for (const project of platformProjects) {
      const [id,title,,date] = project;
      if (projectTopic !== '所有类别' && !topicsFor(id,project[2]).includes(projectTopic)) continue;
      const src = getPortfolioCover(project);
      const link = document.createElement('a');
      link.href = standaloneDetails.get(id) || '#project/'+id;
      link.className = 'project-browser-card';
      const art = document.createElement('div');
      art.className = 'project-browser-cover';
      if (src) {
        const image = new Image();
        image.loading = grid.childElementCount < 3 ? 'eager' : 'lazy';
        const cover = exhibitCovers[id];
        if (cover && cover[0] !== cover[2]) {
          image.sizes = '(max-width:600px) 94vw, (max-width:900px) 46vw, 384px';
          image.srcset = cover[0] + ' ' + cover[1] + 'w, ' + cover[2] + ' ' + cover[3] + 'w';
        }
        if (project[2] === '平面物料' || ['life-register','saas-mini'].includes(id)) {
          image.style.setProperty('object-fit', 'contain', 'important');
          image.style.setProperty('transform', 'none', 'important');
          art.style.backgroundColor = '#f6f6f7';
        }
        image.decoding = 'async'; image.alt = '';
        image.addEventListener('error', () => { image.remove(); art.classList.add('project-type-cover'); art.textContent = title.split('｜')[0]; }, {once:true});
        image.src = src;
        if (id === 'haieasy') {
          // Both layers share the photograph's coordinates at every card size.
          art.innerHTML = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="手持手机上的 Haieasy 英文首页" style="display:block;width:100%;height:100%">
            <image href="assets/project-list/imgRectangle2.webp" width="400" height="300"/>
            <foreignObject width="400" height="300" style="pointer-events:none">
              <div style="width:100px;height:216.72px;border-radius:12px;overflow:hidden;transform-origin:0 0;transform:matrix3d(1.17865,-.23857,0,.00014323,.42576,1.09494,0,-.00009504,0,0,1,0,85,34,0,1);background:url('assets/project-list/haieasy-en-home.webp') center/100% 100% no-repeat"></div>
            </foreignObject>
          </svg>`;
        } else {
          art.append(image);
        }
      } else {
        art.classList.add('project-type-cover');
        art.textContent = title.split('｜')[0];
      }
      const info = document.createElement('div');
      info.className = 'project-browser-caption';
      const label = document.createElement('strong'); label.textContent = title;
      const when = document.createElement('span'); when.textContent = date;
      const summary = document.createElement('p'); summary.className = 'project-browser-summary'; summary.textContent = cardDescriptions[id] || project[5] || '';
      info.append(label,when,summary); link.append(art,info); grid.append(link);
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
        const background = label==='平面物料' ? 'print-category' : 'imgImage634659'+[1,2,3,4,6,7,9][index];
        b.style.backgroundImage='url('+base+background+'.webp)';
      }
      b.addEventListener('click',() => {
        const filters = frame.querySelector('.project-browser-filters');
        const readingResults = grid.getBoundingClientRect().top < filters.getBoundingClientRect().bottom - 1;
        if (isPlatform && label !== projectPlatform) {
          projectTopic = '所有类别';
          const route = Object.keys(portfolioCategoryRoutes).find(key => portfolioCategoryRoutes[key] === label);
          const hash = route === 'featured' ? '#projects' : '#projects/' + route;
          history.pushState(null, '', hash);
          projectListReturn = hash;
          changePlatform(label);
        } else if (isPlatform) {
          reveal(b, motion());
          return;
        }
        else {
          projectTopic = label;
          renderCards();
        }
        updateArrows();
        reveal(b, motion());
        if (readingResults) {
          window.scrollBy({top:grid.getBoundingClientRect().top - filters.getBoundingClientRect().bottom, behavior:'instant'});
        }
      });
      group.append(b);
    });
  }
  addFilters('.project-platforms',projectPlatformLabels,true);
  changePlatform(projectPlatform);
  updateArrows();
  reveal(track.querySelector('[aria-pressed="true"]'), 'instant');
  const observer = new ResizeObserver(updateArrows);
  observer.observe(track);
  observer.observe(track.lastElementChild);
  return () => observer.disconnect();
}
