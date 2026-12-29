'use strict';
// The area immediately below the model shows only actions for the current task.
const numberOf=o=>rangeText(o.s,S[o.k][1]);
const deviceName=o=>o.label||S[o.k][0];
const itemById=id=>items.find(o=>o.id===id);
const moveOptions=o=>free(items.filter(a=>a.id!==o.id),S[o.k][1]).filter(x=>x!==o.s);
function bringToView(){
 if(innerWidth>800||document.body.classList.contains('focus'))return;
 if(window.scrollY>0)window.scrollTo(0,0)
}
function updateEditor(o){
 if(!o)moving=false;
 $('placeList').disabled=!items.length;
 const state=wireUI.on?'wiring':moving?'moving':o?'selected':'home';
 if($('view').dataset.panel!==state){$('task').scrollTop=0;$('view').dataset.panel=state}
 $('move').title='Сменить место на рейке';
 for(const [id,key] of [['homeBlock','home'],['selection','selected'],['moving','moving'],['wireEditor','wiring']])$(id).hidden=key!==state;
 $('mode3').disabled=moving||wireUI.on;
 $('mode2').disabled=moving||wireUI.on;
 $('cover').hidden=moving||wireUI.on;
 $('wiring').disabled=!items.length;
 if(state==='wiring'){wireControls();return}
 if(state==='moving'){showSlots(o);return}
 if(o){
  const blank=Kit.group[o.k]==='plan';
  $('linkOne').innerHTML=blank?ic('plus')+'Выбрать':ic('wire')+'Подключить';
  $('linkOne').onclick=()=>blank?fillPlace(o):beginWire(o.id);
  $('picked').innerHTML='<b>'+esc(deviceName(o))+'</b><small>Место '+numberOf(o)+(o.label?' · '+esc(S[o.k][0]):' · Рейка '+(Math.floor(o.s/Kit.box.cols)+1))+'</small>';
  $('move').disabled=!moveOptions(o).length;$('copy').disabled=!free(items,S[o.k][1]).length;
  return
 }
 const guide=$('guide');
 if(items.some(o=>Kit.group[o.k]==='plan')&&scene.mode===2){guide.textContent='Нажмите на «?» и выберите аппарат для линии.'}
 else if(!items.length)guide.textContent='Щит пуст. Добавьте первый аппарат.';
 else if(scene.mode===3)guide.textContent='Потяните, чтобы повернуть щит. Нажмите на аппарат для выбора.';
 else{
  guide.innerHTML='Нажмите на аппарат или <button id="fromGuide">выберите из списка</button>';
  act('fromGuide',()=>deviceList())
 }
}
function addPart(k){
 const slot=free(items,S[k][1])[0];
 if(slot==null){toast('Нет свободных мест для этого аппарата');return}
 if(modal.open)modal.close();
 if(wireUI.on)exitWiring();
 const o={id:++uid,k,s:slot};
 scene.mask=false;reset();change(items.concat(o),wires,o.id);bringToView();
 toast('Добавлено · '+S[k][0]+' · № '+numberOf(o))
}
function chooseDevice(o){
 if(modal.open)modal.close();
 if(wireUI.on){chooseTerminal(o.id);return}
 moving=false;reset();pick(o)
}
function deviceList(k=null){
 const devices=bySlot().filter(o=>!k||o.k===k);
 const title=wireUI.on?(wireUI.from?'Куда подключить?':'Откуда вести провод?'):k?S[k][0]:'Аппараты по местам';
 show(title,'<p class="short">Выберите '+(wireUI.on?'аппарат или шину':'аппарат')+' по номеру места.</p><div id="deviceRows"></div>');
 const out=$('deviceRows');
 function row(num,name,hint,onClick,active=false){
  const b=document.createElement('button');b.className='deviceRow'+(active?' current':'');
  b.innerHTML='<span>'+esc(num)+'</span><div><b>'+esc(name)+'</b>'+(hint?'<small>'+esc(hint)+'</small>':'')+'</div>';
  b.onclick=onClick;out.append(b)
 }
 if(wireUI.on){
  for(const [key,name] of [['railL','Левая шина'],['railR','Правая шина']])row(key==='railL'?'Л':'П',name,'12 точек',()=>{modal.close();chooseTerminal(key)})
 }
 let prev=-1;
 for(const o of devices){
  const rail=Math.floor(o.s/Kit.box.cols)+1;
  if(rail!==prev){const h=document.createElement('h3');h.textContent='Рейка '+rail;out.append(h);prev=rail}
  row(numberOf(o),deviceName(o),o.label?S[o.k][0]:'',()=>chooseDevice(o),sel===o.id)
 }
}
function showSlots(o){
 const w=S[o.k][1],list=moveOptions(o);
 $('moveTitle').textContent='Перенос · № '+numberOf(o);$('slots').replaceChildren();
 for(const start of Kit.box.starts){
  const options=list.filter(s=>s>=start&&s<start+Kit.box.cols);
  if(!options.length)continue;
  const line=document.createElement('div'),label=document.createElement('b');
  label.textContent='Рейка '+(start/Kit.box.cols+1);line.append(label);
  const numbers=document.createElement('div');
  for(const s of options){
   const b=document.createElement('button');b.textContent=rangeText(s,w);
   b.setAttribute('aria-label','Перенести на место '+b.textContent);b.onclick=()=>placeAt(s);numbers.append(b)
  }
  line.append(numbers);$('slots').append(line)
 }
}
function placeAt(slot){
 const o=itemById(sel);
 if(!o||!moving||!moveOptions(o).includes(slot))return;
 const moved={...o,s:slot};
 change(items.map(a=>a.id===sel?moved:a),wires,o.id);reset();bringToView();
 toast('Перенесено на место '+numberOf(moved))
}
function markOne(){
 const o=itemById(sel);if(!o)return;
 show('Подписать аппарат','<p>'+esc(S[o.k][0])+' · Место '+numberOf(o)+'</p><form id="tagForm"><input id="tagText" maxlength="28" aria-label="Подпись аппарата" placeholder="Например, Свет на кухне" autocomplete="off" value="'+esc(o.label||'')+'"><p class="short">Подпись появится на панели щита и на листе маркировки.</p><button class="blue" type="submit">Сохранить подпись</button></form>');
 $('tagForm').onsubmit=e=>{
  e.preventDefault();const title=$('tagText').value.trim();modal.close();
  if(title!==(o.label||''))change(items.map(a=>a.id===o.id?{...a,label:title}:a),wires,o.id);
  bringToView()
 };
 $('tagText').select()
}
function commandBox(){
 if(modal.open)modal.close();$('cmdBox').showModal();query.oninput();query.focus()
}
function menu(){
 const entries=[
  ['list','Нагрузки и фазы',Loads.edit],['help','Пройти обучение',()=>tour(0)],['list','Автосборка',()=>autoStart()],['help','Как пользоваться',quickGuide],['folder','Мои проекты',()=>projects()],
  ['flat','Размер щита',sizePicker],['info','О тестовой версии',showOffline],
  ['mic','Сборка по списку и команды',commandBox],['tag','Печать маркировки',()=>labels()],
  ['pin','Выбрать город',()=>$('city').click()],['shop','Магазин и цены',()=>prices()],
  ['download','Экспорт проекта и 3D-модели',()=>$('export').click()],
  ['flat','Очистка и компоновка щита',()=>$('more').click()]
 ];
 if(future.length)entries.unshift(['redo','Повторить действие',()=>undo(true)]);
 show('Меню','<p class="short">Проект «'+esc(doc.title)+'» · '+esc(city)+'</p>'+entries.map(([i,t],idx)=>'<button id="action'+idx+'">'+ic(i)+t+'</button>').join(''));
 entries.forEach(([, ,fn],idx)=>act('action'+idx,()=>{modal.close();fn()}))
}
function quickGuide(){
 show('Как пользоваться','<div class="explain"><p><b>Сразу несколько аппаратов</b>Нажмите «Автосборка» → «У меня есть список аппаратов» и введите, например, «2 автомата C16, реле, C10». Проверьте результат перед добавлением.</p><p><b>Добавить аппарат</b>Выберите его в каталоге. Он займёт первое свободное место.</p><p><b>Размер щита</b>Под названием проекта выберите количество реек и мест. Если места мало, выберите щит побольше.</p><p><b>Перенести или подписать</b>Коснитесь аппарата на щите или нажмите «По местам». Действия появятся под щитом.</p><p><b>Соединить проводом</b>Нажмите «Провода», выберите первый аппарат и нужную точку. Повторите для второго аппарата. Цвет можно поменять.</p><p><b>Рассмотреть со всех сторон</b>Включите 3D и поворачивайте щит пальцем. Для редактирования вернитесь в «Сборку».</p><p><b>Сохранить работу</b>Все изменения сохраняются в браузере. Для передачи выберите «Экспорт» → «Проект целиком». На другом устройстве откройте «Проекты» → «Из файла».</p></div><button class="blue" id="closeHelp">К щиту</button>');
 act('closeHelp',()=>modal.close())
}
act('move',()=>{if(!sel)return;moving=true;scene.mask=false;mode(2);bringToView()});
act('stopMove',()=>{moving=false;display();bringToView()});
act('markOne',markOne);
act('menu',menu);
act('leaveCmd',()=>$('cmdBox').close());
act('placeList',()=>deviceList());
act('newEmpty',()=>nameProject(doc,'new'));
// Pick a device as a whole, then offer large, unambiguous terminal buttons.
// Drafts never enter the saved project or its undo history.
function pinName(key){
 const p=Cables.pins(items).get(key);
 if(!p)return '';
 const i=Number(key.split(':')[1].replace(/^[UD]/,''))+1;
 if(!p.item)return (p.x<0?'Левая':'Правая')+' шина · '+i;
 if(Kit.meterPoints(p.item.k))return 'Счётчик '+numberOf(p.item)+' · точка '+i;
 return '№ '+(p.item.s+i)+(p.side<0?' сверху':' снизу')
}
function wireControls(){
 const current=wires[wireUI.chosen],first=wireUI.from;
 $('wireHint').textContent=current?'Провод '+(wireUI.chosen+1):first?'Куда подключить?':'Откуда вести провод?';
 $('wireLead').textContent=current?pinName(current.a)+' — '+pinName(current.b):
 first?'Начало — '+pinName(first)+'. Выберите второй аппарат или шину.':'Нажмите на аппарат или шину на щите. Затем выберите точку.';
 $('wireChoose').hidden=!!current;$('wireCancel').hidden=!first;
 $('wireAgain').hidden=!current;$('wireDelete').hidden=!current;
 $('wireList').hidden=!!current||!!first||!wires.length;$('wireList').textContent='Провода ('+wires.length+')';
 $('wireEnd').textContent=current?'Готово':first?'Отмена':'Закрыть';
 $('swatches').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(wireUI.color===b.dataset.color)))
}
function beginWire(id){
 moving=false;sel=null;scene.mask=false;wireUI.on=true;wireUI.chosen=-1;wireUI.from=null;
 wireUI.return3D=scene.mode===3;scene.hideWires=false;mode(2);bringToView();
 if(id!=null)chooseTerminal(id)
}
function exitWiring(){
 wireUI.on=false;wireUI.chosen=-1;wireUI.from=null;sel=null;
 if(wireUI.return3D)mode(3);else{reset();display()}
 bringToView()
}
function chooseTerminal(id){
 if(Kit.group[itemById(id)?.k]==='plan'){toast('Сначала выберите аппарат вместо «?»');return}
 const o=itemById(id),bar=id==='railL'||id==='railR';
 if(!o&&!bar)return;
 const title=bar?(id==='railL'?'Левая шина':'Правая шина'):deviceName(o)+' · № '+numberOf(o);
 const isEnd=!!wireUI.from;
 const meter=!bar&&Kit.meterPoints(o.k),count=bar?12:meter||S[o.k][1];
 show(title,'<p class="short">'+(isEnd?'Выберите точку конца провода':'Выберите точку начала провода')+'</p><div id="terminals"></div><p id="wireProblem" class="risk" role="status"></p><button id="chooseOther">Выбрать другой аппарат</button><button id="toBoard">Вернуться к щиту</button>');
 const pins=$('terminals');
 function section(prefix,name){
  const row=document.createElement('div');row.className='pinRow';
  if(count>1){
   const label=document.createElement('strong');label.textContent=name;row.append(label)
  }
  for(let i=0;i<count;i++){
   const k=id+':'+prefix+i,b=document.createElement('button');
   b.textContent=count===1?name:String(i+1);
   b.setAttribute('aria-label',name+(count>1?' '+(i+1):''));
   b.disabled=k===wireUI.from;
   b.onclick=()=>{
    if(!isEnd){wireUI.chosen=-1;wireUI.from=k;modal.close();wireControls();refresh();bringToView();return}
    const next=wires.concat({a:wireUI.from,b:k,color:wireUI.color});
    if(!Cables.valid(next,items)){$('wireProblem').textContent=wires.length>=150?'Достигнут предел проводов':'Эти точки уже соединены. Выберите другую точку.';return}
    modal.close();change(items,next);showWire(next.length-1);toast('Провод добавлен')
   };
   row.append(b)
  }
  pins.append(row)
 }
 if(bar)section('','Точка на шине');
 else if(meter)section('D','Условные точки снизу, слева направо');
 else{section('U',count===1?'Сверху':'Сверху, слева направо');section('D',count===1?'Снизу':'Снизу, слева направо')}
 act('chooseOther',()=>{wireUI.chosen=-1;deviceList()});act('toBoard',()=>modal.close())
}
function showWire(idx){
 if(!wires[idx])return;
 wireUI.from=null;wireUI.chosen=idx;wireUI.color=wires[idx].color;
 wireControls();refresh();bringToView()
}
function tapWiring(x,y){
 const hit=drawn.wireHit?.(x,y),o=drawn.hit(x,y);
 if(hit?.idx>=0&&!wireUI.from){showWire(hit.idx);return}
 if(wireUI.chosen>=0){toast('Для нового соединения нажмите «Ещё провод»');return}
 if(hit?.key){
  const p=Cables.pins(items).get(hit.key);
  if(p)chooseTerminal(p.item?.id??hit.key.split(':')[0]);return
 }
 if(o?.id!=null){chooseTerminal(o.id);return}
 const {c}=drawn,barY=c.cy+c.s*Kit.box.barY;
 if(Math.abs(y-barY)<Math.max(14,11*c.s)&&Math.abs(x-c.cx)<(Kit.box.span/2+5)*c.s){
  chooseTerminal(x<c.cx?'railL':'railR');return
 }
 toast('Нажмите на аппарат или используйте «Выбрать из списка»')
}
function listWires(){
 show('Провода','<p class="short">Выберите соединение, чтобы сменить цвет или удалить провод.</p><div id="wireRows"></div>');
 wires.forEach((v,i)=>{
  const b=document.createElement('button');
  b.innerHTML='<i></i>'+esc(pinName(v.a))+' — '+esc(pinName(v.b));
  b.firstChild.style.backgroundColor=v.color;b.onclick=()=>{modal.close();showWire(i)};$('wireRows').append(b)
 })
}
act('wiring',wireMenu);
act('linkOne',()=>beginWire(sel));
act('wireEnd',exitWiring);
act('wireChoose',()=>deviceList());
act('wireList',listWires);
act('wireAgain',()=>{wireUI.from=null;wireUI.chosen=-1;wireControls();refresh();bringToView()});
act('wireCancel',()=>{wireUI.from=null;wireUI.chosen=-1;wireControls();refresh()});
act('wireDelete',()=>{if(wireUI.chosen>=0){change(items,wires.filter((_,i)=>i!==wireUI.chosen));toast('Провод удалён')}});
display();
Loads.setup();initMobile();
