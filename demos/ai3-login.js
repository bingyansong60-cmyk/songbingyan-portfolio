(() => {
  'use strict';
  const base = 'media/ai3-login/';
  function picture(file, width, height) {
    const image = new Image(width, height);
    image.alt = '';
    image.src = base + file + '.png';
    return image;
  }

  window.startAi3Login = function startAi3Login(onSuccess) {
    let agreed = false;
    let hasNumber = false;
    let hasCode = false;
    let mode = 'sms';

    function finish() {
      if (typeof onSuccess === 'function') onSuccess();
    }
    function show() {
      navigate('detail', () => {
        const isQuick = mode === 'quick';
        const page = node('section', 'al-login' + (isQuick ? ' al-quick' : ''));
        page.setAttribute('aria-label', isQuick ? '一键登录' : '手机号登录');
        const heading = pageTitle('', () => { if (isQuick) { mode = 'sms'; show(); } });
        const main = node('div', 'al-form');
        const note = node('p', 'al-note', '未注册手机号登录验证后将自动创建新账号');
        const agreement = node('label', 'al-agreement');
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = agreed;
        check.onchange = () => { agreed = check.checked; };
        const text = node('span', '');
        text.append('已阅读并同意', node('b', '', isQuick ? '《联通统一认证服务条款》 《服务协议》' : '《服务协议》'), '和', node('b', '', '《隐私政策》'));
        agreement.append(check, text);

        function login() {
          if (agreed) { finish(); return; }
          const layer = node('div', 'al-scrim');
          const dialog = node('section', 'al-dialog');
          dialog.setAttribute('role','dialog');
          dialog.setAttribute('aria-modal','true');
          dialog.setAttribute('aria-labelledby','al-agreement-title');
          const title = node('h2', '', '服务协议及隐私政策'); title.id = 'al-agreement-title';
          const cancel = btn('不同意', () => {
            layer.remove(); main.inert = false; heading.inert = false; loginButton.focus({preventScroll:true});
          }, 'al-decline');
          const accept = btn('同意', () => { agreed = true; finish(); }, 'al-submit');
          dialog.append(title, node('p', '', isQuick
            ? '已阅读并同意《联通统一认证服务条款》《服务协议》和《隐私政策》'
            : '已阅读并同意《服务协议》和《隐私政策》'), accept, cancel);
          layer.append(dialog); page.append(layer); main.inert = true; heading.inert = true;
          layer.onkeydown = e => {
            if (e.key === 'Escape') { e.preventDefault(); cancel.click(); }
            if (e.key === 'Tab' && ((e.shiftKey && document.activeElement === accept) || (!e.shiftKey && document.activeElement === cancel))) {
              e.preventDefault(); (e.shiftKey ? cancel : accept).focus();
            }
          };
          accept.focus({preventScroll:true});
        }
        const loginButton = btn(isQuick ? '一键登录' : '登录', login, 'al-submit');
        if (isQuick) {
          const icon = picture('app-icon',80,80); icon.className='al-app-icon';
          const logo = picture('wordmark',132,53); logo.className='al-mark';
          const alt = btn('其他手机号登录', () => { mode = 'sms'; show(); }, 'al-alt');
          const disabled = btn('一键登录', undefined, 'al-submit al-example'); disabled.disabled = true;
          main.append(icon, node('h2', 'al-number', '157 **** 8888'), note, loginButton, alt, agreement, disabled, logo);
        } else {
          const phoneRow = node('div', 'al-field');
          const number = btn(hasNumber ? '157 8888 8888' : '请输入手机号', () => {
            hasNumber = true; number.textContent = '157 8888 8888'; number.classList.add('filled');
          }, 'al-value' + (hasNumber ? ' filled' : ''));
          number.setAttribute('aria-label', '填入演示手机号'); number.title='填入演示手机号';
          phoneRow.append(node('span', 'al-country', '+86'), number);
          const codeRow = node('div', 'al-field');
          const code = node('span', 'al-value' + (hasCode ? ' filled' : ''), hasCode ? '1234' : '验证码');
          const getCode = btn(hasCode ? '重新获取' : '获取验证码', () => {
            if (!hasNumber) number.click();
            hasCode = true; code.textContent = '1234'; code.classList.add('filled'); loginButton.disabled = false;
            const deadline = Date.now() + 60_000;
            function count() {
              if (!getCode.isConnected) return;
              const remaining = Math.ceil((deadline - Date.now()) / 1000);
              getCode.disabled = remaining > 0;
              getCode.textContent = remaining > 0 ? remaining + 's后重发' : '获取验证码';
              if (remaining > 0) setTimeout(count, 1000);
            }
            count();
          }, 'al-code');
          getCode.title = '使用本地演示验证码'; codeRow.append(code, getCode);
          loginButton.disabled = !hasCode;
          const other = node('div', 'al-other');
          const goQuick = btn('', () => { mode = 'quick'; show(); }, 'al-other-button');
          goQuick.append(picture('one-key',46,46), node('span','','一键登录'));
          other.append(node('span','al-rule','其他登录方式'), goQuick);
          main.append(node('h2', 'al-title', '手机号登录'), note, phoneRow, codeRow, loginButton, agreement, other);
        }
        page.append(heading, main); pageView.append(page);
      });
    }
    show();
  };
})();
