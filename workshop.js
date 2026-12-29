'use strict';
const act=(id,fn)=>$(id).onclick=fn;
const bySlot=()=>[...items].sort((a,b)=>a.s-b.s);
const rangeText=(s,w)=>String(s+1).padStart(2,'0')+(w>1?'–'+String(s+w).padStart(2,'0'):'');
const slug=()=>doc.title.replace(/[^а-яА-ЯёЁa-zA-Z0-9_-]+/g,'-').slice(0,40)||'project';
function removeSelected(){
 const next=items.filter(o=>o.id!==sel),retained=Cables.retain(wires,next);
 if(retained.length===wires.length){change(next);return}
 show('Убрать аппарат?','<p>Вместе с ним будет удалено проводов — '+(wires.length-retained.length)+'. Это можно отменить.</p><button id="deleteConnected" class="risk">Удалить вместе с проводами</button><button id="keep">Оставить</button>');
 act('deleteConnected',()=>{modal.close();change(next)});act('keep',()=>modal.close())
}
for(const [color,title] of Object.entries(Cables.palette)){
 const b=document.createElement('button');b.title=title;b.setAttribute('aria-label',title);
 b.dataset.color=color;b.style.setProperty('--swatch',color);
 b.onclick=()=>{
  const idx=wireUI.chosen;wireUI.color=color;
  if(idx>=0&&wires[idx]?.color!==color){
   change(items,wires.map((w,i)=>idx===i?{...w,color}:w));wireUI.chosen=idx
  }
  wireControls();refresh()
 };
 $('swatches').append(b)
}
// Catalog and exact-key searching (including Cyrillic keyboard variations).
function matchesPart(k,needle){
 const d=S[k],g=Kit.group[k];
 const meter=Kit.meters[k],alias=meter?'счётчик электричества электроэнергии электросчётчик кВтч '+(meter[0]===1?'однофазный 1ф':'трёхфазный 3ф')+' '+(meter[1]===1?'однотарифный 1т':'двухтарифный 2т многотарифный'):'';
 const text=compact([alias,d[0],d[3],d[4],d[5],Kit.classes[g],d[1]+' модуля',g==='breaker'?d[1]+'P':'',g==='rcbo'?'АВДТ':'',g==='switch'?'выключатель нагрузки':'',g==='rcd'?'ВДТ':''].join(' '));
 return needle.trim().split(/\s+/).every(t=>text.includes(compact(t)))
}
function openCatalog(initial='all',term=''){
 let cat=initial;
 show('Каталог оборудования','<div class="filter">'+ic('search')+'<input id="findPart" aria-label="Поиск по каталогу" type="search" placeholder="Название, C16, УЗО или артикул"></div><div class="categories" id="categories"></div><div class="line catmeta"><small id="found"></small><button id="remaining" title="Изменить размер щита"></button></div><div id="results"></div><div class="line catfoot"><div><small>'+esc(city)+'</small><strong id="subsum"></strong></div><button id="doneParts" class="blue">К щиту</button></div>');
 modal.className='wide partsModal';const input=$('findPart');input.value=term;
 const cats={all:'Все',breaker:Kit.classes.breaker,meter:Kit.classes.meter,...Kit.classes};
 for(const [g,name] of Object.entries(cats)){
  const b=document.createElement('button');b.textContent=name;b.dataset.group=g;b.onclick=()=>{cat=g;list();$('results').scrollTop=0};$('categories').append(b)
 }
 function list(){
  const target=$('results'),scroll=target.scrollTop;
  const {p,qty,missing,sum}=totals();
  const found=K.filter(k=>(cat==='all'||Kit.group[k]===cat)&&matchesPart(k,input.value));
  $('categories').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===cat)));
  $('found').textContent='Найдено '+found.length+' из '+K.length;
  $('remaining').textContent='Размер щита · свободно '+free(items,1).length+'/'+Kit.box.total+' ›';
  $('remaining').onclick=()=>sizePicker(()=>openCatalog(cat,input.value));
  $('subsum').textContent=(missing.length?(sum?'от '+money(sum):'Нет цен'):money(sum))+' · аппараты';
  target.replaceChildren();
  if(!found.length){target.innerHTML='<div class="nohits">В этой категории совпадений нет.<button id="resetFind">Сбросить фильтры</button></div>';act('resetFind',()=>{cat='all';input.value='';list()});return}
  for(const k of found){
   const d=S[k],i=K.indexOf(k),can=free(items,d[1]).length>0;
   const row=document.createElement('article');row.className='product'+(qty[i]?' added':'');
   const sku=d[4]?' · '+refName(k):' · '+d[3];
   const available=can?d[1]+' мод.'+sku:'Нужно '+d[1]+' мест подряд'+sku;
   row.innerHTML='<canvas aria-hidden="true"></canvas><div class="protext"><b>'+d[0]+'</b><small '+(can?'':'class="risk"')+'>'+available+'</small><button class="proprice" title="Изменить цену">'+(p[i]==null?'Указать цену':money(p[i]))+'</button></div><div class="actions"><button aria-label="Добавить · '+d[0]+'" '+(can?'':'disabled')+'>Добавить</button>'+(qty[i]?'<span>'+qty[i]+' на щите</span>':'')+'</div>';
   target.append(row);Kit.thumb(row.querySelector('canvas'),k);
   row.querySelector('.actions button').onclick=()=>addPart(k);
   row.querySelector('.proprice').onclick=()=>singlePrice(k,()=>openCatalog(cat,input.value),scroll)
  }
  target.scrollTop=scroll
 }
 input.oninput=()=>{list();$('results').scrollTop=0};act('doneParts',()=>modal.close());list()
}
function singlePrice(k,returnTo,scroll){
 const i=K.indexOf(k),q=profile(),amounts=priceList(),d=S[k],link=priceURL(k);
 show('Цена за штуку','<p>'+esc(city)+' · '+d[0]+'</p><p class="short">'+(link?'<a target="_blank" rel="noopener noreferrer" href="'+link+'">'+esc(refName(k))+' · проверить цену ↗</a>':'Типовой аппарат. Сверьте характеристики со своим прайсом.')+'</p><input aria-label="Цена в рублях" id="onePrice" inputmode="decimal" value="'+(amounts[i]??'')+'" placeholder="Укажите цену в рублях"><p class="short" id="onemsg">Изменится только ваш прайс для этого проекта и города.</p><button class="blue" id="oneSave">Сохранить</button><button id="oneCancel">К каталогу</button>');
 function resume(){returnTo();$('results').scrollTop=scroll}
 act('oneCancel',resume);act('oneSave',()=>{
  const n=val($('onePrice').value);if(Number.isNaN(n)){$('onemsg').textContent='Проверьте цену';return}
  if(n!==amounts[i]){
   if(isShop(q,city)){q[overKey(q)]??=[];q[overKey(q)][i]=n}
   else{q.stamp=date();amounts[i]=n;q.prices=amounts}
   display()
  }resume()
 })
}
act('catalog',()=>openCatalog());act('empty',()=>openCatalog());
// Projects and transfer. Restored files always get a new ID.
function activate(next){
 doc=next;Kit.setSize(doc.size);shelf.active=doc.id;({items,wires,city,profiles}=doc);
 uid=Math.max(uid,...items.map(o=>o.id));back=[];future=[];sel=null;
 scene.mask=false;scene.hideWires=false;wireUI.on=false;wireUI.chosen=-1;wireUI.from=null;
 modal.close();moving=false;mode(2);window.scrollTo(0,0);toast(doc.title)
}
function backup(project){
 download(new Blob([ProjectFiles.encode(project)],{type:'application/json'}),'Мистер-Ом-'+project.title.replace(/[^а-яА-ЯёЁa-zA-Z0-9_-]+/g,'-')+'.json')
}
function projects(archive=false){
 const list=shelf.projects.filter(p=>p.archived===archive);
 show(archive?'Архив проектов':'Мои проекты','<p class="short">'+'Сохраняются в браузере. Для передачи откройте «Экспорт».</p>'+
 (archive?'':'<button class="blue" id="newDoc">'+ic('plus')+'Новый проект</button>')+
 '<div class="projectList" id="docs"></div><input hidden type="file" id="projectFile" accept=".json,application/json"><small id="loaderr" class="risk"></small><div class="line twin">'+(archive?'':'<button id="restoreDoc">'+ic('folder')+'Из файла</button>')+'<button id="archive">'+ic('archive')+(archive?'К проектам':'Архив')+'</button></div>');

 if(!list.length)$('docs').textContent='Здесь пока нет проектов.';
 for(const p of list){
  const row=document.createElement('div'),count=p.items.reduce((r,o)=>r+S[o.k][1],0);
  row.className='projectRow line'+(p.id===shelf.active?' current':'');
  row.innerHTML='<button class="openDoc"><b>'+esc(p.title)+'</b><small>'+esc(p.city)+' · '+count+'/'+Kit.caseOf(p.size).total+(p.id===shelf.active?' · открыт':'')+'</small></button><button title="Управление проектом" aria-label="Управление · '+esc(p.title)+'">'+ic('more')+'</button>';
  row.children[0].onclick=()=>archive?manageDoc(p):activate(p);row.children[1].onclick=()=>manageDoc(p);$('docs').append(row)
 }
 act('archive',()=>projects(!archive));
 if(!archive){
  act('newDoc',()=>nameProject(doc,'new'));act('restoreDoc',()=>$('projectFile').click());
  $('projectFile').onchange=async e=>{
   const f=e.target.files[0];if(!f)return;
   try{
    if(f.size>1500000)throw Error('Максимальный размер файла — 1,5 МБ');
    const next=ProjectFiles.decode(await f.text(),valid);
    if(shelf.projects.some(x=>x.title===next.title))next.title=next.title.slice(0,48)+' · импорт';
    shelf.projects.push(next);activate(next)
   }catch{if($('loaderr'))$('loaderr').textContent='Не удалось прочитать файл. Выберите JSON проекта «Мистер Ом» до 1,5 МБ.'}
  }
 }
}
function manageDoc(p){
 show('Проект','<p>'+esc(p.title)+'</p><button id="renameDoc">'+ic('edit')+'Переименовать</button><button id="cloneDoc">'+ic('copy')+'Создать копию</button><button id="backupDoc">'+ic('download')+'Скачать проект JSON</button><button id="archiveDoc">'+ic('archive')+(p.archived?'Восстановить':'В архив')+'</button><button id="backList">К списку проектов</button>');
 act('renameDoc',()=>nameProject(p,'rename'));act('cloneDoc',()=>nameProject(p,'clone'));act('backupDoc',()=>backup(p));
 act('archiveDoc',()=>{
  if(p.archived){p.archived=false;activate(p);return}
  const other=shelf.projects.find(x=>x!==p&&!x.archived);p.archived=true;
  if(doc===p){const next=other||ProjectFiles.copy(p,'Новый щит',true);if(!other)shelf.projects.push(next);activate(next)}
  else{save();projects()}
 });
 act('backList',()=>projects(p.archived))
}
function nameProject(p,op){
 const name=op==='new'?'':op==='clone'?p.title.slice(0,42)+' · копия':p.title;
 show(op==='new'?'Новый проект':op==='clone'?'Копия проекта':'Название проекта','<p class="short">'+(op==='new'?'Начните с пустого щита. Город и прайс будут скопированы.':op==='clone'?'Создаётся отдельная копия щита с проводами, подписями и сметой.':'Название появится в смете для клиента.')+'</p><input aria-label="Название проекта" id="docTitle" autocomplete="off" maxlength="56" value="'+esc(name)+'" placeholder="Например, Квартира на Невском">'+(op==='new'?sizeSelect(p.size):'')+'<p id="docmsg"  class="risk short"></p><button class="blue" id="docSave">'+(op==='rename'?'Сохранить':'Создать')+'</button><button id="cancelDoc">К списку проектов</button>');
 act('docSave',()=>{
  const n=$('docTitle').value.trim();if(!n||shelf.projects.some(x=>x.title.toLowerCase()===n.toLowerCase()&&(op!=='rename'||x!==p))){$('docmsg').textContent=n?'Такое название уже есть':'Введите название';return}
  if(op==='rename'){p.title=n;display();projects(p.archived)}
  else{const next=ProjectFiles.copy(p,n,op==='new');if(op==='new')next.size=$('caseSize').value;shelf.projects.push(next);activate(next)}
 });
 $('docTitle').onkeydown=e=>{if(e.key==='Enter')$('docSave').click()};$('docTitle').select();act('cancelDoc',()=>projects())
}
act('projects',()=>projects());
// Split a row at device boundaries so the printed strips always fit A4 portrait.
function strips(list){
 const out=[];
 for(const start of Kit.box.starts){
  let s=start;
  while(s<start+Kit.box.cols){
   const parts=[],first=s;
   while(s<start+Kit.box.cols){
    const o=list.find(p=>p.s===s),w=o?S[o.k][1]:1;
    if(s-first+w>10)break;
    parts.push({s,w,label:o?o.label||S[o.k][3]:'',used:!!o});s+=w
   }
   out.push({first,last:s-1,parts})
  }
 }
 return out
}
function labelSVG(list,pitch,high){
 const sheet=[];
 function txt(x,y,text,size,anchor='start',max=0){
  const narrow=max>0&&text.length*size*.69>max?' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"':'';
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'"'+narrow+'>'+esc(text)+'</text>'
 }
 sheet.push(txt(1,9,'Мистер Ом  /  Маркировка щита',6),txt(1,19,doc.title+' · '+city,3.8,'start',180));
 const sections=strips(list),spacing=Math.min(high+13,211/sections.length);
 let y=31;
 for(const strip of sections){
  const {first,last,parts}=strip;
  if(spacing-high>=6)sheet.push(txt(1,y-2.7,'Рейка '+(Math.floor(first/Kit.box.cols)+1)+'   ·   Места '+rangeText(first,last-first+1),3.3));
  let x=1;
  for(const item of parts){
   const w=item.w*pitch;
   sheet.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+high+'" fill="white" stroke="#1b2c40" stroke-width="0.16"/>');
   const mid=x+w/2;
   sheet.push(txt(mid,y+2.9,rangeText(item.s,item.w),2.35,'middle'));
   if(item.used){
    const name=item.label,n=Math.round((w-1.6)/1.9);
    const lines=name.length>n? [name.slice(0,Math.ceil(name.length/2)),name.slice(Math.ceil(name.length/2))]:[name];
    lines.forEach((text,j)=>sheet.push(txt(mid,y+(high+3)/2+(lines.length===1?1.05:(j?2.16:-.51)),text,lines.length===1?3.15:2.55,'middle',w-1.6)))
   }
   x+=w
  }
  y+=spacing
 }
 sheet.push(txt(1,y,'Шаг '+String(pitch).replace('.',',')+' мм   ·   Высота '+high+' мм',3.3));
 sheet.push('<path d="M1 '+(y+6)+'v6m0 -3h50m0 -3v6" stroke="#17243a" stroke-width=".28" fill="none"/>',txt(56,y+10,'50 мм',3.25));
 sheet.push(txt(1,y+20,'Печатайте на A4 в масштабе 100 %. Проверьте отрезок линейкой.',3.1));
 return '<svg xmlns="http://www.w3.org/2000/svg" width="184mm" height="'+(y+25)+'mm" viewBox="0 0 184 '+(y+25)+'" font-family="Arial,sans-serif" font-weight="bold" fill="#192637">'+sheet.join('')+'</svg>'
}
function labels(focus){
 if(!items.length){openCatalog();return}
 const list=bySlot();
 show('Маркировка','<p class="short">Подписи видны на лицевой панели. Для пустых полей на печати используется код аппарата.</p><div id="markRows">'+list.map(o=>(o===list.find(x=>Math.floor(x.s/Kit.box.cols)===Math.floor(o.s/Kit.box.cols))?'<b class="railTitle">Рейка '+(Math.floor(o.s/Kit.box.cols)+1)+'</b>':'')+'<label class="line markRow"><small>'+rangeText(o.s,S[o.k][1])+'</small><span>'+S[o.k][0]+'</span><input id="mk'+o.id+'" maxlength="28" autocomplete="off" placeholder="Подпись" value="'+esc(o.label||'')+'"></label>').join('')+'</div><div class="line dims"><label>Шаг, мм<select id="pitch"><option>18</option><option>17.5</option></select></label><label>Высота, мм<select id="height"><option>12</option><option>10</option><option>14</option></select></label></div><div class="line twin"><button id="markPrint">'+ic('file')+'Печать / PDF</button><button id="markSvg">'+ic('download')+'SVG</button></div><button id="markApply" class="blue">Показать на щите</button>');
 modal.className='labelDialog';
 function commit(){
  const next=items.map(o=>({...o,label:$('mk'+o.id).value.trim()}));
  if(next.some((o,i)=>o.label!==(items[i].label||'')))change(next);
  return labelSVG(next,Number($('pitch').value),Number($('height').value))
 }
 act('markApply',()=>{commit();modal.close();if(wireUI.on)exitWiring();scene.mask=true;sel=null;reset();display()});
 act('markSvg',()=>download(new Blob([commit()],{type:'image/svg+xml;charset=utf-8'}),slug()+'-маркировка.svg'));
 act('markPrint',()=>{$('printdoc').innerHTML=commit();modal.close();window.print()});
 if(focus!=null){const field=$('mk'+focus);field.scrollIntoView({block:'center'});field.focus()}
}
act('labels',()=>labels());
act('visibility',()=>{scene.hideWires=!scene.hideWires;display()});
