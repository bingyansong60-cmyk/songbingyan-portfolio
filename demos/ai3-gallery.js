(() => {
  const media = 'media/ai3-creative/';
  const posters = [
    ['puppy-cup', '小狗与咖啡杯'], ['cat-yarn', '小猫与毛线球'],
    ['living-room', '客厅里的小狗'], ['puppy-cart', '推车的小狗'],
    ['cat-house', '小猫与猫屋'], ['cat-house', '小猫与猫屋']
  ];

  window.renderAi3Gallery = function renderAi3Gallery(category) {
    const isVideo = category === 'AI视频';
    const browse = node('div', 'creative-browse');
    if (!isVideo) {
      const filters = node('div', 'creative-filters');
      for (const label of ['全部', '节日', '活动海报', '产品宣传', '国风', '金融保险']) {
        filters.append(node('span', '', label));
      }
      browse.append(filters);
    }

    const grid = node('div', 'creative-grid');
    for (const [asset, description] of posters) {
      const card = node('div', 'creative-poster');
      const cover = node('img');
      cover.src = media + asset + '@3x.webp';
      cover.width = 177;
      cover.height = 236;
      cover.alt = description;
      card.append(cover);
      if (isVideo) {
        const mark = node('img', 'play-mark');
        mark.src = media + 'play.svg';
        mark.alt = '';
        card.append(mark);
      }
      grid.append(card);
    }
    browse.append(grid);
    const create = btn('', () => window.openAi3Creator(category, create), 'creative-create');
    const star = node('img');
    star.src = media + 'create-star.svg';
    star.alt = '';
    create.append(star, node('span', '', '开始创作'));
    pageView.append(browse, create);
  };
})();
