'use strict';
const $=id=>document.getElementById(id);
const symbols={
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 cloud:'M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.5 9 5 5 0 0 1 18 19Z',
 zoomIn:'M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14M15 15l6 6M7 10h6m-3-3v6',
 zoomOut:'M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14M15 15l6 6M7 10h6',
 menu:'M3 5h18M3 12h18M3 19h18',
 list:'M4 5h.2M4 12h.2M4 19h.2M9 5h11M9 12h11M9 19h11',
 move:'M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4',
 folder:'M2 7V5q0-2 2-2h6l3 3h7q2 0 2 2v10q0 2-2 2H4q-2 0-2-2zM2 10h20',
 tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 tag:'M3 3h9l10 10-9 9L3 12zM7 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
 wire:'M3 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 5h8a3.5 3.5 0 0 1 0 7H9a3.5 3.5 0 0 0 0 7h8',
 search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6',
 archive:'M3 4h18v5H3zM5 9v11h14V9M10 13h4',

 undo:'M9 4 3 10l6 6M4 10h10q7 0 7 8v1',redo:'m15 4 6 6-6 6m5-6H10q-7 0-7 8v1',
 download:'M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 3v12m-5-5 5 5 5-5',
 box:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 flat:'M3 3h18v18H3zM3 12h18M9 3v9m6 0v9',cover:'M3 3h18v18H3zM6 8h12M6 16h12',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',shrink:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 fit:'M8 3H5Q3 3 3 5v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 orbit:'M9 17c-4-.6-7-2.7-7-5s4.5-5 10-5 10 2.2 10 5-3 4.6-7 5M6 14l3.5 3-4 2M12 3v7',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
 close:'M6 6l12 12M6 18 18 6',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3',
 help:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M9 9a3 3 0 1 1 4.4 2.7q-1.4.7-1.4 2.2M12 17h.01',
 play:'M7 4v16l12-8z',more:'M5 12h.2M12 12h.2M19 12h.2',edit:'M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4',
 info:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 11v6M12 7h.01',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 down:'m6 9 6 6 6-6',file:'M5 2h10l4 4v16H5zM14 2v5h5M9 11h6m-6 4h6m-6 3h4',
 shop:'M4 11v10h16V11M4 3h16l2 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0zM9 21v-6h6v6',
 image:'M3 3h18v18H3zM3 17l5-5 5 5 3-3 5 5M14 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
};
function ic(k){return '<svg viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='more'?3.5:1.85)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+symbols[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(n=>{n.insertAdjacentHTML('afterbegin',ic(n.dataset.i));if(n.title)n.setAttribute('aria-label',n.title)});
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const currency=new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',minimumFractionDigits:0,maximumFractionDigits:2}),money=n=>currency.format(n);
const date=()=>new Date().toLocaleDateString('ru-RU');
const S=Kit.S,K=Object.keys(S),snapshot='29.12.2026';
const catalog={
 'Санкт-Петербург':['',524,3745,1527,214,184],
 'Москва':['moscow',469,3745,1446,211,173],
 'Екатеринбург':['ekaterinburg',469,3893,1833,190,238],
 'Великий Новгород':['novgorod',524,3745,1527,202,198],
 'Выборг':['vyborg',524,3745,1527,202,198],
 'Псков':['pskov',524,3745,1527,214,184],
 'Тверь':['tver',469,3745,1446,182,229],
 'Владимир':['vladimir',null,3745,1446,182,229],
 'Калуга':['kaluga',null,3745,1446,182,229],
 'Тула':['tula',null,3745,1446,182,229]
};
let uid=0;
function sample(){
 const list=[];
 for(const [start,arr] of [[0,'main relay rcd c16 c16 c16 c16 c16 c10 c10 c10'],[18,'rcd c16 c16 c16 c16 rcd c10 c10 c10 c10']]){
  let s=start;for(let k of arr.split(' ')){list.push({s,k,id:++uid});s+=S[k][1]}
 }return list
}
function free(items,w,size=Kit.box.size){
 const {total,cols}=Kit.caseOf(size);
 const taken=new Set();
 for(const o of items)for(let t=0;t<S[o.k][1];t++)taken.add(o.s+t);
 return Array.from({length:total},(_,s)=>s).filter(s=>s%cols+w<=cols&&Array.from({length:w},(_,j)=>s+j).every(t=>!taken.has(t)))
}
function valid(items,size=Kit.box.size){
 const arr=[];if(!Kit.caseOf(size)||!Array.isArray(items)||items.length>Kit.caseOf(size).total)return false;
 for(const o of items){if(!o||!K.includes(o.k)||!Number.isInteger(o.id)||!free(arr,S[o.k][1],size).includes(o.s)||arr.some(b=>b.id===o.id))return false;arr.push(o)}return true
}
const guestShelf=ProjectFiles.load({title:'Пример · Квартира',city:'Санкт-Петербург',items:sample(),wires:[],profiles:{}},valid);
let shelf=guestShelf;
let doc=shelf.projects.find(p=>p.id===shelf.active);
let {items,city,profiles,wires}=doc;
Kit.setSize(doc.size);
let back=[],future=[],sel=null;
let wireUI={on:false,color:'#2362da',from:null,chosen:-1};
uid=Math.max(uid,...items.map(o=>o.id));
const has=c=>Object.hasOwn(catalog,c);
function profile(c=city){
 if(!profiles[c])profiles[c]={mode:has(c)?'store':'manual',prices:[],stamp:'',source:'Свой прайс',extras:['','','']};
 return profiles[c]
}
// Regional reference figures are only a fallback. They are never labelled as a live check.
const references={"spb":{"c6x1":226,"c25x1":213,"c32x1":233,"c40x1":273,"c50x1":315,"c63x1":315,"b10x1":270,"b16x1":245,"c10x2":526,"c25x2":468,"c16x3":578,"c20x3":728,"c25x3":471,"c32x3":578,"vn40x2":550,"vn63x2":690,"dif16":1133,"dif25":1193,"km25x2":3039,"meter11":2646,"meter31":6024},"moscow":{"c20x1":210,"c25x1":213,"meter11":2981,"meter31":6024},"ekaterinburg":{"meter11":2730,"meter31":6828},"novgorod":{"meter11":2646,"meter31":6572},"vyborg":{"meter11":2646,"meter31":6572},"tver":{"meter11":2981,"meter31":6572},"vladimir":{"meter11":2981,"meter31":6572},"kaluga":{"meter11":2981},"tula":{"meter11":2981,"meter31":6572}};
const area=c=>has(c)?catalog[c][0]||'spb':null;
const shopURL=(k,c=city)=>has(c)&&S[k][4]?'https://'+(catalog[c][0]?catalog[c][0]+'.':'')+'petrovich.ru/product/'+S[k][4]+'/':'';
const market=new Map(),fetching=new Map();
const stampTime=t=>new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const storedAt=(k,c=city)=>market.get(area(c)+'-'+S[k][4]);
const ekfBook={"c16":["mcb4729-1-16C",148,"avtomaticheskij-vyklyuchatel-1p-16a-c-4-5ka-va-47-29-ekf-basic"],"c10":["mcb4729-1-10C",175,"avtomaticheskij-vyklyuchatel-1p-10a-c-4-5ka-va-47-29-ekf-basic"],"main":["mcb4729-2-40C",343,"avtomaticheskij-vyklyuchatel-2p-40a-c-4-5ka-va-47-29-ekf-basic"],"relay":["MRVA-63A-v2",3113,"rele-napryazheniya-i-toka-s-disp-2-mod-mrva-63a-ekf"],"km25x2":["km-2-25-20",2729,"kontaktor-modulnyj-km-25a-2no-2-mod-ekf-proxima"],"c20x1":["mcb4729-1-20C",169,"avtomaticheskij-vyklyuchatel-1p-20a-c-4-5ka-va-47-29-ekf-basic"],"c25x1":["mcb4729-1-25C",159,"avtomaticheskij-vyklyuchatel-1p-25a-c-4-5ka-va-47-29-ekf-basic"],"c32x1":["mcb4729-1-32C",164,"avtomaticheskij-vyklyuchatel-1p-32a-c-4-5ka-va-47-29-ekf-basic"],"c40x1":["mcb4729-1-40C",171,"avtomaticheskij-vyklyuchatel-1p-40a-c-4-5ka-va-47-29-ekf-basic"],"c50x1":["mcb4729-1-50C",190,"avtomaticheskij-vyklyuchatel-1p-50a-c-4-5ka-va-47-29-ekf-basic"],"c63x1":["mcb4729-1-63C",222,"avtomaticheskij-vyklyuchatel-1p-63a-c-4-5ka-va-47-29-ekf-basic"],"b10x1":["mcb4729-1-10-B",268,"avtomaticheskij-vyklyuchatel-1p-10a-b-4-5ka-va-47-29-ekf-basic"],"b16x1":["mcb4729-1-16-B",256,"avtomaticheskij-vyklyuchatel-1p-16a-b-4-5ka-va-47-29-ekf-basic"],"c16x2":["mcb4729-2-16C",348,"avtomaticheskij-vyklyuchatel-2p-16a-c-4-5ka-va-47-29-ekf-basic"],"c25x2":["mcb4729-2-25C",293,"avtomaticheskij-vyklyuchatel-2p-25a-c-4-5ka-va-47-29-ekf-basic"],"c10x3":["mcb4729-3-10C",541,"avtomaticheskij-vyklyuchatel-3p-10a-c-4-5ka-va-47-29-ekf-basic"],"c16x3":["mcb4729-3-16C",506,"avtomaticheskij-vyklyuchatel-3p-16a-c-4-5ka-va-47-29-ekf-basic"],"c20x3":["mcb4729-3-20C",581,"avtomaticheskij-vyklyuchatel-3p-20a-c-4-5ka-va-47-29-ekf-basic"],"c25x3":["mcb4729-3-25C",489,"avtomaticheskij-vyklyuchatel-3p-25a-c-4-5ka-va-47-29-ekf-basic"],"c32x3":["mcb4729-3-32C",519,"avtomaticheskij-vyklyuchatel-3p-32a-c-4-5ka-va-47-29-ekf-basic"],"c40x3":["mcb4729-3-40C",534,"avtomaticheskij-vyklyuchatel-3p-40a-c-4-5ka-va-47-29-ekf-basic"],"c63x3":["mcb4729-3-63C",634,"avtomaticheskij-vyklyuchatel-3p-63a-c-4-5ka-va-47-29-ekf-basic"],"rcd":["elcb-2-40-30-em-a-pro",2519,"ustrojstvo-zashhitnogo-otklyucheniya-vd-100-2p-40a-30ma-el-me-tip-a-ekf-proxima"]};
const iekBook={"entries":{"100480":["C","MVA20-1-006-C",247.91],"100484":["C","MVA20-1-010-C",235.54],"100488":["C","MVA20-1-016-C",205.89],"100492":["C","MVA20-1-020-C",249.24],"100496":["C","MVA20-1-025-C",213.68],"100500":["C","MVA20-1-032-C",257.83],"100504":["C","MVA20-1-040-C",268.34],"100507":["C","MVA20-1-050-C",309.87],"100510":["C","MVA20-1-063-C",309.83],"100517":["C","MVA20-2-010-C",554.26],"100521":["C","MVA20-2-016-C",527.06],"100528":["C","MVA20-2-025-C",515.6],"100532":["C","MVA20-2-032-C",515.56],"100550":["C","MVA20-3-010-C",830.04],"100554":["C","MVA20-3-016-C",781.51],"100558":["C","MVA20-3-020-C",807.13],"100562":["C","MVA20-3-025-C",678.88],"100566":["C","MVA20-3-032-C",762.35],"100570":["C","MVA20-3-040-C",792.14],"100573":["C","MVA20-3-050-C",960.98],"100576":["C","MVA20-3-063-C",942.68],"102250":["DIFF","MAD22-5-016-C-30",1442.86],"102253":["DIFF","MAD22-5-020-C-30",1561.7],"102256":["DIFF","MAD22-5-025-C-30",1464.45],"108914":["R","MDV10-2-025-030",1566.11],"108920":["R","MDV10-2-040-030",1632.81],"108924":["R","MDV10-2-063-030",1919.81],"1144242":["C","MVA20-3-006-C",868.09],"1144246":["C","MVA20-2-063-C",625.92],"1144247":["C","MVA20-2-050-C",620.32],"1144248":["C","MVA20-2-040-C",529.32],"1144249":["C","MVA20-2-020-C",569.32],"1144251":["C","MVA20-2-006-C",580.96],"1144256":["B","MVA20-1-020-B",300.91],"1144258":["B","MVA20-1-016-B",252.62],"1144260":["B","MVA20-1-010-B",264.63],"1144261":["B","MVA20-1-006-B",296.69],"1144276":["LED","MNV10-2-063",670.44],"1144277":["VN","MNV10-2-040",533.78],"1144896":["DIFF","MAD22-5-010-C-30",1593.45],"1151912":["R","MDV10-4-063-030",2600.21],"1151915":["R","MDV10-4-040-030",2162.51],"1168233":["LED","MLS20-230-K06",212.48]},"listings":{"C":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/modulnye_avtomaticheskie_vyklyuchateli_karat/modulnye_avtomaticheskie_vyklyuchateli_va47_29/modulnye_avtomaticheskie_vyklyuchateli_va47_29_khar_ka_c?page=1","B":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/modulnye_avtomaticheskie_vyklyuchateli_karat/modulnye_avtomaticheskie_vyklyuchateli_va47_29/modulnye_avtomaticheskie_vyklyuchateli_va47_29_khar_ka_b?page=1","R":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/ustroystva_differentsialnoy_zashchity_karat/vyklyuchateli_differentsialnye_vd_uzo/vyklyuchateli_differentsialnye_vd1_63_uzo_tip_ac","DIFF":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/ustroystva_differentsialnoy_zashchity_karat/avtomaticheskie_vyklyuchateli_differentsialnogo_toka_avdt/avtomaticheskie_vyklyuchateli_differentsialnogo_toka_avdt32","LED":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/dopolnitelnye_ustroystva_karat","VN":"https://shop.iek.ru/catalog/modulnoe_oborudovanie/modulnoe_oborudovanie_karat/dopolnitelnye_ustroystva_karat/vyklyuchateli_razediniteli/vyklyuchateli_razediniteli_vn_32?page=1"}};
const onlineCodes=new Set(Object.keys(iekBook.entries));
const supportsIEK=k=>onlineCodes.has(S[k][4]);
const isShop=(q,c)=>q.mode==='store'&&(has(c)||q.shop==='iek'||q.shop==='ekf');
const shopName=q=>q.shop==='ekf'?'Прайс EKF':q.shop==='iek'?'IEK':q.shop==='petrovich'?'Петрович':'Петрович + IEK';
const onlineAt=k=>{const id=S[k][4],d=iekBook.entries[id];return d?{reference:d[2],url:iekBook.listings[d[0]],...market.get('iek-'+id)}:null};
const modeFor=(q,option)=>({...q,mode:option==='manual'?'manual':'store',shop:['iek','petrovich','ekf'].includes(option)?option:undefined});
const overKey=q=>q.shop==='ekf'?'ekfOverrides':'overrides';
const refName=(k,q=profile())=>q.shop==='ekf'?(ekfBook[k]?'EKF '+ekfBook[k][0]:Kit.meters[k]?S[k][5]:S[k][3]):S[k][5];
const ekfURL=k=>ekfBook[k]?'https://ekfgroup.com/ru/catalog/products/'+ekfBook[k][2]:'';
function priceEntry(k,i,q,c){
 if(Kit.group[k]==='plan')return {value:null,kind:'unknown',note:'Аппарат не выбран'};
 if(!isShop(q,c))return {value:q.prices[i]??null,kind:'manual',note:q.source+(q.stamp?' · '+q.stamp:'')};
 if(q[overKey(q)]?.[i]!=null)return {value:q[overKey(q)][i],kind:'fixed',note:'Своя цена'};
 if(q.shop==='ekf'){
  const d=ekfBook[k],row=market.get('ekf-'+k);
  if(!d)return {value:null,kind:'unknown',note:'В прайсе EKF не подобрано'};
  const fresh=row?.status==='ok'&&Date.now()-row.checked<86400000;
  if(row?.price>0&&Date.now()-row.checked<7*86400000)return {value:row.price,kind:fresh?'live':'saved',vendor:'EKF',url:ekfURL(k),note:'РРЦ EKF · '+(fresh?'проверено ':'сохранён ')+stampTime(row.checked)};
  return {value:d[1],kind:'saved',vendor:'EKF',url:ekfURL(k),note:'Рекомендованная цена EKF · срез от '+snapshot}
 }
 const regional=q.shop!=='iek'&&has(c),online=q.shop!=='petrovich'&&supportsIEK(k);
 const local=regional?storedAt(k,c):null,net=online?onlineAt(k):null;
 const rows=[[local,'Петрович',shopURL(k,c)],[net,'IEK',net?.url]];
 for(const fresh of [true,false]){
  for(const [row,vendor,url] of rows){
   if(row?.price==null||!row.checked||row.status==='unavailable'||Date.now()-row.checked>=7*86400000)continue;
   if(fresh&&(row.status!=='ok'||Date.now()-row.checked>=3600000))continue;
   return {value:row.price,kind:fresh?'live':'saved',vendor,url,note:vendor+' · '+(fresh?'проверено ':'сохранено ')+stampTime(row.checked)}
  }
 }
 if(regional&&local?.status!=='unavailable'){
  const fallback=(i<5?catalog[c][i+1]:references[area(c)]?.[k])??null;
  if(fallback!=null)return {value:fallback,kind:'saved',vendor:'Петрович',url:shopURL(k,c),note:'Петрович · срез от '+snapshot}
 }
 if(net?.reference&&(q.shop==='iek'||net.seen)&&net?.status!=='unavailable')return {value:net.reference,kind:'saved',vendor:'IEK',url:net.url,note:'IEK · срез от '+snapshot};
 return {value:null,kind:'unknown',note:regional&&S[k][4]||online?'Нет цены магазина':'Нужна своя цена'}
}
function priceURL(k,q=profile(),c=city){
 if(!isShop(q,c))return '';
 const row=priceEntry(k,K.indexOf(k),q,c);
 return row.url||(q.shop==='ekf'?ekfURL(k):q.shop==='iek'?onlineAt(k)?.url||'':shopURL(k,c))
}
function priceList(q=profile(),c=city){return K.map((k,i)=>priceEntry(k,i,q,c).value)}
function quoteInfo(q=profile(),c=city){
 const used=K.filter(k=>items.some(o=>o.k===k)),entries=used.map(k=>priceEntry(k,K.indexOf(k),q,c));
 const count=kind=>entries.filter(e=>e.kind===kind&&e.value!=null).length;
 return {live:count('live'),saved:count('saved'),fixed:count('fixed'),manual:count('manual'),missing:entries.filter(e=>e.value==null).length,
  online:entries.filter(e=>e.vendor==='IEK').length,
  matched:used.filter(k=>(q.shop==='ekf'?ekfBook[k]:q.shop==='iek'?supportsIEK(k):S[k][4]&&has(c))&&q[overKey(q)]?.[K.indexOf(k)]==null),used}
}
function source(q=profile()){
 if(!isShop(q,city))return q.source+(q.stamp?' · '+q.stamp:'');
 const t=quoteInfo(q);
 return shopName(q)+(t.live?' · проверено '+t.live:t.saved?' · срез цен':'')+(t.fixed?' + свои цены':'')
}
function marketSummary(q){
 if(!isShop(q,city))return source(q);
 const t=quoteInfo(q),notes=[];
 if(t.live)notes.push('проверено '+t.live);
 if(t.saved)notes.push('сохранённых цен '+t.saved);
 if(t.fixed)notes.push('своих цен '+t.fixed);
 if(t.missing)notes.push('без цены '+t.missing);
 if(q.shop==='ekf')notes.push('ориентир без доставки');
 if(t.online)notes.push('IEK '+t.online+' без доставки');
 return [shopName(q),...notes].join(' · ')
}
function marketStatus(){return 'Справочные цены, без обновления. Уточните стоимость у продавца.'}
function workQty(q=profile()){
 return q.workBy==='unit'?items.length:q.workBy==='module'?items.reduce((v,o)=>v+S[o.k][1],0):1
}
function save(){
 Object.assign(doc,{items,city,profiles,wires,size:Kit.box.size});
 $('saveWarning').hidden=ProjectFiles.save(shelf)
}
function totals(q=profile(),c=city){
 const p=priceList(q,c),qty=K.map(k=>items.filter(o=>o.k===k).length),missing=K.filter((k,i)=>qty[i]&&p[i]==null);
 const sum=qty.reduce((n,t,i)=>n+t*Math.round((p[i]||0)*100),0)/100;
 const extra=q.extras.reduce((a,x,i)=>a+Math.round(Number(x)*100)*(i===2?workQty(q):1),0)/100;
 return {qty,p,missing,sum,total:Math.round((sum+extra)*100)/100}
}
let timer;
function toast(message){if($('cmdBox').open){$('cmdError').textContent=message;return}clearTimeout(timer);$('message').textContent=message;$('message').hidden=false;timer=setTimeout(()=>$('message').hidden=true,3200)}
const modal=$('modal'),content=$('content');
function show(title,html){if($('cmdBox').open)$('cmdBox').close();modal.className='';$('modalTitle').textContent=title;content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('dismiss').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
const board=$('board'),standard={a:.39,b:.31,z:1,tx:0,ty:0};
let scene={...standard,mode:2,a:0,b:0,mask:false},drawn,queued=0,moving=false;
function paint(){
 const selected=items.find(x=>x.id===sel),spots=moving&&selected?moveOptions(selected):null;
 drawn=Kit.render(board,items,scene,sel,spots);Cables.layer(board,drawn,items,wires,wireUI,scene);Loads.paint(board,drawn.c);
 if(selected&&!moving)Kit.checkmark(board,drawn.c,selected,scene.mask);
 board.style.touchAction=scene.mode===2&&scene.z<=1?'pan-y':'none';
 $('minus').disabled=scene.z<=1;$('plus').disabled=scene.z>=3.8;
 $('fit').hidden=scene.mode===2&&scene.z<=1;
}
function refresh(){if(!queued)queued=requestAnimationFrame(()=>{queued=0;paint()})}
new ResizeObserver(refresh).observe(board);
function reset(){Object.assign(scene,standard);if(scene.mode===2){scene.a=0;scene.b=0}refresh()}
function mode(n){
 if(n===3){wireUI.on=false;wireUI.from=null;wireUI.chosen=-1;moving=false}
 scene.mode=n;$('mode3').setAttribute('aria-pressed',String(n===3));$('mode2').setAttribute('aria-pressed',String(n===2));reset();display()}
function display(){
 const q=profile(),{p,qty,missing,total}=totals(q);
 $('docname').textContent=doc.title;$('projects').title='Мои проекты · '+doc.title;
 $('empty').hidden=!!items.length;
 $('cover').setAttribute('aria-pressed',String(scene.mask));
 $('cover').lastChild.textContent=scene.mask?'Снять панель':wires.length?'Панель':'Показать панель';
 $('visibility').hidden=wireUI.on||moving||!wires.length||scene.mask;
 $('visibility').textContent=scene.hideWires?'Показать провода':'Скрыть провода';
 $('cityname').textContent=city==='Санкт-Петербург'&&innerWidth<=465?'СПб':city;$('city').title='Город · '+city;$('city').setAttribute('aria-label','Выбрать город · '+city);
 $('pricename').textContent=source(q);
 const pendingCount=items.filter(o=>Kit.group[o.k]==='plan').length;
 $('billtitle').textContent=pendingCount?'Не выбрано · '+pendingCount:missing.length?'Нет цен по '+missing.length+' поз.':(q.extras.some(x=>Number(x))?'Итого по смете':'За аппараты');
 $('cost').textContent=missing.length?(total?'от '+money(total):pendingCount?'Нет суммы':'Уточнить цены'):money(total);
 $('undo').disabled=!back.length;$('redo').disabled=!future.length;$('redo').hidden=!future.length;
 const occupied=items.reduce((a,o)=>a+S[o.k][1],0);
 const {rows,cols,total:capacity}=Kit.box;
 $('changeSize').innerHTML=ic('flat')+'Размер щита · '+rows+' × '+cols+ic('down');
 $('board').setAttribute('aria-label','Щит '+rows+' × '+cols+'. Нажмите на аппарат или выберите его в списке.');
 $('capacity').style.gridTemplateColumns='repeat('+cols+',1fr)';
 $('used').textContent=occupied+' из '+capacity;$('available').textContent='Свободно '+(capacity-occupied);
 $('capacity').innerHTML=Array.from({length:capacity},(_,i)=>'<i'+(items.some(o=>o.s<=i&&i<o.s+S[o.k][1])?' class="on"':'')+'></i>').join('');
 const selected=items.find(o=>o.id===sel);
 updateEditor(selected);Loads.status();
 K.forEach((k,i)=>{
  $('val'+k).textContent=qty[i];$('del'+k).disabled=moving||wireUI.on||!qty[i];$('add'+k).disabled=moving||wireUI.on||!free(items,S[k][1]).length;
  $('part'+k).classList.toggle('picked',selected?.k===k);
  $('pick'+k).setAttribute('aria-pressed',String(selected?.k===k));
  $('pick'+k).title=qty[i]>1?'Выбрать аппарат по номеру':'Выбрать на щите';
  $('part'+k).hidden=!qty[i];$('amount'+k).textContent=S[k][1]+' мод. · '+(p[i]==null?'нет цены':money(p[i]))
 });
 save();refresh()
}
function change(next,nextWires=Cables.retain(wires,next),active=null,size=Kit.box.size){
 if(!valid(next,size)||!Cables.valid(nextWires,next))return toast('Проверьте свободные места и соединения');
 back.push({items,wires,size:Kit.box.size,grid:doc.grid});Kit.setSize(size);if(back.length>80)back.shift();
 items=next;wires=nextWires;future=[];sel=active;moving=false;wireUI.from=null;wireUI.chosen=-1;display()
}
function undo(again=false){
 let stack=again?future:back;if(!stack.length)return;
 (again?back:future).push({items,wires,size:Kit.box.size,grid:doc.grid});const prev=stack.pop();if(prev.size!==Kit.box.size)reset();Kit.setSize(prev.size);({items,wires}=prev);doc.grid=prev.grid;sel=null;moving=false;wireUI.from=null;wireUI.chosen=-1;display()
}
function adjust(k,n){
 if(!K.includes(k)||!Number.isInteger(n)||!n||Math.abs(n)>72)return toast('Укажите от 1 до 72 аппаратов');
 const next=items.slice();
 for(let i=0;i<Math.abs(n);i++){
  if(n<0){const j=next.findLastIndex(o=>o.k===k&&!o.label&&!wires.some(w=>[w.a,w.b].some(t=>t.startsWith(o.id+':'))));
    if(j===-1&&next.some(o=>o.k===k))return toast('Выберите аппарат на щите и нажмите «Удалить»');if(j===-1)return toast('На щите меньше таких аппаратов');next.splice(j,1)}
  else{const s=free(next,S[k][1])[0];if(s==null)return toast('Не хватает свободных мест. Состав не изменён');next.push({id:++uid,k,s})}
 }
 change(next);toast((n>0?'Добавлено':'Убрано')+' · '+S[k][0]+' × '+Math.abs(n));return true
}
function pick(hit){
 if(moving){if(hit?.pos!=null)placeAt(hit.pos);else toast('Выберите свободное место с плюсом');return}
 if(hit?.id!=null&&items.some(o=>o.id===hit.id))sel=hit.id;
 else sel=null;
 display();if(sel!=null)bringToView()
}
K.forEach(k=>{
 $('parts').insertAdjacentHTML('beforeend','<div class="part" id="part'+k+'"><div class="ident"><canvas id="thumb'+k+'" aria-hidden="true"></canvas><div><button class="pickPart" id="pick'+k+'" aria-label="Выбрать · '+S[k][0]+'">'+S[k][0]+'</button><button class="editPart" title="Изменить цену" aria-label="Цена · '+S[k][0]+'" id="amount'+k+'"></button></div></div><div class="step"><button id="del'+k+'" aria-label="Убрать · '+S[k][0]+'">'+ic('minus')+'</button><span id="val'+k+'"></span><button id="add'+k+'" aria-label="Добавить · '+S[k][0]+'">'+ic('plus')+'</button></div></div>');
 Kit.thumb($('thumb'+k),k);
 $('add'+k).onclick=()=>adjust(k,1);$('del'+k).onclick=()=>adjust(k,-1);$('amount'+k).onclick=()=>Kit.group[k]==='plan'?deviceList(k):prices(k);
 $('pick'+k).onclick=()=>{
  const group=bySlot().filter(o=>o.k===k);
  if(group.length>1)deviceList(k);else if(group.length)chooseDevice(group[0])
 }
});
$('mode3').onclick=()=>mode(3);$('mode2').onclick=()=>mode(2);$('fit').onclick=reset;
$('undo').onclick=()=>undo();$('redo').onclick=()=>undo(true);
$('remove').onclick=()=>removeSelected();
$('copy').onclick=()=>addPart(items.find(o=>o.id===sel).k);
$('cancel').onclick=()=>pick(null);
$('cover').onclick=()=>{if(wireUI.on)exitWiring();scene.mask=!scene.mask;$('cover').setAttribute('aria-pressed',String(scene.mask));display()};
$('full').onclick=()=>{
 const full=document.body.classList.toggle('focus');
 $('full').innerHTML=ic(full?'shrink':'full');$('full').title=full?'Свернуть':'Во весь экран';$('full').setAttribute('aria-label',$('full').title);
 if(!full)window.scrollTo(0,0);refresh()
};
$('more').onclick=()=>{
 show('Управление макетом','<p>Щит на '+Kit.box.total+' мест. Пример заменит раскладку на 2 × 18. Все три действия можно отменить. Прайс сохранится.</p><button id="demo">'+ic('box')+'Вернуть пример</button><button id="pack">'+ic('flat')+'Убрать промежутки</button><button id="clear" class="risk">'+ic('trash')+'Очистить щит</button>');
 $('demo').onclick=()=>{change(sample(),[],null,'2x18');modal.close();reset()};
 $('clear').onclick=()=>{change([]);modal.close()};
 $('pack').onclick=()=>{const next=[];for(const o of [...items].sort((a,b)=>a.s-b.s)){const s=free(next,S[o.k][1]).find(p=>Math.floor(p/Kit.box.cols)===Math.floor(o.s/Kit.box.cols));next.push({...o,s})}change(next);modal.close()}
};
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
function pan(x,y){scene.tx=clamp(x,-board.clientWidth*scene.z*.34,board.clientWidth*scene.z*.34);scene.ty=clamp(y,-board.clientHeight*scene.z*.34,board.clientHeight*scene.z*.34);refresh()}
function zoom(f,x,y){
 if(!drawn)return;
 const z=clamp(scene.z*f,1,3.8),c=drawn.c,ratio=z/scene.z;
 if(z<=1){scene.z=1;pan(0,0);return}scene.z=z;pan(scene.tx+(x==null?-scene.tx:x-c.cx)*(1-ratio),scene.ty+(y==null?-scene.ty:y-c.cy)*(1-ratio))
}
function zoomStep(closer){
 const step=1.5;
 if(!closer&&wireUI.on&&scene.z<=step){reset();return}
 zoom(closer?step:1/step)
}
$('plus').onclick=()=>zoomStep(true);$('minus').onclick=()=>zoomStep(false);
board.addEventListener('wheel',e=>{if(innerWidth<=800&&!e.ctrlKey&&!document.body.classList.contains('focus'))return;e.preventDefault();zoom(e.deltaY>0?.89:1.12,e.offsetX,e.offsetY)},{passive:false});
const fingers=new Map();let moved=false,origin;
function point(e){let r=board.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function pair(){const [[x,y],[a,b]]=[...fingers.values()];return [Math.hypot(a-x,b-y),(a+x)/2,(b+y)/2]}
board.onpointerdown=e=>{
 if(fingers.size>1)return;
 board.setPointerCapture(e.pointerId);fingers.set(e.pointerId,point(e));origin=point(e);moved=fingers.size>1
};
board.onpointermove=e=>{
 const last=fingers.get(e.pointerId);if(!last)return;const [x,y]=point(e);
 if(fingers.size===2){
  const [d,m,n]=pair();fingers.set(e.pointerId,[x,y]);const [d2,m2,n2]=pair();
  if(d>2)zoom(d2/d,m,n);if(scene.z>1)pan(scene.tx+m2-m,scene.ty+n2-n);return
 }
 if(!moved&&Math.hypot(x-origin[0],y-origin[1])<(e.pointerType==='touch'?10:5))return;
 moved=true;const dx=x-last[0],dy=y-last[1];fingers.set(e.pointerId,[x,y]);
 if(scene.mode===2||e.shiftKey||e.buttons===2){if(scene.z>1)pan(scene.tx+dx,scene.ty+dy)}
 else{scene.a-=dx*.009;scene.b=clamp(scene.b+dy*.008,-1.34,1.34);refresh()}
};
board.onpointercancel=board.onlostpointercapture=board.onpointerup=e=>{
 if(!fingers.has(e.pointerId))return;fingers.delete(e.pointerId);if(e.type==='pointerup'&&!moved&&drawn){if(wireUI.on)tapWiring(...point(e));else pick(drawn.hit(...point(e)))}
};
board.oncontextmenu=e=>e.preventDefault();
window.addEventListener('keydown',e=>{
 if(modal.open||$('cmdBox').open||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();undo(e.shiftKey)}
 if(e.key==='Escape'){if(moving)$('stopMove').click();else if(wireUI.on){if(wireUI.from||wireUI.chosen>=0)$('wireCancel').click();else exitWiring()}else if(sel!=null)pick(null);else if(document.body.classList.contains('focus'))$('full').click()}
 if(e.key==='Delete'&&wireUI.on&&wireUI.chosen>=0)$('wireDelete').click();else if(e.key==='Delete'&&!moving&&sel!=null)$('remove').click();if(e.target!==board)return;
 if(e.key==='+'||e.key==='=')zoom(1.15);if(e.key==='-')zoom(1/1.15);if(e.key==='0')reset();
 if(e.key.startsWith('Arrow')&&scene.mode===3){e.preventDefault();scene.a+=(e.key==='ArrowRight'?-1:e.key==='ArrowLeft'?1:0)*.12;scene.b=clamp(scene.b+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.12,-1.34,1.34);refresh()}
});
function selectCity(name){
 city=name;modal.close();display();
 if(!has(name)&&profile().mode==='manual'&&!profile().stamp)prices();
 else toast(city+' · '+(totals().missing.length?'есть пропуски в ценах':money(totals().sum)+' за аппараты'))
}
$('city').onclick=()=>{
 show('Город расчёта','<p class="short">Сравните цены на ваш набор аппаратов. Работа и дополнительные материалы здесь не учитываются.</p><input id="findcity" maxlength="60" placeholder="Найти или вписать свой город" aria-label="Город" autocomplete="off"><div class="list" id="cities"></div><small>Прайс и дополнительные расходы сохраняются отдельно для каждого города.</small>');
 const cities=[...new Set([city,...Object.keys(catalog),...Object.keys(profiles)])],inp=$('findcity');
 const lower=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[-\s.]/g,'');
 function fill(){
  const raw=inp.value.trim().replace(/\s+/g,' '),v=lower(raw),match=v==='спб'||v==='питер'?'санктпетербург':v==='мск'?'москва':v;
  const list=cities.filter(c=>lower(c).includes(match));$('cities').replaceChildren();
  for(const name of list){
   const b=document.createElement('button');const t=totals(profile(name),name);
   b.innerHTML=esc(name)+'<small>'+(t.missing.length?'Без цены · '+t.missing.length:money(t.sum))+'</small>';
   if(name===city)b.className='active';b.onclick=()=>selectCity(name);$('cities').append(b)
  }
  if(raw&&/[a-zа-яё]/i.test(raw)&&!cities.some(x=>lower(x)===match)){
   const b=document.createElement('button');b.textContent='Добавить «'+raw+'»';b.onclick=()=>selectCity(raw);$('cities').append(b)
  }
 }
 inp.oninput=fill;inp.onkeydown=e=>{if(e.key==='Enter')$('cities').firstElementChild?.click()};fill()
};
const val=s=>{
 const a=String(s).replace(/[\s₽]/g,'').replace(',','.');
 if(!a)return null;
 return /^\d{1,7}(\.\d{1,2})?$/.test(a)?Number(a):NaN
};
// Only explicit paste or file import. No clipboard access or submission of raw content.
function pastedStore(data){
 const refs=new Map(K.filter(k=>S[k][4]).map(k=>[S[k][4],k]));
 const text=data.replace(/[\u00a0\u202f\u2009\s]+/g,' ').replace(/\u200b/g,' ');
 const vals=new Map();
 function record(k,value){
  if(!k||!Number.isFinite(value)||value<=0)return;
  if(vals.has(k)&&vals.get(k)!==value)throw Error('Разные цены · '+S[k][0]);
  vals.set(k,value)
 }
 const blocks=text.split(/(?:^|\s)Код(?: товара)?\s*:\s*/i).slice(1);
 for(const block of blocks){
  const k=refs.get(block.match(/^(\d{5,9})\b/)?.[1]);
  const main=block.split(/В корзину/i)[0];
  if(!k||!block.includes('В корзину')||/последняя цена|нет в наличии|распродан/i.test(main))continue;
  const hit=main.match(/С картой Петровича\s*([\d ]{1,15}(?:[.,]\d{1,2})?)\s*₽\s*за\s*шт\.?\s*([\d ]{1,15}(?:[.,]\d{1,2})?)\s*₽[^₽]{0,96}$/i);
  if(hit&&val(hit[1])>0&&val(hit[1])<=val(hit[2]))record(k,val(hit[2]))
 }
 const skus=new Map(Object.entries(iekBook.entries).map(([id,[,sku]])=>[sku,refs.get(id)]));
 for(const hit of text.matchAll(/(?:^|\s)([A-Z]{3}\d{2}-[A-Z0-9-]+)\s+([^₽]{1,190}?IEK)\s+([\d ]{1,15}(?:[.,]\d{1,2})?)\s*₽\s*(?:[−-]\s*\d{1,2}\s*%\s*)?В корзину\s+в наличии\s*:\s*([\d ]{1,15})\s*шт/gi)){
  if(!/[A-Z]{3}\d{2}-\d|опт/i.test(hit[2])&&Number(hit[4].replace(/ /g,''))>0)record(skus.get(hit[1].toUpperCase()),val(hit[3]))
 }
 return vals
}
function readPrices(data){
 if(data.length>1500000)throw Error('Вставьте меньший фрагмент прайса');
 if(data.includes('₽')&&/В корзину/i.test(data)){
  const pasted=pastedStore(data);
  if(!pasted.size)throw Error('Нужны артикул, обычная цена и кнопка «В корзину». Можно вставить два столбца из таблицы.');
  return pasted
 }
 const rows=data.replace(/\r/g,'').split('\n'),vals=new Map();
 for(const row of rows){
  const fields=row.replaceAll('"','').split(/[;\t]/).map(s=>s.trim());
  if(fields.length<2)continue;
  const key=compact(fields[0]);
  const k=key&&K.find(k=>[S[k][4],S[k][5],S[k][3],...(Kit.meters[k]?[]:[S[k][5].split(' ').at(-1)])].some(x=>compact(x)===key));
  if(!k)continue;
  const amount=val(fields.at(-1));if(amount===null)continue;if(!Number.isFinite(amount))throw Error('Проверьте цену в строке '+key);
  if(vals.has(k))throw Error('Две цены на одну позицию · '+key);
  vals.set(k,amount)
 }
 if(!vals.size)throw Error('Нет подходящих строк. Проверьте код и разделитель.');
 return vals
}
function prices(focus,goBack=false){
 const q=profile(),store=has(city),current=priceList(q);
 show('Магазин и цены','<p class="short">'+esc(city)+' · рубли за штуку</p><select id="vendor" aria-label="Источник цен">'+(store?'<option value="store">Авто · Петрович + IEK</option><option value="petrovich">Только Петрович · для города</option>':'')+'<option value="iek">Только IEK · интернет-магазин</option><option value="ekf">EKF · прайс производителя</option><option value="manual">Свой прайс или другой магазин</option></select><p class="short" id="detail"></p><button id="refreshPrices">Проверить цены в магазине</button><p class="short" id="marketNote" aria-live="polite"></p><input id="vendorName" placeholder="Название магазина или прайса" aria-label="Название источника" maxlength="45" hidden>'+
 K.map((k,i)=>{
  const d=S[k],linked=(store&&d[4])||supportsIEK(k);
  return '<label class="line row" '+(k===focus||items.some(o=>o.k===k)?'':'hidden')+'><span>'+d[0]+'<br><small class="'+(linked?'manualtag':'')+'">'+d[3]+'</small>'+(linked?'<a id="ref'+k+'" class="source" target="_blank" rel="noopener noreferrer">'+d[5]+' ↗</a>':'')+'<small class="priceOrigin" id="origin'+k+'"></small></span><input aria-label="'+d[0]+'" inputmode="decimal" placeholder="—" id="pr'+k+'" maxlength="10"></label>'
 }).join('')+
 '<details id="importer"><summary>Вставить с сайта или загрузить CSV</summary><p class="short">Скопируйте текст карточек «Петровича» или списка IEK с артикулами, ценами и надписью «В корзину». Проверьте город и цены. Текст разбирается на устройстве.</p><p class="short">Вставьте два столбца из таблицы или выберите CSV в UTF-8. Слева код или артикул, справа цена за штуку. Разделитель — точка с запятой или табуляция. Сверьте тип и размер аппаратов перед сохранением.</p><button id="template">Скачать шаблон CSV</button><input id="filepick" type="file" accept=".csv,.tsv,.txt,text/csv,text/plain"><textarea id="paste" aria-label="Прайс" placeholder="C40;550&#10;РН;3700&#10;УЗО;1500&#10;C16;200&#10;C10;180"></textarea><button id="loadlist">Заполнить из прайса</button></details><p id="stat" role="status" class="short"></p><button id="saveprice" class="blue">Сохранить цены</button>');
 const menu=$('vendor'),vn=$('vendorName'),stat=$('stat');
 menu.value=isShop(q,city)?q.shop||'store':'manual';vn.value=q.source;
 const changed=new Set(),refreshButton=$('refreshPrices'),keys=[...new Set([...items.map(o=>o.k),focus].filter(Boolean))];
 function describe(){
  const live=menu.value!=='manual',draft=modeFor(q,menu.value);
  vn.hidden=live;content.querySelectorAll('.source').forEach(l=>l.hidden=!live);
  content.querySelectorAll('.manualtag').forEach(l=>l.hidden=live);
  refreshButton.hidden=true;
  $('detail').textContent=live?'Справочные цены без обновления. Сверьте модели и укажите фактические цены в полях ниже.':'Свои цены хранятся в проекте. Можно вставить прайс из таблицы или CSV.';
  K.forEach((k,i)=>{
   const el=$('origin'+k),ref=$('ref'+k);el.hidden=!live;
   if(ref){const url=priceURL(k,draft);ref.hidden=!url;ref.href=url;ref.textContent=refName(k,draft)+' ↗';ref.previousElementSibling.hidden=!!url}
   if(live)el.textContent=changed.has(k)?($('pr'+k).value?'Своя цена':'Вернётся цена магазина'):priceEntry(k,i,draft,city).note
  })
 }
 function setValues(p){changed.clear();K.forEach((k,i)=>$('pr'+k).value=p[i]??'');describe()}
 setValues(current);
 menu.onchange=()=>{setValues(priceList(modeFor(q,menu.value)));stat.textContent='';$('marketNote').textContent=''};
 K.forEach(k=>$('pr'+k).oninput=()=>{changed.add(k);describe()});
 $('template').onclick=()=>downloadCSV([['Код','Цена'],...K.map(k=>[S[k][3],''])],'mister-om-prices');
 $('filepick').onchange=async()=>{
  const f=$('filepick').files[0];if(!f)return;
  if(f.size>1500000){stat.textContent='Выберите файл меньше 1,5 МБ';return}
  try{$('paste').value=await f.text()}catch{stat.textContent='Файл не удалось прочитать'}
 };
 $('loadlist').onclick=()=>{
  try{
   const raw=$('paste').value,records=readPrices(raw);
   const pasted=raw.includes('₽')&&/В корзину/i.test(raw);
   if(pasted&&menu.value!=='manual'&&menu.value!=='ekf'){
    for(const [k,v] of records){$('pr'+k).value=v;changed.add(k)}
    describe()
   }else{
    if(pasted&&menu.value==='ekf')throw Error('Для этих карточек выберите «Авто» или «Свой прайс».');
    menu.value='manual';setValues(K.map((k,i)=>records.get(k)??q.prices[i]??null));vn.value=pasted?'С сайта магазина':'Импорт CSV'
   }
   $('paste').value='';$('filepick').value='';
   stat.textContent='Распознано позиций · '+records.size+'. Из них в щите · '+keys.filter(k=>records.has(k)).length+'. Проверьте цены перед сохранением.';$('importer').open=false;
  }catch(err){stat.textContent=err.message}
 };
 $('saveprice').onclick=()=>{
  const prices=K.map(k=>val($('pr'+k).value)),bad=prices.findIndex(Number.isNaN);
  if(bad>=0){stat.textContent='Проверьте цену · '+S[K[bad]][0];$('pr'+K[bad]).focus();return}
  if(menu.value!=='manual'){
   const field=overKey(modeFor(q,menu.value)),over=[...(q[field]||[])];
   for(const k of changed){const i=K.indexOf(k);over[i]=prices[i]}
   q[field]=Array.from(over,p=>p??null)
  }else{
   Object.assign(q,{prices,source:vn.value.trim()||'Свой прайс',stamp:date()})
  }
  const settings=modeFor(q,menu.value);q.mode=settings.mode;
  if(settings.shop)q.shop=settings.shop;else delete q.shop;
  display();if(goBack)estimate();else{modal.close();toast('Цены сохранены · '+city)}
 };
 if(focus){$('pr'+focus).focus();$('pr'+focus).select()}
}
$('price').onclick=()=>prices();
const extraNames=['Корпус щита','Прочие материалы','Работа мастера'];
function billRows(){
 const {qty,p}=totals(),q=profile();
 const rows=K.flatMap((k,i)=>{
  if(!qty[i])return [];
  const d=S[k],entry=priceEntry(k,i,q,city);
  const title=d[0]+((isShop(q,city)||Kit.meters[k])&&refName(k,q)?' · '+refName(k,q):'');
  return [[title,qty[i],p[i],p[i]==null?null:Math.round(p[i]*100)*qty[i]/100,entry.note,k]]
 });
 extraNames.forEach((n,i)=>{
  if(q.extras[i]==='')return;
  const count=i===2?workQty(q):1;
  if(i===2&&q.workBy==='unit')n+=' · за аппарат';
  if(i===2&&q.workBy==='module')n+=' · за модуль';
  if(i===0)n+=' · '+Kit.box.total+' мод.';
  rows.push([n,count,+q.extras[i],Math.round(Number(q.extras[i])*100)*count/100,'Введено вручную',null])
 });
 return rows
}
function excluded(){const q=profile();const list=extraNames.filter((n,i)=>q.extras[i]==='').map(n=>n.toLowerCase());return list.length?'В расчёт не входят '+list.join(', ')+'.':''}
function caseSummary(){return 'Щит '+Kit.box.rows+' × '+Kit.box.cols+' ('+Kit.box.total+' мод.)'}
function billStatus(){
 const {total,missing}=totals(),q=profile(),info=quoteInfo(q);
 const partial=missing.length>0,priced=info.used.length>missing.length||q.extras.some(v=>v!=='');
 const name=partial?'Предварительная смета':'Смета';
 const amount=partial?'По известным ценам':'Итого';
 const note=[partial?'Без цены '+missing.length+' из '+info.used.length+' поз. Эти позиции не включены в сумму.':'',q.shop==='ekf'?'Прайс производителя EKF. Проверьте выбранные модели.':'',info.saved?'Есть сохранённые цены. Сверьте их с магазином.':'',excluded()].filter(Boolean).join(' ');
 return {name,amount,partial,total,priced,info,note}
}
function procurement(){
 const q=profile(),{qty}=totals();
 const lines=['Список закупки · '+doc.title,city+' · '+caseSummary(),''];
 if(q.extras[0]!=='')lines.push('Корпус '+Kit.box.rows+' × '+Kit.box.cols+' — 1 шт.');
 for(const [i,k] of K.entries()){
  if(!qty[i])continue;
  const d=S[k],title=d[0]+((isShop(q,city)||Kit.meters[k])&&refName(k,q)?' · '+refName(k,q):'');
  const row=priceEntry(k,i,q,city);
  lines.push(title+' — '+qty[i]+' шт.'+(row.vendor==='IEK'?' · IEK':isShop(q,city)&&!['iek','ekf'].includes(q.shop)&&d[4]?' · Петрович '+d[4]:''))
 }
 return lines.join('\n')
}
function estimateText(){
 const b=billStatus();
 return ['Мистер Ом · '+doc.title+' · '+b.name+' · '+date(),caseSummary(),city+' · '+marketSummary(profile()),'',
  ...billRows().map(([n,q,p,t,note])=>n+' — '+(p==null?q+' шт. · уточнить цену':q+' × '+money(p)+' = '+money(t))+' ('+note+')'),
  '',b.amount+' '+(b.priced?money(b.total):'—'),b.note,footer].join('\n')
}
function estimateCSV(){
 const b=billStatus();
 return [['Мистер Ом',doc.title,city,date()],[b.name,caseSummary(),marketSummary(profile())],['Позиция','Количество','Цена, ₽','Сумма, ₽','Источник / статус','Карточка товара'],
 ...billRows().map(([n,q,p,t,note,k])=>[n,q,p??'',t??'',p==null?'Уточнить цену':note,k?priceURL(k):'']),
 [b.amount,'','',b.priced?b.total:''],[b.note],[footer]]
}
function estimate(){
 const q=profile(),store=isShop(q,city),region=city,target=doc;
 if(!items.length&&q.extras.every(v=>v==='')){
  show('Смета','<p>Добавьте первый аппарат. Смета посчитает количество и стоимость позиций.</p><button class="blue" id="startBill">Выбрать аппарат</button>');$('startBill').onclick=()=>openCatalog();return
 }
 const keys=quoteInfo(q).matched;
 show('Смета','<div class="quoteHead"><small>'+esc(doc.title)+' · '+caseSummary()+' · '+esc(city)+'</small>'+
 '<div class="line"><strong id="grand"></strong><span id="amountLabel"></span></div><div id="quoteSummary"></div></div>'+
 '<div class="line quoteButtons">'+(false?'<button id="checkShop">'+ic('shop')+'Обновить цены</button>':'')+'<button id="editprice">'+ic('edit')+'Магазин и цены</button></div>'+
 '<p id="quoteState" class="short" role="status"></p><div id="quoteList"></div>'+
 '<div class="line sumline">Аппараты<strong id="materialCost"></strong></div>'+
 '<div class="addCosts"><div class="line"><b>Дополнительно</b><span>₽</span></div>'+
 extraNames.map((name,i)=>'<div class="row line"><div><label for="ex'+i+'">'+name+'</label>'+(i===2?'<select id="workBy" aria-label="Как считать работу"><option value="flat">За весь щит</option><option value="unit">За аппарат</option><option value="module">За модуль</option></select>':'')+'</div><input id="ex'+i+'" inputmode="decimal" value="'+esc(q.extras[i])+'" placeholder="—" maxlength="10"></div>').join('')+
 '<small id="workTotal"></small></div><div class="line sumline"><span id="totalTitle"></span><strong id="totalValue"></strong></div>'+
 '<p class="short" role="alert" id="error"></p><div class="quoteShare"><button id="client" class="blue">'+ic('copy')+'Скопировать смету</button><button id="print">'+ic('file')+'Печать / PDF</button><button id="csv">'+ic('download')+'Скачать CSV</button><button id="supply">'+ic('list')+'Список закупки без цен</button></div>');
 modal.className='billDialog';$('workBy').value=q.workBy||'flat';
 const state=$('quoteState'),check=$('checkShop'),list=$('quoteList');
 const alive=()=>modal.open&&$('quoteList')===list&&doc===target&&city===region;
 function sums(){
  const raw=extraNames.map((_,i)=>$('ex'+i).value),v=raw.map(val),bad=v.some(Number.isNaN);
  if(!bad){q.extras=v.map(n=>n??'');if($('workBy').value==='flat')delete q.workBy;else q.workBy=$('workBy').value;display()}
  const b=billStatus(),amount=bad||!b.priced?'—':money(b.total);
  $('modalTitle').textContent=b.name;
  $('quoteSummary').textContent=marketSummary(q);
  $('grand').textContent=$('totalValue').textContent=amount;
  $('amountLabel').textContent=$('totalTitle').textContent=b.amount;
  $('workTotal').textContent=!bad&&q.extras[2]!==''&&q.workBy&&q.workBy!=='flat'?workQty(q)+' × '+money(v[2])+' = '+money(Math.round(v[2]*100)*workQty(q)/100):'';
  $('error').textContent=bad?'Исправьте сумму. Допускаются рубли и копейки.':b.note;
  $('error').classList.toggle('sample',bad||b.partial);
  for(const id of ['print','client','csv'])$(id).disabled=bad||!billRows().length;
  $('supply').disabled=!items.length
 }
 function rows(){
  const t=totals();
  list.innerHTML=K.map((k,i)=>{
   if(!t.qty[i])return '';
   const d=S[k],row=priceEntry(k,i,q,city),url=store?priceURL(k):'',cost=t.p[i];
   const price=cost==null?'Указать цену':money(cost);
   return '<div class="quoteRow"><div><b>'+d[0]+'</b>'+
    (url?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(refName(k,q))+' ↗</a>':'<small>'+esc(Kit.meters[k]?d[5]:d[3])+'</small>')+
    '<small data-state="'+row.kind+'">'+esc(row.note)+'</small></div><div><b>'+(cost==null?'Уточнить':money(Math.round(cost*100)*t.qty[i]/100))+'</b>'+
    '<button data-edit="'+k+'" aria-label="Цена · '+d[0]+'"><span>'+t.qty[i]+(cost==null?' шт. · ':' × ')+'</span>'+price+'</button></div></div>'
  }).join('');
  for(const el of list.querySelectorAll('button[data-edit]'))el.onclick=()=>prices(el.dataset.edit,true);
  $('materialCost').textContent=t.missing.length===quoteInfo(q).used.length?'—':(t.missing.length?'от ':'')+money(t.sum);
  sums()
 }
 extraNames.forEach((_,i)=>$('ex'+i).oninput=sums);$('workBy').onchange=sums;rows();
 state.textContent=store?marketStatus():'Используется ваш прайс.';
 $('editprice').onclick=()=>prices(null,true);$('print').onclick=printBill;
 $('client').onclick=()=>copyQuote('client',estimateText(),'Текст для клиента');
 $('supply').onclick=()=>copyQuote('supply',procurement(),'Список закупки');
 $('csv').onclick=()=>downloadCSV(estimateCSV(),slug()+'-смета')
}
$('estimate').onclick=estimate;
function download(file,name){
 const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function downloadCSV(rows,name){
 const field=v=>{let s=typeof v==='number'?String(v).replace('.',','):String(v);if(/^[\s]*[=@+\-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
 download(new Blob(['\ufeff'+rows.map(r=>r.map(field).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),name+'.csv')
}
function imageOf(current){
 const cv=document.createElement('canvas');cv.width=1600;cv.height=1370;
 const view=current?{...scene,z:1,tx:0,ty:0}:{...standard,mask:scene.mask};
 const frame=Kit.render(cv,items,view,null,null,true);Cables.layer(cv,frame,items,wires,null,view);return cv
}
const footer='При наличии резерва аппарат и его цена ещё не выбраны. Предварительная оценка. Перед покупкой уточните цены и наличие. Макет не является схемой подключения.';
function printBill(){
 const b=billStatus(),q=profile();
 const body=billRows().map(([name,n,p,sum,note])=>'<tr><td>'+esc(name)+'<br><small>'+esc(note)+'</small></td><td>'+n+'</td><td>'+(p==null?'Уточнить':money(p))+'</td><td>'+(sum==null?'—':money(sum))+'</td></tr>').join('');
 $('printdoc').innerHTML='<div class="line"><h2>Ω Мистер Ом</h2><b>'+b.name+' · '+date()+'</b></div><p>'+esc(doc.title)+' · '+caseSummary()+' · '+esc(city)+'<br>'+esc(marketSummary(q))+'</p><img alt="Компоновка" src="'+imageOf(false).toDataURL()+'"><table><thead><tr><th>Позиция</th><th>Кол-во</th><th>Цена</th><th>Сумма</th></tr></thead><tbody>'+body+'</tbody></table><h3>'+b.amount+' '+(b.priced?money(b.total):'—')+'</h3><p>'+esc(b.note)+' '+footer+'</p>';
 modal.close();const img=$('printdoc').querySelector('img');img.decode().then(()=>window.print()).catch(()=>window.print())
}
async function copyQuote(id,text,title){
 const button=$(id),html=button.innerHTML;
 try{await navigator.clipboard.writeText(text);button.textContent='Скопировано';setTimeout(()=>{if(button.isConnected)button.innerHTML=html},2200)}
 catch{show(title,'<textarea id="out" readonly style="height:45vh">'+esc(text)+'</textarea><button id="backBill">К смете</button>');$('backBill').onclick=estimate;$('out').select()}
}
const query=$('query');
query.oninput=()=>{$('apply').disabled=!query.value.trim();$('cmdError').textContent=''};

$('command').onsubmit=e=>{
 e.preventDefault();
 const raw=query.value.trim(),cmd=parseCmd(raw);
 if(/[,;+]|\s+и\s+/i.test(raw)||(!cmd&&!/^(убери|удали|сними|-)/i.test(raw)))return batchPreview(raw);
 if(Array.isArray(cmd)&&cmd[1]>0)return batchPreview(raw);
 if(!cmd){toast('Укажите один тип аппарата. Нажмите «Примеры» для подсказки.');return}
 if(Array.isArray(cmd)){
  if(!adjust(...cmd))return;
  $('cmdBox').close();toast((cmd[1]>0?'Добавлено':'Убрано')+' · '+S[cmd[0]][0]+' × '+Math.abs(cmd[1]))
 }else{$('cmdBox').close();if(cmd==='meters')openCatalog('meter');else $(cmd).click()}
 query.value='';query.oninput();query.blur()
};
$('help').onclick=()=>{
 const samples=['2 автомата C16, реле, C10','Вводной автомат, УЗО 25 А, 3 автомата C10','Добавь два автомата C16','Убери автомат C10','Добавь дифавтомат C16','Добавь УЗО 25 А','Добавь автомат C25 3P','Добавь реле','Добавь счётчик электричества','Добавь вводной автомат','Покажи смету','Отмени'];
 show('Примеры команд','<p>Нажмите на пример, проверьте текст и подтвердите кнопкой «Применить».</p>'+samples.map((s,i)=>'<button id="s'+i+'">'+s+'</button>').join(''));
 samples.forEach((s,i)=>$('s'+i).onclick=()=>{modal.close();query.value=s;commandBox()})
};
$('export').onclick=()=>{
 show('Экспорт','<p>PNG и GLB включают видимые провода. Снимите лицевую панель, чтобы показать их. Размеры условные.</p><button id="eximg">'+ic('image')+'Текущий ракурс · PNG</button><button id="exglb">'+ic('box')+'Объёмная модель · GLB</button><button id="exdoc">'+ic('file')+'Смета для клиента · PDF или CSV</button><button id="exSheet">'+ic('tag')+'Маркировка · лист A4</button><button id="exBackup">'+ic('folder')+'Проект целиком · JSON</button>');
 $('exSheet').onclick=()=>labels();$('exBackup').onclick=()=>backup(doc);
 $('eximg').onclick=()=>{imageOf(true).toBlob(b=>download(b,'mister-om.png'));modal.close()};
 $('exglb').onclick=async()=>{try{const file=await glb(items,scene.mask,scene.hideWires?[]:wires);download(file,'mister-om.glb');modal.close()}catch{modal.close();toast('Не удалось сохранить модель')}};
 $('exdoc').onclick=estimate
};
// Single-file glTF with packed face atlas. No third-party model hosting.
async function glb(data,mask,links=[]){
 const boxes=Kit.volumes(data,mask,.35,.3,true), atlas=document.createElement('canvas');
 atlas.width=2048;atlas.height=2048;const map=new Map(),paint=atlas.getContext('2d');
 paint.fillStyle='#fff';paint.fillRect(0,0,2048,2048);
 const images=[...new Set(boxes.map(v=>v[7]).filter(Boolean))].sort((a,b)=>b.height-a.height);
 for(let scale=.72;scale>.11;scale*=.87){
  let ux=4,uy=4,step=0;map.clear();
  for(const cv of images){
   const w=Math.min(1000,Math.ceil(cv.width*scale)),h=Math.ceil(w*cv.height/cv.width);
   if(ux+w+4>2048){ux=4;uy+=step+6;step=0}
   if(uy+h>2044)break;
   map.set(cv,[ux+1,uy+1,w-2,h-2]);ux+=w+6;step=Math.max(step,h)
  }
  if(map.size===images.length)break
 }
 if(map.size!==images.length)throw Error('atlas');
 for(const [cv,[x,y,w,h]] of map)paint.drawImage(cv,x-1,y-1,w+2,h+2);
 const pos=[],norm=[],colors=[],uv=[];
 function polygon(points,c,n,mat){
  for(let i=1;i<points.length-1;i++){
   for(let j of [0,i+1,i]){
    const [x,y,z]=points[j];pos.push(x/1000,-y/1000,z/1000);norm.push(n[0],-n[1],n[2]);colors.push(...c);
    uv.push(...(mat?mat(x,y):[.0005,.0005]))
   }
  }
 }
 for(const v of boxes){
  const [x,y,z,w,h,d,c,tex,r=0]=v;if(!d)continue;
  const pts=Kit.outline(x,y,w,h,r),fr=pts.map(t=>[...t,z+d]),ba=pts.map(t=>[...t,z]);
  const rgb=[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
  polygon(fr,tex?[1,1,1]:rgb,[0,0,1],tex?((X,Y)=>{const [u,v,a,b]=map.get(tex);return [(u+a*((X-x)/w+.5))/2048,(v+b*((Y-y)/h+.5))/2048]}):null);
  polygon([...ba].reverse(),rgb,[0,0,-1]);
  for(let i=0;i<ba.length;i++){
   const j=(i+1)%ba.length,dx=ba[j][0]-ba[i][0],dy=ba[j][1]-ba[i][1],l=Math.hypot(dx,dy);
   if(l>0)polygon([fr[i],ba[i],ba[j],fr[j]],rgb,[dy/l,-dx/l,0])
  }
 }
 if(!mask&&links.length)Cables.mesh(data,links,polygon);
 const tex=new Uint8Array(await (await new Promise(r=>atlas.toBlob(r,'image/png'))).arrayBuffer());
 const blocks=[pos,norm,uv,colors].map(d=>new Uint8Array(Float32Array.from(d).buffer));blocks.push(tex);
 let size=0;
 const bufferViews=blocks.map((d,i)=>{const a={buffer:0,byteOffset:size,byteLength:d.byteLength};if(i<4)a.target=34962;size+=d.byteLength;return a});
 const accessors=[0,1,2,3].map(i=>({bufferView:i,componentType:5126,count:pos.length/3,type:i===2?'VEC2':'VEC3'}));
 const mm=[[],[]];for(let i=0;i<3;i++){let lo=1e3,hi=-1e3;for(let j=i;j<pos.length;j+=3){lo=Math.min(lo,pos[j]);hi=Math.max(hi,pos[j])}mm[0].push(Math.fround(lo));mm[1].push(Math.fround(hi))}
 Object.assign(accessors[0],{min:mm[0],max:mm[1]});
 const raw={asset:{version:'2.0',generator:'Mister Om'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'OM '+Kit.box.total,mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2,COLOR_0:3},material:0}]}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:.78}}],textures:[{source:0,sampler:0}],samplers:[{minFilter:9729,magFilter:9729,wrapS:33071,wrapT:33071}],images:[{bufferView:4,mimeType:'image/png'}],buffers:[{byteLength:size}],bufferViews,accessors};
 const enc=new TextEncoder(),json=enc.encode(JSON.stringify(raw)),pad=n=>(4-n%4)%4,len=json.length+pad(json.length),bin=size+pad(size);
 return new Blob([new Uint32Array([0x46546c67,2,28+len+bin,len,0x4e4f534a]),json,new Uint8Array(pad(json.length)).fill(32),new Uint32Array([bin,0x004e4942]),...blocks,new Uint8Array(pad(size))],{type:'model/gltf-binary'})
}
