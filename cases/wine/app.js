'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const asset = key => window.caseAssets?.[key] || 'assets/' + key + (['baijiu','berry'].includes(key) ? '.svg' : '.webp');
const icons = {
  back:'m11 5-7 6 7 6M5 11h9a6 6 0 0 1 6 6',prev:'m14.5 5.5-6.5 6.5 6.5 6.5',next:'m9.5 5.5 6.5 6.5-6.5 6.5',
  right:'M4 12h15m-6-6 6 6-6 6',up:'M12 20V4m-6 6 6-6 6 6',external:'M6 18 18 6m-9 0h9v9',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',close:'m6 6 12 12M18 6 6 18',
  pause:'M9 5v14m6-14v14',play:'m8 4.5 11 7.5-11 7.5Z',
  zoom:'M16 16l4.5 4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM7.5 10.5h6m-3-3v6',
  fit:'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5',
  spin:'M19.5 8.5A8 8 0 1 0 20 14m-.4-10v4.8h-4.8'
};
function icon(name) {
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  for (const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',class:'icon'})) svg.setAttribute(k,v);
  path.setAttribute('d',icons[name]);svg.append(path);return svg;
}
$$('[data-icon]').forEach(el=>{const svg=icon(el.dataset.icon);el.classList.forEach(c=>svg.classList.add(c));el.replaceWith(svg)});
function playButton(button,on,label) {
  button.replaceChildren(icon(on?'pause':'play'));
  button.setAttribute('aria-label',(on?'暂停':'播放')+label);
  button.title=button.getAttribute('aria-label');
}
const galleryItems=[
  ['baijiu','名酒折扣'],['berry','红果映雪 · 到店礼'],['catalog','商品列表'],['scroll','列表吸顶'],
  ['detail','商品详情'],['detail-sale','促销详情'],['draw','抽奖转盘'],['rules','活动规则'],
  ['prize','飞天茅台'],['sample','体验酒'],['gift','到店礼'],['discount','五折券'],
  ['coupon','金额优惠券'],['again','再来一次'],['miss','谢谢参与'],['empty','暂无抽奖次数']
];
const titles=new Map([...galleryItems,['coupon-five','5 元优惠券']]);
const header=$('.detail-scroll-header');
const updateHeader=()=>{header.hidden=window.scrollY<56};
updateHeader();addEventListener('scroll',updateHeader,{passive:true});addEventListener('pageshow',updateHeader);
if (/\/cases\/wine\/(?:index\.html)?$/.test(location.pathname)) $('.detail-shell-back').href='../../#projects';

const dialog=$('#viewer'),stage=$('#viewer-stage');
const readers=[];
let viewKeys=[],viewIndex=0,previousFocus;
function zoom(on) {
  stage.classList.toggle('zoomed',on);stage.scrollTo(0,0);
  $('#zoom').setAttribute('aria-label',on?'适应屏幕':'查看原尺寸');$('#zoom').replaceChildren(icon(on?'fit':'zoom'));
}
function paintViewer() {
  const key=viewKeys[viewIndex];
  $('#viewer-img').src=asset(key);$('#viewer-img').alt=titles.get(key);$('#viewer-title').textContent=titles.get(key);
  $('#viewer-index').textContent=(viewIndex+1)+' / '+viewKeys.length;zoom(false);
}
function showViewer(key,keys) {
  viewKeys=keys;viewIndex=keys.indexOf(key);if(viewIndex<0)return;
  previousFocus=document.activeElement;paintViewer();dialog.showModal();document.body.style.overflow='hidden';$('#close').focus();
  readers.forEach(fn=>fn());
}
function stepViewer(delta){viewIndex=(viewIndex+delta+viewKeys.length)%viewKeys.length;paintViewer()}
$('#close').onclick=()=>dialog.close();
$('#zoom').onclick=$('#viewer-img').onclick=()=>zoom(!stage.classList.contains('zoomed'));
$('#view-prev').onclick=()=>stepViewer(-1);$('#view-next').onclick=()=>stepViewer(1);
dialog.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepViewer(e.key==='ArrowLeft'?-1:1)}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus({preventScroll:true});readers.forEach(fn=>fn())});
function swipe(el,advance,enabled=()=>true) {
  let start=null;
  el.addEventListener('touchstart',e=>{start=e.touches.length===1&&enabled()?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
  el.addEventListener('touchend',e=>{if(!start||!enabled())return;const t=e.changedTouches[0],x=t.clientX-start[0],y=t.clientY-start[1];start=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)advance(x<0?1:-1)},{passive:true});
  el.addEventListener('touchcancel',()=>{start=null},{passive:true});
}
swipe(stage,stepViewer,()=>!stage.classList.contains('zoomed'));

const heroViews=[['catalog','商品陈列'],['baijiu','名酒折扣'],['berry','到店好礼']];
let heroIndex=0;
function changeHero(delta) {
  heroIndex=(heroIndex+delta+heroViews.length)%heroViews.length;
  const [key,title]=heroViews[heroIndex];$('#hero-screen').src=asset(key);$('#hero-screen').alt=title;
  $('#hero-screen-btn').setAttribute('aria-label','放大'+title+'界面');$('#hero-caption').textContent=title;
}
$('#hero-prev').onclick=()=>changeHero(-1);$('#hero-next').onclick=()=>changeHero(1);
$('#hero-screen-btn').onclick=$('#hero-zoom').onclick=()=>showViewer(heroViews[heroIndex][0],heroViews.map(s=>s[0]));
swipe($('.hero-visual'),changeHero);

function slideshow(area,control,kind,delay,next) {
  let visible=false,playing=!reduced.matches,held=false,timer;
  function sync() {
    clearTimeout(timer);playButton(control,playing,kind);
    if(playing&&visible&&!held&&!document.hidden&&!dialog.open)timer=setTimeout(()=>{next();sync()},delay);
  }
  control.onclick=()=>{playing=!playing;sync()};
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.14}).observe(area);
  reduced.addEventListener('change',()=>{playing=!reduced.matches;sync()});readers.push(sync);sync();
  return {restart:sync,hold(on){held=on;sync()}};
}
document.addEventListener('visibilitychange',()=>readers.forEach(fn=>fn()));
const posters=[
  ['baijiu','名酒折扣','深红绸面衬出白瓷瓶。折扣主题居上，选购入口落在瓶身下方。'],
  ['berry','红果映雪','暖色侧光透过山楂酒，映出酒液的颜色。切开的红果提示口味，标题点明到店礼。']
];
let posterIndex=0;
function setPoster(i) {
  posterIndex=i;const [key,title,desc]=posters[i];
  $('#campaign-board').classList.toggle('light',i===1);$('#campaign-name').textContent=title;$('#campaign-desc').textContent=desc;
  $('#poster-img').src=asset(key);$('#poster-img').alt=title;
  $$('[data-poster]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
}
const posterCycle=slideshow($('#campaign-board'),$('#poster-play'),'海报轮播',6500,()=>setPoster(1-posterIndex));
$$('[data-poster]').forEach(b=>b.onclick=()=>{setPoster(+b.dataset.poster);posterCycle.restart()});
swipe($('.campaign-visual'),()=>{setPoster(1-posterIndex);posterCycle.restart()});
$('#poster-device').onclick=()=>showViewer(posters[posterIndex][0],['baijiu','berry']);
const shops=[
  ['catalog','商品列表','并排比较酒品','三列卡片把酒瓶、现价和活动标签放在固定位置，便于横向比较。'],
  ['scroll','列表吸顶','活动入口保持可见','向上浏览下一排酒品时，购酒抽奖提示固定在列表顶部。'],
  ['detail','基础详情','给长品名留出两行','先看瓶身，再读品名和价格。长名称可以换行，购买按钮固定在弹层底部。'],
  ['detail-sale','促销详情','买前核对规格与折扣','酒精度、容量和香型单独成组，现价与原价、折扣并排展示。']
];
let shopIndex=0;
function setShop(i) {
  shopIndex=i;const [key,label,title,desc]=shops[i];
  $('#shop-image').src=asset(key);$('#shop-image').alt=label;$('#shop-focus').src=asset('focus-'+key);$('#shop-focus').alt=label+'细节';
  $('#shop-title').textContent=title;$('#shop-detail').textContent=desc;
  $$('.shop-opt').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
}
const shopCycle=slideshow($('#shopping'),$('#shop-play'),'选购轮播',5200,()=>setShop((shopIndex+1)%shops.length));
shops.forEach((s,i)=>{const b=document.createElement('button');b.className='shop-opt';b.append(s[1],icon('next'));b.onclick=()=>{setShop(i);shopCycle.restart()};$('#shop-options').append(b)});
setShop(0);$('#shop-open').onclick=()=>showViewer(shops[shopIndex][0],shops.map(x=>x[0]));
const rewards=[
  ['gift','到店礼','到店礼怎么领取','奖品和二维码放在一起，提示顾客保存截图后到店领取。'],
  ['prize','实物奖','确认奖品，再领取','酒瓶图片与容量一起展示，顾客核对奖品后点击「立即领取」。'],
  ['discount','折扣券','先看用券条件','券面写明指定商品可用、仅限立即使用，主按钮衔接下一次选购。'],
  ['coupon','金额券','金额与使用范围同屏','优惠额度放大展示，适用条件紧随其下。'],
  ['again','再来一次','继续下一轮','主按钮切换为「立即抽奖」，从结果弹层直接继续。'],
  ['miss','未中奖','结束本次抽奖','说明本次未中奖，顾客点击「知道了」即可退出。'],
  ['empty','次数用尽','说明无法继续的原因','没有可用次数时，屏幕提示「暂无抽奖次数」。']
];
let rewardIndex=0,resultKey='gift',spinning=false;
function setReward(i,variant) {
  rewardIndex=i;const [key,label,title,desc]=rewards[i];resultKey=variant||key;
  $('#reward-img').src=asset(resultKey);$('#reward-img').alt=titles.get(resultKey);$('#reward-title').textContent=title;$('#reward-copy').textContent=desc;
  $('#reward-open').setAttribute('aria-label','放大'+titles.get(resultKey));$('#spin-status').textContent='';
  $$('#reward-tabs button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
}
const rewardCycle=slideshow($('#rewards'),$('#reward-play'),'结果轮播',6900,()=>setReward((rewardIndex+1)%rewards.length));
rewards.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s[1];b.onclick=()=>{setReward(i);rewardCycle.restart()};$('#reward-tabs').append(b)});
setReward(0);
$('#reward-open').onclick=()=>{const list=rewards.map(x=>x[0]);list[rewardIndex]=resultKey;showViewer(resultKey,list)};
$('#draw-rules').onclick=()=>showViewer('rules',['rules','draw']);

