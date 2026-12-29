'use strict';
const tourKey='om.tutorial.1';
function tourDone(){try{return localStorage.getItem(tourKey)==='yes'}catch{return false}}
function endTour(){try{localStorage.setItem(tourKey,'yes')}catch{}modal.close()}
function tour(i){
 const steps=[
  ['Начните с задачи','Опишите квартиру, дом или гараж. Автосборка распределит линии по рейкам и покажет, где ещё нужно выбрать аппараты.',['meter11','relay','plan2']],
  ['Нагрузки и фазы','Раскройте линию, укажите её нагрузку. Пунктир на щите показывает группы по фазам, без привязки к клеммам. Ручные соединения доступны в «Проводах».',['c10','relay','rcd']],
  ['Попробуйте на макете','Коснитесь аппарата, чтобы перенести или подписать его. Кнопка «Провода» открывает соединения. Для осмотра включите 3D и поверните щит пальцем.',['main','rcd','c16','c10']],
  ['Сохраните и отправьте','Проекты сохраняются на телефоне. В «Смете» проверьте цены и нажмите «Отправить смету». Через меню можно экспортировать проект целиком.',['tmweek','km25x2','meter12']]
 ];
 const [title,desc,ks]=steps[i];
 show('Как пользоваться','<div class="autoCard"><div class="autoHero">'+ks.map((k,j)=>'<canvas id="tPart'+j+'"></canvas>').join('')+'</div><b>'+title+'</b><p>'+desc+'</p></div><div class="autoDots" aria-label="Шаг '+(i+1)+' из 4">'+steps.map((_,j)=>'<i class="'+(i===j?'current':'')+'"></i>').join('')+'</div><div class="autoActions"><button id="tourLeft">'+(i?'Назад':'Пропустить')+'</button><button id="tourNext" class="blue">'+(i===3?'Автосборка':'Дальше')+'</button></div>'+(i===3?'<button id="tourView">Открыть редактор</button>':''));
 ks.forEach((k,j)=>Kit.thumb($('tPart'+j),k));
 act('tourLeft',()=>i?tour(i-1):endTour());
 act('tourNext',()=>{if(i<3)tour(i+1);else{endTour();autoStart()}});
 if(i===3)act('tourView',endTour);
 if(!tourDone())try{localStorage.setItem(tourKey,'yes')}catch{}
}
const autoSample='Дом, 3 фазы, 2 линии света по 150 Вт PF 0,9, 2 группы розеток, бойлер 2 кВт PF 1, насос 1,2 кВт PF 0,8, счётчик';
const loadNames=[
 ['Кухня',/кухн/],['Ванная',/ванн|сануз/],['Коридор',/коридор|прихож/],['Балкон',/балкон|лоджи/],
 ['Стиральная машина',/стирал|стиральн/],['Посудомойка',/посудомо|пмм/],['Сушильная машина',/сушил/],
 ['Бойлер',/бойлер|водонагрев/],['Холодильник',/холодильник/],['Духовка',/духов|духовк/],
 ['Варочная панель',/вароч|электроплит|плита/],['Кондиционер',/кондиционер/],['Тёплый пол',/теплы[йех]\s+пол/],
 ['Насос',/насос/],['Котёл',/котел/],['Мастерская',/мастерск/],['Улица',/улиц|уличн/],['Гараж',/гараж/]
];
function parseAuto(raw){
 let s=raw.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
 const nums=['ноль','один|одна|одну','две|два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать'];
 nums.forEach((v,i)=>s=s.replace(new RegExp('(^|[^а-я])(?:'+v+')(?=[^а-я]|$)','g'),'$1'+i));
 if(/без |не надо|не нужен|не нужно|кроме |не став|не добав|не включ|исключ|не будет|не требуется/.test(s))throw Error('Перечислите только то, что нужно включить. Удалите исключения из текста.');
 const three=/трехфаз|(?:^|\D)3\s*ф|(?:^|\D)(?:380|400)\s*в(?!т)/.test(s),one=/однофаз|(?:^|\D)1\s*ф|(?:^|\D)(?:220|230)\s*в(?!т)/.test(s);
 if(three&&one)throw Error('Уточните один тип ввода в описании.');
 const rooms=Number(s.match(/(\d+)\s*[-х ]*комнат/)?.[1]??(/двухкомнат|двушк/.test(s)?2:/трехкомнат|трешк/.test(s)?3:/однокомнат|студи/.test(s)?1:0));
 const site=/квартир|студи|однушк|двушк|трешк/.test(s)?'Квартира':/(?:^|\s)дом(?:а|\s|,|$)|дач|коттедж/.test(s)?'Дом':/гараж/.test(s)?'Гараж':'Щит';
 const count=pattern=>{const hit=s.match(pattern);return hit?Number(hit[1]):null};
 let light=count(/(\d+)\s*(?:(?:групп[а-я]*|лини[а-я]*)\s+)?(?:свет[а-я]*|освещени[а-я]*)/);
 let plugs=count(/(\d+)\s*(?:(?:групп[а-я]*|лини[а-я]*)\s+розет|розеточн[а-я]*\s+(?:групп|лини))/);
 const zones=loadNames.slice(0,4).filter(x=>x[1].test(s)).map(x=>x[0]);
 const devices=[];
 for(const [name,re] of loadNames.slice(4)){
  if(name===site)continue;
  const pos=s.search(re);if(pos===-1)continue;
  const n=Number(s.slice(0,pos).match(/(?:^|\s|,)(\d+)\s+$/)?.[1]||1);
  if(n>36)throw Error('Проверьте количество в строке «'+name+'».');
  for(let i=0;i<n;i++)devices.push(name+(n>1?' '+(i+1):''))
 }
 const meter=/счетчик/.test(s),relay=/реле/.test(s);
 if(!rooms&&!zones.length&&!devices.length&&light===null&&plugs===null&&site==='Щит'&&!meter&&!relay&&!/свет|освещен|розет/.test(s))throw Error('Не нашёл помещения или линии. Попробуйте «Гараж, 2 линии света, 3 группы розеток».');
 if(rooms>36)throw Error('Слишком много комнат для одного щита. Разделите задачу на проекты.');
 const base=rooms+zones.length||((site==='Щит'&&(light!=null||plugs!=null||devices.length>0))?0:1);
 const hints=[];
 if(light===null||plugs===null)hints.push('Для неуказанных групп взято по одной линии света и розеток на зону. Количество можно изменить.');
 if(/\d+\s+розет(?:ок|ки|ка)/.test(s))hints.push('Количество розеток не равно числу линий. Уточните группы ниже.');
 if(/квт|кв\. м|м²|ампер|\d+\s*а(?:\s|$)|узо|диф|автомат|[сcbв]\d+/i.test(s))hints.push('Сверьте распознанные номиналы по проекту. Расчёта защиты по мощности и площади нет.');
 if(three&&relay)hints.push('Трёхфазного реле в каталоге нет. Реле не включено.');
 return {raw,site,phase:three?3:one?1:0,rooms,zones,light:light??base,plugs:plugs??base,devices,meter:meter?(/двухтариф|2\s*тариф/.test(s)?2:1):0,relay:relay&&!three,hints}
}
function autoStart(raw=''){
 show('Автосборка','<p class="autoHint">Укажите объект, фазы, линии и технику. Для расчёта добавьте мощность и PF или паспортный ток. Можно надиктовать с клавиатуры.</p><textarea id="autoText" maxlength="450" aria-label="Описание щита" placeholder="'+autoSample+'"></textarea><span id="autoError" role="alert"></span><button class="blue" id="autoParse">Собрать по описанию</button><button id="autoTry">Подставить пример</button><button id="autoList">У меня есть список аппаратов</button><button id="autoWires">Провода по моему образцу</button><p class="autoHint">Создадим отдельный проект. Текущий щит останется в «Проектах».</p>');
 $('autoText').value=raw;
 act('autoTry',()=>{$('autoText').value=autoSample;$('autoError').textContent=''});
 act('autoList',commandBox);act('autoWires',copyWireMenu);
 act('autoParse',()=>{try{const p=parseAuto($('autoText').value);reviewAuto(p)}catch(e){$('autoError').textContent=e.message}})
}
function optionSet(id,text,opts,value){
 return '<label class="autoLine">'+text+'<select id="'+id+'">'+opts.map(([k,t])=>'<option value="'+k+'" '+(String(value)===String(k)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'
}
function planLayout(p){
 if(![1,3].includes(p.phase))throw Error('Уточните ввод — одна или три фазы.');
 if(![p.light,p.plugs].every(x=>Number.isInteger(x)&&x>=0&&x<=72))throw Error('Количество линий должно быть целым числом от 0 до 72.');
 const parts=[],add=(k,label)=>parts.push({k,label,id:parts.length+1});
 if(p.entry!=='none')add(p.entry||('plan'+(p.phase===1?2:4)),'Ввод');
 if(p.meter)add('meter'+p.phase+p.meter,'Учёт');
 if(p.relay&&p.phase===1)add('relay','Реле');
 const zones=Array.from({length:p.rooms},(_,i)=>'комн. '+(i+1)).concat(p.zones);
 for(const [qty,k,label] of [[p.light,p.lightKey,'Свет'],[p.plugs,p.plugKey,'Розетки']]){
  for(let i=0;i<qty;i++)add(k||'plan2',label+' · '+(zones[i]||i+1))
 }
 p.devices.forEach((x,i)=>{if(p.keys[i]!=='none')add(p.keys[i]||'plan2',x)});
 if(!parts.length)throw Error('Добавьте хотя бы одну линию или аппарат.');
 const used=parts.reduce((s,o)=>s+S[o.k][1],0);
 for(const size of Kit.sizes){
  const box=Kit.caseOf(size);
  if(used+Math.ceil(used*p.spare/100)>box.total)continue;
  const next=[];
  for(const o of parts){const s=free(next,S[o.k][1],size)[0];if(s==null)break;next.push({...o,s})}
  if(next.length===parts.length&&valid(next,size))return {size,next,used,box}
 }
 throw Error('Не помещается в 72 модуля с таким запасом. Уменьшите запас или разделите проект.')
}
function reviewAuto(p){
 const models=K.filter(k=>['breaker','rcbo'].includes(Kit.group[k])&&(S[k][1]===1||Kit.group[k]==='rcbo')).map(k=>[k,S[k][0]]);
 const choices=[['','Место · 2 мод.'],...models];
 const count=(id,title,v)=>'<label class="autoLine">'+title+'<input type="number" inputmode="numeric" min="0" max="72" id="'+id+'" value="'+v+'"></label>';
 show(p.site+' · проверка','<p class="autoHint" id="autoOriginal">'+esc(p.raw)+'</p>'+
 optionSet('autoPhase','Ввод',[[0,'Выберите'],[1,'1 фаза'],[3,'3 фазы']],p.phase)+
 optionSet('autoEntry','На вводе',[],null)+
 optionSet('autoMeter','Счётчик',[[0,'Не добавлять'],[1,'1 тариф'],[2,'2 тарифа']],p.meter)+
 optionSet('autoRelay','Реле напряжения',[[0,'Не добавлять'],[1,'Добавить']],+p.relay)+
 count('autoLight','Линии света',p.light)+optionSet('autoLightKey','На каждую',choices,statedModel(p.raw,'light'))+
 count('autoPlugs','Группы розеток',p.plugs)+optionSet('autoPlugKey','На каждую',choices,statedModel(p.raw,'plugs'))+
 p.devices.map((n,i)=>optionSet('device'+i,n,[...choices,['none','Исключить']],'')).join('')+
 optionSet('autoSpare','Запас к числу мест',[[0,'Без запаса'],[10,'+10%'],[20,'+20%'],[30,'+30%']],20)+
 '<p class="autoHint">Проверьте, все ли линии учтены. Для неопределённых аппаратов оставляем место со знаком «?». Выберите модели по своему проекту.</p>'+
 p.hints.map(s=>'<p class="autoHint">'+esc(s)+'</p>').join('')+
 '<div id="autoPlan" aria-live="polite"></div><span id="planError" role="alert"></span><button id="autoCreate" class="blue">Создать новый щит</button><button id="autoEdit">Изменить описание</button>');
 function phaseChange(){
  const ph=+$('autoPhase').value;
  const entry=[['','Оставить место'],['none','Не добавлять'],...K.filter(k=>['switch','breaker'].includes(Kit.group[k])&&(ph===3?S[k][1]>=3:S[k][1]===2)).map(k=>[k,S[k][0]])];
  $('autoEntry').replaceChildren(...entry.map(([k,t])=>new Option(t,k)));
  $('autoRelay').disabled=ph===3;if(ph===3)$('autoRelay').value='0'
 }
 function recalc(){
  p.phase=+$('autoPhase').value;p.entry=$('autoEntry').value;p.relay=+$('autoRelay').value;p.meter=+$('autoMeter').value;
  p.light=$('autoLight').valueAsNumber;p.plugs=$('autoPlugs').valueAsNumber;p.lightKey=$('autoLightKey').value;p.plugKey=$('autoPlugKey').value;
  p.keys=p.devices.map((_,i)=>$('device'+i).value);p.spare=+$('autoSpare').value;
  $('autoCreate').disabled=true;$('planError').textContent='';$('autoPlan').innerHTML='';
  try{
   const plan=planLayout(p),{size,next,used,box}=plan,unknown=next.filter(o=>Kit.group[o.k]==='plan').length;
   next.forEach(o=>Loads.attach(p,o));
   const grid=Loads.parsed(p),result=Loads.check(next,grid);
   const rails=box.starts.map(start=>'<div class="autoRails">'+Array.from({length:box.cols},(_,i)=>{
    const part=next.find(o=>o.s<=start+i&&o.s+S[o.k][1]>start+i);
    return '<i class="'+(part?Kit.group[part.k]==='plan'?'plan':'fill':'')+'"></i>'
   }).join('')+'</div>').join('');
   $('autoPlan').innerHTML='<div class="autoCard"><b>Щит '+box.rows+' × '+box.cols+' · '+used+' из '+box.total+' мест</b>'+rails+'<small>Свободно '+(box.total-used)+' · Не выбрано аппаратов — '+unknown+'</small></div><details class="autoDetails"><summary>Показать размещение</summary>'+next.map(o=>'<div class="autoLine"><span>'+esc(o.label)+'</span><span>'+esc(S[o.k][0])+'</span></div>').join('')+'</details><p class="autoHint">Эскиз для оценки габаритов. Проверена вместимость корпуса. Номиналы, нагрузки, совместимость и подключения требуют отдельной проверки.</p>';
   $('autoPlan').insertAdjacentHTML('beforeend',Loads.summary(result,grid)+'<p class="autoHint">Для уточнения откройте «Нагрузки и фазы» в меню готового щита. Пунктир показывает только группировку фаз.</p>');
   $('autoCreate').disabled=false;return plan
  }catch(e){$('planError').textContent=e.message}
 }
 phaseChange();$('autoPhase').oninput=phaseChange;
 content.querySelectorAll('select,input').forEach(el=>el.addEventListener('input',recalc));recalc();
 act('autoEdit',()=>autoStart(p.raw));
 act('autoCreate',()=>{
  const plan=recalc();if(!plan)return;
  let title=p.site+' · '+p.phase+'Ф',i=1;
  while(shelf.projects.some(x=>x.title===title))title=p.site+' · '+p.phase+'Ф · '+(++i);
  const draft=ProjectFiles.copy(doc,title,true);
  draft.size=plan.size;draft.items=plan.next;draft.grid=Loads.parsed(p);
  const old=shelf.active;shelf.projects.push(draft);shelf.active=draft.id;
  if(!ProjectFiles.save(shelf)){shelf.projects.pop();shelf.active=old;$('planError').textContent='Не удалось сохранить. Проверьте свободную память.';return}
  activate(draft);Loads.toggle(true);toast('Новый щит создан. Исходный сохранён в «Проектах».')
 })
}
function wireMenu(){
 if(!items.length)return beginWire();
 show('Провода','<button id="wireHand" class="blue">Соединить вручную</button><button id="wireLoads">Распределить нагрузки по фазам</button><button id="wireAuto">Перенести с образца</button><p class="autoHint">Для переноса нужен сохранённый щит с теми же аппаратами и подписями. Проверьте образец у специалиста.</p>');
 act('wireLoads',Loads.edit);act('wireHand',()=>{modal.close();beginWire()});act('wireAuto',copyWireMenu)
}
function mappedWires(src){
 if(!src||!src.wires.length||src.id===doc.id||src.size!==doc.size||src.items.length!==items.length||items.some(o=>Kit.group[o.k]==='plan'))return null;
 const map=new Map();
 for(const x of src.items){
  const same=a=>a.k===x.k&&(a.label||'')===(x.label||'');
  let y=items.find(a=>a.s===x.s&&same(a));
  if(!y&&x.label?.trim()&&items.filter(a=>a.label===x.label).length===1&&src.items.filter(a=>a.label===x.label).length===1)y=items.find(same);
  if(!y)return null;map.set(String(x.id),y.id)
 }
 const pin=s=>s.replace(/^(\d+):/,(_,k)=>map.get(k)+':');
 const lines=src.wires.map(w=>({a:pin(w.a),b:pin(w.b),color:w.color}));
 return Cables.valid(lines,items)?lines:null
}
function copyWireMenu(){
 const ready=shelf.projects.filter(x=>!x.archived&&mappedWires(x));
 show('Провода по образцу','<p>Используйте только проверенный вами образец. Корпус, модели и подписи должны совпадать. Переставленные аппараты распознаются по уникальным подписям. Проверки электрической схемы здесь нет.</p>'+
 (ready.length?ready.map((x,i)=>'<button id="pattern'+i+'">'+esc(x.title)+' · '+x.wires.length+' пров.</button>').join(''):'<p class="autoHint">Подходящих образцов нет. Сохраните или импортируйте проект с проводами через «Проекты». Замените все места «?» на аппараты.</p>')+
 '<button id="wireReturn">К щиту</button>');
 act('wireReturn',()=>modal.close());
 ready.forEach((x,i)=>act('pattern'+i,()=>{
  const links=mappedWires(x);if(!links)return;
  const moved=x.items.filter(o=>!items.some(y=>y.k===o.k&&y.s===o.s&&(o.label||'')===(y.label||'')));
  show('Проверка образца',(moved.length?'<div class="loadAlert">Изменилось положение аппаратов. Сверьте подключения для следующих линий — '+moved.map(o=>esc(o.label)).join(', ')+'.</div>':'')+'<p>Образец «'+esc(x.title)+'». Провода появятся в отдельной копии. Исходный проект не изменится.</p>'+links.map(w=>'<div class="autoLine">'+esc(pinName(w.a))+' → '+esc(pinName(w.b))+'</div>').join('')+'<button id="copyWires" class="blue">Создать копию с проводами</button><button id="backWires">Назад</button>');
  act('backWires',copyWireMenu);
  act('copyWires',()=>{
   let name=doc.title.slice(0,40)+' · провода',j=1;
   while(shelf.projects.some(p=>p.title===name))name=doc.title.slice(0,40)+' · провода '+(++j);
   const other=ProjectFiles.copy(doc,name,false);other.wires=links;
   const previous=shelf.active;shelf.projects.push(other);shelf.active=other.id;
   if(!ProjectFiles.save(shelf)){shelf.projects.pop();shelf.active=previous;return show('Ошибка','Не удалось сохранить копию.')}
   activate(other)
  })
 }))
}
function fillPlace(o){
 if(!o||Kit.group[o.k]!=='plan')return;
 const choices=K.filter(k=>Kit.group[k]!=='plan'&&free(items.filter(x=>x.id!==o.id),S[k][1]).includes(o.s));
 show(o.label||'Выберите аппарат','<p class="autoHint">Показаны модели, которые помещаются на это место. Проверьте характеристики по своему проекту.</p><input id="swapFilter" type="search" placeholder="Поиск по названию или коду" aria-label="Найти аппарат"><div id="swaps"></div>');
 function render(){
  const target=$('swaps');target.replaceChildren();
  choices.filter(k=>matchesPart(k,$('swapFilter').value)).forEach(k=>{
   const b=document.createElement('button');b.textContent=S[k][0]+' · '+S[k][1]+' мод.';
   b.onclick=()=>{
    if(wires.some(v=>[v.a,v.b].some(s=>s.startsWith(o.id+':')))){target.textContent='Сначала удалите провода с этого места.';return}
    const next=items.map(x=>x.id===o.id?{...x,k}:x);
    modal.close();change(next,wires,o.id);bringToView()
   };target.append(b)
  });
  if(!target.children.length)target.textContent='Нет совпадений. Проверьте название и свободные места.'
 }
 $('swapFilter').oninput=render;render()
}
function statedModel(s,kind){
 const text=s.toLowerCase().replace(/ё/g,'е');
 const start=kind==='light'?'(?:освещени[а-я]*|свет[а-я]*)':'розет[а-я]*(?:\\s+(?:групп[а-я]*|лини[а-я]*))?';
 const match=text.match(new RegExp(start+'\\s*[-:–—]?\\s*(?:по\\s+)?(?:автомат[а-я]*\\s+)?([сcвb])\\s*(\\d{1,2})(?=\\s|$|[,;.])'));
 if(!match)return '';
 const m=(/[сc]/.test(match[1])?'C':'B')+match[2];
 return K.find(k=>Kit.group[k]==='breaker'&&S[k][1]===1&&Kit.mark(k)===m)||''
}
