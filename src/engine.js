import * as THREE from 'three';
import {weave,shadowTex,mkBasket,place} from './basket.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=t=>{t=cl(t);return t*t*(3-2*t)},mod=(a,n)=>((a%n)+n)%n;
const lerpO=(a,b,t)=>{const o={};for(const k in a)o[k]=a[k]+((b[k]??a[k])-a[k])*t;return o};
/* Imperative 3D + carousel engine. React owns markup and state; this owns the hero canvas, carousel physics and basket motion. */
export function createEngine(o){
 const {canvas,hero,shop,stage,rev,grid,secs,cats,rm:RM}=o,root=document.documentElement;
 let W=innerWidth,H=innerHeight,mob=W<820,pos=0,target=0,sel=0,ent=0,entT=0,ready=false,auto=!RM,dr=null,rv=null,centred=-1,lastI=0,raf=0,act=-1;
 const bus={ctT:{x:0,y:0},acard:null},ct={x:0,y:0},baskets=[],L=[];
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
 function A(i,top){let d=i-pos;d-=5*Math.round(d/5);const a=Math.abs(d),e=sm(ent);
  return {x:W/2+d*stepPx()*e,y:top+H*(mob?.4:.47)+d*d*H*.035+(RM||a>.5?0:Math.sin(performance.now()/620+i)*H*.008),h:H*(mob?.34:.46)*(1-Math.min(a,2)*.22),ry:-d*.55,rx:.28,rz:-d*.08,z:-a*60,op:Math.max(0,1-a*.35)*e,shadow:1}}
 function resize(){W=innerWidth;H=innerHeight;mob=W<820;root.style.setProperty('--H',H+'px');
  if(renderer){renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(W,H);cam.aspect=W/H;cam.position.z=H/2/Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix()}}
 on(window,'resize',resize);on(window,'orientationchange',resize);resize();
 function frameFn(now){raf=requestAnimationFrame(frameFn);if(document.hidden)return;
  if(!dr)pos=RM?target:pos+(target-pos)*0.12;
  if(ready&&ent<1)ent=RM?1:Math.min(1,(now-entT)/1400);
  if(rv){const k=Math.min(1,(now-rv.t)/900),r=(1-Math.pow(1-k,3))*Math.hypot(W,H)*.75,m=`radial-gradient(circle at 50% 48%,#000 ${r}px,transparent ${r+90}px)`;rev.style.webkitMaskImage=rev.style.maskImage=m;if(k>=1)endRv()}
  const hr=hero.getBoundingClientRect(),sh=shop.getBoundingClientRect();
  /* baskets fade out as the hero scrolls away, so none appear in How It Works */
  const hv=cl((hr.bottom-H*.35)/(H*.25));
  bus.acard=grid.querySelector(`.card[data-c="${sel}"]`);
  if(renderer){const tC=sm((H-sh.top)/(H*.9));
   ct.x+=(bus.ctT.x-ct.x)*.15;ct.y+=(bus.ctT.y-ct.y)*.15;
   const ac=bus.acard;let C=null;if(ac){const ir=ac.querySelector('.img').getBoundingClientRect();C={x:ir.left+ir.width/2,y:ir.top+ir.height/2,h:ir.height*.82,ry:4*Math.PI+ct.y,rx:.15+ct.x,rz:0,z:0,op:1,shadow:1}}
   baskets.forEach((b,i)=>{if(i===sel)return;const a=A(i,hr.top);a.op*=hv;place(b,a,W,H)});
   let s=A(sel,hr.top);s.op*=hv;
   if(C)s=lerpO(s,C,tC);else s.op*=1-tC;
   if(C&&tC>.5&&mob&&centred!==sel){centred=sel;grid.scrollTo({left:ac.offsetLeft-(grid.clientWidth-ac.offsetWidth)/2,behavior:RM?'auto':'smooth'})}
   grid.querySelectorAll('.img').forEach(e=>e.classList.toggle('tk',!!(C&&e.parentElement===ac&&tC>.6)));
   place(baskets[sel],s,W,H);renderer.render(scene,cam)}
  let a=0;secs.forEach((e,i)=>{if(e.getBoundingClientRect().top<H*.45)a=i});if(a!==act){act=a;o.onNav(a)}}
 raf=requestAnimationFrame(frameFn);
 return {bus,next(){go(target+1);touch()},setAuto(v){auto=v},start(){ready=true;entT=performance.now();touch()},
  destroy(){cancelAnimationFrame(raf);clearInterval(iv);L.forEach(f=>f());if(renderer)renderer.dispose()}}}
