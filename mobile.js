'use strict';
function omBack(){
 if(modal.open)modal.close();
 else if($('cmdBox').open)$('cmdBox').close();
 else if(wireUI.on)exitWiring();
 else if(moving)$('stopMove').click();
 else if(sel!=null)$('cancel').click();
 else if(document.body.classList.contains('focus'))$('full').click();
 else return false;
 return true
}
function batchPreview(raw){
 const parts=raw.trim().replace(/^(?:добавь|поставь|установи|собери)\s+/i,'').split(/[,;+\n]|\s+и\s+/i).map(x=>x.trim()).filter(Boolean);
 if(!parts.length)return toast('Введите список аппаратов');
 const rows=[], next=items.slice();
 let nextId=uid,qty=0,used=0;
 for(let p of parts){
  const cmd=parseCmd('добавь '+p.replace(/^добавь\s+/i,''));
  if(!Array.isArray(cmd)||cmd[1]<1)return toast('Не распознано «'+p+'». Уточните тип и номинал. Щит не изменён.');
  const [k,n]=cmd,w=S[k][1];
  for(let i=0;i<n;i++){
   const s=free(next,w)[0];
   if(s==null)return toast('Не хватает места для «'+S[k][0]+'». Увеличьте размер щита. Ничего не добавлено.');
   next.push({id:++nextId,k,s,label:''})
  }
  qty+=n;used+=n*w;
  rows.push('<div class="line row"><span>'+esc(S[k][0])+'</span><strong>× '+n+'</strong></div>')
 }
 show('Добавить в щит?',rows.join('')+'<p>Займут мест на рейках — '+used+'. Существующие аппараты и провода останутся на месте.</p><p class="short">Это компоновка по вашему списку. Подбор защиты и подключение не проверяются.</p><button class="blue" id="batchConfirm">Добавить · '+qty+'</button><button id="batchEdit">Изменить список</button>');
 act('batchEdit',commandBox);
 act('batchConfirm',()=>{
  modal.close();uid=nextId;wireUI.on=false;scene.mask=false;change(next,wires);mode(2);bringToView();query.value='';query.oninput();toast('Добавлено аппаратов — '+qty+'. Отменить можно одним нажатием.')
 })
}
function showOffline(){
 show('Мистер Ом VK · 0.9.2','<p>Версия для VK. Проекты хранятся локально в браузере. Перед очисткой данных сохраните их через «Экспорт» → «Проект целиком».</p><p>Цены справочные. Проверьте стоимость перед отправкой сметы.</p><p>Не используйте эскиз для монтажа. Подключения и защита требуют проверки специалистом.</p><button id="omHelp" class="blue">Как пользоваться</button>');
 act('omHelp',quickGuide)
}
function initMobile(){
 $('account').onclick=()=>autoStart(); if(!tourDone())tour(0);
 $('mic').onclick=()=>{query.focus();toast('Нажмите микрофон на клавиатуре и продиктуйте список.')};

}
