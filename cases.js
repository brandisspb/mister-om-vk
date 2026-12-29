'use strict';
// Preserve rail and column whenever possible. Then try packing in the
// existing order. A last pass searches the few unique remaining capacities.
function arrange(list,from,to){
 const orig=Kit.caseOf(from),dest=Kit.caseOf(to),w=o=>S[o.k][1];
 if(!orig||!dest||list.reduce((sum,o)=>sum+w(o),0)>dest.total)return null;
 const atOldPlaces=list.map(o=>({...o,s:Math.floor(o.s/orig.cols)*dest.cols+o.s%orig.cols}));
 if(list.every(o=>o.s%orig.cols+w(o)<=dest.cols)&&valid(atOldPlaces,to))return atOldPlaces;
 const ordered=[...list].sort((a,b)=>a.s-b.s);
 let end=0;
 const simple=ordered.map(o=>{
  if(end%dest.cols+w(o)>dest.cols)end+=dest.cols-end%dest.cols;
  const s=end;end+=w(o);return {...o,s}
 });
 if(end<=dest.total)return simple;
 const wide=[...ordered].sort((a,b)=>w(b)-w(a)),left=Array(dest.rows).fill(dest.cols),rail=new Map(),failed=new Set();
 function place(i){
  if(i===wide.length)return true;
  const key=i+'|'+[...left].sort((a,b)=>a-b).join('.');
  if(failed.has(key))return false;
  const seen=new Set(),o=wide[i];
  for(let r=0;r<left.length;r++){
   if(left[r]<w(o)||seen.has(left[r]))continue;
   seen.add(left[r]);left[r]-=w(o);
   if(place(i+1)){rail.set(o.id,r);return true}
   left[r]+=w(o)
  }
  failed.add(key);return false
 }
 if(!place(0))return null;
 const cursor=[...dest.starts];
 return ordered.map(o=>{const r=rail.get(o.id),s=cursor[r];cursor[r]+=w(o);return {...o,s}}).sort((a,b)=>a.s-b.s)
}
const caseLabel=f=>f.rows+' × '+f.cols;
function sizeSelect(size){
 return '<label class="sizeSelect">Размер щита<select id="caseSize">'+Kit.sizes.map(k=>{
  const f=Kit.caseOf(k);
  return '<option value="'+k+'" '+(k===size?'selected':'')+'>'+f.total+' мод. · '+caseLabel(f)+'</option>'
 }).join('')+'</select></label>'
}
function sizePicker(backToParts){
 const current=Kit.box,used=items.reduce((a,o)=>a+S[o.k][1],0),options=new Map(Kit.sizes.map(k=>[k,arrange(items,current.size,k)]));
 show('Размер щита','<p class="short">Рейки × места на рейке. Сейчас занято '+used+' из '+current.total+'.</p><div id="sizeGrid">'+Kit.sizes.map(k=>{
  const f=Kit.caseOf(k),fits=!!options.get(k);
  return '<button data-size="'+k+'" aria-pressed="'+(k===current.size)+'" '+(fits?'':'disabled')+'><span class="miniCase '+(f.cols===12?'narrow':'')+'" aria-hidden="true">'+'<i></i>'.repeat(f.rows)+'</span><span><b>'+caseLabel(f)+'</b><small>'+(fits?f.total+' мод.':f.total+' · мало мест')+'</small></span></button>'
 }).join('')+'</div><p class="short" id="sizeHelp" role="status"></p><button id="applySize" class="blue" disabled>Применить размер</button>');
 if(typeof backToParts==='function'){
  const backBtn=document.createElement('button');backBtn.textContent='Вернуться в каталог';backBtn.onclick=backToParts;
  $('applySize').after(backBtn)
 }
 let chosen=current.size;
 function choose(k){
  chosen=k;
  for(const b of $('sizeGrid').children)b.setAttribute('aria-pressed',String(b.dataset.size===k));
  const same=k===current.size,layout=options.get(k),f=Kit.caseOf(k);
  const moved=layout.filter(o=>items.find(x=>x.id===o.id).s!==o.s).length;
  $('sizeHelp').textContent=same?'Выберите другой размер. Если аппараты не помещаются, вариант недоступен.':(moved?'Аппаратов с новым номером — '+moved+'. ':'Позиции сохранятся. ')+'Подписи и провода останутся. Изменение можно отменить.';
  $('applySize').textContent=same?'Применить размер':'Применить · '+caseLabel(f);
  $('applySize').disabled=same
 }
 for(const button of $('sizeGrid').children)button.onclick=()=>choose(button.dataset.size);
 choose(chosen);
 act('applySize',()=>{
  const next=options.get(chosen);if(!next||chosen===current.size)return;
  modal.close();wireUI.on=false;reset();change(next,wires,null,chosen);
  bringToView();if(typeof backToParts==='function')backToParts();toast('Щит '+caseLabel(Kit.box)+' · свободно '+(Kit.box.total-used))
 })
}
act('changeSize',sizePicker);