// Clockwise sector centres, measured from the fixed twelve-o'clock pointer in the artwork.
const sectors=[['miss',5],['prize',1],['coupon',3],['coupon-five',3],['discount',2],['gift',0],['sample',1],['again',4]];
let angle=0;
function spin() {
  if(spinning)return;
  spinning=true;rewardCycle.hold(true);
  const buttons=[$('#spin-wheel'),$('#spin-button'),$('#draw-demo'),$('#reward-play'),...$$('#reward-tabs button')];
  buttons.forEach(b=>b.disabled=true);$('#spin-status').textContent='转盘转动中…';
  const chosen=Math.floor(Math.random()*sectors.length),[prize,state]=sectors[chosen];
  const target=(360-(chosen*45+22.5))%360;
  const end=angle+360*4+(target-angle%360+360)%360;
  const wheel=$('#wheel'),duration=reduced.matches?100:3600;
  const animation=wheel.animate([{transform:'rotate('+angle+'deg)'},{transform:'rotate('+end+'deg)'}],{duration,easing:'cubic-bezier(.14,.67,.15,1)',fill:'forwards'});
  animation.finished.then(()=>{
    angle=end%360;wheel.style.transform='rotate('+angle+'deg)';animation.cancel();
    setReward(state,prize);$('#spin-status').textContent='本次试抽 · '+titles.get(prize);
    buttons.forEach(b=>b.disabled=false);spinning=false;rewardCycle.hold(false);
  });
}
$('#spin-wheel').onclick=$('#spin-button').onclick=$('#draw-demo').onclick=spin;

