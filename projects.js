'use strict';
// Each project owns its layout, links, city and price sheets. The previous version is read only.
const ProjectFiles=(()=>{
 const key='mister-om.projects.2',schema='om-board-2',keys=Object.keys(Kit.S);
 const id=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
 const clone=x=>JSON.parse(JSON.stringify(x));
 const safe=(s,max=48)=>typeof s==='string'&&s.length<=max&&!/[\x00-\x1f]/.test(s);
 function cleanPrice(p){
  if(p===''||p==null)return null;
  if(!Number.isFinite(p)||p<0||p>9999999.99)throw Error('Проверьте цены в файле');
  return Math.round(p*100)/100
 }
 function clean(data,validateItems){
  const size=data?.size??'2x18';
  if(!data||!Kit.sizes.includes(size)||!validateItems(data.items,size)||!safe(data.city,60)||!data.city.trim()||!safe(data.title,64)||!data.title.trim())throw Error('Неверные данные проекта');
  const items=data.items.map(o=>{
   if(o.id<1||o.id>1e9||!safe(o.label??'',28))throw Error('Проверьте номера и подписи');
   const l=o.load,extra={};
   if(o.inlet===true)extra.inlet=true;
   if(l&&typeof l==='object'){
    const clean=(x,max)=>Number.isFinite(x)&&x>0&&x<=max?x:null;
    extra.load={kw:clean(l.kw,100),amp:clean(l.amp,1000),pf:clean(l.pf,1),iz:clean(l.iz,1000),phase:['L1','L2','L3','3','auto','skip'].includes(l.phase)?l.phase:'auto'}
   }
   return {id:o.id,s:o.s,k:o.k,label:o.label||'',...extra}
  });
  const wires=data.wires??[];
  if(!Cables.valid(wires,items))throw Error('Некорректные точки соединений');
  const profiles=Object.create(null);
  for(const [city,v] of Object.entries(data.profiles||{})){
   if(!safe(city,60)||!city||!v||!Array.isArray(v.prices)||!Array.isArray(v.extras)||!safe(v.source,60)||!safe(v.stamp,32))throw Error('Проверьте данные прайса');
   if(v.overrides!=null&&!Array.isArray(v.overrides))throw Error('Проверьте свои цены');
   profiles[city]={...(Array.isArray(v.ekfOverrides)?{ekfOverrides:v.ekfOverrides.slice(0,keys.length).map(cleanPrice)}:{}),...(['iek','petrovich','ekf'].includes(v.shop)?{shop:v.shop}:{}),...(v.overrides?{overrides:v.overrides.slice(0,keys.length).map(cleanPrice)}:{}),
    ...(['unit','module'].includes(v.workBy)?{workBy:v.workBy}:{}),mode:v.mode==='store'?'store':'manual',prices:v.prices.slice(0,keys.length).map(cleanPrice),source:v.source,stamp:v.stamp,extras:[0,1,2].map(i=>cleanPrice(v.extras[i])??'')}
  }
  const g=data.grid;
  const extra=g&&[1,3].includes(g.phases)?{grid:{phases:g.phases,volts:g.volts===220?220:230,limit:Number.isFinite(g.limit)&&g.limit>0&&g.limit<=1000?g.limit:null}}:{};
  return {...extra,id:id(),size,title:data.title.trim(),items,wires:wires.map(({a,b,color})=>({a,b,color})),city:data.city,profiles,archived:false}
 }
 function fromData(src,validate,raw=null){
  const projects=src.projects.map(p=>{
   if(typeof p.id!=='string'||!/^[a-z0-9-]{1,80}$/.test(p.id))throw Error();
   return {...clean(p,validate),id:p.id,archived:p.archived===true}
  });
  if(!projects.some(p=>p.id===src.active&&!p.archived)||new Set(projects.map(p=>p.id)).size!==projects.length)throw Error();
  return {projects,active:src.active,raw}
 }
 function load(initial,validate){
  let raw=null;
  try{
   raw=localStorage.getItem(key);
   if(raw){
    const src=JSON.parse(raw);
    return fromData(src,validate,raw)
   }
   const v1=JSON.parse(localStorage.getItem('om-36'));
   if(v1){
    const first=clean({...v1,title:'Мой щит'},validate);
    return {projects:[first],active:first.id,raw:null}
   }
  }catch{
   const first=clean(initial,validate);
   return {projects:[first],active:first.id,raw,locked:true}
  }
  const first=clean(initial,validate);
  return {projects:[first],active:first.id,raw:null}
 }
 function save(db){
  if(db.locked)return false;
  try{
   const s=JSON.stringify({active:db.active,projects:db.projects});
   if(s===db.raw)return true;
   if(localStorage.getItem(key)!==db.raw){db.locked=true;return false}
   localStorage.setItem(key,s);db.raw=s;return true
  }catch{return false}
 }
 function copy(doc,name,blank){
  const next=clone(doc);
  next.profiles=Object.assign(Object.create(null),next.profiles);
  if(blank){delete next.grid;next.items=[];next.wires=[];for(const p of Object.values(next.profiles))p.extras=['','','']}
  return {...next,id:id(),title:name,archived:false}
 }
 function encode(doc){return JSON.stringify({format:schema,project:doc},null,2)}
 function decode(text,validate){
  const d=JSON.parse(text);
  if(d.format!==schema)throw Error('Выберите файл проекта «Мистер Ом»');
  return clean(d.project,validate)
 }
 return {load,save,copy,encode,decode,fromData}
})();
