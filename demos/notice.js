(() => {
  if (self !== top || document.querySelector('[data-demo-notice]')) return;
  const base = new URL('.', document.currentScript.src);
  const themes = {
    "AI-Work-Interactive.html": "01-san-francisco-dark.webp",
    "Hengzhiying/index.html": "02-san-francisco-light.webp",
    "ai3.html": "03-tahoe-light.webp",
    "ai3.screen.html": "04-tahoe-dark.webp",
    "charging/index.html": "05-sequoia-blue-orange.webp",
    "ezvend.html": "06-sequoia-blue.webp",
    "ezvend.screen.html": "07-sonoma-dark.webp",
    "ezvend/index.html": "08-sonoma-light.webp",
    "grabot/about.html": "09-sonoma-horizon.webp",
    "grabot/contact.html": "10-sonoma-evening.webp",
    "grabot/g420.html": "11-sonoma-from-above.webp",
    "grabot/g610.html": "12-sonoma-clouds.webp",
    "grabot/index.html": "13-sonoma-river.webp",
    "grabot/privacy.html": "14-ipad-17-dark.webp",
    "grabot/product.html": "15-ipad-17-light.webp",
    "grabot/shipping.html": "16-ventura-dark.webp",
    "grabot/terms.html": "17-ventura-semi-dark.webp",
    "hengshenghuo/channels/arcade.html": "18-ventura.webp",
    "hengshenghuo/channels/car.html": "01-san-francisco-dark.webp",
    "hengshenghuo/channels/energy.html": "02-san-francisco-light.webp",
    "hengshenghuo/channels/installment.html": "03-tahoe-light.webp",
    "hengshenghuo/index.html": "04-tahoe-dark.webp",
    "life/index.html": "05-sequoia-blue-orange.webp",
    "life/screen.html": "06-sequoia-blue.webp",
    "studio.html": "07-sonoma-dark.webp",
    "studio.screen.html": "08-sonoma-light.webp",
    "work.html": "09-sonoma-horizon.webp",
    "work.screen.html": "10-sonoma-evening.webp",
    "work/AI-Work-Interactive.html": "11-sonoma-from-above.webp",
    "work/index.html": "12-sonoma-clouds.webp"
};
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
  const wallpaper = new URL('wallpapers/4k/' + (themes[page] || themes['ai3.html']), base);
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
  const screenSelector = '.viewer-phone > .viewer-display,.stage .device > .phone,.holder > .phone > .panel,.showroom .phone > .viewport';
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
      screen.style.isolation = 'isolate';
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
  const root = note.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    :host{position:relative;display:block;height:44px;z-index:2147483600;font:13px/1.55 "PingFang SC",system-ui,sans-serif}
    details{position:absolute;top:6px;left:clamp(10px,2vw,32px);color:#222838}
    summary{display:flex;width:max-content;align-items:center;gap:7px;padding:6px 12px;border-radius:18px;background:#fffffff0;box-shadow:0 2px 8px #16182624;cursor:pointer;list-style:none;font-weight:550}
    summary::-webkit-details-marker{display:none} summary::after{content:'⌄'} details[open] summary::after{transform:rotate(180deg)}
    p{width:min(248px,calc(100vw - 60px));margin:6px 0;padding:14px 16px;background:#fff;border-radius:14px;box-shadow:0 6px 24px #1113;line-height:1.75}
  </style><details><summary>演示说明</summary><p>这份交互演示根据设计稿制作，耗时约半小时，供体验主要流程。部分视觉与交互细节会继续完善，实际体验请以线上产品为准。</p></details>`;
  const details = root.querySelector('details');
  document.addEventListener('pointerdown', event => { if (!event.composedPath().includes(note)) details.open = false; });
  root.addEventListener('keydown', event => { if (event.key === 'Escape') { details.open = false; root.querySelector('summary').focus(); } });
  document.documentElement.insertBefore(note, document.body);
})();
