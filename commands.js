'use strict';
// Exact catalog labels, product codes and spoken aliases share one lookup.
// A command must resolve to one product. Never fall back to a partial rating.
function compact(t){
 return String(t).toLowerCase().replace(/ё/g,'е').replace(/с/g,'c').replace(/в/g,'b').replace(/а/g,'a').replace(/р/g,'p').replace(/[\s.,\-·]/g,'')
}
const spokenKeys=(()=>{
 const map=new Map();
 function add(k,...names){
  for(const name of names.filter(Boolean)){
   const key=compact(name);
   map.set(key,map.has(key)&&map.get(key)!==k?null:k)
  }
 }
 for(const [k,[name,w,,code,sku,article,mark]] of Object.entries(Kit.S)){
  add(k,name,code,sku,article,Kit.meters[k]?'':article.split(' ').at(-1));
  if(Kit.group[k]==='meter'){
   const [phase,rate,,series]=Kit.meters[k],a=phase===1?'однофазный':'трёхфазный',b=rate===1?'однотарифный':'двухтарифный';
   add(k,series,article,...(k==='meter11'?['CE101','СЕ101','счётчик CE101','счётчик СЕ101','СЕ101 R5.1']:[]),'счётчик '+series,'счётчик '+phase+'ф '+rate+'т',a+' '+b+' счётчик','счётчик '+a+' '+b);
   if(rate===1)add(k,'счётчик '+phase+'ф',a+' счётчик','счётчик '+a,a+' электросчётчик')
  }
  if(Kit.group[k]==='breaker'){
   const m=mark||code,a=m.slice(1);
   for(const base of [m,...(m.startsWith('C')?['автомат '+a,'автомат '+a+' А']:[]),'автомат '+m,'автомат '+m+' А']){
    add(k,base+w+'P');
    if(w===1&&!(k==='c40x1'&&base===m))add(k,base)
   }
  }
  if(Kit.group[k]==='rcd'){
   const a=name.match(/\d+/)[0];
   for(const base of ['УЗО '+a,'УЗО '+a+' А','УЗО '+a+' А 30 мА']){
    add(k,base+w+'P');if(w===2)add(k,base)
   }
  }
  if(Kit.group[k]==='rcbo'){
   const a=mark.slice(1);
   for(const base of ['дифавтомат','диф','АВДТ']){
    add(k,base+mark,base+a,base+a+' А',base+a+' А 30 мА')
   }
  }
  if(Kit.group[k]==='switch'){
   const a=name.match(/\d+/)[0];
   add(k,'рубильник '+a+' '+w+'P');
   if(w===2&&a==='40')add(k,'рубильник 40','рубильник 40 А')
  }
 }
 add('main','вводной','вводной автомат','вводной автомат на 40','вводной автомат 40','вводной автомат C40','вводной C40','вводной автомат C40 2P');
 add('relay','реле');add('red','индикатор красный');add('green','индикатор зелёный');
 return map
})();
function parseCmd(t){
 let s=t.trim().toLowerCase().replace(/ё/g,'е').replace(/[.,!?]+$/,'').replace(/\s+/g,' ').trim();
 if(/^(отменить|отмена|назад|отмени)$/.test(s))return 'undo';
 if(/^(покажи |открой )?смет[ау]$/.test(s))return 'estimate';
 if(/^(?:(?:покажи|добавь|установи|поставь) )?(?:электро)?счетчик(?:и| электричества| электроэнергии)?$/.test(s))return 'meters';
 if(/^(покажи |открой )?каталог$/.test(s))return 'catalog';
 if(/^(покажи |режим )?[23][dд]$/.test(s))return s.includes('3')?'mode3':'mode2';
 const parts=s.match(/^(добавь |добави |поставь |установи |убери |удали |сними |\+|-)(.+)$/);
 if(!parts)return null;
 const direction=/^(убери|удали|сними|-)/.test(parts[1])?-1:1;
 const words={один:1,одно:1,одну:1,два:2,две:2,три:3,четыре:4,пять:5,шесть:6,семь:7,восемь:8,девять:9};
 s=parts[2].trim();
 let n=1;
 const qty=s.match(/^(\S+)\s+(.*)$/);
 if(qty&&(Object.hasOwn(words,qty[1])||/^\d+$/.test(qty[1]))){
  n=words[qty[1]]??Number(qty[1]);s=qty[2]
 }
 if(!n||n>72||/\d[.,]\d/.test(s.replace(/r5\.1\b/g,''))||/^[+-]/.test(s))return null;
 s=s.replace(/шестнадцать/g,'16').replace(/десять/g,'10').replace(/сорок/g,'40')
    .replace(/автомат(?:ов|ы|а)?(?= |$)/g,'автомат').replace(/рубильник(?:ов|и|а)?(?= |$)/g,'рубильник')
    .replace(/\s+на\s+/g,' ').replace(/ ампер(?:а|ов)?(?= |$)/g,' А');
 const key=spokenKeys.get(compact(s));
 return key?[key,direction*n]:null
}
