(() => {
'use strict';
const app=document.querySelector('#app'), viewport=document.querySelector('#viewport');
const heights={login:812,'home-bike':812,'home-car':812,'sockets-clean':812,'guns-clean':812,plugged:941,unplugged:941,'pay-bike':886,'pay-bike-member':886,'pay-success':812,'car-active':1140,'car-done':1264,'bike-active':1239,'bike-done':1140,'orders-empty':817,profile:812,wallet:812,devices:812,'map-selected':812};
const storeKey='jinlaidian-demo-orders-v1';
let orders=[];try{const list=JSON.parse(localStorage.getItem(storeKey)||'[]');if(Array.isArray(list))orders=list}catch{}
let screen='login', consent=false, signedIn=false, vehicle='bike', port=1, connected=false, prepaid=11, method='微信支付',member=false,duration='充满自停',order=null,filter='全部',returnTo='orders',modal=null,opener=null,sections=[],flow=null,timer;
const names={login:'授权登录',home:'选择充电站',equip:'选择设备',pay:'确认充电',success:'下单成功',order:'我的充电订单',orders:'订单管理',wallet:'我的钱包',profile:'个人中心',devices:'查找电站',map:'附近电站'};
const tips={login:'阅读协议，使用本机演示身份登录。',home:'切换电瓶车或汽车，选择附近的站点。',equip:'对照现场编号，选择空闲插座或充电枪。',pay:'核对设备、费率和支付方式，再开启充电。',success:'进入订单查看充电进度，或先返回首页。',order:'查看充电进度，结束后核对实付与退款。',orders:'选择一笔订单即可查看设备与费用明细。',wallet:'查看演示支付与退款的记录。',profile:'在这里查看订单、钱包或退出登录。',devices:'选择附近站点或打开地图。',map:'在地图上确认站点，再选择设备。'};
function el(tag,cls='',txt=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function btn(title,act,cls=''){const e=el('button',cls,title);e.type='button';e.onclick=act;return e}
function pos(e,x,y,w,h){Object.assign(e.style,{position:'absolute',left:x+'px',top:y+'px',width:w+'px',height:h+'px'});return e}
function resize(){let s=viewport.clientWidth/375;app.style.height=viewport.clientHeight/s+'px';app.style.transform='scale('+s+')'}new ResizeObserver(resize).observe(viewport);resize();
function cut(key,y,h){const e=el('div','cut');e.style.height=h+'px';e.style.backgroundImage='url("assets/'+key+'.webp")';e.style.backgroundPosition='0 -'+y+'px';return e}
function frame(key,top=88,bottom=34){const H=heights[key],parts=[[0,top],[top,H-bottom-top],[H-bottom,bottom]];sections=parts.map(([y,h])=>({y,h,e:cut(key,y,h)}));flow=el('div','screen-flow');flow.append(sections[1].e);app.append(sections[0].e,flow,sections[2].e)}
function add(e,x,y,w,h){const p=sections.find(p=>p.y<=y&&y<p.y+p.h);if(p)p.e.append(pos(e,x,y-p.y,w,h));return e}
function hit(label,x,y,w,h,act){const e=btn('',act,'hit');e.setAttribute('aria-label',label);return add(e,x,y,w,h)}
function ctl(label,x,y,w,h,act,cls){return add(btn(label,act,'native '+cls),x,y,w,h)}
function ink(txt,x,y,w,h,bg='#fff',style={}){const e=el('span','paint',txt);Object.assign(e.style,{background:bg,fontSize:'14px'},style);return add(e,x,y,w,h)}
const money=n=>Number(n).toFixed(2), portName=(v,p)=>p+(v==='car'?'号枪':'号插座'), typeName=v=>v==='car'?'汽车':'电瓶车';
function save(){try{localStorage.setItem(storeKey,JSON.stringify(orders))}catch{}}
function toast(msg){app.querySelector('.toast')?.remove();clearTimeout(timer);const e=el('div','toast',msg);e.setAttribute('role','status');app.append(e);timer=setTimeout(()=>e.remove(),2200)}
function close(){if(modal){modal.remove();modal=null;opener?.isConnected&&opener.focus({preventScroll:true});opener=null}}
function layer(title){close();opener=document.activeElement;modal=el('div','sheet-layer');modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label',title);modal.onclick=e=>{if(e.target===modal)close()};modal.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const b=[...modal.querySelectorAll('input,button')];if(!b.length)return;if(e.shiftKey&&document.activeElement===b[0]){e.preventDefault();b.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===b.at(-1)){e.preventDefault();b[0].focus()}}};app.append(modal);return modal}
function sheet(title,copy,actions){const m=layer(title),box=el('div','sheet');box.append(el('h2','',title),el('p','',copy));actions.forEach(([t,act],i)=>box.append(btn(t,act,i===actions.length-1?'primary':'')));m.append(box);box.querySelector('button').focus({preventScroll:true})}
function go(to,keep=false){const scroll=keep?flow?.scrollTop||0:0;close();screen=signedIn?to:'login';app.replaceChildren();pages[screen]();document.querySelector('#step-name').textContent=names[screen];document.querySelector('#step-copy').textContent=tips[screen];document.querySelector('#announce').textContent=names[screen];if(flow)flow.scrollTop=scroll}
function refresh(){go(screen,true)}
function logout(){consent=false;signedIn=false;vehicle='bike';go('login')}
function menu(){hit('小程序菜单',277,44,98,44,()=>sheet('劲来电演示','授权、插枪与支付均在本机模拟。订单保存在当前浏览器。',[['继续体验',close],['返回登录',logout]]))}
function back(act){hit('返回',0,44,46,44,act)}
function nav(){['首页','订单','扫码充电','钱包','我的'].forEach((n,i)=>hit(n,i*75,710,75,72,()=>i===2?scan():go(['home','orders','','wallet','profile'][i])))}
function scan(){sheet('模拟扫码','选择一种现场设备，打开对应的站点详情。',[['取消',close],['电瓶车插座',()=>equip('bike')],['汽车充电枪',()=>equip('car')]])}
function equip(v){vehicle=v;go('equip')}
function select(p,plug){port=p;connected=plug;member=false;duration='充满自停';prepaid=11;method='微信支付';go('pay')}
function showOrder(o,from){order=o;returnTo=from;go('order')}
function login(){frame('login');menu();hit('授权登录',15,607,345,51,()=>{if(!consent)return toast('请先阅读并勾选协议');sheet('授权登录','使用本机演示身份登录，无需填写手机号或微信账号。',[['取消',close],['确认授权',()=>{signedIn=true;go('home')}]])});const r=el('div','native consent'),l=el('label'),c=el('input');c.type='checkbox';c.checked=consent;c.setAttribute('aria-label','同意登录协议');c.onchange=()=>{consent=c.checked};l.append(c,document.createTextNode('我已阅读并同意'));r.append(l);['用户隐私协议','劲来电用户服务协议','用户隐私授权协议'].forEach(t=>r.append(btn('《'+t+'》',()=>sheet(t,'演示使用本机模拟身份。此入口用于体验登录流程，无需提交个人资料。',[['返回登录',close]]))));add(r,12,668,351,55)}
function home(){const bike=vehicle==='bike';frame('home-'+vehicle,88,103);menu();nav();const active=orders.find(o=>!o.ended&&o.v===vehicle);
 if(bike){const b=btn('',()=>active?showOrder(active,'home'):equip(vehicle),'native banner-note');const label=el('span');label.append(el('b','',active?'您有正在充电中的订单':'附近可用的充电设备'),el('br'),el('small','',active?portName(active.v,active.port)+' · 充电中':'按插座编号查找空位'));b.append(label,el('em','',active?'查看':'找设备'));add(b,12,226,351,78)}
 const ty=bike?314:226,sy=bike?371:282;hit('电瓶车',4,ty,74,43,()=>{vehicle='bike';go('home')});hit('汽车',79,ty,73,43,()=>{vehicle='car';go('home')});hit('查找电站',10,44,240,40,()=>go('devices'));hit('地图',296,ty,67,43,()=>go('map'));
 for(let i=0;i<(bike?3:2);i++){hit('选择充电站 '+(i+1),12,sy+i*117,350,100,()=>equip(vehicle));hit('查看站点地图 '+(i+1),277,sy+i*117+58,81,39,()=>go('map'))}}
function equipment(){const bike=vehicle==='bike';frame(bike?'sockets-clean':'guns-clean');menu();back(()=>go('home'));
 if(bike){for(let i=0;i<10;i++){const n=i+1,x=24+i%5*67,y=259+Math.floor(i/5)*74;const busy=i===1||orders.some(o=>!o.ended&&o.v==='bike'&&o.port===n),bad=i===2;const bg=bad?'#f7f7f7':busy?'#fff8f1':'#f4fbf7';ink(String(n),x+3,y+4,51,30,bg,{fontWeight:700,fontSize:'18px',color:bad?'#aaa':busy?'#bd670d':'#318249'});if(busy&&i!==1)ink('充电中',x+2,y+34,52,27,bg,{color:'#ad600d',fontSize:'12px'});hit(n+'号插座 '+(bad?'故障':busy?'充电中':'空闲'),x,y,57,64,()=>bad||busy?toast(bad?'该插座故障，请选择其他空位':'该插座正在充电'):select(n,true))}}
 else [1,2].forEach((n,i)=>hit('选择'+n+'号枪 '+(i?'未插枪':'已插枪'),24,385+i*89,328,77,()=>{const existing=orders.find(o=>!o.ended&&o.v==='car'&&o.port===n);if(existing)showOrder(existing,'equip');else select(n,n===1)}));hit('联系客服',307,667,62,70,()=>sheet('联系客服','演示设备异常时，可返回列表选择其他空闲接口。',[['知道了',close]]))}
function rates(){if(vehicle==='bike'){sheet('充电收费标准','按用电量计费。演示电费 0.5501 元/度，服务费 0.8888 元/度，合计 1.4389 元/度。',[['确定',close]]);return}
 const p=layer('充电收费标准'),b=el('div','rate-sheet');p.append(b);
 const rows=[['00:00–07:00','0.50','0.30','0.80'],['07:00–11:00','1.20','0.40','1.60'],['11:00–18:00','2.00','0.8888','2.8888'],['18:00–24:00','0.90','0.40','1.30']];
 rows.forEach((r,i)=>{const strip=el('div','rate-row');strip.style.top=(91+i*46)+'px';if(i===2)strip.classList.add('current');r.forEach(v=>strip.append(el('span','',v)));b.append(strip)});const done=btn('',close,'hit');done.setAttribute('aria-label','确定');b.append(pos(done,12,312,351,50));done.focus({preventScroll:true})}
function confirm(){const car=vehicle==='car';frame(car?(connected?'plugged':'unplugged'):(member?'pay-bike-member':'pay-bike'),88,108);back(()=>go('equip'));menu();
 if(car){ink('华腾世纪3号机 - '+port+'号枪',23,217,280,31,'#fff',{justifyContent:'flex-start',fontSize:'17px',fontWeight:600});ink(port+'号枪',288,324,75,28,'#ff7900',{color:'#fff',fontSize:'13px'});ink('当前时段计费：11:00～18:00',31,278,214,25,'#f7f7f7',{justifyContent:'flex-start',fontSize:'13px'});hit('查看收费标准',24,269,330,46,rates);ctl(connected?'模拟拔枪':'模拟插枪',254,176,89,30,()=>{connected=!connected;refresh()},'plug-action')}
 else{hit('临时充电',15,149,170,57,()=>{member=false;refresh()});hit('会员充电',189,149,170,57,()=>{member=true;refresh()});hit('查看收费标准',18,225,337,78,rates);ink(portName('bike',port),285,318,77,32,'#ff7900',{color:'#fff',fontSize:'13px'})}
 if(!member){[5,11,20,30].forEach((v,i)=>ctl(v+'元',24+i*83,car?419:413,76,44,()=>{prepaid=v;refresh()},'pkg '+(prepaid===v?'on':'' )).setAttribute('aria-pressed',String(prepaid===v)));if(!car)hit('套餐说明',128,460,114,36,()=>sheet('预付费套餐','按实际用电结算，未使用的演示预付款原路退回。',[['确定',close]]))}
 else ['充满自停','1小时','2小时','3小时','4小时','5小时','6小时','8小时'].forEach((t,i)=>ctl(t,24+i%4*83,368+Math.floor(i/4)*52,76,44,()=>{duration=t;refresh()},'pkg '+(duration===t?'on':'')));
 if(car){['微信支付','运营商','渠道'].forEach((v,i)=>{const y=586+i*64;const b=ctl(method===v?'✓':'',327,y+7,18,18,()=>{method=v;refresh()},'radio '+(method===v?'on':''));b.setAttribute('aria-label','选用'+v);hit(v,18,y-8,307,53,()=>{method=v;refresh()})});const start=hit('开启充电',12,845,351,50,()=>payment(false));start.disabled=!connected}
 else {hit('普通充电',12,787,174,53,()=>payment(false));hit('安心充电',189,787,174,53,()=>payment(true))}}
function payment(insured){const active=orders.find(o=>!o.ended&&o.v===vehicle&&o.port===port);if(active){showOrder(active,'home');return}const hold=member?5:prepaid;
 sheet('确认模拟支付',typeName(vehicle)+' · '+portName(vehicle,port)+'，预付 '+money(hold)+' 元'+(insured?'，含 0.09 元安心充服务':'')+'。本次使用'+method+'演示支付，无真实扣费。',[['取消',close],['确认支付',()=>{const now=Date.now();order={id:'JL'+now,v:vehicle,port,start:now,ended:0,hold,method,insured,member,duration};orders.unshift(order);save();go('success')}]])}
function success(){frame('pay-success');menu();back(()=>go('home'));hit('返回首页',22,290,159,54,()=>go('home'));hit('查看订单',192,290,159,54,()=>showOrder(order,'orders'))}
function charges(o){const real=Math.max(0,Math.floor(((o.ended||Date.now())-o.start)/1000)),seconds=real*15+45;const rate=o.v==='car'?2.8888:1.4389,kw=o.v==='car'?22:0.6;
 const qty=Math.min((o.hold-(o.insured?.09:0))/rate,seconds*kw/3600),fee=Math.min(o.hold,Math.round((qty*rate+(o.insured?.09:0))*100)/100);
 const two=n=>String(n).padStart(2,'0');return {fee,qty:qty.toFixed(3),refund:money(o.hold-fee),time:two(Math.floor(seconds/3600))+':'+two(Math.floor(seconds%3600/60))+':'+two(seconds%60)}}
function endPrompt(){const o=order,m=layer('确定要结束充电吗？'),box=el('div','graphic-dialog');m.append(box);[['取消',12,close],['确定',143,()=>{if(!o.ended){o.ended=Date.now();save()}go('order')}]].forEach(([t,x,a])=>{const b=btn('',a,'hit');b.setAttribute('aria-label',t);box.append(pos(b,x,97,127,55))});box.querySelector('button').focus({preventScroll:true})}
const clock=t=>new Date(t).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
function orderScreen(){const o=order;if(!o){go('orders');return}const car=o.v==='car',done=Boolean(o.ended),key=o.v+(done?'-done':'-active');frame(key,88,done?34:108);menu();back(()=>go(returnTo));const c=charges(o);
 const right=(txt,y)=>ink(txt,194,y-3,158,27,'#fff',{justifyContent:'flex-end'});const stat=(txt,i,y)=>{const e=ink(txt,18+i*116,y,104,31,'#fafafa',{fontWeight:650,fontSize:'16px'});return e};
 if(car){ink(done?'充电完成':'充电中…',121,48,132,34,'#f0f4fa',{fontSize:'17px',fontWeight:650});ink('华腾世纪3号机 '+portName(o.v,o.port),39,93,297,31,'#eff3fb',{fontWeight:650});}
 if(car&&!done){stat(c.qty,0,408).dataset.live='qty';stat(c.time,1,408).dataset.live='time';stat('¥'+money(c.fee),2,408).dataset.live='fee';right(o.id,550);right('380',585);right('57.9',620);right('22.0000',655)}
 else if(car){stat(clock(o.start),0,408);stat(clock(o.ended),1,408);stat(c.qty,2,408)}
 else{stat(clock(o.start),0,235);stat(c.time,1,235).dataset.live='time';stat(String(o.port),2,235)}
 if(!car||done){const y=car?548:375;right('¥'+money(o.hold),y);right(done?'¥'+money(c.fee):'待结算',y+37);right(done?'¥'+c.refund:'待结算',y+74);
 if(done){const by=car?658:485;ink('订单金额　¥'+money(c.fee)+'　　　优惠金额　¥0.00',24,by,327,53,'#fafafa');ink('实付 ¥'+money(c.fee)+'　·　退款 ¥'+c.refund,24,by+53,327,69,'#fff6ec',{color:'#9d4b07'});}
 const a=car?847:674;right(o.id,a);right(done?(car?c.time:clock(o.ended)):'—',a+37);right(car?(done?clock(o.ended):'—'):(done?c.qty+' 度':'—'),a+74);if(!car)right(done?clock(o.ended):'—',a+111);right(o.method,car?960:822);right(done?'用户主动结束':'—',car?997:859)}
 if(!done)hit('结束充电',12,car?1043:1141,351,55,endPrompt);
 hit('商家电话',275,car?346:174,78,40,()=>sheet('演示站点','这是本机模拟订单。',[['确定',close]]))}
function ordersPage(){frame('orders-empty',88,34);menu();back(()=>go('home'));flow.replaceChildren();const box=el('div','list-area'),filters=el('div','filter');flow.append(box);box.append(filters);
 ['全部','充电中','已结束'].forEach(t=>filters.append(btn(t,()=>{filter=t;refresh()},filter===t?'on':'')));
 const shown=orders.filter(o=>filter==='全部'||(filter==='已结束')===Boolean(o.ended));if(!shown.length){box.append(cut('orders-empty',180,285));return}
 shown.forEach(o=>{const card=el('article','card'),line=el('div','order-line');line.append(el('strong','',typeName(o.v)+' · '+portName(o.v,o.port)),el('span','',o.ended?'已结束':'充电中'));card.append(line,el('p','',clock(o.start)+' 开始　·　预付 ¥'+money(o.hold)),btn('订单详情',()=>showOrder(o,'orders'),'list-btn'));box.append(card)})}
function ledger(){const sum=orders.filter(o=>o.ended).reduce((n,o)=>n+charges(o).fee,0);sheet('本机支付记录',orders.length?'共 '+orders.length+' 笔演示订单，已结算 '+money(sum)+' 元。':'尚无演示订单，充电完成后可在这里查看。',[['返回',close],['查看订单',()=>go('orders')]])}
function wallet(){frame('wallet',88,103);nav();menu();back(()=>go('home'));hit('电子卡信息',12,145,168,63,ledger);hit('实体卡',183,145,179,64,()=>sheet('实体卡','本机演示账户未绑定实体卡。',[['确定',close]]));hit('余额记录',12,272,350,62,ledger);hit('运营商余额记录',12,435,350,59,ledger);hit('充电金记录',12,555,350,60,ledger)}
function profile(){frame('profile',88,103);nav();menu();hit('我的钱包',12,208,168,73,()=>go('wallet'));hit('充电订单',187,208,172,73,()=>go('orders'));hit('优惠券',12,290,169,68,()=>sheet('我的优惠券','演示账户暂无可用优惠券。',[['确定',close]]));hit('余额记录',188,290,172,68,ledger);hit('安心充订单',12,375,345,60,()=>go('orders'));ctl('退出本次登录',100,471,175,43,logout,'pkg')}
function devices(){frame('devices');menu();back(()=>go('home'));for(let i=0;i<5;i++)hit('选择站点 '+(i+1),11,139+i*115,351,105,()=>equip(vehicle));hit('查看地图',323,185,47,59,()=>go('map'))}
function map(){frame('map-selected');menu();back(()=>go('devices'));hit('站点列表',320,183,52,64,()=>go('devices'));hit('前往充电',188,706,173,61,()=>equip(vehicle));hit('查看位置',12,706,172,61,()=>toast('演示站点：四惠华腾世纪总部公园'))}
const pages={login,home,equip:equipment,pay:confirm,success,order:orderScreen,orders:ordersPage,wallet,profile,devices,map};go('login');
setInterval(()=>{if(screen!=='order'||!order||order.ended)return;const c=charges(order);for(const e of app.querySelectorAll('[data-live]'))e.textContent=e.dataset.live==='fee'?'¥'+money(c.fee):c[e.dataset.live]},1000);
})();
