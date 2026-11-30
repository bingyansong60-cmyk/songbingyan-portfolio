(() => {
  // The default artboard shows 14 copies of this PDF. Keep separate row identities
  // so selecting and saving documents with the same display name stays independent.
  const items = Array.from({ length: 14 }, (_, index) => ({
    id: 'sample-' + (index + 1),
    kind: 'pdf',
    name: '589CS–0981–11212–12...589CS–0981–11212–12...',
    date: '2026–09–22 12:12:12',
    size: '199 KB'
  }));

  window.renderMaterials = function renderMaterials() {
    const page = node('div', 'materialsPage');
    const header = pageTitle('个人素材', () => { navigate('chat'); openDrawer(); });
    const scroller = node('div', 'materialScroll');
    const list = node('div', 'materialList');
    const selected = new Set();
    const rows = new Map();
    const chooseAll = btn('全选', () => {
      const clear = selected.size === items.length;
      selected.clear();
      if (!clear) items.forEach(item => selected.add(item.id));
      update();
    }, 'materialToggle');
    const actions = node('div', 'materialActions');
    const remove = btn('删除', () => {
      for (let index = items.length - 1; index >= 0; index--) {
        const item = items[index];
        if (selected.has(item.id)) {
          rows.get(item.id).remove();
          rows.delete(item.id);
          items.splice(index, 1);
        }
      }
      selected.clear();
      update();
      (rows.values().next().value || header.querySelector('button')).focus();
    });
    const save = btn('保存', saveSelection);
    save.prepend(profilePicture('material-download@3x.webp', 19, 19));
    const status = node('div', 'materialStatus');
    status.setAttribute('role', 'status');
    status.hidden = true;
    let saving = false;
    let dismissTimer;

    function saveSelection() {
      if (saving || !selected.size) return;
      saving = true;
      clearTimeout(dismissTimer);
      status.textContent = '保存中';
      status.hidden = false;
      status.classList.add('saving');
      update();
      const batch = items.filter(item => selected.has(item.id));
      setTimeout(() => {
        try {
          const key = 'ai3.savedMaterials';
          const prior = JSON.parse(sessionStorage.getItem(key) || '[]');
          const saved = new Map(prior.map(item => [item.id, item]));
          batch.forEach(item => saved.set(item.id, item));
          sessionStorage.setItem(key, JSON.stringify([...saved.values()]));
          status.textContent = '保存成功';
        } catch {
          status.textContent = '保存失败';
        }
        status.classList.remove('saving');
        saving = false;
        update();
        dismissTimer = setTimeout(() => { status.hidden = true; }, 1200);
      }, 500);
    }

    function update() {
      const all = items.length > 0 && selected.size === items.length;
      chooseAll.textContent = all ? '取消全选' : '全选';
      chooseAll.hidden = !selected.size;
      chooseAll.disabled = saving;
      actions.hidden = !selected.size;
      remove.disabled = save.disabled = saving;
      rows.forEach((row, id) => {
        row.disabled = saving;
        row.setAttribute('aria-pressed', String(selected.has(id)));
      });
      if (!items.length && !list.classList.contains('materialEmpty')) {
        list.classList.add('materialEmpty');
        list.append(profilePicture('material-empty@3x.webp', 90, 90), node('span', '', '暂无数据'));
      }
    }

    for (const item of items) {
      const row = btn('', () => {
        if (selected.has(item.id)) selected.delete(item.id);
        else selected.add(item.id);
        update();
      }, 'materialRow');
      const copy = node('span', 'materialCopy');
      copy.append(node('strong', '', item.name), node('small', '', item.date + ' ' + item.size));
      row.append(profilePicture('material-' + item.kind + '@3x.webp', 31, 35), copy, node('i', 'materialMark'));
      row.dataset.materialId = item.id;
      rows.set(item.id, row);
      list.append(row);
    }
    header.append(chooseAll);
    actions.append(remove, save);
    scroller.append(list);
    page.append(header, scroller, actions, status);
    update();
    pageView.append(page);
  };
})();
