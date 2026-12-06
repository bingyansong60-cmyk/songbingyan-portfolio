/* Native controls for the two image-agent layouts in the Work design. */
const workImageState = {text:'',ratio:'9:16',reference:null,busy:false};
function workDatabase(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('work-image-assets',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('images',{keyPath:'id'});
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
async function storeImage(record){
  const db=await workDatabase();
  try{await new Promise((resolve,reject)=>{
    const tx=db.transaction('images','readwrite');tx.objectStore('images').put(record);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  })}finally{db.close()}
}
async function renderLocalImage(reference,ratio){
  const bitmap=await createImageBitmap(reference);
  try{
    const [w,h]=ratio.split(':').map(Number),canvas=document.createElement('canvas');
    canvas.width=Math.round(1920*w/Math.max(w,h));canvas.height=Math.round(1920*h/Math.max(w,h));
    const ctx=canvas.getContext('2d'),scale=Math.max(canvas.width/bitmap.width,canvas.height/bitmap.height);
    const dw=bitmap.width*scale,dh=bitmap.height*scale;
    ctx.drawImage(bitmap,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);
    return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('图片导出失败')),'image/png'));
  }finally{bitmap.close()}
}
function showWorkAsset(blob,title){
  const url=URL.createObjectURL(blob),dialog=document.createElement('dialog');
  dialog.className='work-image-dialog';dialog.innerHTML='<img alt="作品预览"><footer><button type="button">关闭</button><a download="work-image.png">下载图片</a></footer>';
  dialog.querySelector('img').src=url;dialog.querySelector('img').alt=title;
  const link=dialog.querySelector('a');link.href=url;link.download=title.slice(0,70)+'.png';
  dialog.querySelector('button').onclick=()=>dialog.close();dialog.onclose=()=>{URL.revokeObjectURL(url);dialog.remove()};
  document.body.append(dialog);dialog.showModal();
}
async function openWorkAssetLibrary(){
  const db=await workDatabase();
  try{
    const rows=await new Promise((resolve,reject)=>{const r=db.transaction('images').objectStore('images').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    const d=document.createElement('dialog');d.className='work-image-dialog';d.innerHTML='<h2>我的图片</h2><section></section><button type="button">关闭</button>';
    const list=d.querySelector('section');if(!rows.length)list.textContent='保存的图片会显示在这里';
    rows.reverse().forEach(row=>{const b=document.createElement('button');b.textContent=row.title;b.onclick=()=>showWorkAsset(row.blob,row.title);list.append(b)});
    d.lastElementChild.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }finally{db.close()}
}
function mountImageComposer(screen){
  const slot=Array.from(screen.firstElementChild.children).find(el=>el.className?.includes?.('left-[418px]')&&el.className.includes('top-[212px]'));
  if(!slot)return;
  const root=screen.firstElementChild;
  for(const child of root.children){
    if(!child.contains(slot)&&child!==slot&&child.textContent.includes('选择比例')&&child.textContent.length<160)child.hidden=true;
  }
  const s=workImageState,form=document.createElement('form');form.className='work-image-form';
  form.innerHTML='<textarea aria-label="图片描述" placeholder="描述你想创作的画面…"></textarea><footer><label>比例 <select aria-label="画面比例"><option>1:1</option><option>4:3</option><option>3:4</option><option>16:9</option><option>9:16</option></select></label><button type="button" class="assets">我的图片</button><output role="status"></output><button type="button" class="attach">参考图</button><input type="file" accept="image/png,image/jpeg,image/webp" hidden><button class="send" aria-label="提交图片任务">↑</button></footer>';
  slot.replaceChildren(form);const input=form.querySelector('textarea'),select=form.querySelector('select'),status=form.querySelector('output'),file=form.querySelector('[type=file]'),send=form.querySelector('.send');
  input.value=s.text;select.value=s.ratio;
  const refresh=()=>{send.disabled=s.busy||!(input.value.trim()||s.reference);form.querySelector('.attach').textContent=s.reference?'更换参考图':'参考图'};
  form.querySelector('.assets').onclick=()=>openWorkAssetLibrary().catch(()=>{status.textContent='无法读取本机图片'});
  input.oninput=()=>{s.text=input.value;refresh()};select.onchange=()=>s.ratio=select.value;
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!send.disabled)form.requestSubmit()}};
  form.querySelector('.attach').onclick=()=>file.click();file.onchange=()=>{const f=file.files[0];if(!f)return;if(f.size>30*1024*1024){status.textContent='请选择 30 MB 以内的图片';return}s.reference=f;status.textContent='参考图将按所选比例裁切并保存';refresh()};
  form.onsubmit=async e=>{
    e.preventDefault();if(send.disabled)return;
    if(!s.reference && !window.workImageEndpoint){status.textContent='AI 生图服务待接入。可上传参考图，按所选比例导出。';return}
    s.busy=true;refresh();status.textContent='正在处理图片…';
    try{const blob=window.workImageEndpoint ? await generateWorkImage(s) : await renderLocalImage(s.reference,s.ratio),title=input.value.trim()||s.reference.name.replace(/\.[^.]+$/,'');
      await storeImage({id:crypto.randomUUID(),title,blob});status.textContent='已保存到我的图片';if(form.isConnected)showWorkAsset(blob,title);
    }catch{status.textContent='处理失败，请检查图片格式与浏览器存储空间'}finally{s.busy=false;refresh()}
  };
  refresh();
}
const workImageStyle=document.createElement('style');
workImageStyle.textContent='.work-image-form{position:relative;z-index:8;height:100%;display:flex;flex-direction:column;gap:8px;padding:15px 18px;border:1px solid #dedede;border-radius:26px;background:white;box-shadow:0 3px 14px #0001;font:16px/1.45 -apple-system,"PingFang SC",sans-serif}.work-image-form textarea{flex:1;min-height:0;resize:none;border:0;outline:0;font:inherit}.work-image-form footer,.work-image-dialog footer{display:flex;align-items:center;gap:10px}.work-image-form output{flex:1;color:#555;font-size:13px}.work-image-form button,.work-image-form label,.work-image-dialog button,.work-image-dialog a{border:1px solid #ddd;border-radius:20px;padding:5px 12px;background:white;cursor:pointer}.work-image-form select{border:0;background:white}.work-image-form button.send{background:#087bff;color:white;border:0}.work-image-form .send:disabled{background:#aaa}.work-image-dialog{position:fixed;inset:0;margin:auto;padding:20px;border:0;border-radius:18px;max-width:90vw;max-height:90vh;background:white;color:#151515}.work-image-dialog::backdrop{background:#0006}.work-image-dialog img{display:block;max-width:78vw;max-height:66vh;object-fit:contain;margin:auto auto 15px}.work-image-dialog section{display:grid;gap:6px;margin:12px 0}';
document.head.append(workImageStyle);

