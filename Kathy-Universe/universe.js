(()=>{
'use strict';
const hero=document.querySelector('.hero'), cv=document.getElementById('universe'), ctx=cv.getContext('2d',{alpha:true}), sky=document.getElementById('skyControls'), sats=document.getElementById('satellites');
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let seed=31971;const rand=()=> (seed=seed*16807%2147483647)/2147483647;
const colors=['#a391ff','#8edaff','#c6afff','#f1d4ff','#ffb0c7','#f2fbff'];

const galaxy=Array.from({length:2800},(_,i)=>{
 const r=.06+1.95*Math.sqrt(rand()),a=i%3*TAU/3+r*3.1+(rand()-.5)*.8;
 return {r,a,g:(rand()-.5)*.30,color:i%6,size:.55+rand()*1.05};
});
const moons=['#ca93ff','#ff9959','#6beded','#80baff','#ff88a8','#ffd290','#77caff'].map((color,idx)=>{
 const el=document.createElement('button');el.className='moon';el.type='button';el.dataset.node=idx;
 el.style.cssText='--hue:'+color+';--delay:-'+(idx*.81)+'s';
 el.innerHTML='<b></b><i><canvas aria-hidden="true" width="88" height="88"></canvas></i><em></em><em></em><span></span>';sats.append(el);
 return {el,idx,h:[22,21,24,21,22,20,22][idx]};
});
function locale(){moons.forEach(({el,idx})=>{const m=MIND_NODES[idx][document.documentElement.lang]||MIND_NODES[idx].en;el.setAttribute('aria-label',m.short);el.querySelector('span').textContent=m.short})}
new MutationObserver(locale).observe(document.documentElement,{attributeFilter:['lang']});locale();window.kathyMoonView?.();
let W=0,H=0,cx=0,cy=0,R=0,dpr=1,mobile=false,visible=true,t=0,spin=0,pitch=0,roll=0,vel=0,drag=null,parX=0,parY=0,aimX=0,aimY=0,scene=0,prior=0,mix=1,last=performance.now(),lastPaint=0,dirty=true,frameId=0;
function kick(){if(!frameId&&visible&&!document.hidden)frameId=requestAnimationFrame(run)}
let ring;
let paused=document.documentElement.classList.contains('still'),rx,ry,skyX,skyY;
const copy=hero.querySelector('.intro-copy'),preview=hero.querySelector('.moon-preview');
window.setSkyPaused=value=>{
 paused=value;last=performance.now();vel=0;drag=null;dirty=true;kick();
};
function stardust(parent,density){
 const field=document.createElement('div');field.className='starscape';field.setAttribute('aria-hidden','true');
 const small=innerWidth<740;
 const c=layer(small?600:1500,1040);field.append(c.canvas);
 for(let i=0;i<(small?density*.5:density);i++){
  const x=rand()*c.canvas.width,y=rand()*1040,d=rand()**5;
  c.globalAlpha=.18+rand()*.5;c.fillStyle=colors[i%6];c.beginPath();c.arc(x,y,.46+1.15*d,0,TAU);c.fill();
  if(d>.91)c.drawImage(flare.canvas,x-10,y-10,20,20);
 }
 for(let i=0;i<(small?17:33);i++){
  const star=document.createElement('i');
  star.className='sky-star';
  star.style.cssText='left:'+rand()*99+'%;top:'+rand()*98+'%;--delay:-'+rand()*6+'s;--period:'+(1.7+rand()*3)+'s;--size:'+(3+rand()**2*11)+'px;--color:'+colors[i%6];
  field.append(star);
 }
 parent.prepend(field);
}
function resize(){
 const wasMobile=mobile;
 W=hero.clientWidth;H=hero.clientHeight;mobile=matchMedia('(max-width:740px),(max-aspect-ratio:9/10)').matches;
 if(wasMobile!==mobile)ring=null;
 if(mobile)hero.style.setProperty('--sky-top',copy.offsetTop+copy.offsetHeight+'px');
 const width=sky.clientWidth,height=sky.clientHeight;
 skyX=sky.offsetLeft;skyY=sky.offsetTop;
 cx=skyX+width*.5;cy=skyY+height*.5-7;
 rx=width*.5-(mobile?30:W>1100?76:43);
 ry=height*.5-(mobile?41:52);
 // Reserve room at both tangent points even at the limits of dragging.
 R=Math.min((width*.5-(mobile?26:38))/2.39,(height*.5-(mobile?46:68))/1.95);
 R=Math.max(36,R);
 dpr=Math.min(devicePixelRatio||1,mobile?1.8:1.45,2200/W);
 // Keep the animated canvas local to the planet rather than repainting the entire page.
 const side=Math.ceil(5.6*R),px=Math.round(side*dpr),py=px;
 cv.style.cssText='width:'+side+'px;height:'+side+'px;left:'+(cx-side/2)+'px;top:'+(cy-side/2)+'px';
 if(px!==cv.width||py!==cv.height){cv.width=px;cv.height=py}
 moons.forEach(m=>{
  m.size=clamp(R*.415*m.h/22,mobile?40:46,mobile?57:72);
  m.el.style.setProperty('--r',m.size+'px');
 });
 dirty=true;kick();
}
const observer=new ResizeObserver(resize);
[hero,copy,sky,preview].forEach(el=>observer.observe(el));resize();

new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=performance.now();dirty=true;if(visible)kick();else if(frameId){cancelAnimationFrame(frameId);frameId=0}}).observe(hero);
window.sceneChange=n=>{if(scene===n)return;prior=scene;scene=n;mix=paused?1:0;dirty=true;kick();document.querySelectorAll('[data-scene]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.scene)===scene));};

function haze(x,y,r,color,alpha){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(.6,color.replace(/,[\d.]+\)/,',0.035)'));g.addColorStop(1,'transparent');ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalAlpha=1;
}
function particleBatches(list,project,limit){
 const groups=Array.from({length:colors.length*3},()=>[]);
 const step=mobile?2:1;for(let i=0;i<limit;i+=step){const pt=project(list[i],i);if(!pt)continue;let [x,y,size,color,level]=pt;groups[color*3+level].push(x,y,size)}
 for(let g=0;g<groups.length;g++){const a=groups[g];if(!a.length)continue;ctx.beginPath();for(let j=0;j<a.length;j+=3)ctx.rect(a[j],a[j+1],a[j+2],a[j+2]);ctx.fillStyle=colors[Math.floor(g/3)];ctx.globalAlpha=[.32,.64,1][g%3];ctx.fill()}
 ctx.globalAlpha=1;
}
// Longitude lookup for a lit sphere. Compute expensive geometry only on resize or drag.
function layer(w,h=w){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 return canvas.getContext('2d');
}
// Unwrap the existing seven painted hemispheres into continuous longitude maps.
// The back hemisphere samples another latitude path through the same artwork.
const atlas=new Image(),textureWidth=512,textureHeight=128,moonPixels=88;
const axialRates=[.56,.73,.46,.62,.53,.42,.68];
const axes=[-.48,.24,-.28,-.64,.35,-.31,.12];
function prepareMoon(m,tile){
 const map=new Uint8ClampedArray(textureWidth*textureHeight*4);
 for(let j=0;j<textureHeight;j++){
  const lat=((j+.5)/textureHeight-.5)*Math.PI;
  for(let i=0;i<textureWidth;i++){
   const a=TAU*i/textureWidth,back=Math.max(0,-Math.cos(a));
   const b=lat+.36*back*back*Math.cos(lat)*Math.sin(a*3+m.idx);
   const x=Math.sin(a)*Math.cos(b),y=Math.sin(b);
   const sx=Math.round(97+74*x),sy=Math.round(98+74*y);
   const src=4*(sy*192+sx),dst=4*(j*textureWidth+i);
   const gain=1+.24*x+.26*y;
   for(let k=0;k<3;k++)map[dst+k]=tile[src+k]*gain;
  }
 }
 const pen=m.el.querySelector('canvas').getContext('2d'),n=moonPixels;
 const frame=pen.createImageData(n,n),uv=new Uint32Array(n*n),light=new Float32Array(n*n),edge=new Uint8Array(n*n);
 const c=Math.cos(axes[m.idx]),s=Math.sin(axes[m.idx]);
 for(let j=0,q=0;j<n;j++)for(let i=0;i<n;i++,q++){
  const x=(2*i+1)/n-1,y=(2*j+1)/n-1,r2=x*x+y*y;
  if(r2>=1)continue;
  const z=Math.sqrt(1-r2),lat=Math.asin(clamp((y*c-x*s)*.98-.199*z,-1,1));
  const lon=Math.atan2(x*c+y*s,z*.98+.199*(y*c-x*s));
  uv[q]=Math.floor((lat/Math.PI+.5)*textureHeight)*textureWidth+Math.floor((lon/TAU+.5)*textureWidth);
  const l=clamp(.38+.55*z-.52*x-.57*y,.05,1);
  light[q]=.33+.96*l;
  edge[q]=(48+150*l)*Math.pow(1-z,2.3);
  frame.data[4*q+3]=clamp((1-r2)*n*.28,0,1)*255;
 }
 m.paint={pen,frame,map,uv,light,edge};
}
atlas.onload=()=>{
 const c=layer(192);
 for(const m of moons){
  c.drawImage(atlas,m.idx%4*192,Math.floor(m.idx/4)*192,192,192,0,0,192,192);
  prepareMoon(m,c.getImageData(0,0,192,192).data);
 }
 dirty=true;kick();
};
atlas.src='art/worlds.webp';
function rotateMoon(m){
 if(!m.paint)return;
 const shift=Math.floor(textureWidth*(.5+t*axialRates[m.idx]/TAU));
 if(m.shift===shift)return;
 m.shift=shift;
 const {pen,frame,map,uv,light,edge}=m.paint,out=frame.data;
 for(let q=0;q<uv.length;q++){
  const l=light[q];if(!l)continue;
  const u=uv[q],mask=textureWidth-1;
  const p=4*((u&~mask)|((u-shift)&mask)),k=4*q,e=edge[q];
  out[k]=map[p]*l+e;out[k+1]=map[p+1]*l+e;out[k+2]=map[p+2]*l+e;
 }
 pen.putImageData(frame,0,0);
}

const mapImage=new Image(),mapW=2048,mapH=1024;
let texture,globe,geometry,halo;
mapImage.onload=()=>{
 const map=layer(mapW,mapH);
 // Blend a narrow overlap at the wrap so no meridian flashes during a turn.
 map.drawImage(mapImage,-96,0,mapW+96,mapH);
 for(let i=0;i<96;i++){
  map.globalAlpha=i/96;
  map.drawImage(mapImage,i*mapImage.width/(mapW+96),0,mapImage.width/(mapW+96),mapImage.height,mapW-96+i,0,1,mapH);
 }
 texture=map.getImageData(0,0,mapW,mapH).data;
 dirty=true;kick();
};
mapImage.src='art/aurora.webp';
function prepareGlobe(n,tilt){
 globe=layer(n);
 const frame=globe.createImageData(n,n), size=n*n;
 const u=new Uint16Array(size),v=new Uint32Array(size),light=new Float32Array(size),rim=new Uint8ClampedArray(4*size);
 const ct=Math.sqrt(1-tilt*tilt);
 for(let j=0,k=0;j<n;j++){
  const y=(j+.5)*2/n-1;
  for(let i=0;i<n;i++,k++){
   const x=(i+.5)*2/n-1,r2=x*x+y*y;
   if(r2>=1)continue;
   const z=Math.sqrt(1-r2),sy=y*ct-z*tilt,sz=z*ct+y*tilt;
   u[k]=Math.floor(mapW*(.5+Math.atan2(x,sz)/TAU));
   v[k]=clamp(Math.floor(mapH*(.5+Math.asin(sy)/Math.PI)),0,mapH-1)*mapW;
   const sun=clamp(.25-.43*x-.71*y+.23*z,0,1),edge=Math.pow(1-z,3.4);
   const shadow=1-.4*Math.exp(-Math.pow((sy-.12)*12,2));
   light[k]=(.31+.89*sun)*shadow;
   const blue=Math.pow(1-z,1.7)*sun,pearl=edge*(.43+sun),pink=Math.max(0,x-y*.24)*Math.pow(1-z,2.2);
   rim[k*4]=185*pearl+38*blue+155*pink;
   rim[k*4+1]=187*pearl+114*blue+42*pink;
   rim[k*4+2]=237*pearl+205*blue+131*pink+7;
   frame.data[k*4+3]=clamp((1-r2)*n*.29,0,1)*255;
  }
 }
 geometry={n,tilt,frame,u,v,light,rim};
}
function surface(angle,tilt){
 const n=Math.min(540,Math.max(168,Math.ceil(2*R*dpr)));
 if(!geometry||geometry.n!==n||geometry.tilt!==tilt)prepareGlobe(n,tilt);
 const {frame,u,v,light,rim}=geometry;
 if(texture){
  const shift=Math.round(angle*mapW/TAU),out=frame.data;
  for(let k=0;k<light.length;k++){
   const l=light[k];if(!l)continue;
   const p=4*(v[k]+((u[k]-shift)&(mapW-1))),q=k*4;
   out[q]=texture[p]*l+rim[q];out[q+1]=texture[p+1]*l+rim[q+1];out[q+2]=texture[p+2]*l+rim[q+2];
  }
  globe.putImageData(frame,0,0);
 }else{
  const g=globe.createRadialGradient(n*.27,n*.18,0,n*.5,n*.5,n*.56);
  g.addColorStop(0,'#a8bbff');g.addColorStop(.48,'#6d43ba');g.addColorStop(1,'#170e37');
  globe.fillStyle=g;globe.beginPath();globe.arc(n*.5,n*.5,n*.5,0,TAU);globe.fill();
 }
 ctx.drawImage(globe.canvas,-R,-R,R*2,R*2);
}
// A translucent particulate disk with a diffuse inner band, fine streaks and an outer veil.
function prepareRing(){
 const c=layer(1680,672); c.translate(840,336);c.scale(400,136);
 const g=c.createRadialGradient(0,0,0,0,0,2.1);
 for(const [at,color] of [[0,'#ac82ff00'],[.50,'#ac82ff00'],[.586,'#7a74ff41'],[.64,'#8ec3ff8c'],[.67,'#bcbeffc2'],[.70,'#e2caffad'],[.72,'#f9d4fddc'],[.735,'#f9e5ffed'],[.75,'#ffc3f7bd'],[.79,'#cf88ee6e'],[.808,'#8255bb38'],[.83,'#c59aff76'],[.863,'#91b5ff44'],[.93,'#6142db14'],[1,'#6445de00']])g.addColorStop(at,color);
 c.fillStyle=g;c.fillRect(-2.1,-2.1,4.2,4.2);c.globalCompositeOperation='lighter';
 let seed=731;const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let j=0;j<135;j++){
  const r=1.15+rnd()*.73;c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=.001+rnd()*.008;
  c.globalAlpha=.018+rnd()*.115;c.strokeStyle=j%2?'#b383f1':'#859ddb';c.stroke();
 }
 c.setTransform(1,0,0,1,840,336);
 for(let j=0;j<52000;j++){
  const a=TAU*rnd(),r=1.55+(rnd()+rnd()-1)*.5,fluff=rnd()**5;
  const x=Math.cos(a)*r*400,y=Math.sin(a)*r*136+(rnd()-.5)*(8+74*fluff);
  const d=.48+rnd()**5*2.8;
  c.fillStyle=colors[j%6];c.globalAlpha=.1+rnd()*.71;c.fillRect(x,y,d,d);
 }
 if(mobile){
  const reducedRing=layer(840,336);
  reducedRing.drawImage(c.canvas,0,0,840,336);
  ring=reducedRing.canvas;
 }else ring=c.canvas;
}
const sparks=Array.from({length:690},()=>({a:rand()*TAU,y:rand()*1.9-.95,sz:rand()**6,phase:rand()*TAU}));
const flare=layer(96);
const fog=flare.createRadialGradient(48,48,0,48,48,48);
fog.addColorStop(0,'#fff');fog.addColorStop(.09,'#fbefffed');fog.addColorStop(.24,'#c3bbff75');fog.addColorStop(1,'#7759ff00');
flare.fillStyle=fog;flare.fillRect(0,0,96,96);flare.fillStyle='#fff';
flare.beginPath();flare.moveTo(48,3);flare.quadraticCurveTo(50,46,83,48);flare.quadraticCurveTo(50,50,48,93);flare.quadraticCurveTo(46,50,13,48);flare.quadraticCurveTo(46,46,48,3);flare.fill();
function glint(x,y,s,alpha){
 ctx.globalAlpha=alpha;ctx.drawImage(flare.canvas,x-s,y-s,s*2,s*2);
}
function drawSaturn(){
 const tilt=inclination(),ct=Math.sqrt(1-tilt*tilt),ang=spin+t*.265+.68;
 if(!halo){
  const c=layer(420);
  for(const [x,y,r,color] of [[210,210,210,'rgba(104,74,246,.36)'],[164,146,84,'rgba(122,157,255,.38)']]){
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,color);g.addColorStop(.6,'rgba(112,112,255,.035)');g.addColorStop(1,'transparent');
   c.fillStyle=g;c.fillRect(0,0,420,420);
  }
  halo=c.canvas;
 }
 ctx.drawImage(halo,-2.12*R,-2.12*R,4.24*R,4.24*R);
 if(!ring)prepareRing();
 const w=2.1*R,h=R*tilt*336/136;
 ctx.drawImage(ring,0,0,ring.width,ring.height/2,-w,-h,w*2,h);
 surface(ang,tilt);
 ctx.globalCompositeOperation='lighter';
 const count=mobile?320:sparks.length;
 ctx.fillStyle='#f5e2ff';
 for(let i=0;i<count;i++){
  const p=sparks[i];
  const a=p.a+ang,rad=Math.sqrt(1-p.y*p.y),x=Math.sin(a)*rad,z=Math.cos(a)*rad,depth=z*ct-p.y*tilt;
  if(depth<.03)continue;
  const y=z*tilt+p.y*ct,alpha=(.54+.40*Math.sin(t*1.9+p.phase))*Math.min(1,depth*4);
  if(p.sz>.87)glint(x*R,y*R,R*(.016+.042*p.sz),alpha);
  else {ctx.globalAlpha=alpha;ctx.fillRect(x*R,y*R,.75+p.sz,.75+p.sz)}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.drawImage(ring,0,ring.height/2,ring.width,ring.height/2,-w,0,w*2,h);
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<(mobile?66:114);i++){
  const p=sparks[i],a=p.a+t*.19+spin,r=1.55+p.y*.35,x=Math.sin(a)*r,y=Math.cos(a)*tilt*r;
  if(y<0&&x*x+y*y<1)continue;
  glint(x*R,y*R,R*(.016+.074*p.sz),.57+.42*Math.sin(t*2+p.phase));
 }
 glint(-R*.58,-R*.815,R*.155,.66+.1*Math.sin(t));
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

