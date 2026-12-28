import {THREE,mergeGeometries,V,T,R,reseed,sm,clamp,mat,mesh,ball,tube,rod,tailGeo,warp,smooth,many,bits,motes} from './kit.js';
const wave=(x,z)=>Math.sin(x*.21+1.3)*Math.cos(z*.17)+.5*Math.sin(x*.43+z*.37)+.25*Math.sin(x*.9-z*.7), PI=Math.PI;
const land=(h,size,n,m,col)=>{const g=new THREE.PlaneGeometry(size,size,n,n);g.rotateX(-PI/2);warp(g,v=>{v.y=h(v.x,v.z)});if(col){const p=g.attributes.position,a=new Float32Array(p.count*3),c=new THREE.Color();for(let i=0;i<p.count;i++){col(c,p.getX(i),p.getY(i),p.getZ(i));c.toArray(a,i*3)}g.setAttribute('color',new THREE.BufferAttribute(a,3))}return new THREE.Mesh(g,m)};

export function bread(){ reseed(11); const G=new THREE.Group(), O={};
  const pores=[]; for(let i=0;i<60&&pores.length<24;i++){const a=R(6.28),d=R(13,52),r=R(4,9),x=Math.cos(a)*d,z=Math.sin(a)*d;if(pores.every(p=>Math.hypot(p.x-x,p.z-z)>(p.r+r)*.8))pores.push({x,z,r})}
  const h=(x,z)=>{let y=wave(x,z)*.9;for(const p of pores){const d=Math.hypot(x-p.x,z-p.z)/p.r;if(d<1.25)y+=d<1?-p.r*.75*(1-d*d)+.5*d*d:.5*(1-(d-1)/.25)}return y+Math.max(0,Math.hypot(x,z)-46)*.55};
  G.add(land((x,z)=>h(x,z)+.12*Math.sin(x*3.1)*Math.cos(z*2.7),150,160,mat(0xffffff,{vc:true,rim:0xffe2ad,rs:.18,shin:6}),(c,x,y,z)=>{c.setHex(0xe9b565).lerp(new THREE.Color(0x8a4c1c),clamp(-y/6)).offsetHSL(0,0,.04*Math.sin(x*2.3+z*1.7)*Math.cos(z*2.1))}));
  const hy=mat(0xf4f0e2,{rim:0xffffff,rs:.5}), dark=mat(0x35332f,{rim:0xb9a88b,rs:.55,shin:12});
  // 균사
  const web=[]; for(let i=0;i<78;i++){let a=R(6.28),x=R(-26,26),z=R(-26,26);const P=[];for(let k=0;k<7;k++){P.push(V(x,h(x,z)+.18+(k%3===1?.5:0),z));a+=R(-.7,.7);x+=Math.cos(a)*2.6;z+=Math.sin(a)*2.6}if(P.every(p=>Math.hypot(p.x-1,p.z-7.2)>2.6))web.push(tube(P,R(.06,.13),26,5))} mesh(mergeGeometries(web),hy,0,G);
  const SH=10, stalkG=tube([V(0,-.4,0),V(.12,3,.1),V(.5,7,.1),V(.7,SH,0)],.13,20,7), top=V(.7,SH,0);
  const headG=smooth(new THREE.IcosahedronGeometry(1.15,3)), knob=[ball(1.08,20,14)]; knob[0].deleteAttribute('uv');for(let i=0;i<240;i++){const a=i*2.39996,y=1-2*(i+.5)/240,q=Math.sqrt(1-y*y),g=ball(.105,7,5);g.deleteAttribute('uv');g.translate(Math.cos(a)*q*1.1,y*1.1,Math.sin(a)*q*1.1);knob.push(g)} const knobG=mergeGeometries(knob);
  const pl=[]; for(let c=0;c<11;c++){const a=c*2.4+.6,d=14+c*2.6,cx=Math.cos(a)*d,cz=Math.sin(a)*d;for(let k=0;k<4;k++){const x=cx+R(-1.6,1.6),z=cz+R(-1.6,1.6);pl.push({p:V(x,h(x,z),z),s:R(.8,1.5),r:V(R(-.13,.13),R(6.28),R(-.13,.13))})}}
  const e=new THREE.Euler();
  many(stalkG,hy,pl.length,G,(m,i)=>m.put(i,pl[i].p,pl[i].s,pl[i].r)); many(headG,dark,pl.length,G,(m,i)=>{const q=pl[i];e.set(q.r.x,q.r.y,q.r.z);m.put(i,top.clone().multiplyScalar(q.s).applyEuler(e).add(q.p),q.s*.85)});
  // 관찰용 검은빵곰팡이
  const A=new THREE.Group(); A.position.set(-7,h(-7,-9),-9); G.add(A);
  [[0,0,.72,.3],[.7,.5,.5,2.4],[-.8,.4,.58,4]].forEach(([x,z,s,r])=>{const m=mesh(stalkG,hy,V(x*.3,0,z*.3),A);m.scale.set(1,s,1);m.rotation.set(z*.16,r,-x*.16)});
  const hp=V(.7,SH*.72,0).applyEuler(new THREE.Euler(0,.3,0)), H=mesh(knobG,dark,hp,A), skin=mesh(ball(1.24,28,20),mat(0x9b8f7a,{rim:0xffffff,rs:.7,op:.16}),hp,A); [[1,V(.72*Math.cos(2.4)+.8,5,.4),.75],[2,V(-1.1,5.8,.8),.8]].forEach(([_,p,s])=>{const m=mesh(knobG,dark,p,A);m.scale.setScalar(s)});
  [0,1,2,3,4].forEach(i=>{const a=i*1.26;mesh(tube([V(0,.2,0),V(Math.cos(a)*.8,-.1,Math.sin(a)*.8),V(Math.cos(a)*1.3,-1.4,Math.sin(a)*1.3)],.08,10,5),hy,0,A)});
  const spo=bits(G,260,mat(0x45413a,{rim:0xd8c8a8,rs:.5}),.09), baby=[...Array(12)].map((_,i)=>{const a=i*.55+.1,d=3+i%4*1.5,x=-7+Math.cos(a)*d,z=-9+Math.sin(a)*d;return V(x,h(x,z),z)}); let bt=-1;
  const bs=many(stalkG,hy,12,G,(m,i)=>m.put(i,V(),0)), bh=many(headG,dark,12,G,(m,i)=>m.put(i,V(),0));
  O.rhiz={at:()=>A.position.clone().add(hp),r:2.2,d:6,yaw:.5,pitch:-.05,run(){bt=0;const c=O.rhiz.at();for(let i=0;i<230;i++){const d=V(R(-1,1),R(-.6,1),R(-1,1)).normalize();spo.add({p:c.clone().addScaledVector(d,1.1),v:d.multiplyScalar(R(1.5,6)),drag:1.1,g:-.6,life:R(3,7),s:R(.6,1.2)})}return 5}};
  // 푸른곰팡이
  const PG=[tube([V(0,-.2,0),V(.05,1.4,0),V(0,2.6,0)],.075,10,6)],PB=[]; for(let i=0;i<4;i++){const a=i*1.57+.3,b=V(Math.cos(a)*.32,3.15,Math.sin(a)*.32);PG.push(tube([V(0,2.5,0),V(b.x*.6,2.8,b.z*.6),b],.06,6,5));for(let k=0;k<3;k++){const c=a+(k-1)*.75,t=V(b.x+Math.cos(c)*.16,3.5,b.z+Math.sin(c)*.16);PG.push(tube([b,t],.045,2,5));for(let j=0;j<6;j++){const g=ball(.085,7,5);g.translate(t.x+Math.cos(c)*j*.045,t.y+.08+j*.15,t.z+Math.sin(c)*j*.045);PB.push(g)}}}
  const ps=[]; for(let i=0;i<36&&ps.length<20;i++){const a=i*2.4,d=Math.sqrt(i)*1.15,x=11+Math.cos(a)*d,z=-3+Math.sin(a)*d;if(i&&d<5&&Math.cos(a)*-.48+Math.sin(a)*.88>.15*d)continue;ps.push({p:V(x,h(x,z),z),s:i?R(.7,1.1):1.1,r:V(i?R(-.18,.18):0,R(6),i?R(-.18,.18):0)})}
  const blue=mat(0x4f9c97,{rim:0xcaf3e6,rs:.5}); [[mergeGeometries(PG),hy],[mergeGeometries(PB),blue]].forEach(([g,m])=>many(g,m,ps.length,G,(q,i)=>q.put(i,ps[i].p,ps[i].s,ps[i].r)));
  const pb=bits(G,240,blue,.075); O.peni={at:()=>ps[0].p.clone().add(V(0,3.7,0)),r:2.4,d:4.6,yaw:-.5,pitch:-.2,run(){for(let i=0;i<220;i++){const q=ps[i%ps.length],p=q.p.clone().add(V(R(-.4,.4),3.7*q.s+R(.5),R(-.4,.4)));pb.add({p,v:V(R(2,6),R(.2,1.8),R(-1.5,.5)),drag:.35,life:R(2.5,6),t:-R(1.2),f:(b,dt)=>{b.v.y+=Math.sin(b.t*3+b.life*9)*dt*1.4}})}return 4}};
  // 효모
  const Y=new THREE.Group(),yx=1,yz=6.5;Y.position.set(yx,h(yx,yz)+.12,yz);G.add(Y); const ym=mat(0xf3e2b4,{rim:0xfffbe8,rs:.7,shin:60}), yc=[...Array(110)].map((_,i)=>{const L=i<62?0:i<96?1:2,k=i-[0,62,96][L],a=k*2.4,d=Math.sqrt(k)*(.145);return{p:V(Math.cos(a)*d,L*.2+R(.03),Math.sin(a)*d),r:V(R(3),R(3),R(3)),s:R(.85,1.15),b:V(R(-1,1),R(.1,1),R(-1,1)).normalize()}});
  const yg=ball(.125,16,12);yg.scale(1,1.2,1); many(yg,ym,110,Y,(m,i)=>m.put(i,yc[i].p,yc[i].s,yc[i].r)); const bud=many(ball(.125,12,9),ym,110,Y); let grow=.35,gT=.35;
  const co=bits(G,120,mat(0xffffff,{op:.12,rs:.9}),.09);
  O.yeast={at:()=>Y.position.clone().add(V(0,.25,0)),r:1.3,d:1.9,yaw:.2,pitch:-.45,run(){gT=1;for(let i=0;i<90;i++){const q=yc[i];co.add({p:Y.position.clone().add(q.p).add(V(0,.1,0)),v:V(R(-.05,.05),R(.25,.6),R(-.05,.05)),life:R(2.5,4.5),t:-R(3),s:R(.4,1.6)})}return 4}};
  const mo=motes(G,160,40,0xfff0cc,.22,.5); let yo=-1;
  return {G,O,h,bound:44,start:[V(0,5,17),0,-.08],sky:[0xfff3d6,0xd99b4e],fog:[0xe3b06a,14,74],light:[0xfff1d2,0x8a5a2c,1.5,0xffedc9,2.1],tick(dt){spo.tick(dt);pb.tick(dt);co.tick(dt);mo.position.y=Math.sin(T.value*.2)*1.5;
    if(bt>=0){bt+=dt;const g=sm(7,10,bt),s=bt<.12?1+bt:g;H.scale.setScalar(Math.max(.001,s));skin.scale.setScalar(Math.max(.001,s));for(let i=0;i<12;i++){const k=sm(2.2+i*.12,5+i*.12,bt),sc=V(.6,.36*k,.6);bs.put(i,baby[i],k?sc:0,V(0,i,0));bh.put(i,baby[i].clone().add(V(top.x*.6,0,0).applyAxisAngle(V(0,1,0),i)).add(V(0,SH*.36*k,0)),.5*sm(.75,1,k))}bs.instanceMatrix.needsUpdate=bh.instanceMatrix.needsUpdate=true;if(bt>10.5)bt=-1}
    grow+=(gT-grow)*dt*.7;if(Math.abs(grow-yo)>.002){yo=grow;for(let i=0;i<110;i++){const q=yc[i],s=(i%3?0:1)*clamp(grow*(i%2?1:.8));bud.put(i,q.p.clone().addScaledVector(q.b,.1+.1*s),s*.85)}bud.instanceMatrix.needsUpdate=true}}}}

