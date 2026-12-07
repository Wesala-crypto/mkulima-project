import * as THREE from 'three';
import {weave,shadowTex,mkBasket,place} from './basket.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=t=>{t=cl(t);return t*t*(3-2*t)},mod=(a,n)=>((a%n)+n)%n;
const ss=(a,b,p)=>{const t=cl((p-a)/(b-a));return -(Math.cos(Math.PI*t)-1)/2};
const lerpO=(a,b,t)=>{const o={};for(const k in a)o[k]=a[k]+((b[k]??a[k])-a[k])*t;return o};
/* Imperative 3D + scroll engine. React owns the markup/state; this owns canvas, carousel physics and scroll maths. */
export function createEngine(o){
 const {canvas,hero,pin,frame,shop,stage,rev,fg,dark,storm,grid,secs,cats,rm:RM}=o,root=document.documentElement;
 let W=innerWidth,H=innerHeight,mob=W<820,pos=0,target=0,sel=0,ent=0,entT=0,ready=false,auto=!RM,dr=null,rv=null,step=-1,centred=-1,lastI=0,raf=0,act=-1;
 const bus={ctT:{x:0,y:0},acard:null},ct={x:0,y:0},baskets=[],L=[],SP=[];
 const on=(t,e,f)=>{t.addEventListener(e,f);L.push(()=>t.removeEventListener(e,f))};
 let renderer,scene,cam;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.outputEncoding=THREE.sRGBEncoding;renderer.setClearColor(0,0);
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(30,1,10,8000);
  scene.add(new THREE.HemisphereLight(0xffffff,0x8a6a4a,1));const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(-300,500,700);scene.add(dl);
  const tx=weave(),st=shadowTex();for(let i=0;i<5;i++){const b=mkBasket(i,tx,st);scene.add(b.g);baskets.push(b)}}catch(e){renderer=null}
 root.style.setProperty('--flav',cats[0]);
 const stepPx=()=>W*(mob?.3:.25),touch=()=>{lastI=performance.now()};
 function endRv(){root.style.setProperty('--flav',rv.col);rev.style.cssText='';rv=null}
 function reveal(col){if(rv)endRv();if(RM){root.style.setProperty('--flav',col);return}rv={t:performance.now(),col};rev.style.background=col}
 function go(k){target=k;const n=mod(k,5);if(n!==sel){sel=n;o.onSel(n);reveal(cats[n]);centred=-1}}
 on(stage,'pointerdown',e=>{dr={x:e.clientX,p:pos,lx:e.clientX,lt:performance.now(),v:0,m:0};stage.setPointerCapture(e.pointerId);touch()});
 on(stage,'pointermove',e=>{if(!dr)return;const dx=e.clientX-dr.x,n=performance.now();dr.m=Math.max(dr.m,Math.abs(dx));dr.v=(e.clientX-dr.lx)/(n-dr.lt||1);dr.lx=e.clientX;dr.lt=n;if(dr.m>6)pos=target=dr.p-dx/stepPx();touch()});
 const up=(e,cancel)=>{if(!dr)return;const d=dr;dr=null;if(d.m>6||cancel)go(Math.round(pos-(cancel?0:d.v*180/stepPx())));else go(Math.round(pos+(e.clientX-W/2)/stepPx()));touch()};
 on(stage,'pointerup',e=>up(e));on(stage,'pointercancel',e=>up(e,true));
 on(document,'keydown',e=>{const r=hero.getBoundingClientRect();if(r.bottom<H*.5||r.top>H*.5||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'){go(target+1);touch()}if(e.key==='ArrowLeft'){go(target-1);touch()}});
 const iv=setInterval(()=>{const r=hero.getBoundingClientRect();if(auto&&!document.hidden&&!dr&&ready&&r.bottom>H*.6&&performance.now()-lastI>4000)go(target+1)},3200);
 if(!RM){const em=['🍅','🌽','🫘','🍃','🌶️','🌱'];for(let k=0;k<30;k++){const i=document.createElement('i');i.textContent=em[k%6];storm.append(i);SP.push({i,a:k*2.399,v:.55+Math.random()*.9,dl:Math.random()*.35,s:24+Math.random()*48,r:Math.random()*360})}}
 function A(i,top){let d=i-pos;d-=5*Math.round(d/5);const a=Math.abs(d),e=sm(ent);
  return {x:W/2+d*stepPx()*e,y:top+H*(mob?.4:.47)+d*d*H*.035+(RM||a>.5?0:Math.sin(performance.now()/620+i)*H*.008),h:H*(mob?.34:.46)*(1-Math.min(a,2)*.22),ry:-d*.55,rx:.28,rz:-d*.08,z:-a*60,op:Math.max(0,1-a*.35)*e,shadow:1}}
 function resize(){W=innerWidth;H=innerHeight;mob=W<820;root.style.setProperty('--H',H+'px');
  if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(W,H);cam.aspect=W/H;cam.position.z=H/2/Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix()}}
 on(window,'resize',resize);on(window,'orientationchange',resize);resize();
 function frameFn(now){raf=requestAnimationFrame(frameFn);if(document.hidden)return;
  if(!dr)pos=RM?target:pos+(target-pos)*0.12;
  if(ready&&ent<1)ent=RM?1:Math.min(1,(now-entT)/1400);
  if(rv){const k=Math.min(1,(now-rv.t)/900),r=(1-Math.pow(1-k,3))*Math.hypot(W,H)*.75,m=`radial-gradient(circle at 50% 48%,#000 ${r}px,transparent ${r+90}px)`;rev.style.webkitMaskImage=rev.style.maskImage=m;if(k>=1)endRv()}
  const hr=hero.getBoundingClientRect(),ps=pin.getBoundingClientRect(),fr=frame.getBoundingClientRect(),sh=shop.getBoundingClientRect();
  const p=cl(-ps.top/(ps.height-H)),n=p<.25?0:p<.45?1:p<.65?2:3;if(n!==step){step=n;o.onStep(n)}
  const vis=cl((H-fr.top)/(H*.35))*cl(fr.bottom/(H*.35))*(1-sm((p-.9)/.1));fg.style.opacity=vis;fg.classList.toggle('live',vis>.5);dark.style.opacity=sm((p-.82)/.18)*.55;
  if(SP.length&&p>.7){const s=(p-.78)/.2,R=Math.hypot(W,H)*.6;SP.forEach(q=>{const u=cl(s*1.3-q.dl),d=u*R*q.v;q.i.style.opacity=u>0&&u<1?Math.sqrt(Math.sin(Math.PI*u)):0;q.i.style.fontSize=q.s+'px';q.i.style.transform=`translate(-50%,-50%) translate(${Math.cos(q.a)*d}px,${Math.sin(q.a)*d}px) rotate(${q.r+u*400}deg)`})}
  bus.acard=grid.querySelector(`.card[data-c="${sel}"]`);
  if(renderer){const tA=sm(1-ps.top/H),tC=sm((H-sh.top)/(H*.9)),ry=[0,Math.PI,2*Math.PI,4*Math.PI];
   const bry=RM?ry[step]:Math.PI*ss(.15,.28,p)+Math.PI*ss(.35,.48,p)+2*Math.PI*ss(.55,.78,p);
   const B={x:W/2,y:fr.top+H*(mob?.46:.5),h:H*(mob?.34:.44),ry:bry,rx:.2,rz:0,z:0,op:1,shadow:1};
   ct.x+=(bus.ctT.x-ct.x)*.15;ct.y+=(bus.ctT.y-ct.y)*.15;
   const ac=bus.acard;let C=null;if(ac){const ir=ac.querySelector('.img').getBoundingClientRect();C={x:ir.left+ir.width/2,y:ir.top+ir.height/2,h:ir.height*.82,ry:4*Math.PI+ct.y,rx:.15+ct.x,rz:0,z:0,op:1,shadow:1}}
   baskets.forEach((b,i)=>{if(i===sel)return;const a=A(i,hr.top);a.op*=1-tA;place(b,a,W,H)});
   let s=lerpO(A(sel,hr.top),B,tA);if(C)s=lerpO(s,C,tC);else s.op*=1-tC;
   if(C&&tC>.5&&mob&&centred!==sel){centred=sel;grid.scrollTo({left:ac.offsetLeft-(grid.clientWidth-ac.offsetWidth)/2,behavior:RM?'auto':'smooth'})}
   grid.querySelectorAll('.img').forEach(e=>e.classList.toggle('tk',!!(C&&e.parentElement===ac&&tC>.6)));
   place(baskets[sel],s,W,H);renderer.render(scene,cam)}
  let a=0;secs.forEach((e,i)=>{if(e.getBoundingClientRect().top<H*.45)a=i});if(a!==act){act=a;o.onNav(a)}}
 raf=requestAnimationFrame(frameFn);
 return {bus,next(){go(target+1);touch()},setAuto(v){auto=v},start(){ready=true;entT=performance.now();touch()},
  destroy(){cancelAnimationFrame(raf);clearInterval(iv);L.forEach(f=>f());storm.innerHTML='';if(renderer)renderer.dispose()}}}
