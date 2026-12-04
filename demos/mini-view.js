(() => {
  const id=document.querySelector('main[data-demo]').dataset.demo;
  const frame=document.querySelector('.viewer-display iframe');
  const channels=new URL('hengshenghuo/channels/', document.currentScript.src);
  const packed={book:['novel',2],drama:['drama',7]}[id];
  const exit=()=>location.assign(['auto','installment'].includes(id)?'../../#project/'+id:'../../cases/'+id+'/');
  const host=frame.parentElement;
  host.style.display='flex';
  host.style.flexDirection='column';
  frame.style.cssText='flex:1;min-height:0;width:100%;height:0;border:0';
  if(id!=='arcade'){
    const bar=document.createElement('div');
    bar.style.cssText='flex:none;display:flex;justify-content:flex-end;align-items:center;padding:5px 10px;background:#fff';
    const capsule=document.createElement('div');
    capsule.style.cssText='display:flex;align-items:center;border:1px solid #ddd;border-radius:20px';
    const restart=()=>{if(packed)load();else frame.contentWindow.location.reload();};
    for(const [name,glyph,action] of [['重新体验','•••',restart],['退出小程序','◎',exit]]){
      const b=document.createElement('button');
      b.type='button';b.title=name;b.setAttribute('aria-label',name);b.textContent=glyph;
      b.style.cssText='width:35px;height:26px;border:0;background:none;color:#191919;font:600 15px system-ui;cursor:pointer';
      b.onclick=action;capsule.append(b);
    }
    bar.append(capsule);host.prepend(bar);
  }
  let generation=0;
  async function load(){
    const current=++generation;
    const [key,count]=packed;
    try{
      const parts=await Promise.all(Array.from({length:count},async(_,i)=>{
        const response=await fetch(new URL(key+'.'+i+'.txt',channels));
        if(!response.ok)throw Error('missing channel part');
        return response.text();
      }));
      if(current!==generation)return;
      const html=parts.join('');
      if(!/^\s*<!doctype html/i.test(html))throw Error('invalid channel');
      frame.srcdoc=html.replace(/<head>/i,'<head><base href="'+new URL('../',channels).href+'">');
    }catch{
      if(current===generation)frame.srcdoc='<html lang="zh-CN"><p role="alert">加载失败，请点击右上角 ••• 重试。</p></html>';
    }
  }
  if(packed)load();
  window.addEventListener('message',event=>{
    if(event.source===frame.contentWindow&&event.origin===location.origin&&['henglife:close-channel','hsh:back'].includes(event.data?.type))exit();
  });
})();
