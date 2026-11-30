(() => {
  const plans = [
    { name: '7天-3000积分', price: '9.9', points: '2400', discount: true },
    { name: '30天', price: '39.9', points: '110000' },
    { name: '90天-10000积分', price: '132', points: '33000', term: '90天' },
    { name: '365天', price: '508', points: '130000', term: '365天', discount: true }
  ];

  const benefits = [
    ['免费积分', '注册首月每日400积分', '注册首月每日400积分'],
    ['会员积分', '无', '生效时一次性获得'],
    ['积分包充值', '不支持', '无限次'],
    ['我的素材', '1G', '100G'],
    ['任务生成通道', '普通任务生成通道', '专属任务生成通道']
  ];

  function photo(file, alt, className) {
    const img = node('img', className);
    img.src = 'media/ai3-membership/' + file;
    img.alt = alt;
    return img;
  }

  function accountRow() {
    const account = node('div', 'membership-account');
    const identity = node('div', 'membership-identity');
    identity.append(node('span', '', '166****6666'), photo('badge.png', '普通会员', 'membership-badge'));
    const balance = node('span', 'membership-balance');
    balance.setAttribute('aria-label', '20,000 积分');
    balance.append(photo('points.svg', '', 'membership-coin'), node('span', '', '20,000'), node('i', 'membership-chevron'));
    account.append(photo('avatar.png', '头像', 'membership-avatar'), identity, balance);
    return account;
  }

  function planOptions(action) {
    const choices = node('div', 'membership-plans');
    choices.setAttribute('role', 'radiogroup');
    choices.setAttribute('aria-label', '会员套餐');
    plans.forEach((plan, index) => {
      const card = node('label', 'membership-plan');
      const radio = node('input', 'membership-radio');
      radio.type = 'radio';
      radio.name = 'membership-plan';
      radio.value = plan.price;
      radio.checked = index === 0;
      radio.setAttribute('aria-label', plan.name + '，¥' + plan.price + '，生效后发放' + plan.points + '积分');
      radio.addEventListener('change', () => {
        if (radio.checked) action.textContent = '立即升级 ¥' + plan.price;
      });
      const price = node('div', 'membership-price');
      price.append(node('span', '', '￥'), node('strong', '', plan.price));
      if (plan.term) price.append(node('s', '', plan.term));
      const points = node('div', 'membership-allocation');
      points.append(node('div', '', '会员生效时一次性发放'), node('b', '', plan.points), ' 积分');
      card.append(radio, node('span', 'membership-name', plan.name), price, points);
      if (plan.discount) card.append(node('span', 'membership-discount', '9.8折'));
      choices.append(card);
    });
    return choices;
  }

  function comparison() {
    const section = node('section', 'membership-benefits');
    const table = node('table');
    const head = node('thead');
    const headings = node('tr');
    ['权益名称', '普通会员', '易享会员'].forEach(title => {
      const cell = node('th', '', title);
      cell.scope = 'col';
      headings.append(cell);
    });
    head.append(headings);
    const body = node('tbody');
    benefits.forEach(values => {
      const row = node('tr');
      values.forEach(value => row.append(node('td', '', value)));
      body.append(row);
    });
    table.append(head, body);
    section.append(node('h2', '', '会员权益'), table);
    return section;
  }

  function render() {
    const content = node('section', 'membership-screen');
    const body = node('div', 'membership-scroll');
    const footer = node('div', 'membership-footer');
    const consent = node('label', 'membership-consent');
    const check = node('input');
    check.type = 'checkbox';
    const agreement = node('span', '', '我已阅读并同意');
    agreement.append(node('span', '', '《恒智易付费协议》'));
    consent.append(check, agreement);
    const action = node('button', 'membership-upgrade', '立即升级 ¥' + plans[0].price);
    action.type = 'button';
    action.disabled = true;
    footer.append(consent, action);
    body.append(accountRow(), planOptions(action), comparison());
    content.append(pageTitle('升级会员', () => navigate(profileSource)), body, footer);
    pageView.append(content);
  }

  window.openAi3Membership = () => navigate('settings', render);
})();