const port=$('#gallery-port'),track=$('#gallery-track'),allKeys=galleryItems.map(s=>s[0]);
function galleryGroup(copy) {
  const group=document.createElement('div');group.className='gallery-set';if(copy)group.setAttribute('aria-hidden','true');
  galleryItems.forEach(([key,name])=>{
    const card=document.createElement('button');card.className='gallery-card';card.setAttribute('aria-label','放大'+name);if(copy)card.tabIndex=-1;
    const frame=document.createElement('span');frame.className='gallery-mat';
    const img=document.createElement('img');img.loading='lazy';img.width=1080;img.height=1920;img.src=asset(key);img.alt='';frame.append(img);
    const label=document.createElement('span');label.className='gal-caption';label.textContent=name;
    card.append(frame,label);card.onclick=()=>showViewer(key,allKeys);group.append(card);
  });track.append(group);return group;
}
const originalGroup=galleryGroup(false);galleryGroup(true);
let marqueeOn=!reduced.matches,marqueeVisible=false,hover=false,touch=false,frameID=0,last=0,position=0,span=0;
function measure(){span=originalGroup.getBoundingClientRect().width;position=port.scrollLeft}
new ResizeObserver(measure).observe(originalGroup);measure();
function tick(now) {
  if(last){position=(position+Math.min(now-last,64)*.03)%span;port.scrollLeft=position}
  last=now;frameID=requestAnimationFrame(tick);
}
function syncMarquee() {
  cancelAnimationFrame(frameID);last=0;measure();playButton($('#gallery-play'),marqueeOn,'图集');
  if(marqueeOn&&span&&marqueeVisible&&!document.hidden&&!dialog.open&&!hover&&!touch&&!port.contains(document.activeElement))frameID=requestAnimationFrame(tick);
}
function nudge(dir) {
  measure();if(!span)return;
  const step=originalGroup.children[1].offsetLeft-originalGroup.children[0].offsetLeft;
  position=(port.scrollLeft+step*dir+span)%span;port.scrollLeft=position;
}
$('#gallery-prev').onclick=()=>nudge(-1);$('#gallery-next').onclick=()=>nudge(1);$('#gallery-play').onclick=()=>{marqueeOn=!marqueeOn;syncMarquee()};
port.addEventListener('scroll',()=>{if(span&&port.scrollLeft>=span){port.scrollLeft-=span;position=port.scrollLeft}},{passive:true});
port.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;syncMarquee()}});
port.addEventListener('pointerleave',()=>{hover=false;syncMarquee()});
port.addEventListener('touchstart',()=>{touch=true;syncMarquee()},{passive:true});
for(const ev of ['touchend','touchcancel'])port.addEventListener(ev,()=>{touch=false;syncMarquee()},{passive:true});
port.addEventListener('focusin',syncMarquee);port.addEventListener('focusout',()=>requestAnimationFrame(syncMarquee));
port.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();nudge(e.key==='ArrowLeft'?-1:1)}});
new IntersectionObserver(es=>{marqueeVisible=es[0].isIntersecting;syncMarquee()},{threshold:.05}).observe(port);
reduced.addEventListener('change',()=>{marqueeOn=!reduced.matches;syncMarquee()});readers.push(syncMarquee);syncMarquee();
