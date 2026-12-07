import * as THREE from 'three';
function weave(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let r=0;r<8;r++)for(let k=0;k<8;k++){x.fillStyle=(r+k)%2?'#c9954f':'#a97339';x.fillRect(k*16,r*16,16,16);x.fillStyle='rgba(60,30,10,.45)';x.fillRect(k*16,r*16,16,2);x.fillRect(k*16,r*16,2,16)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,1.5);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
function mkBasket(ci,tex,stex){
 const g=new THREE.Group(),inn=new THREE.Group(),mats=[];inn.position.y=-.35;g.add(inn);
 const M=(c,r=.7,m=0,o={})=>{const t=new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(c).convertSRGBToLinear(),roughness:r,metalness:m},o));mats.push(t);return t};
 const A=(geo,mat,p=[0,0,0],s=[1,1,1],r=[0,0,0])=>{const m=new THREE.Mesh(geo,mat);m.position.set(...p);m.scale.set(...s);m.rotation.set(...r);inn.add(m);return m};
 const S=new THREE.SphereGeometry(1,24,18),Cy=new THREE.CylinderGeometry(1,1,1,20),Co=new THREE.ConeGeometry(1,1,12),Bx=new THREE.BoxGeometry(1,1,1);
 const sp=(c,p,s,r=.5,rot)=>A(S,M(c,r),p,s,rot),cy=(c,p,s,rot,r=.6)=>A(Cy,M(c,r),p,s,rot);
 A(new THREE.CylinderGeometry(1,.78,.7,48,1,true),M(0xffffff,.9,0,{map:tex,side:THREE.FrontSide}),[0,0,0],[1.3,1,.92]);
 A(new THREE.CylinderGeometry(.96,.74,.68,48,1,true),M(0x2a1a0e,1,0,{side:THREE.BackSide}),[0,0,0],[1.3,1,.92]);
 A(new THREE.CylinderGeometry(.74,.74,.04,32),M(0x2a1a0e,1),[0,-.33,0],[1.3,1,.92]);
 A(new THREE.TorusGeometry(1,.07,10,64),M(0xb07a40,.8),[0,.35,0],[1.3,.92,1],[Math.PI/2,0,0]);
 A(new THREE.TorusGeometry(1.25,.06,8,40,Math.PI),M(0xb07a40,.8),[0,.35,0],[1,.55,1]);
 const fill=[0x4f8a3a,0xd9b45e,0xd8c8a8,0xd9c27a,0x6b4f2a][ci];sp(fill,[0,-.05,0],[.9,.3,.65],1);
 if(ci==0){[[-.55,.3,.1,0xd23b2b],[.12,.32,.38,0xdd4430],[.62,.3,-.12,0xc8321f],[-.12,.32,-.38,0xd9402c],[.05,.64,-.02,0xe24a33]].forEach(([x,y,z,c])=>{sp(c,[x,y,z],[.3,.27,.3],.4);sp(0x3e8a3a,[x,y+.25,z],[.1,.04,.1])});
  [[-.85,.3,-.2,0x3f9b3a],[.88,.32,.28,0xf0b323],[.35,.3,.55,0xd2332b]].forEach(([x,y,z,c])=>sp(c,[x,y,z],[.2,.33,.2],.35,[0,0,.4]));
  for(let k=0;k<7;k++){const a=k*.9;sp(k%2?0x4f9f3f:0x6db84e,[Math.cos(a)*.5,.5+k*.03,Math.sin(a)*.4],[.5,.07,.28],.8,[0,-a,.35])}}
 if(ci==1){[[-.4,.5,0,.5],[.3,.55,.1,-.5],[.05,.5,-.3,.1]].forEach(([x,y,z,r])=>cy(0xe8c13a,[x,y,z],[.14,.4,.14],[0,0,r],.5));
  for(let k=0;k<26;k++){const a=k*2.4,r=.35+(k%5)*.12;sp(k%2?0x9b4a2a:0xe8dcc0,[Math.cos(a)*r*1.1,.3+(k%3)*.05,Math.sin(a)*r*.8],[.09,.06,.06],.5,[0,a,0])}}
 if(ci==2){cy(0xf4f6f4,[-.3,.6,0],[.25,.42,.25],[0,0,0],.3);cy(0x2a6fb0,[-.3,1.05,0],[.12,.05,.12]);cy(0xeaf0f2,[.35,.55,.25],[.19,.35,.19],[0,0,0],.3);cy(0x3b8fd0,[.35,.93,.25],[.1,.04,.1]);
  A(new THREE.CylinderGeometry(.4,.4,.28,8,1,false,0,2.4),M(0xf0c75a,.5,0,{side:THREE.DoubleSide}),[.5,.4,-.35],[1,1,1],[0,.5,0]);A(Bx,M(0xf6e7a0),[-.65,.4,.4],[.4,.22,.28],[0,.4,0])}
 if(ci==3){for(let k=0;k<6;k++){const a=k*1.05;sp(0xf2e3c9,[Math.cos(a)*.7,.32,Math.sin(a)*.5],[.2,.26,.2],.7)}
  sp(0xb5651d,[0,.7,0],[.5,.38,.32],.8);sp(0xb5651d,[.5,.98,0],[.16,.16,.16],.8);A(Co,M(0xe8a020),[.68,.96,0],[.06,.14,.06],[0,0,-1.57]);sp(0xd22d2d,[.5,1.14,0],[.05,.07,.04]);sp(0x8b4513,[-.5,.85,0],[.18,.3,.1],.8,[0,0,.5])}
 if(ci==4){[[-.55,.25,.1],[.1,.25,.4],[.65,.22,-.1]].forEach(([x,y,z])=>{cy(0xb4653f,[x,y,z],[.22,.17,.22]);for(let k=0;k<3;k++)A(Co,M(0x4f9f3f),[x+(k-1)*.07,y+.3,z],[.08,.35,.08],[0,0,(k-1)*.5])});
  A(Bx,M(0xe6d3a3),[-.15,.55,-.3],[.5,.6,.2],[0,.3,0]);A(Bx,M(0x4a9a3a),[-.15,.6,-.18],[.4,.2,.03],[0,.3,0]);cy(0x8b6a3e,[.4,.5,.5],[.04,.3,.04],[0,0,1.2]);A(Bx,M(0xb0b8bc,.3,.8),[.0,.4,.5],[.35,.03,.15],[0,0,.15])}
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.5),new THREE.MeshBasicMaterial({map:stex,transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=-.72;g.add(sh);
 return {g,mats,sh}}
function place(b,o,W,H){const {x,y,h,rz=0,ry=0,rx=0,z=0,op=1,sx=1,sy=1,shadow=1}=o;b.g.visible=op>.01;if(!b.g.visible)return;
 const s=h/1.5;b.g.position.set(x-W/2,H/2-y,z);b.g.scale.set(s*sx,s*sy,s);b.g.rotation.set(rx,ry,rz);
 b.mats.forEach(m=>{m.opacity=op;m.transparent=op<.99});b.sh.material.opacity=.4*shadow*op}

export {weave,shadowTex,mkBasket,place};
