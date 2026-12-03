(() => {
  const screens = [
    ['home',215,693], ['points',615,353], ['memory',1015,681], ['invite',1415,353]
  ];
  const iconRoot = '../../demos/media/';
  const rows = ['邀请好友','账号信息','记忆','青少年模式','隐私政策','个人信息收集清单','第三方信息共享清单','版本更新'];
  const jump = {'邀请好友':'invite','记忆':'memory','我的积分':'points'};
  const button = (label,action,cls='') => action==='demo' ? '<button disabled>'+label+'</button>' : '<button class="'+cls+'" data-action="'+action+'">'+label+'</button>';
  const head = title => '<header>'+button('‹','back','back')+'<b>'+title+'</b></header>';
  function home() {
    const links=['个人资料','我的订单','会议签到'].map((label,i)=>button('<img alt="" src="'+iconRoot+'ai3-profile/'+['profile-info','profile-orders','profile-checkin'][i]+'@3x.png">'+label,'demo')).join('');
    return '<section class="home"><div class="user"><img src="'+iconRoot+'ai3-account/profile-avatar@3x.webp" alt="">吧啦吧啦吧啦吧啦吧啦吧啦…</div>'+button('<b>◇ 普通会员　 ◉ 123456 ›</b><small>成为易享会员，可享更多权益</small>','points','member')+'<div class="shortcuts">'+links+'</div><div class="settings">'+rows.map(label=>button(label+'<span>'+(label==='记忆'?'已关闭　':'')+'›</span>',jump[label]||'demo')).join('')+'</div><footer>对话　　 智能体　　 AI硬件　　 <b>我的</b></footer></section>';
  }
  function points(s) {
    const tabs=['积分明细','积分消耗'].map((t,i)=>button(t,'tab'+i,s.tab===i?'active':'')).join('');
    const offers=['9.9','9.9','9.9','508'];
    return head('我的积分')+'<div class="tabs">'+tabs+'</div><div class="point-card"><strong>◉ 333,333</strong><div>会员积分　　 增购积分　　 活动积分</div><b>11,111　　　 11,111　　　 11,111</b></div>'+(s.tab?'<div class="history-empty">暂无积分消耗记录</div>':'<div class="offers"><b>增购积分</b><small>请选择积分增购额度</small><div class="offer-grid">'+offers.map((n,i)=>button('<strong>¥'+n+'</strong><small>5000 积分</small>','offer'+i,s.offer===i?'selected':'')).join('')+'</div><b>使用规则</b><small>增购积分购买后立即到账，使用有效期为365天。</small><label><input type="checkbox" '+(s.agreed?'checked':'')+'>我已阅读并同意《恒智易付费协议》</label>'+button('立即购买 ¥'+offers[s.offer],'buy','primary')+'</div>');
  }
  function memory(s) {
    return head('记忆')+button('清空记忆','clear','clear')+'<div class="memory-summary">'+button('◎　记忆 <i class="switch '+(s.enabled?'on':'')+'"></i>','switch')+'<small>开启后，恒智易会保存你要求记住的信息，并在对话中使用。</small></div><div class="memories">'+(s.items.length?s.items.map(n=>'<div><b>用户喜欢徒步</b><small>2026/08/12</small>'+button('×','remove'+n,'remove')+'</div>').join(''):'<p>暂无记忆</p>')+'</div>';
  }
  function invite(){
    return head('邀好友体验，赢大奖！')+'<div class="invite-art"></div><b class="invite-title">邀好友用恒智易，赚算力积分</b><div class="invite-card"><div>我的邀请码　 <b>Q3W4ER58</b>'+button('复制邀请码','code')+'</div><p>我的专属邀约链接</p><small>朋友，来试试恒智易这个“更懂你”的智能体！<br>一起体验 AI 创作。</small>'+button('复制链接','link','primary')+'</div><div class="invite-log">邀请记录 <span>直接邀约：0人</span></div>';
  }
  function render(phone,s) {
    phone.innerHTML='<div class="os"><b>9:41</b><span>▴ ▰ ▪</span></div><div class="app-content">'+({home,points,memory,invite}[s.page])(s)+'</div><i class="home-line"></i><output aria-live="polite"></output>';
  }
  function mount(host,key,x,y,delay) {
    const phone=document.createElement('article');
    phone.className='account-phone';phone.style.cssText='left:'+x+'px;top:'+y+'px;--delay:'+delay+'ms';phone.setAttribute('aria-label',({home:'我的',points:'我的积分',memory:'记忆',invite:'邀请好友'})[key]);host.append(phone);
    const s={page:key,trail:[],enabled:false,items:[1,2,3,4,5,6,7],tab:0,offer:0,agreed:false};render(phone,s);
    let timer;
    function toast(msg){const out=phone.querySelector('output');out.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>out.textContent='',1800)}
    phone.onchange=e=>{if(e.target.type==='checkbox')s.agreed=e.target.checked};
    phone.onclick=async e=>{
      const a=e.target.closest('[data-action]')?.dataset.action;if(!a)return;
      
      if(a==='buy'){toast(s.agreed?'演示完成':'请先阅读并勾选协议');return}
      if(a==='code'||a==='link'){try{await navigator.clipboard.writeText(a==='code'?'Q3W4ER58':new URL('../../demos/ai3.html',location.href).href);toast('已复制')}catch{toast('请手动复制')}return}
      if(['points','memory','invite'].includes(a)){s.trail.push(s.page);s.page=a}
      if(a==='back')s.page=s.trail.pop()||'home';
      if(a.startsWith('tab'))s.tab=Number(a.slice(3));
      if(a.startsWith('offer'))s.offer=Number(a.slice(5));
      if(a==='switch')s.enabled=!s.enabled;
      if(a==='clear')s.items=[];
      if(a.startsWith('remove'))s.items=s.items.filter(n=>n!==Number(a.slice(6)));
      render(phone,s);
    };
  }
  window.mountAccountScreens=host=>screens.forEach(([key,x,y],i)=>mount(host,key,x,y,i*95));
  document.querySelectorAll('.accounts').forEach(window.mountAccountScreens);
})();
