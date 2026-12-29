'use strict';
// Manual, illustrative connections only. Terminal identities follow device IDs, never slots.
const Cables=(()=>{
 const palette={'#2362da':'Синий','#d34a37':'Красный','#384258':'Графит','#149b74':'Зелёный','#ed992b':'Оранжевый','#8351cf':'Фиолетовый'};
 function pins(items){
  const pts=new Map();
  for(const item of items){
   const n=Kit.S[item.k][1],cx=Kit.X(item.s)-9,cy=Kit.Y(item.s);
   const count=Kit.meterPoints(item.k);
   if(count){
    for(let i=0;i<count;i++){
     const key=item.id+':D'+i;
     pts.set(key,{key,x:cx+.3+(i+.5)*(n*18-.6)/count,y:cy+37,z:9.6,cy,side:1,item})
    }
    continue
   }
   for(let i=0;i<n;i++)for(const side of [-1,1]){
    let key=item.id+':'+(side<0?'U':'D')+i;
    pts.set(key,{key,x:cx+i*18+9,y:cy+side*35,z:9.6,cy,side,item})
   }
  }
  for(const sign of [-1,1])for(let i=0;i<12;i++){
   let key='rail'+(sign===1?'R':'L')+':'+i;
   pts.set(key,{key,x:Kit.box.barX*sign+Kit.box.barPitch*(i-5.5),y:Kit.box.barY,z:-18,cy:Kit.box.barY,side:1})
  }
  return pts
 }
 function valid(list,items){
  const p=pins(items),pairs=new Set();
  return Array.isArray(list)&&list.length<=150&&list.every(o=>{
   if(!o||!Object.hasOwn(palette,o.color)||o.a===o.b||!p.has(o.a)||!p.has(o.b))return false;
   const pair=[o.a,o.b].sort().join('/');
   if(pairs.has(pair))return false;pairs.add(pair);return true
  })
 }
 function retain(list,items){
  const p=pins(items);
  return list.filter(w=>p.has(w.a)&&p.has(w.b))
 }
 function route(a,b,i){
  // Every pin opens on a shared horizontal channel. Two
  // facing pins share a channel even at the largest visual offset.
  const height=26+i%5*2,spread=[0,-3,3,-6,6][i%5];
  const {ys,span}=Kit.box;
  const lane=p=>!p.item?ys[0]-52:p.side<0&&p.cy===ys[0]?p.cy-52:p.side>0&&p.cy===ys.at(-1)?p.cy+56:p.cy+p.side*61;
  const ya=lane(a)+spread,yb=lane(b)+spread;
  const pts=[[a.x,a.y,a.z],[a.x,a.y+a.side*(a.item?9:5),height],[a.x,ya,height]];
  if(ya!==yb){
   const s=(a.x+b.x<0?-1:1)*(span/2+5+i%4*2.7);
   pts.push([s,ya,height],[s,yb,height])
  }
  if(a.x!==b.x||ya!==yb)pts.push([b.x,yb,height]);
  pts.push([b.x,b.y+b.side*(b.item?9:5),height],[b.x,b.y,b.z]);
  return pts
 }
 // Extrude rounded tubes along the same points used in the editor. Each ring
 // keeps the preceding ring's orientation, including through vertical bends.
 function mesh(items,links,polygon){
  if(!links.length)return;
  const pts=pins(items),sides=10,radius=1.77;
  const add=(a,b,f=1)=>a.map((v,i)=>v+b[i]*f);
  const diff=(a,b)=>add(a,b,-1);
  const unit=v=>{const n=Math.hypot(...v);return v.map(x=>x/n)};
  const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
  function rounded(path){
   const out=[path[0]];
   for(let j=1;j<path.length-1;j++){
    const p=path[j],a=diff(path[j-1],p),b=diff(path[j+1],p);
    const r=Math.min(5,Math.hypot(...a)*.44,Math.hypot(...b)*.44);
    const u=unit(a),v=unit(b);
    if(Math.hypot(...add(u,v))<.001)continue;
    for(let k=0;k<=4;k++){
     const t=k/4;out.push(add(add(p,u,r*(1-t)**2),v,r*t*t))
    }
   }
   out.push(path.at(-1));return out
  }
  links.forEach((w,index)=>{
   const path=rounded(route(pts.get(w.a),pts.get(w.b),index));
   const rgb=[1,3,5].map(i=>Math.pow(parseInt(w.color.slice(i,i+2),16)/255,2.2));
   let u=[1,0,0],prev;
   function triangle(a,b,c){
    const n=cross(diff(b,a),diff(c,a));if(Math.hypot(...n)>1e-8)polygon([a,b,c],rgb,unit(n))
   }
   for(let i=0;i<path.length;i++){
    const p=path[i],t=unit(diff(path[i+1]||p,path[i-1]||p)),v=unit(cross(t,u));
    u=unit(cross(v,t));
    const ring=Array.from({length:sides},(_,j)=>{
     const phi=j*2*Math.PI/sides;
     return add(add(p,u,Math.cos(phi)*radius),v,Math.sin(phi)*radius)
    });
    for(let j=0;j<sides;j++){
     const k=(j+1)%sides;
     if(!prev)triangle(p,ring[k],ring[j]);
     else{
      triangle(prev[j],prev[k],ring[k]);triangle(prev[j],ring[k],ring[j]);
      if(i===path.length-1)triangle(p,ring[j],ring[k])
     }
    }
    prev=ring
   }
  })
 }
 function layer(canvas,frame,items,wires,ui,view){
  const {c}=frame,interactive=ui?.on;
  if(!c||view.hideWires||view.mask||c.ca<=.05||(!interactive&&!wires.length))return;
  const ctx=canvas.getContext('2d'),pts=pins(items),paths=[],dots=[],project=a=>c.pr(...a),s=c.s;
  function line(points){
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(let i=1;i<points.length-1;i++){
    const [x,y]=points[i],dist=p=>Math.hypot(p[0]-x,p[1]-y),r=Math.min(5*s,dist(points[i-1])*.42,dist(points[i+1])*.42);
    if(r>.1)ctx.arcTo(x,y,...points[i+1],r);else ctx.lineTo(x,y)
   }
   ctx.lineTo(...points.at(-1))
  }
  function dot(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  wires.forEach((w,i)=>{
   const a=pts.get(w.a),b=pts.get(w.b);if(!a||!b)return;
   const path=route(a,b,i).map(project),width=Math.max(2.6,3.55*s);
   paths.push({path,i});
   ctx.save();ctx.translate(s*.85,1.9*s);line(path);ctx.lineWidth=width+1;ctx.strokeStyle='#17263b50';ctx.stroke();ctx.restore();
   line(path);
   if(interactive&&i===ui.chosen){ctx.lineWidth=width+7;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.lineWidth=width+4;ctx.strokeStyle='#3186ff';ctx.stroke()}
   ctx.lineWidth=width+.9;ctx.strokeStyle='#152636aa';ctx.stroke();ctx.lineWidth=width;ctx.strokeStyle=w.color;ctx.stroke();
   ctx.translate(0,-width*.22);line(path);ctx.strokeStyle='#ffffff72';ctx.lineWidth=width*.22;ctx.stroke();ctx.translate(0,width*.22);
   for(const u of [path[0],path.at(-1)]){dot(...u,width*.8,'#25364b');dot(...u,width*.65,w.color);dot(...u,width*.28,'white')}
  });
  if(interactive){
   for(const p of pts.values()){
    const [x,y]=c.pr(p.x,p.y,p.z),r=Math.min(9,Math.max(p.item?4:3,s*(p.item?3.9:3.1)));
    const from=p.key===ui.from;
    if(from){dot(x,y,r+5,'#fff');dot(x,y,r+4,ui.color)}
    dot(x,y,r+.85,'#143258');dot(x,y,r,'#ffffff');
    dot(x,y,r*.68,from?ui.color:'#2062e9');dots.push({key:p.key,x,y,r})
   }
  }
  ctx.restore();
  function distance(x,y,[x1,y1],[x2,y2]){
   const a=x2-x1,b=y2-y1,d=a*a+b*b,t=d?Math.min(1,Math.max(0,((x-x1)*a+(y-y1)*b)/d)):0;
   return Math.hypot(x-x1-t*a,y-y1-t*b)
  }
  frame.wireHit=(x,y)=>{
   let best=Infinity,key=null;
   for(const u of dots){const d=Math.hypot(x-u.x,y-u.y);if(d<=Math.max(9,u.r+4)&&d<best){key=u.key;best=d}}
   if(key!=null)return {key};
   best=Infinity;let idx=-1;
   for(const w of paths)for(let i=1;i<w.path.length;i++){
    const d=distance(x,y,w.path[i-1],w.path[i]);if(d<=Math.max(7,s*3)&&d<best){idx=w.i;best=d}
   }
   return {idx}
  }
 }
 return {pins,palette,route,mesh,layer,valid,retain}
})();
