(() => {
  if (self !== top || document.querySelector('[data-demo-notice]')) return;
  const base = new URL('.', document.currentScript.src);
  let page = location.pathname.slice(base.pathname.length);
  if (page.endsWith('/')) page += 'index.html';
  const demoName = page.split(/[/.]/)[0].toLowerCase();
  const family = {hengzhiying:'studio', 'ai-work-interactive':'work'}[demoName] || demoName;
  const projectIcons = {
    "ai3": "demos/media/ai3-login/app-icon.png",
    "ezvend": "cases/ezvend/assets/app-icon.webp",
    "studio": "assets/case-intro/studio-imgZhiYingLogoColor1.svg",
    "grabot": "assets/tabs/grabot.svg",
    "work": "assets/tabs/work.png"
};
  const iconPath = projectIcons[family];
  if (iconPath) {
    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.href = new URL(iconPath, new URL('../',base));
    document.head.append(icon);
  }
  const webProject = family === 'work' || family === 'grabot';
  const landscape = webProject ? '10-sonoma-evening.webp' : '03-tahoe-light.webp';
  const wallpaper = new URL('wallpapers/4k/' + landscape, base);
  if (webProject) document.documentElement.dataset.webProject = family;
  const style = document.createElement('style');
  style.textContent = `
    html { --demo-wall: url("${wallpaper.href}"); background-color:#232939; background-image:linear-gradient(#0000004d,#0000004d),var(--demo-wall);background-size:cover;background-position:center;background-attachment:fixed; }
    .demo-viewer, body > .stage, body > .showroom {background-color:#232939; background-image:linear-gradient(#0000004d,#0000004d),var(--demo-wall);background-size:cover;background-position:center;background-attachment:fixed !important}
    html:has(main[data-demo]) main[data-demo] {height:calc(100dvh - 44px)}
    body[data-page] {margin-inline:clamp(4px, 2vw, 36px); background-color:white}
  `;
  const media = new URL('media/', base);
  style.textContent += `
    .work-desktop::before {background:var(--demo-wall) center / cover}
    .viewer-phone {border:0;box-shadow:none;background:transparent;padding:9px}
    .viewer-phone::before {display:none}
    .viewer-phone::after, .stage .device:has(> .phone)::after,
    .holder:has(> .phone) > .phone::after, .bezel:has(> .glass)::after, .showroom .phone::after {
      content:"";position:absolute;inset:0;width:auto;height:auto;z-index:10;
      background: url("${media.href}phone-frame.webp") center / 100% 100% no-repeat;
      box-shadow:none;pointer-events:none;border:0;
    }
    .work-desktop:not(.work-expanded) .work-window {
      position:relative;display:block;width:min(100cqw,calc(100cqh * 1.677),1520px);
      aspect-ratio:2048/1221;background:url("${media.href}laptop-frame.webp") center / contain no-repeat;
      border:0;border-radius:0;padding:0;box-shadow:none;
    }
    .work-desktop:not(.work-expanded) .work-titlebar {position:absolute;inset:4.5% 9.6% auto;height:var(--chrome-height);background:#151515}
    .work-desktop:not(.work-expanded) .work-display {position:absolute;inset:calc(4.5% + var(--chrome-height)) 9.6% 8.7%;width:auto;height:auto;aspect-ratio:auto;border-radius:0}
  `;
  style.textContent += `
    html:has(.demo-viewer),html:has(.work-desktop) {
      background-image:linear-gradient(#0000004d,#0000004d),var(--demo-wall);
    }
    html:has(.demo-viewer) :is(body,main[data-demo],.demo-viewer),
    html:has(.work-desktop) :is(body,main[data-demo],.work-desktop) {background:transparent!important}
    .demo-viewer::before,.work-desktop::before {background:none!important}
  `;
  style.textContent += `
    .stage .bezel:has(> .glass),.stage .device:has(> .phone),
    .holder:has(> .phone) > .phone,.showroom .phone,.viewer-phone {
      border:0!important;box-shadow:none!important;background:transparent!important;
    }
    .stage .bezel::before,.stage .bezel > .glass::after,
    .stage .device:has(> .phone)::before,.viewer-phone::before {content:none!important}
    .viewer-phone > .viewer-display,.stage .bezel > .glass,
    .stage .device > .phone,.showroom .phone > .viewport {
      box-shadow:none!important;border:0!important;overflow:hidden;
      border-radius:11% / 5.1%;
    }
    .viewer-phone,.stage .bezel:has(> .glass),.stage .device:has(> .phone),
    .holder:has(> .phone) > .phone,.showroom .phone {
      isolation:isolate;overflow:visible!important;
    }
    .viewer-phone::after,.stage .bezel:has(> .glass)::after,.stage .device:has(> .phone)::after,
    .holder:has(> .phone) > .phone::after,.showroom .phone::after {
      inset:var(--frame-inset,-1% -2.4%);border-radius:0;z-index:10;pointer-events:none;
    }
    .holder:has(> .phone) > .phone {display:grid;place-items:center}
    /* Fit the model's 891 × 1972 screen opening to the 375 × 812 design. */
    .stage .bezel:has(> .glass)::after {
      inset:calc(-8.24px * var(--s)) calc(-9.42px * var(--s)) calc(-9.06px * var(--s));
      z-index:10;pointer-events:none;
    }
  `;
  document.head.append(style);
  // The transparent opening runs from (39,37) through (929,2008) in the model.
  const screenSelector = '.stage .bezel > .glass,.viewer-phone > .viewer-display,.stage .device > .phone,.holder > .phone > .panel,.showroom .phone > .viewport';
  const observed = new WeakSet();
  function fitScreen(screen) {
    const frame = screen.parentElement;
    const bounds = frame.getBoundingClientRect(), display = screen.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !display.width || !display.height) return;
    const horizontal = display.width * 39 / 891;
    const inset = [
      (display.top - bounds.top - display.height * 37 / 1972) / bounds.height,
      (bounds.right - display.right - horizontal) / bounds.width,
      (bounds.bottom - display.bottom - display.height * 39 / 1972) / bounds.height,
      (display.left - bounds.left - horizontal) / bounds.width
    ];
    frame.style.setProperty('--frame-inset', inset.map(value => value * 100 + '%').join(' '));
  }
  const resize = new ResizeObserver(entries => {
    for (const {target} of entries) {
      const screen = target.matches(screenSelector) ? target : target.querySelector(screenSelector);
      if (screen) fitScreen(screen);
    }
  });
  function registerScreens() {
    for (const screen of document.querySelectorAll(screenSelector)) {
      if (observed.has(screen)) continue;
      observed.add(screen);
      const frame = screen.parentElement;
      const hardware = document.createElement('span');
      hardware.setAttribute('aria-hidden','true');
      hardware.style.cssText = 'position:absolute;display:block;inset:var(--frame-inset);background:center / 100% 100% no-repeat;pointer-events:none;z-index:2';
      hardware.style.backgroundImage = 'url("' + media.href + 'phone-frame.webp")';
      screen.style.isolation = 'isolate';
      if (getComputedStyle(screen).position === 'static') screen.style.position = 'relative';
      screen.style.zIndex = '0';
      frame.append(hardware);
      frame.setAttribute('data-hardware-frame','');
      resize.observe(screen);
      resize.observe(screen.parentElement);
      fitScreen(screen);
    }
  }
  registerScreens();
  new MutationObserver(registerScreens).observe(document.body,{childList:true,subtree:true});
  const note = document.createElement('aside');
  note.dataset.demoNotice = '';
  note.lang = 'zh-CN';
  if (['work','grabot'].includes(family)) note.setAttribute('data-wide','');
  const root = note.attachShadow({mode:'open'});

  const project = family === 'hengshenghuo' ? 'life' : family;
  const guides = {
    life:'从登录页进入首页，点选服务卡片，查看优惠券、商城和附近设备。',
    ai3:'从登录页进入，切换对话与智能体，查看生图和个人素材。',
    studio:'进入创作页，查看创作入口与作品展示。',
    ezvend:'通过底部导航切换订单、库存与设置，查看设备和商品信息。',
    charging:'切换充电场景，查看附近设备和可用端口。',
    work:'在工作台选择对话，体验输入和查看回复的流程。',
    grabot:'从产品导航查看机型、规格与报价入口。'
  };
  const channelGuides = {
    arcade:'查看游艺设备和可选服务。',car:'选中车型，打开报价面板查看询价流程。',
    energy:'在设备列表和地图之间切换，查看附近设备的位置。',
    installment:'查看分期服务页面及其选项。'
  };
  const channel = page.match(/channels\/(\w+)\.html$/)?.[1];
  root.innerHTML = `<style>
    :host{position:fixed;inset:0;pointer-events:none;z-index:2147483600;font:14px/1.6 "PingFang SC",system-ui,sans-serif;color:#302c20}
    a,article{position:absolute;pointer-events:auto;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid #ffffff80}
    a{font:500 13px/20px "PingFang SC",system-ui,sans-serif;white-space:nowrap;top:12px;left:16px;background:#ffffffe0;color:#222;text-decoration:none;border-radius:22px;padding:6px 14px;box-shadow:0 2px 10px #0002}
    article{touch-action:none;user-select:none;cursor:grab;left:clamp(12px,63vw,calc(100% - 190px));top:50%;transform:translateY(-50%);width:174px;box-sizing:border-box;padding:16px;background:#fff3bddf;border-radius:2px 2px 12px 2px;box-shadow:0 4px 14px #0002}
    :host([data-wide]) article{right:16px;left:auto}
    article:before{content:"";position:absolute;width:52px;height:13px;top:-6px;left:35%;background:#edda9fc9;transform:rotate(-4deg)}
    strong{font-size:14px}p{margin:5px 0 0;font-size:13px}
    @media(max-width:760px){article{top:9px;left:auto;right:10px;transform:none;width:min(65vw,360px);padding:6px 10px}article:before{display:none}strong,p{display:inline;font-size:12px}strong{margin-right:6px}}
  </style><a>← 返回作品</a><article tabindex="0" aria-label="演示说明，可拖动或用方向键移动"><strong>演示说明</strong><p></p></article>`;
  root.querySelector('a').href = new URL('../cases/' + project + '/',base).href;
  root.querySelector('p').textContent = channelGuides[channel] || guides[project];
  const card = root.querySelector('article');
  let drag;
  let moved = false;
  function position(x,y) {
    const left = Math.max(4, Math.min(x, innerWidth - card.offsetWidth - 4));
    const top = Math.max(8, Math.min(y, innerHeight - card.offsetHeight - 4));
    Object.assign(card.style,{left:left+'px',top:top+'px',right:'auto',transform:'none'});
    moved = true;
  }
  card.addEventListener('pointerdown',event => {
    if (!event.isPrimary || event.button !== 0) return;
    const box = card.getBoundingClientRect();
    drag = {id:event.pointerId,x:event.clientX-box.left,y:event.clientY-box.top};
    card.setPointerCapture(event.pointerId);
    card.style.cursor = 'grabbing';
  });
  card.addEventListener('pointermove',event => {
    if (drag?.id === event.pointerId) position(event.clientX-drag.x,event.clientY-drag.y);
  });
  card.addEventListener('lostpointercapture',() => {drag=null;card.style.cursor='grab'});
  card.addEventListener('keydown',event => {
    const delta = {ArrowUp:[0,-12],ArrowDown:[0,12],ArrowLeft:[-12,0],ArrowRight:[12,0]}[event.key];
    if (!delta) return;
    event.preventDefault();
    const box=card.getBoundingClientRect();
    position(box.left+delta[0],box.top+delta[1]);
  });
  window.addEventListener('resize',() => {
    if (moved) {const box=card.getBoundingClientRect();position(box.left,box.top)}
  });
  const layout = document.createElement('style');
  layout.textContent = `
    html::before{content:"";position:fixed;inset:0;pointer-events:none;background:rgba(230,242,255,.065);-webkit-backdrop-filter:blur(4px) saturate(.95);backdrop-filter:blur(4px) saturate(.95);z-index:0}
    html body{z-index:1}
    html{--note-side:204px;--note-top:54px}
    html body{box-sizing:border-box;position:fixed!important;inset:var(--note-top) var(--note-side) 0 0!important;margin:0!important;width:auto!important;height:auto!important;min-height:0!important;max-width:none!important;overflow:auto;transform:translateZ(0)}
    html body > :is(.stage,.showroom,main[data-demo],.work-desktop){width:100%!important;max-width:100%;height:calc(100dvh - var(--note-top))!important;min-height:0!important;box-sizing:border-box}
    [data-hardware-frame][data-hardware-frame][data-hardware-frame]::after{content:none!important;display:none!important}
    html body:has(> .stage),html body:has(> .showroom),html body:has(.work-desktop),html body:has(.demo-viewer),
    html body > .stage,html body > .showroom,html body .work-desktop,html body .demo-viewer{background:transparent!important}
    html body > .stage > .stageScene,html body > .stage::before,html body > .stage::after{display:none!important}
    html[data-web-project="work"] .work-desktop:not(.work-expanded) .work-window{
      display:grid;grid-template-rows:36px minmax(0,1fr);width:min(97cqw,calc(92cqh * 1.6),1520px);
      aspect-ratio:16/10;background:#fff;border:1px solid #ffffffb3;border-radius:12px;
      overflow:hidden;box-shadow:0 18px 64px #15233155;
    }
    html[data-web-project="work"] .work-desktop:not(.work-expanded) .work-titlebar,
    html[data-web-project="work"] .work-desktop:not(.work-expanded) .work-display{position:relative;inset:auto;height:auto;width:100%}
    html[data-web-project="work"] .work-titlebar{background:#263240}
    html[data-web-project="grabot"] body{inset:88px var(--note-side) 18px 16px!important;border-radius:0 0 12px 12px;box-shadow:0 18px 64px #15233155}
    html[data-web-project="grabot"]::after{content:"";position:fixed;top:56px;left:16px;right:var(--note-side);height:32px;border-radius:12px 12px 0 0;
      background:radial-gradient(circle at 16px 50%,#f68c83 4px,transparent 5px),radial-gradient(circle at 31px 50%,#f6cd79 4px,transparent 5px),radial-gradient(circle at 46px 50%,#8dceb0 4px,transparent 5px),#263240;pointer-events:none}
    @media(max-width:760px){html[data-web-project="grabot"] body{inset:106px 6px 6px!important}html[data-web-project="grabot"]::after{top:74px;left:6px;right:6px}}
    .viewer-return{visibility:hidden}

    @media(max-width:760px){html{--note-side:0px;--note-top:74px}}
  `;
  document.head.append(layout);
  document.documentElement.insertBefore(note, document.body);
  window.dispatchEvent(new Event('resize'));
})();
