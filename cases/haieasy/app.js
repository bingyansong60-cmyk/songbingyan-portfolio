const $=id=>document.getElementById(id);
const base='https://bingyansong60-cmyk.github.io/songbingyan-portfolio/#';
document.querySelectorAll('[data-route]').forEach(a=>a.href=base+a.dataset.route);
function button(parent,label,fn,selected){const b=document.createElement('button');b.textContent=label;b.onclick=fn;if(selected!==undefined)b.setAttribute('aria-pressed',selected);parent.append(b);return b}
function clear(id){$(id).replaceChildren();return $(id)}
function screen(id,key,alt){const el=$(id);el.src='img/'+key+'.webp';el.alt=alt;el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')}
function hit(parent,label,box,fn){const b=button(parent,label,fn);b.textContent='';b.setAttribute('aria-label',label);b.className='hit';Object.assign(b.style,{left:box[0]+'%',top:box[1]+'%',width:box[2]+'%',height:box[3]+'%'});return b}
let mode=0,state='hero-id',draft='',status='';
const descriptions=[
 ['从两行文字，到展开编辑','输入示例消息，或依次查看两行、三行、高度上限和展开后的输入框。'],
 ['把图片和文件放进对话','先打开「+」，再选择示例图片或文件。继续添加，可以比较单个和多个附件占用的空间。'],
 ['按住说话，松开发送','按住进入语音状态，上滑后松开可取消。直接松开则进入 AI 回答状态，可以随时停止。']
];
const states={'hero-id':'默认输入','text-2':'两行输入','text-3':'三行输入','text-max':'高度上限','text-expanded':'展开编辑',plus:'添加菜单','image-single':'一张图片','image-multi':'多张图片','file-single':'一个文件','file-multi':'多个文件','voice-ready':'语音输入','voice-hold':'正在按住说话','voice-cancel':'松开取消',answer:'AI 正在回答','answer-stop':'已停止回答'};
function choose(n){mode=n;draft='';go(n===2?'voice-ready':'hero-id')}
function go(k){state=k;render()}
function hold(b){b.classList.add('hold');let start=null,cancel=false;function display(key){screen('demoImg',key,states[key]);$('demoStatus').textContent='示例 · '+states[key]}
b.onpointerdown=e=>{e.preventDefault();start=e.clientY;cancel=false;b.setPointerCapture(e.pointerId);display('voice-hold')};
b.onpointermove=e=>{if(start===null)return;const next=start-e.clientY>36;if(next!==cancel){cancel=next;display(cancel?'voice-cancel':'voice-hold')}};
b.onpointerup=()=>{if(start===null)return;start=null;go(cancel?'voice-ready':'answer')};b.onpointercancel=()=>{start=null;go('voice-ready')};
b.onkeydown=e=>{if([' ','Enter'].includes(e.key)&&!e.repeat){e.preventDefault();display('voice-hold')}};b.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();go('answer')}}}
function render(){let tabs=clear('modes');['写长消息','添加附件','使用语音'].forEach((x,i)=>button(tabs,x,()=>choose(i),i===mode));$('demoTitle').textContent=descriptions[mode][0];$('demoCopy').textContent=descriptions[mode][1];screen('demoImg',state,states[state]);$('demoStatus').textContent='示例 · '+states[state];const actions=clear('actions'),hot=clear('hot'),edit=clear('editable');
function action(label,key){button(actions,label,()=>go(key))}
if(mode===0){const seq=['hero-id','text-2','text-3','text-max','text-expanded'];const next=seq[seq.indexOf(state)+1];if(next)action(states[next],next);const area=document.createElement('textarea');area.placeholder='输入示例消息，按换行键增加行数';area.setAttribute('aria-label','示例消息');area.value=draft;area.oninput=()=>{draft=area.value;const lines=draft.split('\n').reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/28)),0);const key=seq[Math.min(3,lines-1)];if(key!==state){go(key);const a=$('editable').firstChild;a.focus();a.setSelectionRange(a.value.length,a.value.length)}};edit.append(area);hit(hot,'添加附件',[85,80,13,10],()=>{mode=1;go('plus')});hit(hot,'使用语音',[73,80,12,10],()=>choose(2))}
if(mode===1){if(state==='hero-id'){action('＋ 添加附件','plus');hit(hot,'打开附件菜单',[84,79,15,12],()=>go('plus'))}else{action(state==='image-single'?'再添加一张图片':'选择图片',state==='image-single'?'image-multi':'image-single');action(state==='file-single'?'再添加一个文件':'选择文件',state==='file-single'?'file-multi':'file-single');if(state!=='plus')action('重新选择','plus')}}
if(mode===2){if(state==='answer')action('停止回答','answer-stop');else if(state==='answer-stop')action('再次使用语音','voice-ready');else{hold(button(actions,'按住说话',()=>{}));hold(hit(hot,'按住说话，上滑取消',[9,79,78,12],()=>{}))}}}
$('reset').onclick=()=>choose(0);render();
let pair=0,cut=50;
function wipe(value){cut=Number(value);$('slider').value=cut;$('slider').parentNode.style.setProperty('--cut',cut+'%');[...$('langs').children].forEach((b,i)=>b.setAttribute('aria-pressed',cut===(i?0:100)))}
function compare(){const pg=clear('pages'),lg=clear('langs');['个人素材','侧边栏'].forEach((x,i)=>button(pg,x,()=>{pair=i;compare()},i===pair));['English','Bahasa Indonesia'].forEach((x,i)=>button(lg,x,()=>wipe(i?0:100),false));$('pairTitle').textContent=pair?'侧边栏的素材入口':'Personal Materials / Materi pribadi';$('pairCopy').textContent=pair?'两种语言的素材入口都排在侧栏顶部。':'英文标题为 Personal Materials，印尼语标题为 Materi pribadi。两张原稿等比例叠放，便于逐项核对。';let prefix=pair?'sidebar':'materials';screen('pairImg',prefix+'-en','英文设计稿');screen('overlay',prefix+'-id','印尼语设计稿');wipe(cut)}
$('slider').oninput=e=>wipe(e.target.value);compare();
const decisions=[
['输入方式','让输入框随任务展开','默认状态保留简洁的输入区。长消息增加高度，图片和文件进入附件区，语音则提供独立的按住与取消状态。','text-3','composer'],
['双语适配','同一任务，共用页面结构','从个人素材入口到页面标题，英文和印尼语使用相同的位置。对照两份稿件，可以逐项检查文字占用的空间。','materials-en','localization'],
['记录管理','把管理操作留给长按','侧栏承载会话记录，长按后才出现修改与删除选项。保存标题与确认删除分别有对应的反馈状态。','history-menu','history']];
function strategy(n){const tabs=clear('steps');decisions.forEach((d,i)=>button(tabs,d[0],()=>strategy(i),n===i));const [,title,copy,img,anchor]=decisions[n];screen('crop',img,title);$('decision').textContent=title;$('reason').textContent=copy;$('tryit').href='#'+anchor}strategy(0);
const historyStates={
home:['hero-id','打开侧边栏','点击左上角菜单，查看历史对话。',[['打开侧边栏','side']]],
side:['sidebar-id','长按历史对话','按住侧栏中的历史记录，或用下方按钮打开记录菜单。',[['长按历史对话','menu']]],
menu:['history-menu','管理选中的记录','选择修改标题，或进入批量删除分支。',[['修改标题','rename'],['批量删除','batch']]],
rename:['history-rename','修改标题','确认示例标题后，查看成功反馈。',[['保存标题','success'],['取消','side']]],
success:['history-success','标题已修改','操作完成后，短提示反馈修改结果。',[['回到侧边栏','side']]],
batch:['history-batch','批量选择','查看批量管理状态，继续进入删除确认。',[['删除所选记录','del'],['取消','side']]],
del:['history-delete','确认删除','确认后结束本次示例；取消可回到批量选择。',[['确认删除','done'],['取消','batch']]],
done:['sidebar-id','删除示例已完成','可以重新体验侧栏管理流程。',[['重新体验','home']]]};
function historyView(k){const [key,title,copy,links]=historyStates[k];screen('histImg',key,title);$('histTitle').textContent=title;$('histCopy').textContent=copy;let acts=clear('histActions'),hot=clear('histHot');links.forEach(([l,t])=>button(acts,l,()=>historyView(t)));if(k==='home')hit(hot,'打开侧边栏',[0,4,19,11],()=>historyView('side'));if(k==='side'){let b=hit(hot,'长按历史记录',[0,25,72,62],()=>{}),timer; b.onpointerdown=()=>timer=setTimeout(()=>historyView('menu'),460);b.onpointerup=b.onpointercancel=b.onpointerleave=()=>clearTimeout(timer);b.onkeydown=e=>{if(e.key==='Enter')historyView('menu')}}}
$('histReset').onclick=()=>historyView('home');historyView('home');
for(const [key,label] of [['hero-en','AI 对话'],['materials-id','个人素材'],['history-menu','历史记录'],['login','登录'],['account','账号信息'],['empty','空状态'],['network','网络失败'],['feedback','反馈弹窗']]){const fig=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');img.src='img/'+key+'.webp';img.loading='lazy';img.alt=label+'设计稿';cap.textContent=label;fig.append(img,cap);$('gallery').append(fig)}
const nav=[...document.querySelectorAll('.rail a')];function track(){let current=nav[0];for(const a of nav){if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.35)current=a}nav.forEach(a=>a.classList.toggle('active',a===current))}addEventListener('scroll',track,{passive:true});track();