function drawGalaxy(){
 haze(0,0,2.65*R,'rgba(166,116,255,0.24)',1);
 particleBatches(galaxy,p=>{const a=p.a+t*.12/(.6+p.r)+spin;return[Math.cos(a)*p.r*R,Math.sin(a)*p.r*R*.58+p.g*R,p.size,p.color,p.r<.5?2:1]},galaxy.length);
 ctx.fillStyle='#f1dbff';ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(0,0,R*.06,0,TAU);ctx.fill();ctx.globalAlpha=1;
}
function drawWave(){
 haze(0,0,2.6*R,'rgba(138,112,250,0.19)',1);
 for(let i=0;i<10;i++){ctx.beginPath();const offset=(i-4.5)*.13;for(let j=0;j<=96;j++){const u=j/96*4.4-2.2,y=(Math.sin(u*2.2+t*.68+offset*2+spin)*.42+Math.cos(u*3.5-t*.41+offset*3)*.2+offset)*(1-.08*Math.abs(u));j?ctx.lineTo(u*R,y*R):ctx.moveTo(u*R,y*R)}ctx.strokeStyle=colors[i%6];ctx.globalAlpha=.24+i%3*.12;ctx.lineWidth=.9;ctx.stroke()}ctx.globalAlpha=1;
}
const draws=[drawSaturn,drawGalaxy,drawWave];
stardust(document.body,620);stardust(hero,520);
// All radii are multiples of Saturn's radius. The ring fades out at 2.1.
// The ring and its satellites share one inclined plane and camera rotation.
const orbitRadius=2.62;
function inclination(){return (mobile&&R<62?.237:.255)+pitch}
// A label can intersect the limb before the moon does. Move it out along
// the tangent, or raise it clear of the disc when there is no side space.
function placeLabel(m,x,y,X,Y,far){
 const half=[46,56,48,63,72,68,76][m.idx];
 const left=(mobile?0:skyX)+half+3,right=W-half-3;
 let tx=clamp(x,left,right),raise=0;
 if(far){
  const bottom=y-.46*m.size-Y,limb=R+6;
  const gap=Math.sqrt(Math.max(0,limb*limb-Math.min(bottom,0)**2));
  if(gap>0&&Math.abs(tx-X)<gap+half){
   const side=x<X?-1:1;
   tx=clamp(X+side*(gap+half),left,right);
   const dist=Math.max(0,Math.abs(tx-X)-half);
   if(dist<gap-.01)raise=Math.max(0,bottom+Math.sqrt(limb*limb-dist*dist));
  }
 }
 const offset=(tx-x).toFixed(1)+'px,'+(-raise).toFixed(1)+'px';
 if(offset!==m.labelOffset){
  m.labelOffset=offset;
  m.el.querySelector('span').style.transform='translate('+offset+')';
 }
}
function positionMoons(X,Y,angle,isSaturn){
 const base=t*TAU/63+3.45,cos=Math.cos(angle),sin=Math.sin(angle),tilt=inclination();
 for(const m of moons){
  const {idx,el}=m,theta=base+idx*TAU/moons.length;
  const depth=Math.sin(theta),u=orbitRadius*Math.cos(theta),v=orbitRadius*depth*tilt;
  const far=isSaturn&&depth<0;
  const dx=isSaturn?R*(u*cos-v*sin):rx*Math.cos(theta);
  const dy=isSaturn?R*(u*sin+v*cos):ry*depth;
  const x=X+dx,y=Y+dy,d=Math.hypot(dx,dy);
  // The opaque planet canvas covers only the intercepted portion of a far moon.
  const occulted=far&&d<R+m.size*.5;
  const hidden=far&&d+m.size*.41<R;
  el.classList.toggle('far-side',far);
  el.classList.toggle('crossing',occulted);
  el.classList.toggle('behind-disc',far&&d<R);
  el.classList.toggle('eclipsed',hidden);
  if(!hidden)rotateMoon(m);
  if(!occulted)placeLabel(m,x,y,X,Y,far);
  el.style.transform='translate3d('+(x-skyX).toFixed(2)+'px,'+(y-skyY).toFixed(2)+'px,0)';
 }
}
function run(now){
 frameId=0;
 if(!visible||document.hidden){last=now;return}
 if(paused&&!drag&&!dirty)return;
 const interval=1000/(mobile?30:60);
 if(!dirty&&now-lastPaint<interval-2){kick();return}
 // Retain fractional frame time on variable-refresh displays, without catch-up bursts.
 lastPaint=dirty?now:now-clamp(now-lastPaint-interval,-1,interval*.4);
 const dt=Math.min(.08,(now-last)/1000);last=now;dirty=false;
 if(!paused){t+=dt;spin+=vel*dt;vel*=Math.pow(.12,dt);parX+=(aimX-parX)*Math.min(1,dt*4);parY+=(aimY-parY)*Math.min(1,dt*4)}
 else {vel=0}
 if(mix<1)mix=Math.min(1,mix+dt*2.2);
 const X=cx+parX*R*.04,Y=cy+parY*R*.04,angle=-.56+roll;
 ctx.setTransform(dpr,0,0,dpr,cv.width/2,cv.height/2);ctx.clearRect(-3*R,-3*R,6*R,6*R);ctx.save();ctx.translate(X-cx,Y-cy);ctx.rotate(angle);
 // A short fade, no expensive full-scene particle morph.
 const shown=mix<.5?prior:scene;
 draws[shown]();ctx.restore();
 positionMoons(X,Y,angle,shown===0);
 if(!paused||drag)kick();
}
kick();
hero.addEventListener('pointermove',e=>{if(!paused&&e.pointerType!=='touch'){aimX=e.clientX/W*2-1;aimY=(e.clientY-hero.getBoundingClientRect().top)/H*2-1}});
hero.addEventListener('pointerleave',()=>{aimX=aimY=0});
sky.addEventListener('pointerdown',e=>{if(paused||e.target.closest('button'))return;drag=[e.clientX,e.clientY];vel=0;hero.classList.add('orbit-used');sky.setPointerCapture(e.pointerId)});
sky.addEventListener('pointermove',e=>{if(!drag||paused)return;const x=(e.clientX-drag[0])/Math.max(R,1),y=(e.clientY-drag[1])/Math.max(R,1);spin+=x*.9;vel=clamp(x*12,-3,3);roll=clamp(roll+x*.2,-.24,.15);pitch=Math.round(clamp(pitch+y*.15,-.025,.04)*100)/100;drag=[e.clientX,e.clientY];dirty=true;kick()});
sky.addEventListener('lostpointercapture',()=>{drag=null;dirty=true;kick()});

document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden&&frameId){cancelAnimationFrame(frameId);frameId=0}else{dirty=true;kick()}});
})();
