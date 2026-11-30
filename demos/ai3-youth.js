(() => {
  function renderPassword(page, finish, back) {
    const sheet = node('section', 'youth-sheet');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'youth-pin-title');
    const body = node('div', 'youth-pin-body');
    const close = btn('×', back, 'youth-dismiss');
    close.setAttribute('aria-label', '关闭');
    const title = node('h2', '', '创建密码');
    title.id = 'youth-pin-title';
    const entry = node('label', 'youth-pin');
    const input = node('input');
    input.type = 'text';
    input.maxLength = 4;
    input.inputMode = 'none';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('aria-label', '四位演示密码');
    const cells = Array.from({length:4}, () => node('span'));
    cells.forEach(cell => cell.setAttribute('aria-hidden', 'true'));
    entry.append(input, ...cells);
    const apply = btn('设置密码', complete, 'youth-submit');
    const keypad = node('div', 'youth-keypad');
    keypad.setAttribute('aria-label', '数字键盘');
    for (const [digit, letters] of [['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['0','']]) {
      const key = btn('', () => {
        if (input.value.length < 4) input.value += digit;
        refresh();
        input.focus({preventScroll:true});
      });
      key.setAttribute('aria-label', digit);
      key.append(node('span', '', digit), node('small', '', letters));
      if (digit === '0') key.className = 'youth-zero';
      keypad.append(key);
    }
    const erase = btn('⌫', () => {
      input.value = input.value.slice(0, -1);
      refresh();
      input.focus({preventScroll:true});
    }, 'youth-erase');
    erase.setAttribute('aria-label', '退格');
    keypad.append(erase);
    function refresh() {
      cells.forEach((cell, index) => {
        cell.textContent = input.value[index] || '';
        cell.classList.toggle('youth-next', index === input.value.length);
      });
      apply.disabled = input.value.length !== 4;
    }
    function complete() {
      if (apply.disabled) return;
      input.value = '';
      finish(true);
    }
    input.addEventListener('input', refresh);
    sheet.addEventListener('keydown', event => {
      if (event.key === 'Escape') back();
      if (event.key === 'Enter' && event.target === input) complete();
    });
    body.append(close, title, node('p', '', '使用密码控制青少年模式'), entry, apply);
    sheet.append(body, keypad);
    page.append(sheet);
    refresh();
    requestAnimationFrame(() => { if (input.isConnected) input.focus({preventScroll:true}); });
  }

  function renderIdentity(page, finish, back) {
    const view = node('section', 'youth-identity');
    const header = pageTitle('身份验证', back);
    const illustration = node('img', 'youth-shield');
    illustration.src = 'media/ai3-youth-verification-3x.png';
    illustration.width = illustration.height = 93;
    illustration.alt = '';
    const phone = node('div', 'youth-identity-row');
    phone.append(node('span', '', '手机号'), node('span', '', '158****8888'));
    const row = node('div', 'youth-identity-row');
    const label = node('label', '', '验证码');
    const code = node('input');
    code.id = 'youth-verification-code';
    label.htmlFor = code.id;
    code.inputMode = 'numeric';
    code.autocomplete = 'off';
    code.maxLength = 4;
    code.placeholder = '请输入';
    const request = btn('获取验证码', () => {
      const end = Date.now() + 60000;
      request.disabled = true;
      function count() {
        if (!request.isConnected) return;
        const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        request.textContent = seconds ? seconds + 's后重发' : '获取验证码';
        request.disabled = !!seconds;
        if (seconds) setTimeout(count, 1000);
      }
      count();
      code.focus({preventScroll:true});
    }, 'youth-get-code');
    row.append(label, code, request);
    const apply = btn('关闭青少年模式', () => {
      if (apply.disabled) return;
      code.value = '';
      finish(false);
    }, 'youth-submit');
    apply.disabled = true;
    code.addEventListener('input', () => { apply.disabled = code.value.length !== 4; });
    code.addEventListener('keydown', event => { if (event.key === 'Enter') apply.click(); });
    view.append(header, illustration, node('p', '', '验证已绑定的手机号以重置密码'), phone, row, apply);
    page.append(view);
  }

  window.renderAiYouth = (page, enabled, finish, back) => {
    if (enabled) renderIdentity(page, finish, back);
    else renderPassword(page, finish, back);
  };
})();
