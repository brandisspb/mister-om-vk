'use strict';
// Local estimates. Unspecified power factors never silently become 1.
const Loads=(()=>{
 const colors=['#255bea','#9d43bf','#007f72'];
 const fmt=n=>n==null?'—':n.toLocaleString('ru-RU',{maximumFractionDigits:2});
 const current=n=>n==null?'—':n>0&&n<.01?'<0,01 А':fmt(n)+' А';
 const value=(n,cap=1000)=>typeof n==='number'&&Number.isFinite(n)&&n>0&&n<=cap?n:null;
 function normalize(l={}){
  l=l||{};
  return {kw:value(l.kw,100),pf:value(l.pf,1),iz:value(l.iz),amp:value(l.amp),phase:['L1','L2','L3','3','auto','skip'].includes(l.phase)?l.phase:'auto'}
 }
 const line=o=>!o.inlet&&['breaker','rcbo','plan'].includes(Kit.group[o.k])&&o.label!=='Ввод'&&(o.k!=='main'||o.load);
 const branch=o=>({...normalize(o.load),phase:o.load?.phase??(Kit.group[o.k]==='breaker'&&S[o.k][1]===3?'3':'auto')});
 const rating=o=>['breaker','rcbo'].includes(Kit.group[o.k])?Number(Kit.mark(o.k).match(/\d+/)?.[0])||null:null;
 function amps(l,net){
  if(l.amp)return l.amp;
  if(!l.kw||!l.pf)return null;
  return l.kw*1000/(l.pf*(l.phase==='3'?Math.sqrt(3)*(net.volts===220?380:400):net.volts))
 }
 function check(list,net){
  const n=net.phases,totals=Array(n).fill(0),counts=Array(n).fill(0),notes=[];
  let incomplete=0,kw=0,excluded=0;
  const rows=list.filter(line).map(o=>{
   const l=branch(o),a=amps(l,net),r=rating(o),warnings=[];
   const three=l.phase==='3',p=l.phase==='auto'?null:Number(l.phase.slice(1))-1;
   let unavailable=false;
   if(l.phase==='skip'){excluded++;return {o,l,skip:true,warnings,indices:[],a:null}}
   if((three&&n!==3)||(!three&&p!=null&&p>=n)){warnings.push('Фаза не соответствует вводу');unavailable=true}
   if(three&&Kit.group[o.k]!=='plan'&&!(Kit.group[o.k]==='breaker'&&S[o.k][1]===3))warnings.push('Трёхфазная нагрузка и выбранный аппарат не совпадают по полюсам');
   if(!three&&Kit.group[o.k]==='breaker'&&S[o.k][1]===3)warnings.push('Проверьте назначение трёхполюсного аппарата');
   if(a!=null&&r&&a>r+1e-8)warnings.push('Ток нагрузки выше номинала '+r+' А');
   if(l.iz&&r&&r>l.iz)warnings.push('Номинал выше допустимого тока кабеля');
   if(l.iz&&a!=null&&a>l.iz+1e-8)warnings.push('Нагрузка превышает допустимый ток кабеля');
   if(l.kw&&l.amp&&l.pf&&Math.abs(amps({...l,amp:null},net)-l.amp)>.05*l.amp)warnings.push('Паспортный ток и оценка по мощности расходятся. В сумме принят ток с шильдика');
   if(a==null||unavailable)incomplete++;
   if(l.kw)kw+=l.kw;
   return {o,l,a,r,warnings,unavailable,indices:unavailable?[]:three?[0,1,2]:p==null?[]:[p]}
  });
  const put=x=>{for(const i of x.indices){if(x.a!=null)totals[i]+=x.a;counts[i]++}};
  for(const x of rows)if(x.indices.length)put(x);
  for(const x of rows.filter(x=>!x.skip&&!x.unavailable&&x.l.phase==='auto').sort((a,b)=>(b.a||0)-(a.a||0)||a.o.id-b.o.id)){
   const i=totals.map((v,i)=>i).sort((a,b)=>totals[a]-totals[b]||counts[a]-counts[b]||a-b)[0];
   x.indices=[i];put(x)
  }
  const known=rows.length-incomplete-excluded,missing=rows.filter(x=>!x.skip&&(!x.r||!x.l.iz)).length;
  const main=list.find(o=>o.inlet||o.label==='Ввод');
  const bound=main?rating(main):null;
  totals.forEach((v,i)=>{
   if(net.limit&&v>net.limit+1e-8)notes.push('L'+(i+1)+' превышает заданный предел '+fmt(net.limit)+' А');
   if(bound&&v>bound+1e-8)notes.push('L'+(i+1)+' выше номинала вводного автомата '+bound+' А')
  });
  if(main&&Kit.group[main.k]!=='plan'&&((n===3&&S[main.k][1]<3)||(n===1&&S[main.k][1]>2)))notes.push('Проверьте полюсность ввода');
  for(const o of list)if(Kit.meters[o.k]&&Kit.meters[o.k][0]!==n)notes.push('Число фаз счётчика не совпадает с вводом');
  if(n===1&&list.some(o=>S[o.k][1]>=3&&['rcd','switch','surge'].includes(Kit.group[o.k])))notes.push('Проверьте многополюсные аппараты для однофазного ввода');
  const warnings=notes.length+rows.reduce((s,x)=>s+x.warnings.length,0);
  return {rows,totals,counts,known,missing,kw,incomplete,excluded,notes,warnings}
 }
 function netFor(d){return {phases:d.grid?.phases===3||(!d.grid&&d.items?.some(o=>Kit.meters[o.k]?.[0]===3))?3:1,volts:d.grid?.volts===220?220:230,limit:value(d.grid?.limit)}}
 function prefix(raw,pattern){
  const s=raw.toLowerCase().replace(/ё/g,'е');
  const first=s.match(pattern);if(!first)return '';
  const rest=s.slice(first.index+first[0].length).split(/[,;](?!\d)|\n|\s+и\s+/)[0];
  const next=rest.search(new RegExp('(?:^|\\s)(?:'+[...loadNames.slice(4).map(x=>x[1].source),'свет','освещен','розет','ввод','лимит','предел','счетчик','реле'].join('|')+')'));
  return first[0]+(next<0?rest:rest.slice(0,next))
 }
 function readLoad(raw,pattern,group=false){
  const chunk=prefix(raw,pattern), num=m=>m?Number(m[1].replace(',','.')):null;
  const qty=group?'по\\s+':'';
  const power=chunk.match(new RegExp('(?:^|\\s)'+qty+'(\\d+(?:[.,]\\d+)?)\\s*(квт|вт|kw|w)(?![a-zа-я])','i'));
  const pf=num(chunk.match(/(?:pf|cos\s*[фφ]|км)\s*[=:]?\s*(\d+(?:[.,]\d+)?)/i));
  const amp=num(chunk.match(/(?:ток|потребляет)\s*[=:]?\s*(\d+(?:[.,]\d+)?)\s*[аa](?![а-яa-z])/));
  return normalize({kw:power?num(power)/(power[2].length===3||power[2]==='kw'?1:1000):null,pf,amp:group&&!/по\s+/.test(chunk)?null:amp})
 }
 function parsed(p){
  const s=p.raw.toLowerCase().replace(/ё/g,'е');
  return {phases:p.phase,volts:/(?:^|\D)(?:220|380)\s*в(?!т)/.test(s)?220:230,limit:value(Number(s.match(/(?:лимит|предел)\s*(\d+)\s*[аa](?![а-яa-z])/)?.[1]))}
 }
 function attach(p,o){
  if(o.label==='Ввод')o.inlet=true;
  else if(o.label.startsWith('Свет ·'))o.load=readLoad(p.raw,/свет|освещен/,true);
  else if(o.label.startsWith('Розетки ·'))o.load=readLoad(p.raw,/розет/,true);
  else {
   const found=loadNames.slice(4).find(([name])=>o.label===name||o.label.startsWith(name+' '));
   if(found)o.load=readLoad(p.raw,found[1],/ \d+$/.test(o.label))
  }
  return o
 }
 function summary(r,net){
  const scale=Math.max(...r.totals,net.limit||0,1);
  return '<div class="loadHead"><div class="line"><strong>'+(r.known?'Максимум '+current(Math.max(...r.totals)):'Укажите нагрузки')+'</strong><span>'+r.known+' из '+(r.rows.length-r.excluded)+'</span></div>'+
  r.totals.map((v,i)=>'<div class="loadBar"><b>L'+(i+1)+'</b><i><em style="background:'+colors[i]+';width:'+Math.min(100,v/scale*100)+'%"></em></i><span>'+(r.rows.some(x=>x.indices.includes(i)&&x.a!=null)?current(v):'—')+'</span></div>').join('')+
  '<small>'+(r.incomplete?'Не учтено линий — '+r.incomplete+'. ':'')+(r.excluded?'Исключено — '+r.excluded+'. ':'')+(r.kw?'Указано '+fmt(r.kw)+' кВт. ':'')+'Сумма известных токов при одновременной работе.</small></div>'+
  r.notes.map(t=>'<div class="loadAlert">'+esc(t)+'</div>').join('')
 }
 function name(o){return (o.label||S[o.k][0])+' · №'+numberOf(o)}
 const field=(id,title,v,ph)=>'<label>'+title+'<input autocomplete="off" type="text" inputmode="decimal" maxlength="9" id="'+id+'" placeholder="'+ph+'" value="'+(v==null?'':String(v).replace('.',','))+'"></label>';
 function read(id,max){
  const input=$(id),s=input.value.trim(),v=value(Number(s.replace(',','.')),max);
  const ok=!s||(/^\d*(?:[.,]\d+)?$/.test(s)&&v!=null);
  input.setAttribute('aria-invalid',String(!ok));
  return {v,ok}
 }
 function edit(){
  const target=doc,net=netFor(doc),list=bySlot().map(o=>({...o})),lines=list.filter(line);
  if(!items.length){show('Нагрузка','<p>Добавьте аппараты или опишите задачу для автосборки.</p><button id="emptyBuild" class="blue">Автосборка</button>');act('emptyBuild',()=>autoStart());return}
  show('Нагрузки и фазы','<div id="loadTop"></div><div class="loadSettings">'+
   optionSet('netPhase','Ввод',[[1,'1 фаза'],[3,'3 фазы']],net.phases)+optionSet('netVoltage','Напряжение',[[230,'230 / 400 В'],[220,'220 / 380 В']],net.volts)+
   field('netLimit','Предел на фазу, А',net.limit,'если известен')+'</div>'+
   '<p class="autoHint">Укажите ток с шильдика или потребляемую мощность и коэффициент мощности (PF). Для симметричной нагрузки 3Ф укажите общую мощность или ток одной фазы.</p>'+
   '<div id="loadLines">'+lines.map(o=>{
    const l=branch(o);
    return '<details class="loadItem" id="row'+o.id+'"><summary><span>'+esc(name(o))+'</span><b id="lc'+o.id+'"></b></summary><div class="loadPanel"><small>'+esc(S[o.k][0])+'</small>'+
      optionSet('lp'+o.id,'Линия',[['auto','Авто · 1Ф'],['L1','L1'],['L2','L2'],['L3','L3'],['3','3Ф · симметр.'],['skip','Не учитывать']],l.phase)+
      '<div class="loadFields">'+field('la'+o.id,'Ток, А',l.amp,'паспорт')+field('lk'+o.id,'Мощность, кВт',l.kw,'кВт')+field('lf'+o.id,'PF до 1',l.pf,'0…1')+field('lz'+o.id,'Допустимо, А',l.iz,'кабель')+'</div><p class="autoHint" id="ln'+o.id+'"></p></div></details><div id="lw'+o.id+'"></div>'
   }).join('')+'</div>'+
   '<p class="autoHint" id="loadNote"></p><details class="autoDetails"><summary>Как считаем и что проверить</summary><p>Паспортный ток имеет приоритет. Для 1Ф используем P / (U × PF), для симметричной 3Ф — P / (√3 × U × PF). P в ваттах. «Авто» делит однофазные линии между фазами от более нагруженных линий к менее нагруженным. Ручные назначения остаются на месте.</p><p>В «Допустимо» впишите длительно допустимый ток кабеля с учётом условий прокладки. Сравнение токов не проверяет отключающую способность, короткое замыкание, пусковые токи, УЗО, заземление и селективность. До монтажа нужен проект специалиста.</p></details>'+
   '<div class="loadFoot"><small id="loadStatus"></small><button class="blue" id="loadApply">Сохранить и показать фазы</button></div>');
  modal.className='loadDialog';
  function calc(){
   net.phases=Number($('netPhase').value);net.volts=Number($('netVoltage').value);
   const max=read('netLimit',1000);net.limit=max.v;let ok=max.ok;
   for(const o of lines){
    const id=o.id,phase=$('lp'+id).value;
    const [amp,kw,pf,iz]=[['la',1000],['lk',100],['lf',1],['lz',1000]].map(([f,m])=>{const x=read(f+id,m);if(!x.ok)ok=false;return x.v});
    o.load={phase,amp,kw,pf,iz};
   }
   const r=check(list,net);$('loadTop').innerHTML=summary(r,net);
   for(const x of r.rows){
    const id=x.o.id;
    $('lc'+id).textContent=x.skip?'Исключено':(x.indices.length===3?'3Ф':x.indices.length?'L'+(x.indices[0]+1):'?')+' · '+current(x.a);
    $('ln'+id).textContent=x.skip?'Линия пропущена при расчёте.':(x.l.amp?'В расчёте паспортный ток. ':x.a!=null?'Ток по мощности. ':x.l.kw?'Укажите PF или ток. ':'Укажите нагрузку. ')+(!x.r?'Номинал защиты не выбран. ':'')+(!x.l.iz?'Допустимый ток кабеля неизвестен.':'');
    $('lw'+id).innerHTML=x.warnings.map(t=>'<div class="loadAlert">'+esc(t)+'</div>').join('');
   }
   $('loadNote').textContent=(r.missing?'Без номинала или данных кабеля — '+r.missing+'. ':'')+'Проверьте состав линий. Ввод, реле, счётчик и УЗО не считаются отдельной нагрузкой. Автораспределение — эскиз без клемм и проводов.';
   $('loadStatus').textContent=!ok?'Исправьте выделенные поля. Значения должны быть больше нуля.':!lines.length?'Нет отходящих линий.':r.warnings?'Замечаний — '+r.warnings+' · требуется проверка':r.incomplete?'Расчёт неполный':'Требуется проверка проекта';
   $('loadApply').disabled=!ok||!lines.length;return ok
  }
  content.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',calc));calc();
  act('loadApply',()=>{
   if(!calc()||doc!==target)return;
   const byId=new Map(lines.map(o=>[o.id,o.load]));
   const next=items.map(o=>byId.has(o.id)?{...o,load:byId.get(o.id)}:o);
   const previous=doc.grid;
   doc.grid={...net};change(next,wires);back[back.length-1].grid=previous;
   modal.close();wireUI.on=false;scene.mask=false;mode(2);overlay=doc.id;display();bringToView()
  })
 }
 let overlay=null;
 function toggle(on){overlay=on?doc.id:null;if(on){wireUI.on=false;scene.mask=false;moving=false;sel=null}display()}
 function status(){
  const net=netFor(doc),r=check(bySlot(),net),on=overlay===doc.id&&!scene.mask&&!wireUI.on&&!moving;
  $('loadStrip').hidden=!items.length;
  $('loadRead').textContent=!doc.grid?'Рассчитать нагрузку':(r.warnings?'Замечаний · '+r.warnings:r.known?'Макс. '+current(Math.max(...r.totals)):'Ввести нагрузки')+(r.incomplete?' · неполно':'');
  $('loadRead').classList.toggle('warn',!!r.warnings);
  $('loadToggle').hidden=!doc.grid||!r.rows.length;
  $('loadToggle').textContent=on?'Скрыть фазы':'Показать фазы';
  $('phaseCaption').hidden=!on||!doc.grid||!r.rows.length;
  $('phaseCaption').textContent='Эскиз фаз · без клемм';
 }
 function paint(ctx,c){
  if(overlay!==doc.id||!doc.grid||scene.mask||wireUI.on||moving||c.ca<.15)return;
  const r=check(items,netFor(doc)),p=ctx.getContext('2d');
  p.save();p.lineCap='round';p.lineJoin='round';
  for(let i=0;i<r.totals.length;i++){
   const rowMap=new Map();
   for(const x of r.rows.filter(x=>x.indices.includes(i))){
    const row=Math.floor(x.o.s/Kit.box.cols);
    if(!rowMap.has(row))rowMap.set(row,[]);
    rowMap.get(row).push(x)
   }
   for(const [row,group] of rowMap){
    const y=Kit.box.ys[row]-54+5*i;
    const pos=x=>Kit.X(x.o.s,S[x.o.k][1])+(x.indices.length===3?(i-1)*6:0);
    const start=-Kit.box.span/2-8,end=Math.max(...group.map(pos));
    p.strokeStyle=colors[i];p.fillStyle=colors[i];p.lineWidth=2;p.setLineDash([4,3]);
    p.beginPath();p.moveTo(...c.pr(start,y,35));p.lineTo(...c.pr(end,y,35));p.stroke();
    for(const x of group){
     const u=pos(x),v=Kit.Y(x.o.s)-24;
     p.beginPath();p.moveTo(...c.pr(u,y,35));p.lineTo(...c.pr(u,v,35));p.stroke();
     const [a,b]=c.pr(u,v,35);
     p.setLineDash([]);p.lineWidth=1;p.beginPath();p.arc(a,b,3.8,0,Math.PI*2);p.fill();p.strokeStyle='white';p.stroke();p.strokeStyle=colors[i];p.lineWidth=2;p.setLineDash([4,3])
    }
   }
  }
  p.setLineDash([]);p.font='bold 11px sans-serif';p.textAlign='center';p.textBaseline='middle';
  for(const x of r.rows)if(x.indices.length){
   const [u,v]=c.pr(Kit.X(x.o.s,S[x.o.k][1]),Kit.Y(x.o.s)+27,38);
   p.fillStyle=x.warnings.length?'#b23a20':x.indices.length===3?'#293954':colors[x.indices[0]];
   p.fillRect(u-9,v-7,18,14);p.fillStyle='white';p.fillText(x.indices.length===3?'3Ф':'L'+(x.indices[0]+1),u,v)
  }
  p.restore()
 }
 function setup(){
  act('loadRead',edit);act('loadToggle',()=>toggle(overlay!==doc.id||scene.mask||wireUI.on||moving));
  act('phaseCaption',()=>toggle(false))
 }
 return {setup,edit,toggle,paint,status,check,normalize,netFor,parsed,attach,summary,amps,readLoad}
})();