const lineMat=(color,op)=>{const m=new THREE.LineBasicMaterial({color,transparent:true,opacity:op});m.onBeforeCompile=s=>{s.uniforms.uT=T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float k;uniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=vec3(.05*cos(position.x*9.+uT*11.),0.,.13)*k*sin(position.z*4.5+uT*11.);')};return m};
export function pond(){ reseed(23); const G=new THREE.Group(), O={}, F=-13;
  const h=(x,z)=>F+wave(x*.6,z*.6)*1.2; G.add(land(h,170,70,mat(0x6d7a4a,{rim:0xa9c98a,rs:.15,shin:4})));
  many(new THREE.IcosahedronGeometry(1,1),mat(0xa79a72,{rim:0xd9f0c0,rs:.3,flat:true}),34,G,(m,i)=>{const a=i*2.4,d=9+i*1.5,x=Math.cos(a)*d,z=Math.sin(a)*d;m.put(i,V(x,h(x,z)+1,z),Math.hypot(x-5,z-12)<11?0:V(R(2.5,5),R(2,4),R(2.5,5)),V(R(3),R(3),R(3)))});
  // 물 위에서 내려오는 빛
  const rm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{uT:T},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uT;void main(){float a=sin(u.x*3.1416)*u.y*(.55+.45*sin(uT*.5+u.x*4.));gl_FragColor=vec4(.8,1.,.65,a*.13);}'});
  for(let i=0;i<8;i++){const a=i*.8+.2,m=mesh(new THREE.PlaneGeometry(R(4,9),52),rm,V(Math.cos(a)*R(14,28),8,Math.sin(a)*R(14,28)),G);m.rotation.set(0,-a+PI/2,.22)}
  // 해캄
  const wall=mat(0xbfe89a,{op:.13,rim:0xe9ffd0,rs:.7}), chl=mat(0x3fa138,{rim:0xc6f59a,rs:.35,glow:.12}), W=[],C=[],N=[];
  const strand=(x0,y0,z0,ang,ph,L=48)=>{const f=s=>V(x0+Math.cos(ang)*s+Math.sin(s*.13+ph)*1.6*Math.sin(ang),y0+Math.sin(s*.11+ph)*1.7,z0+Math.sin(ang)*s-Math.sin(s*.13+ph)*1.6*Math.cos(ang));const P=[];for(let s=-L/2;s<=L/2;s+=2)P.push(f(s));W.push(tube(P,.62,60,14));
    const side=V(-Math.sin(ang),0,Math.cos(ang)),up=V(0,1,0);for(let s=-L/2;s<L/2;s+=4){const q=[];for(let i=0;i<=30;i++){const t=i/30,a=t*PI*6+ph;q.push(f(s+.25+t*3.5).addScaledVector(side,Math.cos(a)*.47).addScaledVector(up,Math.sin(a)*.47))}C.push(tube(q,.085,72,5));const d=new THREE.CylinderGeometry(.62,.62,.07,14);d.rotateZ(PI/2);d.rotateY(-ang);const p=f(s);d.translate(p.x,p.y,p.z);N.push(d);const nu=ball(.15,8,6),c=f(s+2);nu.translate(c.x,c.y,c.z);N.push(nu)}return f};
  const sf=strand(-9,-1,-9,.5,0);strand(-11,2.4,-13,.35,2);strand(-8,-4,-12,.75,4);strand(-14,5,-18,.2,1);strand(16,-6,-22,-.6,3);
  mesh(mergeGeometries(C),chl,0,G);mesh(mergeGeometries(N),mat(0xd7f0b4,{op:.45,rs:.4}),0,G);mesh(mergeGeometries(W),wall,0,G).renderOrder=3;
  const bub=bits(G,220,mat(0xeafff4,{op:.12,rs:1}),.12), sp=V(-7,0,0);sp.copy(sf(3));
  const beam=mesh(new THREE.ConeGeometry(7,22,28,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k;void main(){gl_FragColor=vec4(1.,.95,.6,k*.5*u.y);}'}),V(),G); let bk=0,bT=0,bubT=0;
  const lit=(p,t)=>{beam.position.copy(p).add(V(0,9,0));bT=t};
  O.spiro={at:()=>sp,r:2.6,d:6.5,yaw:.35,pitch:-.12,run(){lit(sp,7);bubT=6;return 4}};
  // 짚신벌레
  const pr=z=>.66*Math.sqrt(Math.max(0,1-z*z))*(1-.16*z), shape=v=>{const z=v.z,l=Math.hypot(v.x,v.y)||1,a=Math.atan2(v.y,v.x),q=pr(z)*(1-.42*Math.exp(-a*a*2.2)*Math.exp(-Math.pow((z-.12)*2.6,2)));v.set(v.x/l*q+.12*z*z,v.y/l*q*.9,z*2.05)};
  const pg=new THREE.SphereGeometry(1,40,34);pg.rotateX(PI/2);const pBody=warp(smooth(pg),shape);
  const cg=new THREE.BufferGeometry(),cp=[],ck=[],pp=pBody.attributes.position,pn=pBody.attributes.normal;for(let i=0;i<pp.count;i++){for(let j=0;j<2;j++){const a=V().fromBufferAttribute(pp,i),n=V().fromBufferAttribute(pn,i);a.add(V(R(-.05,.05),R(-.05,.05),R(-.05,.05)));cp.push(a.x,a.y,a.z,a.x+n.x*.24,a.y+n.y*.24,a.z+n.z*.24-.06);ck.push(0,1)}}cg.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));cg.setAttribute('k',new THREE.Float32BufferAttribute(ck,1));
  const pm=mat(0xb9d9c4,{op:.3,rim:0xf4ffee,rs:.75}),cm=lineMat(0xf2ffe8,.55),nuc=mat(0x7d8f5a,{rim:0xe6f2b5,rs:.4}),vac=mat(0xc78a3c,{rim:0xffe0a0,rs:.5}),wat=mat(0xe8fbff,{op:.25,rs:.9});
  const slipper=()=>{const g=new THREE.Group();const n=mesh(ball(.3,18,12),nuc,V(-.12,.02,-.15),g);n.scale.set(1,.9,1.7);mesh(ball(.09,10,8),nuc,V(.12,.12,.2),g);[[.1,.1,-.9],[-.22,-.15,-.75],[0,-.22,-1.2],[-.2,.15,.7],[-.05,-.12,1.05]].forEach(([x,y,z],i)=>mesh(ball(.1+.02*(i%3),10,8),vac,V(x,y,z),g));g.cv=[-1.35,1.3].map(z=>mesh(ball(.15,12,9),wat,V(-.12,.16,z),g));mesh(pBody,pm,0,g).renderOrder=2;g.add(new THREE.LineSegments(cg,cm));G.add(g);return g};
  const P0=slipper(),ph=V(8,1,-8); const sw=[...Array(4)].map((_,i)=>({g:slipper(),r:11+i*5,s:.22-.02*i,o:i*1.7,y:[4,-5,7,-2][i]}));
  const food=bits(G,120,mat(0x9ad04f,{rim:0xffffff,rs:.4}),.07); let eat=0;
  O.para={at:()=>ph.clone().add(V(0,Math.sin(T.value*.7)*.15,0)),r:2.6,d:5.2,yaw:.9,pitch:-.12,run(){eat=5;for(let i=0;i<90;i++){const p=ph.clone().add(V(R(1.5,4),R(-1,1),R(-1,3.5)));food.add({p,life:R(3,5.5),t:-R(.8),f:(b,dt)=>{const m=P0.localToWorld(V(.38,0,.3));const d=m.sub(b.p),l=d.length();if(l<.12){b.p.lerp(P0.localToWorld(V(-.1,0,-.3-b.life*.12)),dt*1.5)}else b.p.addScaledVector(d.normalize(),dt*(.7+1.8/(1+l)))}})}return 5}};
  // 유글레나
  const eg=smooth(new THREE.SphereGeometry(1,20,26).rotateX(PI/2));warp(eg,v=>{const z=v.z,q=.2*Math.pow(Math.max(0,1-z*z),.6)*(1+.35*z);const l=Math.hypot(v.x,v.y)||1;v.set(v.x/l*q,v.y/l*q,z*.62)});
  const em=mat(0x74c24a,{op:.45,rim:0xe2ffb8,rs:.6}),ec=mat(0x2f8f35,{rim:0x9fe07a,rs:.3}),red=mat(0xe23b1f,{glow:.4}),tl=mat(0xe9ffd2,{tail:[.09,5,9],rs:.6}),tg=tailGeo(.9,.013);tg.scale(1,1,1);
  const cho=mergeGeometries([...Array(9)].map((_,i)=>{const g=ball(.055,8,6);g.scale(1.2,.8,1.9);g.translate(Math.cos(i*2.2)*.09,Math.sin(i*2.2)*.09,-.38+i*.085);return g}));
  const eh=V(-1,2,8),eu=[...Array(12)].map((_,i)=>{const g=new THREE.Group();mesh(cho,ec,0,g);mesh(ball(.04,10,8),red,V(.07,.06,.42),g);const t=mesh(tg,tl,V(0,0,.58),g);t.rotation.y=PI;mesh(eg,em,0,g).renderOrder=2;G.add(g);const a=i*2.4,d=i?1.1+Math.sqrt(i)*.9:0;return{g,o:V(Math.cos(a)*d,(i%5-2)*.55,Math.sin(a)*d),p:V(),q:i*1.3,pv:V(0,0,1)}}); let toL=0;
  eu.forEach(e=>e.p.copy(eh).add(e.o));
  O.eugl={at:()=>eh,r:2.2,d:3,yaw:-.4,pitch:-.05,run(){toL=7;lit(eh.clone().add(V(1.4,.6,-1)),7);return 4}};
  // 아메바
  const ah=V(4,-8.6,8),ag=smooth(new THREE.SphereGeometry(1,44,32)),ab=ag.attributes.position.array.slice(),am=mesh(ag,mat(0xeadfae,{op:.5,rim:0xfffbe2,rs:.75}),ah,G);am.renderOrder=2;am.frustumCulled=false;
  const pods=[0,1.1,2.3,3.4,4.6,5.5].map((a,i)=>({d:V(Math.cos(a),.05,Math.sin(a)),s:.35+i*.07,o:i*1.9})),an=mesh(ball(.42,16,12),nuc,V(-.4,.05,.2),am);an.scale.set(1,.7,1);const av=[[.7,.1,.6],[.2,-.1,-.9],[-.9,.1,-.5],[.9,.05,-.3],[-.2,.1,1]].map(p=>mesh(ball(.17,10,8),vac,V(...p),am));const prey=mesh(eg,mat(0x74c24a,{rs:.5}),V(4.2,.1,0),am);prey.scale.setScalar(0);let hunt=-1;
  O.amoe={at:()=>ah,r:3.2,d:8.5,yaw:.15,pitch:-.6,run(){hunt=0;return 6}};
  const mo=motes(G,420,34,0xdfffc0,.16,.55);
  const fwd=V(),tmp=V();
  return {G,O,h,bound:42,ceil:16,start:[V(1,1.5,17),0,-.05],sky:[0xdff6a8,0x1f5b46],fog:[0x4f9468,10,62],light:[0xeaffc8,0x23563f,1.7,0xf6ffd6,1.8],tick(dt){const t=T.value;bub.tick(dt);food.tick(dt);mo.rotation.y=t*.008;
    if(bubT>0){bubT-=dt;for(let i=0;i<2;i++){const p=sf(R(-6,12));bub.add({p:p.add(V(R(-.4,.4),.55,R(-.4,.4))),v:V(0,R(.8,1.8),0),life:R(2.5,4.5),s:R(.5,1.8),f:(b,d)=>{b.p.x+=Math.sin(b.t*5+b.life*9)*d*.25}})}}
    bT-=dt;bk+=((bT>0?1:0)-bk)*Math.min(1,dt*2);beam.material.uniforms.k.value=bk;beam.visible=bk>.01;chl.emissiveIntensity=.12+bk*.35;
    eat-=dt;P0.position.copy(O.para.at());P0.rotation.set(.1,.35,Math.sin(t*.4)*.35);P0.cv.forEach((m,i)=>m.scale.setScalar(.45+.55*Math.pow(.5+.5*Math.sin(t*1.3+i*PI),2)));
    for(const s of sw){const a=s.o+t*s.s;s.g.position.set(Math.cos(a)*s.r,s.y+Math.sin(a*2)*1.4,Math.sin(a)*s.r-4);tmp.set(Math.cos(a+.05)*s.r,s.y+Math.sin(a*2+.1)*1.4,Math.sin(a+.05)*s.r-4);s.g.lookAt(G.localToWorld(tmp));s.g.rotateZ(t*.9)}
    toL-=dt;eu.forEach((e,i)=>{const w=tmp.copy(eh).add(toL>0?V(1.4+Math.cos(e.q+t*.6)*.65,.6+Math.sin(e.q*2+t*.5)*.6,-1+Math.sin(e.q+t*.6)*.65):e.o.clone().add(V(Math.sin(t*.35+e.q)*.8*(i?1:.3),Math.sin(t*.27+e.q*2)*.35,Math.cos(t*.31+e.q)*.8*(i?1:.3))));fwd.copy(w).sub(e.p);e.p.addScaledVector(fwd,Math.min(1,dt*(toL>0?.8:1.5)));if(fwd.lengthSq()>1e-6)e.pv.lerp(fwd.normalize(),Math.min(1,dt*2));e.g.position.copy(e.p);e.g.lookAt(G.localToWorld(fwd.copy(e.p).add(e.pv)));e.g.rotateZ(t*1.1+i)});
    if(hunt>=0){hunt+=dt;if(hunt>16)hunt=-1} const reach=hunt<0?0:sm(1,3.4,hunt)*sm(7.2,4.8,hunt), px=hunt<0?0:3.9-2.9*sm(3.6,7,hunt);prey.scale.setScalar(hunt<0?0:sm(0,.6,hunt)*sm(16,11,hunt)*1.1);prey.position.set(px,.1,0);prey.rotation.y=1.2+t*.1;
    if(G.visible){const a=ag.attributes.position.array,n=V();for(let i=0;i<a.length;i+=3){n.set(ab[i],ab[i+1],ab[i+2]);let r=1.45+.1*Math.sin(n.x*3+t*.7)+.08*Math.sin(n.z*4-t*.5);for(const p of pods)r+=Math.exp(9*(n.dot(p.d)-1))*(1.1+1.1*Math.sin(t*p.s+p.o))*(reach>.1&&p!==pods[0]?.75:1);
      if(reach){const u=n.angleTo(pods[0].d);r+=reach*2.7*Math.exp(-Math.pow(u*1.75,2))}a[i]=n.x*r;a[i+1]=n.y*Math.min(r,1.7)*.52;a[i+2]=n.z*r}ag.attributes.position.needsUpdate=true;ag.computeVertexNormals()}
    av.forEach((m,i)=>{m.position.y=.1*Math.sin(t*.6+i)});}}}

export function bact(){ reseed(5); const G=new THREE.Group(),O={},F=-5;
  const h=(x,z)=>F+wave(x*.9,z*.9)*1.1+Math.max(0,Math.hypot(x,z)-34)*.35;
  G.add(land(h,140,110,mat(0xffffff,{vc:true,rim:0xf3d9c4,rs:.35,shin:70}),(c,x,y,z)=>c.setHex(0x6f7f93).lerp(new THREE.Color(0xb7a9a5),clamp((y-F)/3+.4))));
  const eM=mat(0xe58a63,{rim:0xffe6cf,rs:.6,shin:20}),lM=mat(0xe9cf72,{rim:0xfff7d2,rs:.6,shin:20}),sM=mat(0xd9556f,{rim:0xffd7d3,rs:.6,shin:20}),hM=mat(0x4fa39a,{rim:0xd4fff2,rs:.6,shin:20});
  const cG=rod(.55,3.2),lG=rod(.6,6.2),sG=ball(.8,24,18);
  // 멀리 떠 있는 세균
  const far=[...Array(54)].map(()=>{const a=R(6.28),d=R(20,46);return{p:V(Math.cos(a)*d,R(-4,18),Math.sin(a)*d),r:V(R(6),R(6),R(6)),s:R(.6,1.1),w:R(.05,.25)}});
  const fi=[[cG,eM],[lG,lM],[sG,sM]].map(([g,m],k)=>many(g,m,18,G)); 
  // 유산균
  const lh=V(-13,.5,-9),lc=[];[[0,0,0,.12,3],[-2.5,2.5,-3,.2,3],[1.5,-2,1.5,-.12,2],[-1,4.6,-6,-.2,3]].forEach(([x,y,z,a,n])=>{let p=V(x-9,y,z);for(let i=0;i<n;i++){const b=a+Math.sin(i*2+x)*.22,d=V(Math.cos(b),Math.sin(i+y)*.12,Math.sin(b));lc.push({p:p.clone().addScaledVector(d,3),d});p.addScaledVector(d,6)}});
  const LM=many(lG,lM,lc.length,G); const milk=bits(G,260,mat(0xfffdf4,{rim:0xffffff,rs:.3}),.22); let curd=0;
  O.lact={at:()=>lh,r:4,d:12.5,yaw:.25,pitch:-.12,run(){curd=9;for(let i=0;i<250;i++){const c=V(R(-6,6),R(-3,3),R(-4,4)),k=lh.clone().add(V(Math.round(c.x/4)*4,Math.round(c.y/3)*3,Math.round(c.z/4)*4)).add(V(R(-.75,.75),R(-.45,.45),R(-.6,.6)));milk.add({p:lh.clone().add(c).add(V(0,5,0)),v:V(0,-2,0),drag:.5,life:R(8,10),s:R(.9,2.2),f:(b,dt)=>{if(b.t>1.6)b.p.lerp(k,Math.min(1,dt*1.1))}})}return 5}};
  // 대장균: 둘로 나뉘기
  const eh=V(8,0,-7),EM=many(cG,eM,128,G); let cells=[],st=-1; const reset=()=>{cells=[{p:V(),d:V(.9,.1,.42).normalize(),v:V()}]};reset();
  const tm=mat(0xf6d9c0,{tail:[.32,2.1,7],rs:.5}),tG=tailGeo(4.2,.035),tails=new THREE.Group();G.add(tails);[[-1.2,.3,.3],[-1,-.4,.1],[-.6,.1,-.45],[-1.4,0,0],[-.2,.45,-.1],[-.4,-.4,.3]].forEach(([z,x,y],i)=>{const m=mesh(tG,tm,V(x,y,z),tails);m.rotation.set(y*.7,-x*.7,0)});
  const hairs=new THREE.BufferGeometry(),hp=[];for(let i=0;i<260;i++){const a=R(6.28),z=R(-1.5,1.5),q=Math.sqrt(Math.max(0,.3-Math.pow(Math.max(0,Math.abs(z)-1.05),2))),x=Math.cos(a)*q,y=Math.sin(a)*q;hp.push(x,y,z,x*1.75,y*1.75,z*1.08)}hairs.setAttribute('position',new THREE.Float32BufferAttribute(hp,3));tails.add(new THREE.LineSegments(hairs,new THREE.LineBasicMaterial({color:0xffe3cc,transparent:true,opacity:.55})));
  O.coli={at:()=>eh,r:3.2,d:7,yaw:-.25,pitch:-.12,zoom:()=>1+.5*sm(1,16,cells.length)+1.1*sm(8,128,cells.length),run(){reset();st=0;return 12.6},leave(){reset();st=-1;O.coli.note=''},note:''};
  // 포도상구균
  const kh=V(9,-1.2,7),flake=mesh(warp(ball(5.4,64,32),v=>{v.y*=.2;v.multiplyScalar(1+.05*Math.sin(v.x*1.7)*Math.cos(v.z*1.9))}),mat(0xe0b39a,{rim:0xffe9da,rs:.4,shin:8}),V(9,-3,7),G);
  const sc=[];for(let i=0;i<9000&&sc.length<34;i++){const p=V(R(-2.6,2.6),R(-.75,2.4),R(-2.6,2.6));if(Math.hypot(p.x,p.y*1.1+.4,p.z)<2.9&&sc.every(q=>q.p.distanceTo(p)>1.28))sc.push({p,o:p.clone(),v:V()})}
  const SM=many(sG,sM,sc.length,G),foam=bits(G,240,mat(0xffffff,{op:.1,rs:1}),.45);let wash=-1;
  O.stap={at:()=>kh,r:3.4,d:9.5,yaw:-.5,pitch:-.25,run(){wash=0;return 5},leave(){wash=-1;sc.forEach(c=>{c.p.copy(c.o);c.v.set(0,0,0)})}};
  // 헬리코박터균
  const hh=V(-8,.4,7),HB=new THREE.Group(),hc=[];G.add(HB);for(let i=0;i<=24;i++){const z=2.4-i*.2,a=i*.42;hc.push(V(Math.cos(a)*.34,Math.sin(a)*.34,z))}
  const spin=new THREE.Group();HB.add(spin);mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hc),70,.42,14),hM,0,spin);mesh(ball(.42,14,10),hM,hc[0],spin);mesh(ball(.42,14,10),hM,hc[24],spin);const ht=mat(0xcff5ea,{tail:[.3,2,9],rs:.6}),hG=tailGeo(3.6,.045);for(let i=0;i<5;i++){const m=mesh(hG,ht,hc[24].clone().add(V(Math.cos(i*1.26)*.2,Math.sin(i*1.26)*.2,-.2)),spin);m.rotation.set(Math.sin(i*1.26)*.22,-Math.cos(i*1.26)*.22,0)}
  const muc=[];for(let i=0;i<34;i++){const x=hh.x+R(-6,6),z=hh.z+R(-6,6);if(Math.hypot(x-hh.x,z-hh.z)<2||(x-hh.x)*.64+(z-hh.z)*.77>.5)continue;muc.push(tube([V(x,h(x,z)-.3,z),V(x+R(-1,1),-2,z+R(-1,1)),V(x+R(-2,2),R(1,5),z+R(-2,2))],R(.05,.11),14,6))}mesh(mergeGeometries(muc),mat(0xb8d5c4,{op:.35,rs:.5}),0,G);let rush=0,sp=1;
  O.heli={at:()=>hh,r:3.4,d:8,yaw:.7,pitch:-.12,run(){rush=5;return 4}};
  const mo=motes(G,260,30,0xffeedd,.14,.5);
  return {G,O,h,bound:32,ceil:16,start:[V(0,3,19),0,-.12],sky:[0xe9dcd3,0x4a5a70],fog:[0x8f98a5,14,58],light:[0xfff0e6,0x4a5a72,1.5,0xfff2e2,2.2],tick(dt){const t=T.value;milk.tick(dt);foam.tick(dt);mo.rotation.y=t*.01;
    far.forEach((f,i)=>{const m=fi[i%3];m.put(i/3|0,tpos.copy(f.p).add(V(0,Math.sin(t*f.w*3+i)*.6,0)),f.s,V(f.r.x+t*f.w,f.r.y+t*f.w*.7,0))});fi.forEach(m=>m.instanceMatrix.needsUpdate=true);
    lc.forEach((c,i)=>{const p=lh.clone().add(c.p);p.y+=Math.sin(t*.5+i*.6)*.18;LM.put(i,p,1,null,p.clone().add(c.d))});LM.instanceMatrix.needsUpdate=true;
    if(st>=0&&cells.length<128){st+=dt;if(st>1.65){st=0;const nx=[];for(const c of cells){const d=c.d.clone().add(V(R(-.4,.4),R(-.4,.4),R(-.4,.4)).multiplyScalar(cells.length>1?1:.3)).normalize();nx.push({p:c.p.clone().addScaledVector(c.d,.02),d:c.d.clone(),e:d,v:c.d.clone().multiplyScalar(2.1)},{p:c.p.clone().addScaledVector(c.d,-.02),d:c.d.clone(),v:c.d.clone().multiplyScalar(-2.1)})}cells=nx;const k=Math.log2(cells.length),mi=k*20;O.coli.note=`${mi>=60?Math.floor(mi/60)+'시간 ':''}${mi%60?mi%60+'분 ':''}뒤 ${cells.length}마리`}}
    if(cells.length>1){const n=cells.length;for(let i=0;i<n;i++){const a=cells[i];for(let j=i+1;j<n;j++){const b=cells[j],x=a.p.x-b.p.x,y=a.p.y-b.p.y,z=a.p.z-b.p.z,q=x*x+y*y+z*z;if(q<4.4){const l=Math.sqrt(q)+.01,f=(2.1-l)*dt*2.2/l;if(f>0){a.v.x+=x*f*2;a.v.y+=y*f*2;a.v.z+=z*f*2;b.v.x-=x*f*2;b.v.y-=y*f*2;b.v.z-=z*f*2}}}a.v.addScaledVector(a.p,-dt*.12);a.v.multiplyScalar(Math.exp(-dt*1.6));a.p.addScaledVector(a.v,dt);if(a.e&&st>.6)a.d.lerp(a.e,dt*1.2).normalize();const lo=h(eh.x+a.p.x,eh.z+a.p.z)-eh.y+.7;if(a.p.y<lo)a.p.y=lo}}
    for(let i=0;i<128;i++){const c=cells[i];if(c){const p=c.p.clone().add(eh);if(cells.length<2)p.y+=Math.sin(t*.8)*.15;EM.put(i,p,1,null,p.clone().add(c.d));if(!i){tails.position.copy(p);tails.lookAt(p.clone().add(c.d));tails.visible=cells.length<2}}else EM.put(i,eh,0)}EM.instanceMatrix.needsUpdate=true;
    if(wash>=0){wash+=dt;if(wash<3.2)for(let i=0;i<3;i++)foam.add({p:kh.clone().add(V(R(-3.4,3.4),R(-1,2.8),R(-3.4,3.4))),v:V(R(-.4,.4),R(.2,1.1),R(-.4,.4)),life:R(1.4,2.8),s:R(.5,1.9)});sc.forEach((c,i)=>{if(i>2&&wash>1.1+i*.06){c.v.addScaledVector(c.o.clone().add(V(3,1.2,.5)).normalize(),dt*5);c.p.addScaledVector(c.v,dt)}})}
    sc.forEach((c,i)=>SM.put(i,kh.clone().add(c.p),c.p.length()>40?0:1+.015*Math.sin(t*2+i)));SM.instanceMatrix.needsUpdate=true;
    rush-=dt;sp+=((rush>0?5:1)-sp)*Math.min(1,dt*2);spin.rotation.z+=dt*sp*1.6;HB.position.copy(hh).add(V(0,0,0));HB.rotation.set(0,1.9+Math.sin(t*.3)*.1,0);HB.translateZ(rush>0?Math.sin(clamp((5-rush)/5)*PI)*3:0)}}}
const tpos=V();
