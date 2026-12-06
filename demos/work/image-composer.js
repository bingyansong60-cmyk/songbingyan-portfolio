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
let engine=null;let threads=[],current=null,files=[],draft='',busy=false,active=false;
try{threads=JSON.parse(localStorage.getItem('work-dialogs-v1')||'[]')}catch{}
const save=()=>{try{localStorage.setItem('work-dialogs-v1',JSON.stringify(threads))}catch{}};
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
`;document.head.append(style);
function card(f,remove){const n=el('div','work-attachment'),icon=f.thumb?el('img'):el('strong','',(f.name.split('.').pop()||'F')[0].toUpperCase());if(f.thumb)icon.src=f.thumb;const label=el('span','',f.name);label.append(el('small','',Math.max(1,Math.round(f.size/1024))+' KB · '+(f.name.split('.').pop()||'文件').toUpperCase()));n.append(icon,label);if(remove){const b=el('button','','×');b.type='button';b.ariaLabel='移除 '+f.name;b.onclick=remove;n.append(b)}return n}
function drawFiles(box){box.replaceChildren(...files.map(f=>card(f,()=>{files=files.filter(v=>v!==f);refresh()})))}
function refresh(){const t=screen.querySelector('.work-thread textarea,.demo-input'),send=screen.querySelector('.work-submit,[data-action="发送"]');if(send){const ready=!!(t?.value.trim()||files.length);send.dataset.workReady=ready?'yes':'no';if(send.matches('button'))send.disabled=!ready||busy}const box=screen.querySelector('.work-files');if(box)drawFiles(box);if(t?.classList.contains('demo-input')){t.style.transform=files.length?'translateY(34px)':'';t.style.height=files.length?'24px':''}}
async function pick(image){const p=el('input');p.type='file';p.multiple=true;if(image)p.accept='image/*';p.onchange=async()=>{for(const f of p.files){if(files.length>=5||f.size>30*1024*1024){alert('最多添加 5 个附件，每个不超过 30 MB');break}const item={name:f.name,size:f.size};if(f.type.startsWith('image/')){try{const bmp=await createImageBitmap(f),c=document.createElement('canvas');c.width=c.height=100;const side=Math.min(bmp.width,bmp.height);c.getContext('2d').drawImage(bmp,(bmp.width-side)/2,(bmp.height-side)/2,side,side,0,0,100,100);item.thumb=c.toDataURL('image/jpeg',.8);bmp.close()}catch{}}else if(/\.(txt|md|csv|json)$/i.test(f.name))item.content=(await f.slice(0,30000).text());files.push(item)}refresh()};p.click()}
function side(){screen.querySelector('.work-side-list')?.remove();const list=el('aside','work-side-list');list.append(el('small','','历史对话'));threads.forEach(th=>{const b=el('button',th===current?'selected':'',th.title);b.onclick=()=>{current=th;files=[];draft='';show()};list.append(b)});screen.append(list)}
function show(){active=true;screen.querySelector('.work-thread')?.remove();const panel=el('section','work-thread'),log=el('div','work-log');log.setAttribute('role','log');panel.append(el('header','',current.title),log);
for(const m of current.messages){const n=el('div','work-msg '+m.role,m.text);(m.files||[]).forEach(f=>n.append(card(f)));log.append(n)}
const form=el('form'),box=el('div','work-files'),t=el('textarea'),actions=el('div','work-actions');t.placeholder='描述你想完成的工作';t.ariaLabel='对话内容';t.value=draft;t.oninput=()=>{draft=t.value;refresh()};for(const [label,id] of [['上传图片','108956'],['添加附件','108957']]){const b=el('button');b.type='button';b.ariaLabel=label;b.title=label;const src=screen.querySelector('[data-node-id$=";132:'+id+'"] img');if(src){const img=el('img');img.src=src.src;img.width=img.height=28;b.append(img)}else b.textContent=label;b.onclick=()=>pick(id==='108956');actions.append(b)}
const send=el('button','work-submit','↑');send.ariaLabel='发送';actions.append(send);form.append(box,t,actions);panel.append(form);screen.append(panel);form.onsubmit=e=>{e.preventDefault();submit(t.value)};side();refresh();log.scrollTop=log.scrollHeight;t.focus()}
async function submit(value){if(busy||(!value.trim()&&!files.length))return;
if(!current){current={title:(value.trim()||files[0].name).slice(0,36),messages:[]};threads.unshift(current)}
const thread=current;thread.messages.push({role:'user',text:value.trim(),files});files=[];draft='';busy=true;save();show();
let session;try{
const context=thread.messages.filter(m=>m.role!=='status').slice(-10).map(m=>({role:m.role,content:[m.text,...(m.files||[]).map(f=>f.content?.slice(0,2200)||('附件：'+f.name+'（仅文件信息）'))].join('\n')}));
const update=text=>{if(active&&current===thread){let n=screen.querySelector('.work-log .pending');if(!n){n=el('div','work-msg status pending');screen.querySelector('.work-log')?.append(n)}n.textContent=text}};
update('正在准备回复…');let reply;
const latest=thread.messages.at(-1),sheet=latest.files?.find(f=>/\.csv$/i.test(f.name)&&f.content);
if(sheet && sheet.size<=30000 && (!value.trim()||/分析|统计|概览|多少行/.test(value))){
 const rows=parseWorkCsv(sheet.content);const headers=rows.shift()||[];
 reply=sheet.name+' 共 '+rows.length+' 行数据、'+headers.length+' 列。\n列名：'+headers.join('、');
 for(let i=0;i<headers.length;i++){const cells=rows.map(r=>(r[i]||'').trim()).filter(Boolean);if(cells.length&&cells.every(v=>/^-?\d+(\.\d+)?$/.test(v))){const nums=cells.map(Number);reply+='\n'+headers[i]+'：最小 '+Math.min(...nums)+'，最大 '+Math.max(...nums)+'，合计 '+Number(nums.reduce((a,b)=>a+b,0).toFixed(4))}}
}else if(globalThis.LanguageModel && await LanguageModel.availability()==='available'){session=await LanguageModel.create();reply=await session.prompt(context)}
else{
if(!navigator.gpu||!await navigator.gpu.requestAdapter())throw Error('当前设备未启用 WebGPU。可在支持 WebGPU 的桌面浏览器中打开此对话。');
if(!engine){if(!confirm('首次使用需要下载本地对话模型（数百 MB）。下载后在本机生成回复，是否继续？'))throw Error('已取消下载，本次消息已保存。');
const {CreateMLCEngine}=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.80/lib/index.js');
engine=await CreateMLCEngine('Qwen2.5-0.5B-Instruct-q4f32_1-MLC',{initProgressCallback:p=>update(p.text)});
}
const result=await engine.chat.completions.create({messages:context,max_tokens:384});reply=result.choices[0].message.content
}
thread.messages.push({role:'assistant',text:reply})
}catch(e){thread.messages.push({role:'status',text:/^(当前设备|已取消下载)/.test(e.message)?e.message:'模型加载或回复失败，请检查网络和设备显存后重新发送。'})}finally{session?.destroy();busy=false;save();if(active&&current===thread)show()}}
function enabled(){return [home,data].includes(screen.firstElementChild?.getAttribute('data-node-id'))}
function mount(){if(!enabled()){screen.querySelector('.work-side-list')?.remove();screen.querySelector('.work-thread')?.remove();active=false;return}if(!active){const upload=screen.querySelector('[data-node-id$=";132:108956"]');const parent=upload?.parentElement?.parentElement;if(parent&&!parent.querySelector('.work-home-files')){const b=el('div','work-files work-home-files');parent.append(b)}const more=screen.querySelector('[data-action="更多功能"]');if(more&&screen.firstElementChild.dataset.nodeId===home)(more.closest('a')||more).style.display='none';side();refresh()}}
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&n.hasAttribute('data-node-id')))){active=false;current=null;files=[];draft='';mount()}}).observe(screen,{childList:true});
screen.addEventListener('input',e=>{if(enabled()&&e.target.matches('.demo-input'))refresh()});
screen.addEventListener('click',e=>{if(!enabled())return;const a=e.target.closest('[data-action]'),name=a?.dataset.action;if(name==='新对话'||name==='首页'){screen.querySelector('.work-thread')?.remove();active=false;current=null;draft='';files=[];return}if(active||!a)return;const id=a.dataset.nodeId||'';if(name==='发送'||/;132:10895[67]$/.test(id)){e.preventDefault();e.stopImmediatePropagation();if(name==='发送')submit(screen.querySelector('.demo-input')?.value||'');else pick(id.endsWith('6'))}},true);
screen.addEventListener('keydown',e=>{if(enabled()&&e.target.matches('.demo-input,.work-thread textarea')&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();e.stopImmediatePropagation();submit(e.target.value)}},true);
})();

workImageStyle.textContent+='[data-node-id="67:4854"]>*{visibility:hidden!important}[data-node-id="67:4854"]::after{content:"";position:absolute;inset:0;background:center/18px 18px no-repeat url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABDCAIAAACwSNTTAAADoklEQVR4nO2aTW6rMBDHp09v6+xrDoDz9qQHyAHqtN2myrocoEhZV4J1JdYVXVfxBZIDwAHqHAC6xwfIW1iyrJC22HykVPxXDjaDf4yxx+NcHA4H+I36c+4OdKURbGgawYamEWxoGsGGphFsaBrBhqYRrEcJIZob+dvcBABwzrMsy/NcCJHnebWB4zhBECCEvjCSZVkcx5zzsiwBwPM8Siml1K5LFw03mrI3aZp+2/Lx8fH+/v5klRBivV5vt9tqFaX02zdyUo08FkVRkiQ1G08mk5PXhRCr1YpzfrKWMVaW5fPzs2nf7MFub2+rvUEISQCMsX7ddd35fF41UqXyPM/zPM75breTV3a7XZqms9nMqHuWYFEUHfXG931CiNGYqVI9PT2pj4oxtl6vZTmOY1MwOJhrs9n805QkiYWRsixvbm50O5vN5qjNarWSVVdXV6b2bab7OI5VOQiC5XJpauFrXyl5nqfam64BxmCcczWhU0q7o5LPUmXTidEYTJ/Zr6+vTW+vT8UYUwuAcl19GYN9fHyo8nQ6NbrXiErNHABgsUwbg6lxiBBqcQ7UVaXqA0x9xP1QEUKCIDDtJPQTBDehenl5sYinoAmY4zh1mp2FCrr22LmooFOwM1JBp2Byc6V+9kkF3YExxvQdTc9U0B3YUTzZMxV0BLbdbr+NJzulgrZyHkdSe0QAeHh4qDaoSSWEYIwhhObzuSlzJ2D7/V4WXNetLnf1fRWGIWMMADjnpvFHJ0NRjcMmVABQFIUsfJYR+ULte0wIIfNnAEAIUdf3+32SJNIDqrbd70pX+2D62y2KIgxDIYTMOurNOqWCLsB0AN0/uqyzhfXVPpj6ME4KY+z7vnV+t77swU6msqGSUQQAhJDjOK7rLhYLo03+Z4+oo/Y9Jr2R5znGeDqdSqrWn/KtjMFUL7/Ih7U10ux261LG65h6hkWuz0j6smHhc2Owy8tLVX5/fze9vb70ZaMPMD2HrofwrUtfKvrIKxJCFFuWZa+vr6YW6kiPUTDGegRTUzaxoh6wh2HYOluSJFEUqZ++71sYsTzRPOKhlC4WC9d1mwQTQgjO+dH56HK5tMsr2h/V3t3dVSePyWQi2arL9GeSkYo+ByoRQt7e3uy61+gMuotxqGTtK6mmh+uMsTiOm8Q+VcnzUYuZUFdTMCnOeZqmeZ4XRWG3amOMZfA1m80s5sCq2gH7gfqJ/8xpRSPY0DSCDU0j2NA0gg1NvxbsP1xY6yX7fTSbAAAAAElFTkSuQmCC);pointer-events:none}[data-node-id="I89:15995;122:9462"]>*{visibility:hidden!important}[data-node-id="I89:15995;122:9462"]::after{content:"";position:absolute;inset:0;background:center/18px 18px no-repeat url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAIAAABLHyEMAAADCklEQVR4nO2a3bGqMBSF451bQKzghArADmIF2gF2AB0QO8AKohWAFWAHaAVgBYkVcB+cyWT4SQKJl+MM68mRmP25s0hCNqumacB36s/cANO1oM+hBX0OLehzaEGfQ1+M/vejvXPOOecAAAghhNBx780HxBhLkgQhJAcKgoBS6jCKe/QsyxQJRggVReEkkGN0QojJUCdJYh/LGTpjbLfbyXwY4zRNi6IoioJS+vPzI1+N45gxZhPRDXpVVS2yNE27zVpjghCq63pyUAfoRVHI5la7Ocsy+U/aWN8WvZVI3/e1iewO0TTrT0dnjIVhKBNEUWRoX8bY4XCwtP5EdENzq2Vp/SnoLXNDCCf7tWv9LMsMfzsafYK51Zps/RHoXXOHYWg5N4ue4ziWez4cDtqeTdGrqvJ939Lcao21vhG6Q3NrA5lbX4+eZZlbc6vVtf4QvQa91ZErc6vVsj6EsDeoBl2+L51s98wlW783tAZd3JoY448AKoUxFqbvXtU8mz4ej/eH/X6vbvkJiTGv67p7VYUu/6A1M/4GffGJwII+hxb0ObSgz6EFfQ4t6HNoQZdECPE8bzUgz/MIIe96ga0U2+WqqkQzw4dRscNWCyFk8rRFKVVwusz68Xi83W4mLeu6Ph6PluFc1pJEkhBCSZL0tiGEPJ9PAMD5fE6SxKbA5Aydc/5mAgAQQlqHTUIIoe12K9rboDszjHzntU4jZMm1McaYTURT9NfrZRPmE1KhyxlyM505lSbrYujLsvw8TFtivmqVYN/SoIt5+nK5/OfE13Ut0HuXCw26KJtwzu1n4lFK01RMWf2nQKMWSEXFx3DpNWnGGIuiSDTrPfpqmkY/r1NKN5vN2y1pmuZ5HoZhdwTzPBef1+u1tlsAwPV6bX3DOb/f76fTSZgTQji4Qmuz3jRNWZbma8dQkoQM9zlv7vv9PtTPiKqGYqGRlee5k0RgjB1UNYQopYqcBUFguMGsqioIgqFMY4xN6nirZtI7vb1Hr72zr0LiRZ9pnUxE/w1aHvDm0II+h74Y/R/yaLo2C+oYgQAAAABJRU5ErkJggg==);pointer-events:none}[data-node-id="I493:15427;132:107543"]>*{visibility:hidden!important}[data-node-id="I493:15427;132:107543"]::after{content:"";position:absolute;inset:0;background:center/14px 14px no-repeat url(data:image/png;base64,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);pointer-events:none}[data-node-id="375:35309"]>*{visibility:hidden!important}[data-node-id="375:35309"]::after{content:"";position:absolute;inset:0;background:center/24px 24px no-repeat url(data:image/png;base64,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);pointer-events:none}';

function parseWorkCsv(text){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
 else if(!quoted&&c===','){row.push(cell);cell=''}
 else if(!quoted&&(c==='\r'||c==='\n')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=''}
 else cell+=c}
 row.push(cell);if(row.some(v=>v.trim()))rows.push(row);return rows
}
