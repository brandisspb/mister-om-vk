'use strict';
// Millimetres. Every part is built from independent volumes, shared by both views.
const Kit=(()=>{
const S={
 main:['Вводной C40, 2P',2,'#d33c30','C40','1144248','IEK MVA20-2-040-C'],
 relay:['Реле напряжения',2,'#243143','РН','656137','Евроавтоматика CP-721-1'],
 rcd:['УЗО 40 А, 30 мА',2,'#1c5cd0','УЗО','108920','IEK MDV10-2-040-030'],
 c16:['Автомат C16',1,'#243447','C16','100488','IEK MVA20-1-016-C'],
 c10:['Автомат C10',1,'#205fcf','C10','100484','IEK MVA20-1-010-C']
};
// Keep the first five keys fixed. Their positions are also the v1 price columns.
const classes={breaker:'Автоматы',rcd:'УЗО',rcbo:'Дифавтоматы',relay:'Реле',switch:'Рубильники',lamp:'Индикаторы'};
const group={main:'breaker',c16:'breaker',c10:'breaker',relay:'relay',rcd:'rcd'};
function add(k,g,title,width,lever,code,mark){
 S[k]=[title,width,lever,code,'','',mark];group[k]=g
}
for(const [p,ratings] of [[1,['C6','C20','C25','C32','C40','B10','B16']],[2,['C16','C25','C32']],[3,['C16','C25','C32']]]){
 for(const mark of ratings){
  const suffix=p===1&&mark!=='C40'?'':'-'+p+'P';
  add(mark.toLowerCase()+'x'+p,'breaker','Автомат '+mark+(p===1?'':', '+p+'P'),p,p>1?'#354965':mark[0]==='B'?'#137b87':'#224f9a',mark+suffix,mark)
 }
}
for(const [amps,p] of [[25,2],[63,2],[40,4]])add('r'+amps+'x'+p,'rcd','УЗО '+amps+' А, 30 мА'+(p===4?', 4P':''),p,'#125dd0','УЗО-'+amps+'-'+p+'P',amps+' А');
for(const i of [10,16,20,25])add('dif'+i,'rcbo','Дифавтомат C'+i+', 30 мА',2,'#137a70','ДИФ-'+i,'C'+i);
for(const [a,w] of [[40,2],[63,2],[63,4]])add('vn'+a+'x'+w,'switch','Рубильник '+a+' А, '+w+'P',w,'#c93928','ВН-'+a+'-'+w+'P',a+' A');
add('green','lamp','Зелёный индикатор',1,'#0eae75','Л-ЗЕЛ','ЗЕЛ');
add('red','lamp','Красный индикатор',1,'#e34439','Л-КР','КР');
// Append-only catalog. Existing price sheets address parts by position.
Object.assign(classes,{contactor:'Контакторы',timer:'Таймеры',surge:'УЗИП'});
for(const [p,ratings] of [[1,['B6','B20','C50','C63']],[2,['C6','C10','C20','C50','C63']],[3,['C6','C10','C20','C40','C50','C63']]]){
 for(const m of ratings)add(m.toLowerCase()+'x'+p,'breaker','Автомат '+m+(p===1?'':', '+p+'P'),p,p>1?'#354965':m[0]==='B'?'#137b87':'#224f9a',m+(p===1?'':'-'+p+'P'),m)
}
add('r63x4','rcd','УЗО 63 А, 30 мА, 4P',4,'#125dd0','УЗО-63-4P','63 А');
for(const [a,w] of [[25,2],[40,2],[40,4],[63,4]])add('km'+a+'x'+w,'contactor','Контактор '+a+' А, '+w+'P',w,'#177679','КМ-'+a+'-'+w+'P',a+' A');
add('tmday','timer','Суточный таймер',2,'#335887','ТМ-24','24 ч');
add('tmweek','timer','Недельный таймер',2,'#335887','ТМ-7','7 дн.');
add('uzip2','surge','УЗИП T2, 1P+N',2,'#b53932','УЗИП-2','1P+N');
add('uzip4','surge','УЗИП T2, 3P+N',4,'#b53932','УЗИП-4','3P+N');
classes.meter='Счётчики';
// The number of electrical connection points is independent of DIN occupancy.
// Sketches are for visual placement only and do not assign electrical functions.
const meters={
 meter11:[1,1,5,'CE101 R5.1'],meter12:[1,2,5,'МТ 124'],
 meter31:[3,1,8,'ЦЭ6803В М7'],meter32:[3,2,7,'МТ 324']
};
for(const [k,[phase,rate,width,series]] of Object.entries(meters)){
 add(k,'meter','Счётчик '+phase+'Ф · '+rate+(rate===1?' тариф':' тарифа'),width,rate===2?'#007986':'#1758be','ЭЭ-'+phase+'Ф-'+rate,series)
}
// The shop article identifies a specific costing example, not a recommended substitution.
const articles={
 c6x1:["100480","IEK MVA20-1-006-C"],
 c20x1:["100492","IEK MVA20-1-020-C"],
 c25x1:["100496","IEK MVA20-1-025-C"],
 c32x1:["100500","IEK MVA20-1-032-C"],
 c40x1:["100504","IEK MVA20-1-040-C"],
 c50x1:["100507","IEK MVA20-1-050-C"],
 c63x1:["100510","IEK MVA20-1-063-C"],
 b6x1:["1144261","IEK MVA20-1-006-B"],
 b10x1:["1144260","IEK MVA20-1-010-B"],
 b16x1:["1144258","IEK MVA20-1-016-B"],
 b20x1:["1144256","IEK MVA20-1-020-B"],
 c6x2:["1144251","IEK MVA20-2-006-C"],
 c10x2:["100517","IEK MVA20-2-010-C"],
 c16x2:["100521","IEK MVA20-2-016-C"],
 c20x2:["1144249","IEK MVA20-2-020-C"],
 c25x2:["100528","IEK MVA20-2-025-C"],
 c32x2:["100532","IEK MVA20-2-032-C"],
 c50x2:["1144247","IEK MVA20-2-050-C"],
 c63x2:["1144246","IEK MVA20-2-063-C"],
 c6x3:["1144242","IEK MVA20-3-006-C"],
 c10x3:["100550","IEK MVA20-3-010-C"],
 c16x3:["100554","IEK MVA20-3-016-C"],
 c20x3:["100558","IEK MVA20-3-020-C"],
 c25x3:["100562","IEK MVA20-3-025-C"],
 c32x3:["100566","IEK MVA20-3-032-C"],
 c40x3:["100570","IEK MVA20-3-040-C"],
 c50x3:["100573","IEK MVA20-3-050-C"],
 c63x3:["100576","IEK MVA20-3-063-C"],
 r25x2:["108914","IEK MDV10-2-025-030"],
 r63x2:["108924","IEK MDV10-2-063-030"],
 r40x4:["1151915","IEK MDV10-4-040-030"],
 r63x4:["1151912","IEK MDV10-4-063-030"],
 green:["1168233","IEK MLS20-230-K06"],
 red:["1168217","IEK MLS20-230-K04"],
 vn40x2:["1144277","IEK MNV10-2-040"],
 vn63x2:["1144276","IEK MNV10-2-063"],
 dif10:["1144896","IEK MAD22-5-010-C-30"],
 dif16:["102250","IEK MAD22-5-016-C-30"],
 dif20:["102253","IEK MAD22-5-020-C-30"],
 dif25:["102256","IEK MAD22-5-025-C-30"],
 km25x2:["1140488","EKF km-2-25-20"],
 meter11:["802654","Энергомера CE101 R5.1 145"],
 meter12:["144676","Нева МТ 124"],
 meter31:["802651","Энергомера ЦЭ6803В М7 Р31"],
 meter32:["618768","Нева МТ 324"]
};
for(const [k,[sku,label]] of Object.entries(articles)){S[k][4]=sku;S[k][5]=label}
const meterPoints=k=>meters[k]?(meters[k][0]===1?4:8):0;
classes.plan='Места под аппараты';
for(const w of [1,2,4])add('plan'+w,'plan','Резерв · '+w+' мод.',w,'#899ab0','Резерв-'+w,'?');
const mark=k=>S[k][6]||S[k][3];
const sizes=['1x12','1x18','2x12','2x18','3x12','4x12','3x18','4x18'];
const cases=new Map(sizes.map(size=>{
 const [rows,cols]=size.split('x').map(Number),span=cols*18,height=rows*122+72;
 return [size,{size,rows,cols,span,height,width:span+60,total:rows*cols,barY:-height/2+32,barX:span/4+3,barPitch:11*cols/18,
  starts:Array.from({length:rows},(_,i)=>i*cols),ys:Array.from({length:rows},(_,i)=>(i-(rows-1)/2)*122)}]
}));
const caseOf=(size='2x18')=>cases.get(size);
let fmt=caseOf();
const X=(i,w=1)=>(i%fmt.cols+w/2-fmt.cols/2)*18,Y=i=>fmt.ys[Math.floor(i/fmt.cols)];
const cached=new Map();
function setSize(size){
 if(!caseOf(size))throw Error('Неизвестный размер щита');
 if(size!==fmt.size){cached.clear();stripKeys.length=0;fmt=caseOf(size)}
}
function tex(id,w,h,fn,scale=5){
 if(cached.has(id))return cached.get(id);
 const cv=document.createElement('canvas');cv.width=Math.ceil(w*scale);cv.height=Math.ceil(h*scale);
 const p=cv.getContext('2d');p.scale(cv.width/w,cv.height/h);
 function r(x,y,a,b,c,f=0){
  if(Array.isArray(c)){const g=p.createLinearGradient(x,y,x,y+b);c.forEach((v,i)=>g.addColorStop(i/(c.length-1),v));c=g}
  p.fillStyle=c;if(f){p.beginPath();p.roundRect(x,y,a,b,f);p.fill()}else p.fillRect(x,y,a,b)
 }
 function dot(x,y,a,c){p.fillStyle=c;p.beginPath();p.arc(x,y,a,0,Math.PI*2);p.fill()}
 function text(t,x,y,size,c='#263241',align='center',family='Arial'){
  p.fillStyle=c;p.font='bold '+size+'px '+family;p.textAlign=align;p.textBaseline='middle';p.fillText(t,x,y)
 }
 function screw(x,y,a,ang=.5){
  dot(x,y+.28,a*1.1,'#ffffff');dot(x,y,a*1.05,'#838f9e');dot(x,y,a,'#34414e');dot(x,y+.13,a*.79,'#101d2b');
  const g=p.createLinearGradient(x-a,y-a,x+a,y+a);g.addColorStop(0,'#5e6876');g.addColorStop(.46,'#e1e6e9');g.addColorStop(.78,'#919aa8');g.addColorStop(1,'#697685');
  dot(x,y+.2,a*.66,g);p.save();p.translate(x,y+.2);p.rotate(ang);
  r(-a*.57,-a*.09,a*1.14,a*.19,'#303a45');r(-a*.09,-a*.39,a*.18,a*.78,'#303a45');p.restore()
 }
 fn(r,text,screw,dot,p);cached.set(id,cv);return cv
}
function device(k,x,y,id){
 if(meters[k])return meterDevice(k,x,y,id);
 const [,n,col,code]=S[k],w=n*18-.44,test=['rcd','rcbo'].includes(group[k]),lamp=group[k]==='lamp';
 const sw=test?12.5:w-4,ax=test?x-w*.5+9:x;
 const base=tex('base'+n,w,88,(r,t,s)=>{
  r(0,0,w,88,['#b7c3d2','#f7f8fb','#c7d0de','#9baab9','#d3dbe6','#eef2fa','#b2bece']);
  r(.2,1,w-.4,86,'#e6eaf0',1);
  for(const y0 of [0,70]){
   r(.3,y0+.3,w-.6,17,['#f9fafb','#e8eef5','#d8e0ea','#b2bfce'],1);
   for(let j=0;j<n;j++){
    const u=(j+.5)*w/n;s(u,y0+8.8,3.8,(j?.6:-.3)+y0);
    r(u-3.1,y0?85:1,6.2,1.9,'#354352',.6);t(j*2+(y0?2:1),u-6,y0+5,2.4,'#586777');
    if(j)r(u-9,y0+1,.28,16,'#aebac7')
   }
  } r(0,65,w,5,['#667684','#bbc6d1','#e1e7ee'])
 });
 const face=tex('f'+k,w,46,(r,t,s,d,p)=>{
  r(0,0,w,46,['#d2dbe6','#fff','#f3f5f8','#f8f9fa','#d0dae5']);
  r(.6,.4,w-1.2,45.2,'#eff2f5',.7);
  r(.9,1,w-1.8,3.9,k==='main'||k==='relay'?col:'#195dc8',.35);t('Ω',2.8,3.2,3.1,'white');t('ОМ',5,3.1,2.5,'white','left');
  if(lamp){
   t('LED',w/2,11,3.8); d(w/2,22,6.8,'#929fab'); d(w/2,22,5.9,'#354658');
   d(w/2,22,5.05,col);d(w/2-1.6,20.1,1.5,'#ffffffaa');t('230 V',w/2,37,3.2);return
  }
  if(group[k]==='surge'){
   for(let j=0;j<n;j++){
    const u=j*18;
    r(u+1,6.5,15.4,36,[col,'#db443a','#912f2c'],1);
    r(u+3.1,10,11.2,5,'#772624',.6);r(u+4,10.8,9.4,3.3,'#40d994',.45);
    t(j===n-1?'N':'T2',u+8.7,23,5,'#fff');t('УЗИП',u+8.7,32,3.4,'#fff');
    for(let i=0;i<3;i++)r(u+4,36+i*1.6,9,.5,'#ffffff90')
   }return
  }
  if(group[k]==='contactor'){
   for(let j=3;j<w-3;j+=3)r(j,7,1.3,5,'#788592',.55);
   r(2,15,w-4,9,col,.6);t(mark(k)+'   '+n+'P',w/2,19.5,4,'#fff');
   t('КМ',7,31,4);r(w-15,28,12,6,'#28384a',.6);r(w-13.8,29,5,4,'#e67649',.3);
   for(let j=3;j<w-3;j+=3)r(j,37,1.3,5,'#7c8794',.55);
   return
  }
  if(group[k]==='timer'){
   if(k==='tmday'){
    d(w/2,22,14.7,col);d(w/2,22,12,'#fcfcf7');
    p.save();p.translate(w/2,22);
    for(let i=0;i<24;i++){r(-.35,-11,.7,i%6?1.6:3.1,'#213756');p.rotate(Math.PI/12)}
    r(-.7,-8,1.4,9,'#243656');r(-1,-.7,7,1.4,'#243656');d(0,0,1.7,'#e85a35');p.restore()
   }else{
    r(2,7,w-4,17,'#24374d',1);r(3.2,8.2,w-6.4,14.6,'#c7dac9',.6);t('08:30',w/2,16,8,'#24374d','center','monospace');
    for(let j=0;j<4;j++)d(6+j*7.8,31,2.7,j?col:'#dd6447')
   }
   t('ТАЙМЕР   '+mark(k),w/2,41,3.1);return
  }
  if(group[k]==='plan'){
   r(1,2,w-2,42,'#e1eaff',1);t('?',w/2,18,11,'#2451ef');t('МЕСТО',w/2,33,3.2,'#345182');return
  }
  if(k==='relay'){
   r(2,7,w-4,31,'#151f2c',1.8);r(3,8,w-6,16,'#231d24',.9);
   p.shadowColor='#ff5a37';p.shadowBlur=6;t('230',w/2,16.3,12,'#ff553b','center','monospace');p.shadowBlur=0;
   for(let j=0;j<3;j++){d(8+j*9.6,31,3.2,'#485764');t(['−','M','+'][j],8+j*9.6,31,3.5,'white')}
   t('РН   •   230 V',w/2,42.4,2.9);return
  }
  t(k==='rcd'?'40 A':mark(k),1.6,9.5,4.6,'#16263b','left');if(n>1)t(test?'30 mA':n+'P',w-2,9.5,3.5,'#546377','right');
  const c=test?9:w*.5;
  r(c-sw/2,14,sw,19,['#909da7','#273645','#17202f','#223245','#828e9e'],1.2);r(c-2.8,15.2,5.6,1.7,'#ef4a37',.3);
  t('I',1.53,17.4,2.4);t('O',1.58,31,2.1);
  if(test){d(26,22,5.4,'#bec9d5');d(26,22,4.4,'#d4911c');d(26,21.5,4.25,'#ffc035');t('Т',26,22,4.6,'#473113');t('ТЕСТ',26,30.7,2.45)}
  t(test?'~   30 mA':'',w/2,36.4,2.32,'#465365');
  r(1.7,39.6,w-3.4,4.5,'#b3c0cd',.5);r(2,39.9,w-4,3.7,'#fff',.4);t(group[k]==='rcd'?'УЗО':group[k]==='rcbo'?'АВДТ':group[k]==='switch'?'ВН':k==='main'||k==='c10'||k==='c16'?'4500':mark(k),w/2,42,2.48,'#384657')
 },7);
 const lever=tex('l'+k,sw,9,r=>{
  r(0,0,sw,9,[col,col,'#17243c'],.65);for(let i=0;i<4;i++){r(.7,1.2+i*.9,sw-1.4,.31,'#ffffff44');r(.7,1.6+i*.9,sw-1.4,.3,'#00000035')}
  r(sw/2-1.85,6.28,3.7,.58,'#fff')
 });
 const data=[[x,y,-19,w,88,28,'#b7c2cf',base,1.2],[x,y,9,w-.18,55,10,'#dfe6ee',null,.7],[x,y,19,w-.24,46,18,'#e9edf4',face,.82]];
 if(['breaker','switch','rcd','rcbo'].includes(group[k]))data.push([ax,y+.6,37,sw-1,12,4,col,null,.65],[ax,y-.55,41,sw,9,7,col,lever,.8]);
 data.forEach(v=>v[9]=id);return data
}
function meterDevice(k,x,y,id){
 const [phase,rate,n,series]=meters[k],w=18*n-.6,color=S[k][2],count=meterPoints(k);
 const base=tex('meter-back-'+k,w,102,(r,t,s)=>{
  r(0,0,w,102,['#adb8c8','#f2f6fa','#e5ebf1','#c4cfdc','#dae2eb'],1);
  r(1,1,w-2,20,['#f9fcff','#d7dfe9'],1.4);
  for(let j=0;j<9;j++)r(w/2-16.5+4*j,6,2.4,8,'#909eac',.7);
  for(const off of [7,w-7])s(off,8,2.4,.8);
  r(1,79,w-2,22,'#acbac9',1);r(1.7,79.7,w-3.4,20.7,'#e5eaf0',.7);
  for(let j=0;j<count;j++){
   const u=(j+.5)*w/count;
   r(u-5.8,81,11.6,13,'#c7d2df',1);s(u,88,3.8,.4+j*.4);
   t(String(j+1),u,97.3,3.4,'#405069')
  }
 },4);
 const face=tex('meter-face-'+k,w,46,(r,t,s,d,p)=>{
  r(0,0,w,46,['#c8d1de','#fdfefe','#e9eff4','#d4dfe8'],1);
  r(.8,.7,w-1.6,44.5,'#f8fafc',1.2);
  r(1,1,w-2,7,color,1);t('Ω  ОМ',4,4.7,4.1,'white','left');t(series,w-4,4.7,4.1,'white','right');
  const u=w/2-6;
  r(u-30,10,60,22,'#3a4855',1.8);r(u-28.7,11.3,57.4,19.5,['#87958c','#d4dfca','#c7d5c7'],1);
  t(rate===2?'Т1    Т2':'Σ',u-26,15,3.2,'#384f42','left');t('кВт·ч',u+26,15,3.4,'#384f42','right');
  t('000012.8',u,24,9,'#162b28','center','monospace');
  d(w-10,15,2.25,'#9b2425');d(w-10,14.7,1.55,'#f45040');d(w-10,25,5.1,'#93a2b3');d(w-10,24.5,4.3,color);t('М',w-10,24.6,4,'#fff');
  t(phase+'Ф   •   5(60) А',5,39.4,4,'#2d4258','left');
  for(let j=0;j<26;j++)r(w-34+j,36,j%3===0?.75:.35,6,'#374252');
  if(n>5)t('кВт·ч',w/2,39,4.1,color)
 },5);
 const parts=[[x,y,-19,w,102,28,'#bfc9d3',base,2],[x,y,9,w-.35,57,11,'#e1e9f1',null,1.6],[x,y,20,w-.6,46,18,'#e8edf4',face,1.4]];
 parts.forEach(v=>v[9]=id);return parts
}
const stripKeys=[];
function labelStrip(row,items){
 const key='strip'+row,tag=JSON.stringify(items.filter(o=>Math.floor(o.s/fmt.cols)===row).map(o=>[o.s,o.k,o.label]));
 if(stripKeys[row]!==tag){cached.delete(key);stripKeys[row]=tag}
 return tex(key,fmt.span,15,(r,t,s,d,p)=>{
  for(let i=fmt.cols*row;i<fmt.cols*(row+1);){
   const o=items.find(a=>a.s===i),n=o?S[o.k][1]:1,w=n*18,x=(i%fmt.cols)*18;
   r(x,0,w,15,'#99a9bc');r(x+.38,.38,w-.76,14.24,o?'#fff':'#dce4ee');
   const name=o?.label||'';
   const num=String(i+1).padStart(2,'0')+(n>1?'–'+(i+n):'');
   t(num,x+w/2,name?3.9:7.6,name?3.6:5,o?'#384c69':'#8395a9');
   if(name){
    r(x+.4,.3,w-.8,1.4,'#2360e6');
    p.font='bold 4.1px Arial';p.textAlign='center';p.textBaseline='middle';p.fillStyle='#13243b';
    if(name.length>n*7){const h=Math.ceil(name.length/2);p.fillText(name.slice(0,h),x+w/2,8,w-1.5);p.fillText(name.slice(h),x+w/2,12,w-1.5)}
    else p.fillText(name,x+w/2,10.3,w-1.4)
   }
   i+=n
  }
 },4)
}
function volumes(items,mask,a,b,mesh=false){
 const boxes=[],box=(...v)=>boxes.push(v),front=Math.cos(a)>=0;
 const {width:W,height:H,span,cols,rows,ys,barX,barY,barPitch}=fmt,rail=span+26,lip=W-30;
 const back=()=>box(0,0,-49,W,H,9,'#d1dce7',tex('tray',W,H,(r,t,s)=>{
  r(0,0,W,H,['#a6b3c1','#d9e3ec','#c4cfdb','#b6c3d2']);
  r(0,0,W,48,['#435467c4','#62748859','#ffffff00']);
  for(const x of [17,W-17])for(const y of [16,H-16])s(x,y,4.2,.3*y);
  for(const x of [24,W-24])for(const y of [46,H/2,H-46])r(x-2,y-6,4,12,'#768a9e',2);
  ys.forEach((v,i)=>{
   const y=v+H/2;
   r(16,y-22,W-32,48,'#38517333',2);
   for(let j=0;j<cols;j++)t(String(j+1+i*cols).padStart(2,'0'),39+18*j,y+33,5,'#53677c','center','monospace')
  })
 },3),6);
 function side(i){box((W/2-5)*i,0,-40,10,H-22,74,'#e1e7ef',null,1);box((W/2-7.6)*i,0,34,14.8,H-22,5,'#edf2f7',null,1)}
 function edge(i){
  box(0,(H/2-6)*i,-40,W,12,74,'#e1e7ef',null,2);box(0,(H/2-6.5)*i,34,W,13,5,'#edf2f7',tex('trim'+i,W,13,(r,t,s)=>{
   r(0,0,W,13,['#ffffff','#eef2f6','#e1e7ef']);s(7,6.5,3.4,.32);s(W-7,6.5,3.4,-.5);
   if(i<0){t('Ω  ОМ',24,6.5,5.9,'#295de3');t(rows+' × '+cols,W-27,6.5,5,'#657589')}
   else for(const x of [34,W-34])r(x-7,4,14,5,'#6e7c8f',1)
  },3),2)
 }
 const sa=Math.sin(a)>0?1:-1,sb=b>0?1:-1;
 if(front)back();side(-sa);edge(sb);
 if(front||mesh){
  function bars(){
   const width=138*cols/18;
   for(const i of [-1,1]){
    box(i*barX,barY,-40,width+12,18,18,i<0?'#2660cb':'#1c966d',null,2);
    box(i*barX,barY,-22,width,10,4,'#c7a361',tex('bar',width,10,(r,t,s)=>{
     r(0,0,width,10,['#9c6721','#fec96c','#b28541','#edc177','#906729']);
     for(let j=0;j<12;j++){const x=width/2+barPitch*(j-5.5);s(x,5,cols===12?3:3.75,.4+j*.44);if(j)r(x-barPitch/2,0,.32,10,'#69411e')}
    }),1)
   }
  }
  function comb(){box(0,H/2-26,-40,span-14,15,12,'#a6b4c6',tex('comb',span-14,15,r=>{
   r(0,0,span-14,15,['#b7c4d2','#e1e7ec','#c7d0dd']);for(let x=4;x<span-20;x+=11)r(x,3,5,9,'#8195a8',1.3)
  },3),2)}
  if(sb>0)comb();else bars();
  for(const y of sb>0?[...ys].reverse():ys){
   box(0,y,-40,rail,28,12,'#9aaabd',null,1);
   box(0,y,-28,rail,35,8,'#adb9c6',tex('rail',rail,35,(r,t,s)=>{
    r(0,0,rail,35,['#8695a3','#eef2f5','#7f8c9b','#acbac7','#d2dbe3','#a0afbf','#8796a7','#f4f6f9','#7f8e9e']);
    for(let i=0;i<cols;i++){const x=22+18*i;r(x-5.8,15.2,11.6,5.9,'#eff2f6',2.9);r(x-5.8,14.6,11.6,5.9,'#657889',2.9);r(x-5.3,15.6,10.6,4.9,'#99a9b8',2.6)}
    s(6,17.5,3.7,.7);s(rail-6,17.5,3.7,-.3)
   },3),1);
   const row=items.filter(o=>Y(o.s)===y).sort((l,t)=>(l.s-t.s)*sa);
   if(!mesh)for(const o of row){const w=S[o.k][1];box(X(o.s,w)+3,y+6,-20,w*18+2,91,0,'#27394944',null,1)}
   for(const o of row)boxes.push(...device(o.k,X(o.s,S[o.k][1]),y,o.id))
  }
  if(sb>0)bars();else comb();
  if(mask){
   for(const [i,y,h] of [[0,ys[0]-54,58],...ys.slice(1).map((y,i)=>[i+1,y-61,72]),[rows,ys.at(-1)+54,58]])box(0,y,27,lip,h,8,'#e5e9f1',tex('mask'+i,lip,h,(r,t,s)=>{
    r(0,0,lip,h,['#dce4ef','#ffffff','#eef2f7','#ebf0f7','#d3dee9']);for(const x of [9,lip-9])s(x,h/2,3,.7);
    if(!i){t('Ω   Мистер Ом',23,20,7,'#295bef','left');t(fmt.total+' M',lip-23,20,5.5,'#4e6074','right')}

   },3),2);
   for(let i=0;i<rows;i++)box(0,ys[i]+38,35,span,15,.55,'#f8faff',labelStrip(i,items),.5);
   for(const y of ys)for(const s of [-1,1])box(s*(span/2+7.8),y,27,14.4,50,8,'#eef2f7',null,1);
   for(let s=0;s<fmt.total;s++)if(!items.some(o=>o.s<=s&&s<o.s+S[o.k][1]))box(X(s),Y(s),27,17.65,49,7,'#d8e0e9',null,.6)
  }
 }
 side(sa);edge(-sb);if(!front)back();return boxes
}
function outline(x,y,w,h,r=0){
 let l=x-w/2,t=y-h/2,b=t+h,f=l+w;
 return r?[[l+r,t],[f-r,t],[f,t+r],[f,b-r],[f-r,b],[l+r,b],[l,b-r],[l,t+r]]:[[l,t],[f,t],[f,b],[l,b]]
}
function camera(cx,cy,s,a,b){
 const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 return {cx,cy,s,ca,sa,cb,sb,pr:(x,y,z)=>[cx+s*(ca*x-sa*z),cy+s*(sa*sb*x+cb*y+ca*sb*z)]}
}
function tone(c,m){const n=parseInt(c.slice(1),16);return 'rgb('+[n>>16,n>>8&255,n&255].map(i=>Math.round(i*m)).join(',')+')'}
function draw(p,c,boxes,sel,spots){
 const {s,ca,sa,cb,sb,pr}=c,hits=[];
 function path(ps,col,edge,width=1){
  p.beginPath();p.moveTo(...ps[0]);for(let i=1;i<ps.length;i++)p.lineTo(...ps[i]);p.closePath();
  if(col){p.fillStyle=col;p.fill()}if(edge){p.strokeStyle=edge;p.lineWidth=width;p.stroke()}
 }
 for(const v of boxes){
  const [x,y,z,w,h,d,col,tex,r=0,id]=v,active=sel!=null&&sel===id;
  const pts=outline(x,y,w,h,r),bottom=pts.map(([u,f])=>pr(u,f,z)),top=pts.map(([u,f])=>pr(u,f,z+d));
  if(!d){path(top,col);continue}
  const faces=[];
  for(let i=0;i<pts.length;i++){
   const j=(i+1)%pts.length,dx=pts[j][0]-pts[i][0],dy=pts[j][1]-pts[i][1],q=Math.hypot(dx,dy);
   if(q<.001||dy*sa*cb+dx*sb<.001)continue;
   const shade=.76+dx/q*.16-dy/q*.065,face=[bottom[i],bottom[j],top[j],top[i]];
   const fill=p.createLinearGradient(...bottom[i],...top[i]);fill.addColorStop(0,tone(col,shade*.82));fill.addColorStop(1,tone(col,shade*1.08));
   path(face,fill,'#17243b29',.45);faces.push(face)
  }
  const front=ca>0?top:bottom;
  if(Math.abs(ca*cb)>.0005){
   path(front,ca>0?col:tone(col,.86));
   if(tex&&ca>0){p.save();p.clip();p.transform(s*ca,s*sa*sb,0,s*cb,...pr(x-w/2,y-h/2,z+d));p.drawImage(tex,0,0,w,h);p.restore()}
   path(front,active?'#1768ff4a':null,active?'#2567ff':(w<65?'#263b526e':'#425d7947'),active?2.1:Math.max(.5,s*.27));faces.push(front)
  }
  if(ca>0)hits.push({id,faces})
 }
 // Start positions may overlap the selected device during a one-slot move.
 // Draw and hit-test these after the device fronts.
 if(spots&&ca>0)for(const pos of spots){
  const x=X(pos),y=Y(pos),area=outline(x,y,16,34,1).map(([u,v])=>pr(u,v,-20));
  path(area,'#cee5ffed','#3975f1',1.25);
  const [mx,my]=pr(x,y,-20);p.fillStyle='#175ae7';p.fillRect(mx-4*s,my-s*.7,8*s,s*1.4);p.fillRect(mx-s*.7,my-4*s,s*1.4,s*8);
  hits.push({pos,faces:[outline(x,y,18,49).map(([u,v])=>pr(u,v,-20))]})
 }
 function inside(path,x,y){
  let hit=false;
  for(let i=0,j=path.length-1;i<path.length;j=i++){
   const [xi,yi]=path[i],[xj,yj]=path[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit
  }return hit
 }
 hits.reverse();return (x,y)=>hits.find(o=>o.faces.some(f=>inside(f,x,y)))
}
function render(canvas,items,view,active=null,spots=null,out=false){
 const W=out?canvas.width:canvas.clientWidth,H=out?canvas.height:canvas.clientHeight,sc=out?1:Math.min(2.6,Math.max(1.25,devicePixelRatio||1));
 if(canvas.width!==Math.round(W*sc)||canvas.height!==Math.round(H*sc)){canvas.width=Math.round(W*sc);canvas.height=Math.round(H*sc)}
 const p=canvas.getContext('2d');p.setTransform(sc,0,0,sc,0,0);p.clearRect(0,0,W,H);
 if(out){p.fillStyle='#f0f4fa';p.fillRect(0,0,W,H)}
 const {a,b,z,tx,ty,mask}=view;
 const topgap=out?0:W>650?80:60,bot=out?0:54;
 const cw=fmt.width*Math.abs(Math.cos(a))+98*Math.abs(Math.sin(a)),ch=Math.abs(Math.sin(b))*(fmt.width*Math.abs(Math.sin(a))+98*Math.abs(Math.cos(a)))+fmt.height*Math.cos(b);
 const fit=Math.min((W>650&&!out?W-58:W)*.90/Math.max(fmt.width-8,cw),Math.max(60,H-topgap-bot)*.936/Math.max(fmt.height-10,ch));
 const c=camera(W/2+tx,(H+topgap-bot)/2+ty,fit*z,a,b);
 p.lineJoin='round';p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high';
 p.save();p.beginPath();outline(0,0,fmt.width-4,fmt.height-4,6).forEach(([x,y])=>p.lineTo(...c.pr(x,y,Math.cos(a)>0?-47:37)));p.closePath();
 p.shadowBlur=Math.min(65,c.s*20)*sc;p.shadowColor='#172d5050';p.shadowOffsetY=c.s*12*sc;p.shadowOffsetX=c.s*3*sc;p.fillStyle='#51637a';p.fill();p.restore();
 return {hit:draw(p,c,volumes(items,mask,a,b),active,spots),c}
}
function checkmark(canvas,c,item,mask){
 if(c.ca<.15)return;
 const [x,y]=c.pr(X(item.s,S[item.k][1]),Y(item.s)-(mask?20:43),mask?38:13);
 const p=canvas.getContext('2d'),r=Math.min(13,Math.max(7,c.s*6.4));
 p.save();p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fillStyle='#1757ee';p.fill();
 p.lineWidth=1.6;p.strokeStyle='white';p.stroke();p.lineWidth=Math.max(1.7,r*.22);p.lineCap='round';
 p.beginPath();p.moveTo(x-r*.48,y);p.lineTo(x-r*.11,y+r*.35);p.lineTo(x+r*.51,y-r*.37);p.stroke();p.restore()
}
function thumb(canvas,k){canvas.width=120;canvas.height=162;const p=canvas.getContext('2d');p.scale(3,3);draw(p,camera(20,27,Math.min(.51,31/(S[k][1]*18+18)),.34,.23),device(k,0,0))}
return {S,meters,meterPoints,sizes,caseOf,setSize,get box(){return fmt},X,Y,group,classes,mark,render,checkmark,thumb,volumes,outline}
})();
