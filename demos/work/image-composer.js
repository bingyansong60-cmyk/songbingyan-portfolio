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
