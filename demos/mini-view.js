(() => {
  const id=document.querySelector('main[data-demo]').dataset.demo;
  const frame=document.querySelector('.viewer-display iframe');
  const channels=new URL('hengshenghuo/channels/', document.currentScript.src);
  const packed={book:['novel',2],drama:['drama',7]}[id];
  const exit=()=>location.assign(['auto','installment'].includes(id)?'../../#project/'+id:'../../cases/'+id+'/');
  if(id==='arcade'){
    const artwork=new URL('../cases/arcade/assets/home.webp',document.currentScript.src).href;
    frame.addEventListener('load',()=>{
      const doc=frame.contentDocument;
      const app=doc?.querySelector('#app');
      if(!app)return;
      const style=doc.createElement('style');
      style.textContent='.design-home{position:absolute;inset:0;z-index:4;background:white}.design-home img{display:block;width:100%;height:100%}.design-home button{position:absolute;background:transparent;border:0;padding:0}.design-home button:focus-visible{outline:2px solid #0865fe}';
      doc.head.append(style);
      function syncHome(){
        if(!app.querySelector('.welcome')||app.querySelector('.design-home'))return;
        const view=doc.createElement('section');
        view.className='design-home';
        const image=doc.createElement('img');
        image.alt='小橙游艺首页';
        image.src=artwork;
        image.onerror=()=>{observer.disconnect();view.remove()};
        view.append(image);
        for(const [label,action,left,top,width,height] of [
          ['退出小程序','close',72,4,24,8],['扫码购买','scan',0,12,100,37],
          ['我的订单','orders',3,49,47,12],['购币记录','records',50,49,47,12],
          ['查看游加豆','coins',3,61,94,6],['首页','tab',0,92,50,7],['我的','tab',50,92,50,7]
        ]){
          const button=doc.createElement('button');
          button.type='button';
          button.setAttribute('aria-label',label);
          button.dataset.act=action;
          if(action==='tab')button.dataset.value=label==='我的'?'my':'home';
          Object.assign(button.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
          view.append(button);
        }
        app.append(view);
      }
      const observer=new MutationObserver(syncHome);
      observer.observe(app,{childList:true});
      syncHome();
    });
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
      if(current===generation)frame.srcdoc='<html lang="zh-CN"><p role="alert">加载失败。</p><button onclick="parent.postMessage({type:&quot;mini:retry&quot;},location.origin)">重新加载</button></html>';
    }
  }
  if(packed)load();
  window.addEventListener('message',event=>{
    if(packed&&event.source===frame.contentWindow&&event.origin===location.origin&&event.data?.type==='mini:retry')load();
    if(event.source===frame.contentWindow&&event.origin===location.origin&&['henglife:close-channel','hsh:back'].includes(event.data?.type))exit();
  });
})();
