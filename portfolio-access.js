(() => {
  'use strict';
  const config = {"publicIds":["ai3","ezvend","life","merchant","studio","grabot","work","pos"],"salt":"4Wd1vsL8SfvgGN4WJzF/Ow==","iterations":240000,"check":{"iv":"fdL01flOvjRbmP63","data":"jUgz3gAYFJg2t/x9HqkOhw98eh+2CSOV+JPdvp8=","gzip":false}};
  const publicIds = new Set(config.publicIds);
  const base = new URL('.', document.currentScript.src);
  const cacheName = 'portfolio-access:' + base.pathname + ':' + config.salt;
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const pendingData = [];
  let key = null;
  let promptTask = null;

  const from64 = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
  const to64 = value => btoa(String.fromCharCode(...new Uint8Array(value)));
  const locked = id => !publicIds.has(id) && !key;
  async function decrypt(candidate, payload, context) {
    return crypto.subtle.decrypt({
      name: 'AES-GCM',
      iv: from64(payload.iv),
      additionalData: encoder.encode(context)
    }, candidate, from64(payload.data));
  }
  async function restoreKey() {
    try {
      const cached = sessionStorage.getItem(cacheName);
      if (!cached) return;
      const candidate = await crypto.subtle.importKey('raw', from64(cached), 'AES-GCM', false, ['decrypt']);
      await decrypt(candidate, config.check, 'portfolio:key-check');
      key = candidate;
    } catch {
      try { sessionStorage.removeItem(cacheName); } catch {}
    }
  }
  const ready = restoreKey();

  async function verify(password) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const raw = await crypto.subtle.deriveBits({
      name: 'PBKDF2', salt: from64(config.salt), iterations: config.iterations, hash: 'SHA-256'
    }, material, 256);
    const candidate = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    await decrypt(candidate, config.check, 'portfolio:key-check');
    return {raw, candidate};
  }

  async function ask() {
    await ready;
    if (key) return true;
    if (promptTask) return promptTask;
    const dialog = document.createElement('dialog');
    dialog.className = 'folio-access-dialog';
    dialog.setAttribute('aria-labelledby', 'folio-access-title');
    dialog.innerHTML = '<form><h2 id="folio-access-title">解锁项目</h2><p>输入访问密码，即可查看本次浏览中的全部项目。</p><label for="folio-access-code">访问密码</label><input id="folio-access-code" type="password" inputmode="numeric" autocomplete="off" autofocus required aria-describedby="folio-access-error"><div id="folio-access-error" role="status" aria-live="polite"></div><div class="folio-access-actions"><button type="button" class="cancel">取消</button><button type="submit">解锁</button></div></form>';
    const form = dialog.querySelector('form');
    const field = form.querySelector('input');
    const error = form.querySelector('[role=status]');
    const submit = form.querySelector('[type=submit]');
    let accepted = false;
    promptTask = new Promise(resolve => {
      dialog.addEventListener('close', () => {
        dialog.remove();
        promptTask = null;
        resolve(accepted);
      }, {once:true});
    });
    const result = promptTask;
    form.querySelector('.cancel').addEventListener('click', () => dialog.close());
    field.addEventListener('input', () => { field.removeAttribute('aria-invalid'); error.textContent = ''; });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        if (!globalThis.crypto?.subtle) throw new Error('unavailable');
        const valid = await verify(field.value);
        if (!dialog.open) return;
        key = valid.candidate;
        try { sessionStorage.setItem(cacheName, to64(valid.raw)); } catch {}
        accepted = true;
        dialog.close();
        window.dispatchEvent(new Event('portfolio:unlocked'));
      } catch (failure) {
        if (!dialog.open) return;
        const wrong = failure.name === 'OperationError';
        error.textContent = wrong ? '密码不正确，请重新输入。' : '此浏览器暂时无法验证密码，请用最新版浏览器打开。';
        field.setAttribute('aria-invalid', 'true');
        field.focus();
        field.select();
      } finally { submit.disabled = false; }
    });
    document.body.append(dialog);
    dialog.showModal();
    field.focus({preventScroll:true});
    return result;
  }

  async function unpack(payload, context) {
    const bytes = await decrypt(key, payload, context);
    if (!payload.gzip) return decoder.decode(bytes);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).text();
  }
  async function hydrate() {
    if (!key) return;
    await Promise.all(pendingData.map(entry => {
      if (!entry.task) entry.task = unpack(entry.payload, entry.context).then(value => entry.assign(JSON.parse(value)));
      return entry.task;
    }));
  }
  function registerData(payload, context, assign) {
    pendingData.push({payload, context, assign});
  }
  const coverUrls = new Map();
  function loadCover(id, url) {
    if (locked(id)) return Promise.reject(new Error('Locked project'));
    if (!coverUrls.has(id)) {
      const task = fetch(new URL(url, base)).then(async response => {
        if (!response.ok) throw new Error('Cover unavailable');
        const bytes = await decrypt(key, await response.json(), 'portfolio:cover:' + id);
        return URL.createObjectURL(new Blob([bytes], {type:'image/webp'}));
      }).catch(error => { coverUrls.delete(id); throw error; });
      coverUrls.set(id, task);
    }
    return coverUrls.get(id);
  }
  window.portfolioAccess = {loadCover, locked, isUnlocked: () => Boolean(key), ready, ask, hydrate, registerData};

  async function openStandalone() {
    const source = document.getElementById('folio-encrypted-page');
    if (!source) return;
    const back = new URL(source.dataset.back, location.href);
    if (!await ask()) { location.replace(back.href); return; }
    try {
      const html = await unpack(JSON.parse(source.textContent), 'portfolio:page:' + source.dataset.project);
      document.open();
      document.write(html);
      document.close();
    } catch {
      document.querySelector('.folio-access-fallback').textContent = '项目暂时未能打开，请刷新重试。';
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openStandalone, {once:true});
  } else openStandalone();

  document.addEventListener('click', async event => {
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target === '_blank') return;
    const target = new URL(link.href, location.href);
    if (target.origin !== base.origin || !target.pathname.startsWith(base.pathname)) return;
    const path = target.pathname.slice(base.pathname.length);
    const id = path.match(/^cases\/([^/]+)\/(?:index\.html)?$/)?.[1] ||
      ((path === '' || path === 'index.html') && target.hash.match(/^#project\/([^/#?]+)/)?.[1]);
    if (!id || !locked(id)) return;
    event.preventDefault();
    if (await ask()) location.assign(target.href);
  }, true);
})();
