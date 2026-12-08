const galleryIds = ['pos', 'vertical', 'retail', 'wine', 'oppo-powerbank', 'smartwatch'];
const deviceCases = {
  'oppo-powerbank': {
    name: 'OPPO 充电宝屏幕',
    background: '适配多种屏幕尺寸，展示电量、充放电状态和设备控制界面。',
    cover: {src: 'cases/oppo-powerbank/assets/cover.webp'}
  },
  smartwatch: {
    name: '恒小芯智能手表',
    background: '设计表盘、开机画面和健康数据界面，适配可穿戴设备的小屏阅读。',
    cover: {src: 'cases/smartwatch/assets/cover.webp'}
  }
};
const directory = document.querySelector('.chapter-links');
const chapters = document.querySelector('.case-directory-content');

for (const id of galleryIds) {
  const project = workbookProjects[id] || deviceCases[id];
  const directoryLink = document.createElement('a');
  directoryLink.href = '#' + id;
  directoryLink.textContent = project.name;
  directory.append(directoryLink);

  const chapter = document.createElement('section');
  chapter.className = 'chapter';
  chapter.id = id;
  const heading = document.createElement('h2');
  heading.textContent = project.name;
  const summary = document.createElement('p');
  summary.className = 'chapter-lead';
  summary.textContent = project.background;
  const coverLink = document.createElement('a');
  coverLink.className = 'hardware-cover';
  coverLink.href = '../' + id + '/';
  const cover = document.createElement('img');
  cover.src = '../../' + project.cover.src;
  cover.alt = project.name + '案例封面';
  cover.loading = 'lazy';
  if (project.cover.width && project.cover.height) {
    cover.width = project.cover.width;
    cover.height = project.cover.height;
  }
  coverLink.append(cover);
  const fullCase = document.createElement('a');
  fullCase.className = 'source-link hardware-open';
  fullCase.href = coverLink.href;
  fullCase.textContent = '查看完整案例 ↗';
  chapter.append(heading, summary, coverLink, fullCase);
  chapters.append(chapter);
}
