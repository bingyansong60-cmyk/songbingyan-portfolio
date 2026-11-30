(() => {
  const items = Array.from({length:7}, (_, index) => ({
    text: index === 2 ? '用户喜欢徒步'.repeat(5) : '用户喜欢徒步',
    date: '2026/08/12'
  }));

  function artwork(name, width, height) {
    const image = document.createElement('img');
    image.src = 'media/memory/' + name + '.svg';
    image.width = width;
    image.height = height;
    image.alt = '';
    return image;
  }

  window.renderAiMemory = function (page, back) {
    const view = node('section','ai-memory');
    const bar = pageTitle('记忆',back);
    bar.classList.add('ai-memory-header');
    const clear = btn('清空记忆',() => confirmDelete(null,clear),'ai-memory-clear');
    bar.append(clear);
    const body = node('div','ai-memory-body');
    const setting = node('div','ai-memory-setting');
    const enabled = artwork('switch',36,22);
    enabled.setAttribute('alt','记忆已开启');
    setting.append(artwork('brain',20,20),node('span','','记忆'),enabled);
    const description = node('p','ai-memory-description','开启后，恒智易会保存你要求记住的信息，并自动从对话中提取内容，并在后续对话中提供更个性化的体验，以下是你主动要求记忆的内容。');
    description.append(node('span','','了解更多'));
    const list = node('ul','ai-memory-list');
    list.setAttribute('aria-label','记忆内容');
    function renderList() {
      list.replaceChildren();
      for (const item of items) {
        const row = node('li','ai-memory-row');
        const content = node('div','ai-memory-entry');
        const date = node('time','',item.date);
        date.dateTime = '2026-08-12';
        content.append(node('p','',item.text),date);
        const remove = btn('',() => confirmDelete(item,remove),'ai-memory-remove');
        remove.setAttribute('aria-label','删除此条记忆');
        remove.append(artwork('delete',18,18));
        row.append(content,remove);
        list.append(row);
      }
      list.hidden = items.length === 0;
      clear.disabled = !items.length;
    }
    function confirmDelete(item, opener) {
      const shade = node('div','ai-memory-shade');
      const dialog = node('section','ai-memory-confirm');
      dialog.setAttribute('role','alertdialog');
      dialog.setAttribute('aria-modal','true');
      dialog.setAttribute('aria-labelledby','ai-memory-confirm-title');
      const title = node('h2','',item ? '确认删除记忆？' : '确认清空全部记忆？');
      title.id = 'ai-memory-confirm-title';
      const footer = node('div','ai-memory-confirm-actions');
      const phone = page.closest('.phone');
      function finish(confirmed) {
        if (confirmed) {
          if (item) items.splice(items.indexOf(item),1);
          else items.length = 0;
          renderList();
        }
        shade.remove();
        page.inert = false;
        const nextFocus = opener.isConnected && !opener.disabled ? opener :
          list.querySelector('button') || bar.querySelector('button');
        nextFocus.focus({preventScroll:true});
      }
      const cancel = btn('取消',() => finish(false));
      const confirm = btn('确认',() => finish(true));
      footer.append(cancel,confirm);
      dialog.append(title,node('p','','删除后，记忆将不可恢复'),footer);
      shade.append(dialog);
      page.inert = true;
      phone.append(shade);
      cancel.focus({preventScroll:true});
      shade.addEventListener('keydown',event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          finish(false);
        } else if (event.key === 'Tab') {
          event.preventDefault();
          (document.activeElement === cancel ? confirm : cancel).focus();
        }
      });
    }
    renderList();
    body.append(setting,description,list);
    view.append(bar,body);
    page.append(view);
  };
})();
