(() => {
  // The viewer owns the notice when a screen runs inside its preview frame.
  if (window.self !== window.top || document.querySelector('[data-demo-notice]')) return;
  const bar = document.createElement('aside');
  bar.dataset.demoNotice = '';
  bar.lang = 'zh-CN';
  bar.setAttribute('aria-label', '演示说明');
  const root = bar.attachShadow({mode: 'open'});
  root.innerHTML = `<style>
    :host{display:block;position:relative;z-index:2147483646;width:100%;flex:none;grid-column:1/-1}
    aside{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:12px;padding:8px 16px;background:#f4f6f9;color:#404754;border-bottom:1px solid #dfe3ea;font:13px/1.6 "PingFang SC","Microsoft YaHei",sans-serif;text-align:left}
    button{border:0;background:transparent;color:inherit;cursor:pointer;font:20px/1 sans-serif;min-width:32px;min-height:32px;padding:0}
    @media(max-width:600px){aside{align-items:flex-start;gap:4px;padding:7px 10px;font-size:12px}}
  </style><aside><span>受时间所限，本演示根据设计稿用约半小时制作，供体验主要流程，部分样式与交互细节后续会继续完善，实际效果请以线上产品为准。</span><button type="button" aria-label="关闭演示说明">×</button></aside>`;
  root.querySelector('button').addEventListener('click', () => bar.remove());
  document.documentElement.insertBefore(bar, document.body);
})();
