(() => {
  'use strict';
  const directory = 'media/ai3-create/';
  function graphic(name) {
    const image = new Image();
    image.alt = '';
    image.src = directory + name + '.svg';
    return image;
  }

  function makeKeyboard(input, submit) {
    const keyboard = node('div', 'ac-keyboard');
    keyboard.setAttribute('aria-label', '屏幕键盘');
    let mode = 'abc';
    let upper = false;

    function insert(value, erase = false) {
      const end = input.selectionEnd;
      let start = input.selectionStart;
      if (erase && start === end && start > 0) {
        start -= Array.from(input.value.slice(0, start)).pop().length;
      }
      input.setRangeText(value, start, end, 'end');
      input.dispatchEvent(new Event('input', {bubbles: true}));
      input.focus({preventScroll: true});
    }
    function special(title, image, action) {
      const key = btn('', action, 'ac-special');
      key.setAttribute('aria-label', title);
      key.append(graphic(image));
      return key;
    }
    function render() {
      const layouts = {
        abc: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
        numeric: ['1234567890', '-/:;()$&@', '.,?!\'"#'],
        emoji: ['😀😃😄😁😆😅😂🙂😊🥰', '✨🎀🎉🎨📷🌈🌸🌞🌿', '💡⭐🎬🐶🐱❤️'.replace('️', '')]
      };
      keyboard.replaceChildren();
      layouts[mode].forEach((letters, index) => {
        const row = node('div', 'ac-keyrow');
        if (index === 2) {
          const shift = special('切换大小写', 'shift', () => { upper = !upper; mode = 'abc'; render(); });
          shift.setAttribute('aria-pressed', String(upper));
          row.append(shift);
        }
        for (const char of Array.from(letters)) {
          const value = upper && mode === 'abc' ? char.toUpperCase() : char;
          row.append(btn(value, () => {
            insert(value);
            if (upper) { upper = false; render(); }
          }, 'ac-key'));
        }
        if (index === 2) row.append(special('退格', 'delete', () => insert('', true)));
        keyboard.append(row);
      });
      const last = node('div', 'ac-keyrow ac-lastrow');
      last.append(btn(mode === 'abc' ? '123' : 'ABC', () => { mode = mode === 'abc' ? 'numeric' : 'abc'; render(); }, 'ac-key'),
        btn('space', () => insert(' '), 'ac-key'), btn('return', submit, 'ac-key'));
      const tools = node('div', 'ac-keyboard-tools');
      tools.append(special('表情', 'emoji', () => { mode = mode === 'emoji' ? 'abc' : 'emoji'; render(); }), graphic('mic'));
      keyboard.append(last, tools);
    }
    keyboard.addEventListener('mousedown', event => event.preventDefault());
    render();
    return keyboard;
  }

  window.openAi3Creator = function openAi3Creator(kind, returnFocusElement) {
    const isVideo = /视频|video/i.test(kind);
    const back = () => {
      navigate('agents');
      const original = returnFocusElement?.isConnected ? returnFocusElement : pageView.querySelector('.creative-create');
      original?.focus({preventScroll: true});
    };
    navigate('detail', () => {
      const frame = node('div', 'ac-creator');
      frame.setAttribute('aria-label', (isVideo ? 'AI视频' : 'AI生图') + '创作');
      const shade = btn('', back, 'ac-back');
      shade.setAttribute('aria-label', '关闭创作并返回');
      const form = node('form', 'ac-panel');
      const top = node('div', 'ac-reference');
      const file = node('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
      const preview = btn('', () => file.click(), 'ac-upload');
      const label = node('span', '', '参考图');
      preview.append(graphic('add'), label);
      const remove = btn('×', () => {
        file.value = ''; preview.style.backgroundImage = ''; preview.classList.remove('has-preview'); remove.hidden = true;
      }, 'ac-remove');
      remove.setAttribute('aria-label', '移除参考图');
      remove.hidden = true;
      file.onchange = () => {
        const chosen = file.files[0];
        if (!chosen) return;
        if (!chosen.type.startsWith('image/')) { toast('请选择图片文件'); return; }
        const reader = new FileReader();
        reader.onload = () => {
          if (file.files[0] !== chosen) return;
          preview.style.backgroundImage = 'url("' + reader.result + '")';
          preview.classList.add('has-preview'); remove.hidden = false;
        };
        reader.readAsDataURL(chosen);
      };
      top.append(file, preview, remove);
      const options = node('div', 'ac-options');
      const ratio = node('button', 'ac-chip ac-select', '比例 9:16');
      const words = node('button', 'ac-words');
      words.setAttribute('aria-label', '画面提示词'); words.append(graphic('prompt'));
      const similar = node('button', 'ac-chip ac-select', '做同款');
      for (const option of [ratio, words, similar]) { option.type = 'button'; }
      options.append(ratio, words, similar);
      const entry = node('div', 'ac-entry');
      const input = node('input'); input.type = 'text'; input.placeholder = '输入想象的画面直接生成';
      input.setAttribute('aria-label', '画面描述'); input.enterKeyHint = 'go';
      const send = node('button', 'ac-send'); send.type = 'submit'; send.disabled = true; send.setAttribute('aria-label', '提交创作描述');
      send.append(icon('SendRing', 20, 20), icon('SendArrow', 8, 10));
      input.oninput = () => { send.disabled = !input.value.trim(); };
      form.onsubmit = event => event.preventDefault();
      entry.append(input, send); form.append(top, options, entry);
      frame.append(shade, form, makeKeyboard(input, () => form.requestSubmit()));
      frame.onkeydown = event => {
        if (event.key === 'Escape' && $('overlay').hidden) { event.preventDefault(); back(); }
      };
      pageView.append(frame);
      requestAnimationFrame(() => { if (input.isConnected) input.focus({preventScroll: true}); });
    });
  };
})();
