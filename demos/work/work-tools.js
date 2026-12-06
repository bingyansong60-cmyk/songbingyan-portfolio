(() => {
'use strict';
const screen=document.getElementById('screen');
const ids={'493:17478':'ppt','493:17488':'data','493:19606':'copy','493:18991':'image','493:19049':'image'};
const elem=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
function button(text,fn){const b=elem('button','',text);b.type='button';b.onclick=fn;return b}
function select(label,items){const s=elem('select');s.ariaLabel=label;for(const v of items)s.add(new Option(v,v));return s}
const libs={};
function library(name){if(!libs[name])libs[name]=new Promise((ok,no)=>{const s=elem('script');s.src='vendor/'+name+'.js';s.onload=ok;s.onerror=()=>{delete libs[name];no(Error('组件未加载，请重试'))};document.head.append(s)});return libs[name]}
function download(blob,name){const a=elem('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
const phrases=t=>t.split(/[\n。；;！？]+/u).map(x=>x.trim()).filter(Boolean);
function outline(text,kind){
 const lines=phrases(text),title=(lines.shift()||text).slice(0,60);
 const subjects=lines.length?lines:[title];
 const headings={'总结汇报':['工作重点','进展与复盘','下一步安排'],'公众演讲':['开场问题','核心观点','行动邀请'],'教学课件':['学习目标','课堂练习','课后复习'],'方案策划':['项目目标','执行步骤','验收方式'],'读书分享':['阅读主题','重点摘记','讨论问题']}[kind];
 const slides=[{title,body:kind}];
 for(const [i,h] of headings.entries()){
 const subset=subjects.filter((_,j)=>j%3===i);
 let body=subset.join('\n');if(!body)body=i===1?'围绕「'+title+'」讨论实施方法，列出需要核实的条件。':'确认「'+title+'」的负责人、交付时间与验收标准。';
 slides.push({title:h,body});
 }return slides;
}
const palette={'数据洞察':'0865FE','轻量简报':'497B73','稳健商务':'19334D','深色专业':'202735'};
async function exportDeck(slides,style){
 await library('pptxgen.bundle');const deck=new PptxGenJS();deck.layout='LAYOUT_WIDE';deck.title=slides[0].title;
 slides.forEach((s,i)=>{const p=deck.addSlide(),dark=i===0||style==='深色专业';p.background={color:dark?palette[style]:'FFFFFF'};
 p.addText(s.title,{x:.8,y:1.15,w:11.7,h:1.5,fontSize:i?33:43,bold:true,color:dark?'FFFFFF':palette[style],fit:'shrink',margin:0});
 p.addText(s.body,{x:.83,y:3,w:11.5,h:3.45,fontSize:23,breakLine:false,color:dark?'F0F3F9':'242832',fit:'shrink',margin:0});
 p.addText(String(i+1),{x:11.6,y:6.85,w:.8,h:.24,fontSize:11,color:dark?'EEEEEE':'666666',align:'right'})});
 await deck.writeFile({fileName:(slides[0].title.replace(/[\\/:*?"<>|]/g,'').slice(0,55)||'演示文稿')+'.pptx'});
}
function numeric(s){const t=String(s??'').trim();return /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)?Number(t):NaN}
async function readTable(file,text,sheet){
 let rows,names=[];
 if(file&&/\.xlsx?$/i.test(file.name)){await library('xlsx.full.min');const book=XLSX.read(await file.arrayBuffer(),{type:'array',sheetRows:10002});names=book.SheetNames;
 rows=XLSX.utils.sheet_to_json(book.Sheets[names.includes(sheet)?sheet:names[0]],{header:1,defval:'',blankrows:false})}
 else {const raw=file?await file.text():text;rows=parseWorkCsv(raw.trim().replace(/^\uFEFF/,''))}
 if(rows.length<2||rows[0].length<2)throw Error('请上传 CSV、Excel，或粘贴包含表头和数据行的 CSV。');
 if(rows.length>10001)throw Error('当前支持每张表最多 10,000 行，请拆分后分析。');
 const [head,...values]=rows;if(values.some(r=>r.length>head.length))throw Error('数据列超出表头，请检查分隔符。');
 return {head:head.map(String),values,names};
}
function copyText(input,channel,tone,length){
 const [topic,...details]=phrases(input),lead=topic.replace(/^(?:帮我|请)?(?:写一篇|写一段|撰写)\s*/,'');
 const short=length==='简短',info=details.join('。')||lead;
 const title=channel==='朋友圈'?lead:channel==='活动推广'?lead+'｜活动预告':lead+'，值得关注的细节';
 const body=tone==='轻松'?('今天想聊聊'+lead+'。'):(tone==='极简'?lead+'。':'这次关注的是'+lead+'。');
 const close=channel==='活动推广'?'想参加的话，可以先收藏这条活动信息。':channel==='朋友圈'?'也想听听你的看法。':'你最关心哪一部分？欢迎留言。';
 return title+'\n\n'+body+(details.length?'\n'+info+'。':'')+(short?'':'\n\n'+close)
}
async function poster(prompt,ratio,reference,lettering){
 const [a,b]=ratio.split(':').map(Number),c=elem('canvas');c.width=Math.round(1800*a/Math.max(a,b));c.height=Math.round(1800*b/Math.max(a,b));const g=c.getContext('2d'),w=c.width,h=c.height;
 let seed=2166136261;for(const ch of prompt)seed=Math.imul(seed^ch.codePointAt(0),16777619);const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const night=/夜|星|月|宇宙/.test(prompt),sea=/海|浪|水|江/.test(prompt),mountain=/山|林|峰/.test(prompt),flowers=/花|春|植物/.test(prompt);
 const hue=/蓝/.test(prompt)?215:/绿/.test(prompt)?145:/红/.test(prompt)?355:/紫/.test(prompt)?275:/橙|夕阳/.test(prompt)?25:sea?202:mountain?165:flowers?335:random()*360;
 const col=(shift,s,l)=>'hsl('+((hue+shift+360)%360)+' '+s+'% '+l+'%)';
 const sky=g.createLinearGradient(0,0,w*.2,h);sky.addColorStop(0,col(10,55,night?13:81));sky.addColorStop(1,col(-28,68,night?33:96));g.fillStyle=sky;g.fillRect(0,0,w,h);
 function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()}
 if(night)for(let i=0;i<110;i++)circle(random()*w,random()*h*.7,1+random()*3,'#fffc');
 if(flowers){for(let i=0;i<28;i++){const x=random()*w,y=random()*h,r=(.02+random()*.05)*w;for(let j=0;j<6;j++)circle(x+Math.cos(j*Math.PI/3)*r,y+Math.sin(j*Math.PI/3)*r,r*.75,col(random()*36,68,68+18*random()));circle(x,y,r*.45,'#ffe699')}}
 else {circle(w*(.55+random()*.3),h*(.19+random()*.13),Math.min(w,h)*.095,night?'#fff4ce':'#ffe6b4');
 for(let i=0;i<6;i++){g.fillStyle=col(i*3,sea?60:38,65-i*7);g.beginPath();g.moveTo(0,h);const phase=random()*5;
 for(let j=0;j<=100;j++){const x=j/100;let v=Math.sin(x*7+phase)*.045+Math.sin(x*14+phase)*.025;if(mountain)v+=Math.abs(Math.sin(x*9+phase))*.09;if(sea)v*=.46;g.lineTo(x*w,h*(.46+i*.085+v))}g.lineTo(w,h);g.fill()}}
 if(reference){const photo=await createImageBitmap(reference);try{const zoom=Math.max(w/photo.width,h/photo.height);g.drawImage(photo,(w-photo.width*zoom)/2,(h-photo.height*zoom)/2,photo.width*zoom,photo.height*zoom)}finally{photo.close()}}
 if(lettering||(!night&&!sea&&!mountain&&!flowers)){const m=w*.078,size=Math.min(w,h)*.078;g.font='600 '+size+'px sans-serif';const title=prompt.replace(/^(?:生成|设计|制作)(?:一张|一个|一幅)?/,'');const lines=[];let line='';for(const ch of title){if(g.measureText(line+ch).width>w-2*m&&line){lines.push(line);line=''}line+=ch}if(line)lines.push(line);const rows=lines.slice(0,5),start=h*.84-rows.length*size*1.2;const shade=g.createLinearGradient(0,Math.max(0,start-size*2),0,h);shade.addColorStop(0,'#0000');shade.addColorStop(1,'#000b');g.fillStyle=shade;g.fillRect(0,Math.max(0,start-size*2),w,h);g.fillStyle='white';rows.forEach((v,i)=>g.fillText(v,m,start+(i+1)*size*1.2))}
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('图片导出失败')),'image/png'))
}
const css=elem('style');css.textContent=`
.wt-form{display:flex;flex-direction:column;box-sizing:border-box;width:942px;height:124px;background:white;border:1px solid #eee;border-radius:25px;padding:14px 16px;box-shadow:0 4px 24px #00000009;color:#101010;font:14px/1.5 -apple-system,"PingFang SC",sans-serif}
.wt-form textarea{width:100%;min-height:0;flex:1;resize:none;outline:none;background:transparent;font-size:16px}.wt-foot,.wt-actions{display:flex;align-items:center;gap:10px}.wt-foot output{flex:1;color:#777;font-size:12px}.wt-foot select,.wt-actions select,.wt-actions button,.wt-foot button{cursor:pointer;border:1px solid #eee;border-radius:18px;padding:4px 10px;background:white}.wt-foot select{background:#eff5ff;color:#076ad0}.wt-foot .go{background:#111;color:white;border:0;border-radius:50%;width:28px;height:28px;padding:0}.wt-foot .go:disabled{background:#999}.wt-panel{position:absolute;z-index:7;left:338px;right:0;top:57px;bottom:0;background:white;overflow:auto;padding:36px 80px 50px;color:#111;font:16px/1.65 -apple-system,"PingFang SC",sans-serif}.wt-panel h2{font-size:24px;font-weight:600;margin:20px 0}.wt-panel h3{font-weight:600;margin:16px 0 6px}.wt-panel pre{font:inherit;white-space:pre-wrap}.wt-panel article{border:1px solid #eee;padding:14px 18px;border-radius:12px;margin:12px 0}.wt-panel input,.wt-panel textarea{display:block;width:100%;padding:7px;background:#fafafa}.wt-panel textarea{min-height:65px}.wt-panel table{border-collapse:collapse;width:100%;font-size:14px}.wt-panel th,.wt-panel td{padding:8px;text-align:left;border-bottom:1px solid #eee}.wt-panel img{display:block;max-width:100%;max-height:480px;margin:18px auto;object-fit:contain}.wt-actions{flex-wrap:wrap}.wt-user{margin-left:auto;max-width:74%;width:fit-content;padding:8px 14px;background:#e5f3ff;border-radius:14px 5px 14px 14px;white-space:pre-wrap}.wt-panel progress{width:170px}
`;document.head.append(css);
function mount(root,type){
 if(root.querySelector(".wt-form"))return;root.dataset.workTool=type;
 const key=root.dataset.nodeId;
 const target=type==='image'?[...root.children].find(n=>n.className?.includes?.('top-[212px]')&&n.className.includes('left-[418px]')):type==='copy'?root.querySelector('[data-node-id="493:19607"]'):root.querySelector('[data-node-id="'+(type==='ppt'?'493:17481':'493:17491')+'"]')?.lastElementChild;
 if(!target)return;
 screen.querySelectorAll(':scope > .demo-bottom-input,:scope > .demo-send,:scope > .work-side-list').forEach(n=>n.remove());
 const note=root.querySelector('[data-node-id="493:17485"]');if(note)note.style.display='none';
 if(type==='copy')for(const n of root.children){if(/^493:196(4[2-9]|5[0-7])$/.test(n.dataset.nodeId||''))n.hidden=true}
 if(type==='image'){const pop=root.querySelector('[data-node-id="493:19019"]');if(pop)pop.style.display='none'}
 const form=elem('form','wt-form'),t=elem('textarea'),foot=elem('div','wt-foot'),msg=elem('output'),go=elem('button','go','↑');go.ariaLabel='生成';go.type='submit';msg.setAttribute('role','status');
 const kinds=['总结汇报','公众演讲','教学课件','方案策划','读书分享'];
 const options=type==='image'?['1:1','3:4','16:9','4:3','9:16']:type==='copy'?['朋友圈','小红书','活动推广']:kinds;
 const mode=select(type==='image'?'画面比例':'场景',options),tone=select('风格',['自然','轻松','极简']),length=select('字数',['标准','简短']);
 t.placeholder={ppt:'请简述汇报主题、对象和要点，每行可填写一个要点',data:'上传表格并输入分析问题，或直接粘贴 CSV 数据',copy:'输入主题、受众和想突出的一两个细节',image:'描述一幅插画，例如：蓝色海浪、夜晚的山峰、春天的花朵'}[type];t.ariaLabel=t.placeholder;
 if(type==='image')mode.value='9:16';
 const fileInput=elem('input');fileInput.type='file';fileInput.hidden=true;fileInput.accept=type==='image'?'image/jpeg,image/png,image/webp':type==='data'?'.csv,.xlsx,.xls':'.txt,.md';let file=null,busy=false;
 const sync=()=>go.disabled=busy||(!file&&!t.value.trim());t.oninput=sync;fileInput.onchange=()=>{file=fileInput.files[0];msg.textContent=file?.name||'';sync()};
 foot.append(mode);if(type==='copy')foot.append(tone,length);foot.append(msg);
 let lettering=false;
 if(type==='image'){const title=button('T',()=>{lettering=!lettering;title.setAttribute('aria-pressed',lettering);title.style.background=lettering?'#eff5ff':'white'});title.ariaLabel='在图片中排入描述文字';foot.insertBefore(title,msg)}
 if(type!=='copy'){const label=type==='image'?'上传参考图':'添加附件';const upload=button(label,()=>fileInput.click());upload.ariaLabel=label;upload.title=label;
 const original=document.querySelector(type==='image'?'[data-node-id$=";132:108956"] img':'[data-node-id$=";132:108957"] img');
 {const icon=elem('img');icon.alt='';icon.src=asset(type==='image'?'cb95aca4-3677-44f2-a4ca-3d4aa62091ad.svg':'be1e4efa-ae5d-4bb6-b65e-33322517cc46.svg');icon.width=icon.height=24;upload.replaceChildren(icon);upload.style.border='0'}foot.append(upload,fileInput)}
 foot.append(go);form.append(t,foot);target.replaceChildren(form);sync();
 root.querySelectorAll('[data-node-id="304:10482"] p').forEach(p=>{if(options.includes(p.textContent.trim()))p.parentElement.addEventListener('click',e=>{e.stopPropagation();mode.value=p.textContent.trim();t.focus()},true)});
 function panel(title){const p=elem('section','wt-panel'),actions=elem('div','wt-actions');actions.append(button('返回编辑',()=>p.remove()));p.append(actions,elem('h2','',title));root.append(p);return [p,actions]}
 form.onsubmit=async e=>{e.preventDefault();if(go.disabled)return;busy=true;sync();const text=t.value.trim();let opened=null;
 try{if(file&&file.size>8*1024*1024)throw Error('请选择 8 MB 以内的文件。');
 if(type==='ppt'){const source=[text,file?await file.text():''].filter(Boolean).join('\n');let slides=outline(source,mode.value);
 if(globalThis.LanguageModel&&await LanguageModel.availability()==='available'){let model;try{msg.textContent='正在整理大纲…';model=await LanguageModel.create();const raw=await model.prompt('根据材料生成四至六页'+mode.value+'。只输出 JSON 数组，每页含字符串 title 和 body，不虚构数字。材料：'+source.slice(0,12000));const list=JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1));if(Array.isArray(list)&&list.length>=2&&list.length<=12&&list.every(s=>typeof s.title==='string'&&typeof s.body==='string'))slides=list}catch{}finally{model?.destroy()}}const [p,a]=panel('演示文稿大纲');opened=p;const theme=select('视觉风格',Object.keys(palette));a.append(theme,button('下载 PPTX',async ev=>{const b=ev.currentTarget;b.disabled=true;try{await exportDeck(slides,theme.value)}catch(err){p.append(elem('p','',err.message))}finally{b.disabled=false}}));slides.forEach((s,i)=>{const row=elem('article'),title=elem('input'),body=elem('textarea');title.value=s.title;body.value=s.body;title.ariaLabel='第 '+(i+1)+' 页标题';body.ariaLabel='第 '+(i+1)+' 页内容';title.oninput=()=>s.title=title.value;body.oninput=()=>s.body=body.value;row.append(title,body);p.append(row)})}
 else if(type==='data'){const table=await readTable(file,text);const [p,a]=panel('数据分析结果');opened=p;const section=elem('div');p.append(section);const render=({head,values})=>{section.replaceChildren(elem('p','',values.length+' 行数据 · '+head.length+' 列'));let matches=head.map((v,i)=>text.includes(v)?i:-1).filter(i=>i>=0);if(!file)matches=[];const lines=[];for(let i=0;i<head.length;i++){if(matches.length&&!matches.includes(i))continue;const nums=values.map(r=>numeric(r[i])).filter(Number.isFinite);if(!nums.length)continue;const sum=nums.reduce((a,b)=>a+b,0);const v=head[i]+'：合计 '+Number(sum.toFixed(4))+'，平均 '+Number((sum/nums.length).toFixed(4))+'，最小 '+Math.min(...nums)+'，最大 '+Math.max(...nums);lines.push(v);section.append(elem('article','',v))}
 const numericIndex=head.findIndex((_,i)=>values.some(r=>Number.isFinite(numeric(r[i])))),keyIndex=head.findIndex((_,i)=>i!==numericIndex&&values.some(r=>!Number.isFinite(numeric(r[i]))));
 if(numericIndex>=0&&keyIndex>=0){const groups=new Map();for(const r of values){const k=String(r[keyIndex]??''),v=numeric(r[numericIndex]);if(k&&Number.isFinite(v))groups.set(k,(groups.get(k)||0)+v)}const entries=[...groups].sort((a,b)=>b[1]-a[1]).slice(0,8);if(entries.length){section.append(elem('h3','',head[keyIndex]+' · '+head[numericIndex]+'合计'));const max=Math.max(1,...entries.map(x=>Math.abs(x[1])));for(const [name,v] of entries){const line=elem('div');const bar=elem('progress');bar.max=max;bar.value=Math.abs(v);line.append(elem('span','',name+'　'),bar,elem('span','', '　'+Number(v.toFixed(4))));section.append(line)}}}
 if(!lines.length)section.append(elem('p','','当前列没有可汇总的数值。'));const grid=elem('table');[head,...values.slice(0,25)].forEach((r,j)=>{const tr=elem('tr');for(const v of r)tr.append(elem(j?'td':'th','',String(v??'')));grid.append(tr)});section.append(grid);section.append(button('下载分析结果',()=>download(new Blob([[values.length+' 行数据',...lines].join('\n')],{type:'text/plain;charset=utf-8'}),'数据分析.txt')))};
 if(table.names.length>1){const sheets=select('工作表',table.names);a.append(sheets);sheets.onchange=async()=>render(await readTable(file,text,sheets.value))}render(table)}
 else if(type==='copy'){let result=copyText(text,mode.value,tone.value,length.value);
 if(globalThis.LanguageModel&&await LanguageModel.availability()==='available'){let model;try{msg.textContent='正在撰写…';model=await LanguageModel.create();result=await model.prompt('请为'+mode.value+'撰写中文文案，语气'+tone.value+'，长度'+length.value+'。仅使用用户给出的事实，直接输出标题和正文。素材：'+text)}catch{}finally{model?.destroy()}}root.querySelector('.wt-copy-result')?.remove();const [p,a]=panel('已完成');p.classList.add('wt-copy-result');p.style.bottom='160px';opened=p;p.insertBefore(elem('div','wt-user',text),p.firstChild);p.append(elem('pre','',result));a.append(button('复制文案',async ev=>{const b=ev.currentTarget;try{await navigator.clipboard.writeText(result);b.textContent='已复制'}catch{b.textContent='请选中文字复制'}}),button('下载文案',()=>download(new Blob([result],{type:'text/plain;charset=utf-8'}),'文案.txt')))}
 else{const blob=await poster(text||file?.name||"插画",mode.value,file,lettering);const [p,a]=panel(text);opened=p;const img=elem('img');img.alt=text;const reader=new FileReader();reader.onload=()=>img.src=reader.result;reader.readAsDataURL(blob);p.append(img);a.append(button('下载 PNG',()=>download(blob,'插画.png')));await storeImage({id:crypto.randomUUID(),title:text||file?.name||"插画",blob});a.append(button('我的资产',openWorkAssetLibrary))}
 }catch(err){msg.textContent=err.message;opened?.remove()}finally{busy=false;sync()}};
 t.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!go.disabled)form.requestSubmit()}};
}
const check=()=>{const root=screen.firstElementChild,type=ids[root?.dataset.nodeId];if(type)mount(root,type)};
new MutationObserver(check).observe(screen,{childList:true,subtree:true});check();
})();
