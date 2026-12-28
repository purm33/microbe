import * as THREE from 'three';
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE,mergeGeometries,mergeVertices};
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), T={value:0}, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7; export const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)}, reseed=s=>{seed=s};
/* 가장자리가 빛나는 세포 재질. op<1이면 반투명, wob=[크기,촘촘함,빠르기], tail=꼬리 물결 */
export function mat(color,{rim=0xffffff,rs=.45,rp=2.4,op=1,wob,tail,side,vc=false,flat=false,shin=30,glow=0}={}){
  const m=new THREE.MeshPhongMaterial({color,shininess:shin,specular:0x333333,transparent:op<1,depthWrite:op>=1,side:side??THREE.FrontSide,vertexColors:vc,flatShading:flat,emissive:color,emissiveIntensity:glow});
  const u=m.userData.u={uT:T,uRim:{value:new THREE.Color(rim)},uR:{value:new THREE.Vector3(rs,rp,op)},uW:{value:new THREE.Vector3(...(wob||tail||[0,0,0]))}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRim,uR;').replace('#include <opaque_fragment>','float fr=pow(clamp(1.-abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),uR.y);outgoingLight+=uRim*fr*uR.x;if(uR.z<1.)diffuseColor.a=mix(uR.z,min(1.,uR.z+.7),fr);\n#include <opaque_fragment>');
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;uniform vec3 uW;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+(tail?'float k=clamp(-position.z*.5,0.,1.);transformed.x+=uW.x*k*sin(position.z*uW.y+uT*uW.z);transformed.y+=uW.x*k*cos(position.z*uW.y+uT*uW.z);':wob?'transformed+=objectNormal*uW.x*(sin(position.x*uW.y+uT*uW.z)+sin(position.z*uW.y*1.3-uT*uW.z*.8));':''))};
  m.customProgramCacheKey=()=>tail?'t':wob?'w':'n'; return m}
export const mesh=(g,m,p,parent)=>{const o=new THREE.Mesh(g,m);if(p)o.position.copy(p);if(parent)parent.add(o);return o};
export const ball=(r=1,a=20,b=14)=>new THREE.SphereGeometry(r,a,b);
export const tube=(pts,r,seg=24,rad=7)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg,r,rad);
export const rod=(r,l)=>{const g=new THREE.CapsuleGeometry(r,l-2*r,6,14);g.rotateX(Math.PI/2);return g};
export const tailGeo=(len,r)=>{const g=new THREE.CylinderGeometry(r,r*.5,len,5,30);g.rotateX(Math.PI/2);g.translate(0,0,-len/2);return g};
export function warp(g,f){const p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
export const smooth=g=>{g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-4);g.computeVertexNormals();return g};
const D=new THREE.Object3D();
export function many(g,m,n,parent,f){const im=new THREE.InstancedMesh(g,m,n);im.frustumCulled=false;parent.add(im);im.put=(i,p,s=1,rot,look)=>{D.position.copy(p);D.rotation.set(0,0,0);if(rot)D.rotation.set(rot.x,rot.y,rot.z);if(look)D.lookAt(look);s.isVector3?D.scale.copy(s):D.scale.setScalar(s);D.updateMatrix();im.setMatrixAt(i,D.matrix)};for(let i=0;i<n;i++)f&&f(im,i);im.instanceMatrix.needsUpdate=true;return im}
/* 알갱이(포자·먹이·거품) */
export function bits(parent,n,m,r=.1){const L=[],im=many(ball(r,8,6),m,n,parent,(q,i)=>q.put(i,V(),0));let last=0;
  return {im,add(o){if(L.length<n)L.push({v:V(),s:1,g:0,drag:0,t:0,life:4,...o})},clear(){L.length=0},n:()=>L.length,tick(dt){for(let i=L.length;i--;){const b=L[i];b.t+=dt;if(b.t>b.life){L.splice(i,1);continue}b.v.y+=b.g*dt;b.v.multiplyScalar(Math.exp(-b.drag*dt));b.p.addScaledVector(b.v,dt);b.f&&b.f(b,dt)}
    if(!L.length&&!last)return;for(let i=0;i<Math.max(L.length,last);i++){const b=L[i];b?im.put(i,b.p,b.s*sm(0,.25,b.t)*sm(b.life,b.life-.6,b.t)):im.put(i,V(),0)}last=L.length;im.instanceMatrix.needsUpdate=true}}}
export function motes(parent,n,box,color,size,op=.6){const g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=R(-box,box);a[i*3+1]=R(-box*.3,box*.6);a[i*3+2]=R(-box,box)}g.setAttribute('position',new THREE.BufferAttribute(a,3));
  const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,32,32);
  const p=new THREE.Points(g,new THREE.PointsMaterial({color,size,map:new THREE.CanvasTexture(c),transparent:true,opacity:op,depthWrite:false}));parent.add(p);return p}