async function generateWorkImage(state){
  const body=new FormData();
  body.set('prompt',state.text);body.set('ratio',state.ratio);
  if(state.reference)body.set('reference',state.reference);
  const response=await fetch(window.workImageEndpoint,{method:'POST',body,signal:AbortSignal.timeout(120000)});
  if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error('服务未返回图片');
  return response.blob();
}
;(()=>{
const screen=document.querySelector('#screen'),home='493:15415',data='493:17488';
let threads=[],current=null,files=[],draft='',busy=false,active=false;
try{threads=JSON.parse(localStorage.getItem('work-dialogs-v1')||'[]')}catch{}
const examples=[
 ['整理周五的陈列检查记录','明天下午检查书店陈列，帮我拟一份现场记录。','按进店顺序记录三项：入口的新书能否一眼看见、书架分类是否容易寻找、收银台附近是否留出通道。每项留出「位置、观察、照片、调整建议」四栏。'],
 ['为读书会写一条邀请','周日下午三点有一场社区读书会，写条简短邀请。','周日下午三点，一起带本喜欢的书来聊聊吧。可以分享最喜欢的一段，也可以安静听听别人的故事。你准备带哪一本？'],
 ['整理两种试点方案','社区集市想在室内和室外各试一场，该怎么对比？','两场尽量使用相同的摊位数和开放时长。分别记录到场人数、停留时间和摊主反馈，另外标注天气与场地租金。这样复盘时能看出场地差异。'],
 ['演示文稿怎么开场','我要介绍共享书架试点，给我一个开场。','从一个现场问题开始：“如果把一本读完的书留在楼下，下一位读者多久会把它带走？”随后用一页讲清试点地点、借阅方法和观察周期。'],
 ['复盘报名流程','体验课报名表填到一半就退出，下一步先查什么？','先按步骤统计打开表单、填写联系方式、选择场次和提交成功的数量。找到流失最多的一步，再检查它的必填项、报错提示和手机端布局。'],
 ['雨天的海报配色','给雨天主题的活动海报配一组颜色。','背景用浅灰蓝，正文用深墨蓝；时间和地点可用一处暖黄强调。主图保留湿润街面的反光，让主题通过画面自然呈现。']
];
if(!threads.length)threads=examples.map(([title,q,a])=>({title,messages:[{role:'user',text:q},{role:'assistant',text:a}]}));
const selectedKey='work-selected-thread';
let failNext=new URLSearchParams(location.search).get('demo')==='error';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
for(const th of threads){
 th.id ||= crypto.randomUUID();
 for(const m of th.messages)if(['thinking','streaming'].includes(m.state))m.state='stopped';
}
function meetingReply(thread,q){
 if(thread.tasks && /按负责人|负责人分组/.test(q)){
  const groups=new Map();
  for(const {owner,task} of thread.tasks){
   if(!groups.has(owner))groups.set(owner,[]);
   groups.get(owner).push('• '+task);
  }
  return groups.size ? [...groups].map(([name,items])=>name+'\n'+items.join('\n')).join('\n\n') : '这份记录未注明负责人。';
 }
 if(!/评审|会议|纪要|负责/.test(q))return '';
 const tasks=[],conclusions=[];
 for(const line of q.split(/[。；;\n]/).map(v=>v.trim()).filter(Boolean)){
  const match=line.match(/(?:^|[：:，,、]|由)([\u4e00-\u9fff]{2,4})\s*(?:负责|跟进)\s*[：:]?(.+)/);
  if(match){tasks.push({owner:match[1],task:match[2].trim()});continue}
  const decision=line.match(/(?:决定|结论|一致同意|确认)[：:，,\s]*(.+)/);
  if(decision)conclusions.push(decision[1]);
 }
 thread.tasks=tasks;
 return '产品需求评审会议纪要\n\n会议结论\n'+(conclusions.join('；')||'记录中未明确最终决定。')+'\n\n待办事项\n'+(tasks.map(({owner,task},i)=>(i+1)+'. '+owner+' · '+task).join('\n')||'请补充任务及负责人。');
}
function exampleReply(thread){
 const last=thread.messages.at(-1),q=last.text.trim(),previous=thread.messages.slice(0,-1).reverse().find(m=>m.role==='assistant');
 const minutes=meetingReply(thread,q);if(minutes)return minutes;
 if(last.files?.length)return '收到「'+last.files.map(f=>f.name).join('、')+'」。'+(q?'这次的要求是“'+q+'”。':'')+'可以继续指定要整理的字段，或在数据分析中查看表格汇总。';
 if(previous&&/简短|精简|短一点|一句话/.test(q))return previous.text.split(/[。！？]/)[0]+'。';
 if(previous&&/继续|展开|具体|下一步/.test(q))return '接着「'+thread.title+'」，可以先完成一项小任务：把刚才提到的第一步写成一条待办，注明负责人和完成时间。完成后记录实际结果，再决定下一步。';
 if(/你好|您好|哈哈/.test(q))return '你好！今天想先做哪件事？可以写一份活动邀请、整理检查记录，或者一起梳理试点方案。';
 const rules=[/记录|检查|周报/,/邀请|活动文案|朋友圈/,/对比|比较|试点方案/,/开场|演讲|PPT/i,/分析|数据|复盘/,/配色|海报|插画/];
 const idx=rules.findIndex(r=>r.test(q));if(idx>=0)return '关于「'+q.slice(0,55)+'」，这里是一份示例思路。\n\n'+examples[idx][2];
 return '你提到「'+q.slice(0,65)+'」。这次希望得到一段可以直接使用的文字，还是一份执行清单？补充使用场景，我可以沿着这个话题继续演示。'
}
const save=()=>{try{localStorage.setItem('work-dialogs-v1',JSON.stringify(threads))}catch{}};
save();
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const style=el('style');style.textContent=`
.work-thread{position:absolute;inset:0 0 0 338px;background:white;z-index:12;display:flex;flex-direction:column;color:#0d0d0d}
.work-thread header{padding:19px 24px;border-bottom:1px solid #eee;font-weight:600}
.work-log{flex:1;min-height:0;overflow:auto;padding:28px 7%}
.work-msg{width:fit-content;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 22px;line-height:1.65}
.work-msg.user{background:#eff5fb;border-radius:16px 4px 16px 16px;padding:10px 15px;margin-left:auto}
.work-msg.status{color:#777;font-size:13px}.work-thread form{margin:0 7% 26px;padding:15px;border:1px solid #eee;border-radius:22px;box-shadow:0 3px 18px #0001}
.work-thread textarea{display:block;width:100%;resize:none;outline:none;height:54px;color:#111}
.work-actions{display:flex;align-items:center;justify-content:flex-end;gap:15px}.work-actions button{cursor:pointer}
.work-submit{width:28px;height:28px;color:white;border-radius:50%;background:#101010}.work-submit:disabled{background:#999}
.work-files{display:flex;gap:8px;overflow:auto}.work-attachment{display:flex;align-items:center;flex:none;gap:9px;background:#fafafa;border:1px solid #f0f0f0;border-radius:10px;padding:6px 10px;font-size:13px}
.work-attachment small{display:block;font-size:11px;color:#666}.work-attachment strong,.work-attachment img{width:34px;height:34px;border-radius:8px;object-fit:cover}.work-attachment strong{background:#111;color:white;display:grid;place-items:center}
.work-side-list{position:absolute;top:108px;left:82px;width:252px;bottom:0;background:#f6f6f6;z-index:13;padding:8px;overflow:auto}.work-side-list small{color:#888}.work-side-list button{display:block;text-align:left;padding:12px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:10px}.work-side-list .selected{background:white}
.work-home-files{position:absolute;left:16px;right:16px;top:5px;z-index:5}.work-home-files:not(:empty)~*{ }
[data-work-ready="yes"]>[data-name="Text"]{background:#101010!important}.work-thread [hidden]{display:none}
`;style.textContent+='.work-stopped{display:block;color:#777}.work-msg button{color:#1269cd;cursor:pointer}.work-submit{cursor:pointer}';document.head.append(style);
function card(f,remove){const n=el('div','work-attachment'),icon=f.thumb?el('img'):el('strong','',(f.name.split('.').pop()||'F')[0].toUpperCase());if(f.thumb)icon.src=f.thumb;const label=el('span','',f.name);label.append(el('small','',Math.max(1,Math.round(f.size/1024))+' KB · '+(f.name.split('.').pop()||'文件').toUpperCase()));n.append(icon,label);if(remove){const b=el('button','','×');b.type='button';b.ariaLabel='移除 '+f.name;b.onclick=remove;n.append(b)}return n}
function drawFiles(box){box.replaceChildren(...files.map(f=>card(f,()=>{files=files.filter(v=>v!==f);refresh()})))}
function refresh(){const t=screen.querySelector('.work-thread textarea')||screen.querySelector('.demo-input'),send=screen.querySelector('.work-submit')||screen.querySelector('[data-action="发送"]');if(send){const ready=!!(t?.value.trim()||files.length);send.dataset.workReady=ready?'yes':'no';if(send.matches('button'))send.disabled=!ready&&!current?.job}const box=screen.querySelector('.work-files');if(box)drawFiles(box);if(t?.classList.contains('demo-input')){t.style.transform=files.length?'translateY(34px)':'';t.style.height=files.length?'24px':''}}
async function pick(image){const p=el('input');p.type='file';p.multiple=true;if(image)p.accept='image/*';p.onchange=async()=>{for(const f of p.files){if(files.length>=5||f.size>30*1024*1024){alert('最多添加 5 个附件，每个不超过 30 MB');break}const item={name:f.name,size:f.size};if(f.type.startsWith('image/')){try{const bmp=await createImageBitmap(f),c=document.createElement('canvas');c.width=c.height=100;const side=Math.min(bmp.width,bmp.height);c.getContext('2d').drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,100,100);item.thumb=c.toDataURL('image/jpeg',.8);bmp.close()}catch{}}else if(/\.(txt|md|csv|json)$/i.test(f.name))item.content=(await f.slice(0,30000).text());files.push(item)}refresh()};p.click()}
function side(){screen.querySelector('.work-side-list')?.remove();const list=el('aside','work-side-list');list.append(el('small','','最近一周'));threads.forEach((th,index)=>{if(index===3)list.append(el('small','','历史对话'));const b=el('button',th===current?'selected':'',th.title);b.onclick=()=>{current=th;files=[];draft='';show()};list.append(b)});screen.append(list)}
function show(){localStorage.setItem(selectedKey,current.id);active=true;screen.querySelector('.work-thread')?.remove();const panel=el('section','work-thread'),log=el('div','work-log');log.setAttribute('role','log');panel.append(el('header','',current.title),log);
for(const m of current.messages){const n=el('div','work-msg '+m.role,m.state==='thinking'?'思考中…':m.text);
if(m.state==='failed'){n.textContent='生成失败。 ';const retry=el('button','','重试');retry.onclick=()=>generate(current,m);n.append(retry)}
if(m.state==='stopped')n.append(el('small','work-stopped','已停止'));
(m.files||[]).forEach(f=>n.append(card(f)));log.append(n)}
const form=el('form'),box=el('div','work-files'),t=el('textarea'),actions=el('div','work-actions');t.placeholder='描述你想完成的工作';t.ariaLabel='对话内容';t.value=draft;t.oninput=()=>{draft=t.value;refresh()};for(const [label,id] of [['上传图片','108956'],['添加附件','108957']]){const b=el('button');b.type='button';b.ariaLabel=label;b.title=label;const src=screen.querySelector('[data-node-id$=";132:'+id+'"] img');if(src){const img=el('img');img.src=src.src;img.width=img.height=28;b.append(img)}else b.textContent=label;b.onclick=()=>pick(id==='108956');actions.append(b)}
const send=el('button','work-submit','↑');send.ariaLabel='发送';if(current.job){send.type='button';send.textContent='■';send.ariaLabel='停止生成';send.onclick=()=>{const m=current.job;delete current.job;m.state='stopped';save();show()}}actions.append(send);form.append(box,t,actions);panel.append(form);screen.append(panel);form.onsubmit=e=>{e.preventDefault();submit(t.value)};side();refresh();log.scrollTop=log.scrollHeight;t.focus()}
async function submit(value){if(current?.job||(!value.trim()&&!files.length))return;
if(!current){current={id:crypto.randomUUID(),title:(value.trim()||files[0].name).slice(0,36),messages:[]};threads.unshift(current)}
const thread=current;thread.messages.push({role:'user',text:value.trim(),files});files=[];draft='';const m={role:'assistant',text:'',state:'thinking'};thread.messages.push(m);await generate(thread,m)}
async function generate(thread,m){
 const source={...thread,messages:thread.messages.slice(0,thread.messages.indexOf(m))};
 Object.defineProperty(thread,'job',{configurable:true,writable:true,enumerable:false,value:m});
 m.state='thinking';m.text='';const fail=failNext;failNext=false;
 const visible=()=>active&&current===thread;
 save();if(current===thread)show();await delay(500);if(thread.job!==m)return;
 try{if(fail)throw Error();let reply;const value=source.messages.at(-1).text;
const latest=source.messages.at(-1),sheet=latest.files?.find(f=>/\.csv$/i.test(f.name)&&f.content);
if(sheet && sheet.size<=30000 && (!value.trim()||/分析|统计|概览|多少行/.test(value))){
 const rows=parseWorkCsv(sheet.content);const headers=rows.shift()||[];
 reply=sheet.name+' 共 '+rows.length+' 行数据、'+headers.length+' 列。\n列名：'+headers.join('、');
 for(let i=0;i<headers.length;i++){const cells=rows.map(r=>(r[i]||'').trim()).filter(Boolean);if(cells.length&&cells.every(v=>/^-?\d+(\.\d+)?$/.test(v))){const nums=cells.map(Number);reply+='\n'+headers[i]+'：最小 '+Math.min(...nums)+'，最大 '+Math.max(...nums)+'，合计 '+Number(nums.reduce((a,b)=>a+b,0).toFixed(4))}}
}else {reply=exampleReply(source);if(source.tasks)thread.tasks=source.tasks}
 m.state='streaming';
 for(const char of reply){if(thread.job!==m)return;m.text+=char;
 if(visible()){const log=screen.querySelector('.work-log'),last=log?.lastElementChild;if(last){const follow=log.scrollHeight-log.clientHeight-log.scrollTop<48;last.textContent=m.text;if(follow)log.scrollTop=log.scrollHeight}}
 if(m.text.length%8===0)save();await delay(12)}
 m.state='done';
 }catch{m.state='failed'}
 delete thread.job;save();if(visible())show()
}
function replaceSampleSidebar(){
 const root=screen.firstElementChild,nav=root&&[...root.children].find(n=>n.className?.includes?.('left-[78px]'));
 if(!nav||enabled())return;
 const items=[...nav.querySelectorAll('p')].filter(n=>/^(帮我写|对比这两份|根据这份|哈哈哈哈)/.test(n.textContent.trim()));
 items.forEach((n,i)=>{const row=n.closest('[data-action]')||n,th=threads[i];if(!th){row.style.visibility='hidden';return}n.textContent=th.title;row.onclick=e=>{e.preventDefault();e.stopImmediatePropagation();current=th;files=[];draft='';show()};row.addEventListener('click',row.onclick,true)});
}
function enabled(){return [home,data].includes(screen.firstElementChild?.getAttribute('data-node-id'))}
function mount(){if(!enabled()){screen.querySelector('.work-side-list')?.remove();screen.querySelector('.work-thread')?.remove();active=false;return}if(!active){const upload=screen.querySelector('[data-node-id$=";132:108956"]');const parent=upload?.parentElement?.parentElement;if(parent&&!parent.querySelector('.work-home-files')){const b=el('div','work-files work-home-files');parent.append(b)}side();refresh()}}
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&n.hasAttribute('data-node-id')))){active=false;current=null;files=[];draft='';mount();replaceSampleSidebar();if(enabled()){const restored=threads.find(th=>th.id===localStorage.getItem(selectedKey));if(restored){current=restored;show()}}}}).observe(screen,{childList:true});
screen.addEventListener('input',e=>{if(enabled()&&e.target.matches('.demo-input'))refresh()});
screen.addEventListener('click',e=>{if(!enabled()&&!active)return;const a=e.target.closest('[data-action]'),name=a?.dataset.action;if(name==='新对话'||name==='首页'){const onHome=screen.firstElementChild?.dataset.nodeId===home;if(onHome){e.preventDefault();e.stopImmediatePropagation();} screen.querySelector('.work-thread')?.remove();active=false;current=null;localStorage.removeItem(selectedKey);draft='';files=[];if(onHome){const input=screen.querySelector('.demo-input');if(input){input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()}mount()}return}if(active||!a)return;const id=a.dataset.nodeId||'';if(name==='发送'||/;132:10895[67]$/.test(id)){e.preventDefault();e.stopImmediatePropagation();if(name==='发送')submit(screen.querySelector('.demo-input')?.value||'');else pick(id.endsWith('6'))}},true);
screen.addEventListener('keydown',e=>{if((active||enabled())&&e.target.matches('.demo-input,.work-thread textarea')&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();e.stopImmediatePropagation();submit(e.target.value)}},true);
})();



function parseWorkCsv(text){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
 else if(!quoted&&c===','){row.push(cell);cell=''}
 else if(!quoted&&(c==='\r'||c==='\n')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=''}
 else cell+=c}
 row.push(cell);if(row.some(v=>v.trim()))rows.push(row);return rows
}
