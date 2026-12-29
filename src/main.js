import * as THREE from 'three';
import {buildWorld} from './world.js';
import {createPlayer} from './player.js';
const canvas=document.querySelector('#scene');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
const scene=new THREE.Scene();scene.background=new THREE.Color('#b8cbd0');scene.fog=new THREE.Fog('#b8cbd0',210,560);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,700);
scene.add(new THREE.HemisphereLight('#e4efff','#59634b',2.25));
const sun=new THREE.DirectionalLight('#fff0d6',3.0);sun.position.set(-120,190,90);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-150;sun.shadow.camera.right=150;sun.shadow.camera.top=150;sun.shadow.camera.bottom=-150;sun.shadow.bias=-0.00015;scene.add(sun);
const {spawn}=buildWorld(scene);const player=createPlayer(scene);player.group.position.copy(spawn);
let yaw=0,pitch=.27,moveX=0,moveY=0,sprinting=false,jumpQueued=false,dragging=false,lastX=0,lastY=0,walkTime=0;
const stickArea=document.querySelector('#stickArea'),knob=document.querySelector('#stickKnob');
function stick(e){const r=stickArea.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const len=Math.hypot(dx,dy),max=39;if(len>max){dx*=max/len;dy*=max/len}knob.style.transform=`translate(${dx}px,${dy}px)`;moveX=dx/max;moveY=dy/max}
stickArea.addEventListener('pointerdown',e=>{stickArea.setPointerCapture(e.pointerId);stick(e)});stickArea.addEventListener('pointermove',e=>{if(e.buttons)stick(e)});for(const ev of ['pointerup','pointercancel'])stickArea.addEventListener(ev,()=>{moveX=moveY=0;knob.style.transform='translate(0,0)'});
document.querySelector('#sprint').addEventListener('pointerdown',()=>sprinting=true);for(const ev of ['pointerup','pointercancel','pointerleave'])document.querySelector('#sprint').addEventListener(ev,()=>sprinting=false);
document.querySelector('#jump').addEventListener('pointerdown',()=>jumpQueued=true);
canvas.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.42){dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)}});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;yaw-=dx*.006;pitch=THREE.MathUtils.clamp(pitch+dy*.003,-.05,.72)});
for(const ev of ['pointerup','pointercancel'])canvas.addEventListener(ev,()=>dragging=false);
addEventListener('keydown',e=>{if(e.key==='Shift')sprinting=true;if(e.key===' '){jumpQueued=true}if(e.key==='ArrowLeft'||e.key==='a')moveX=-1;if(e.key==='ArrowRight'||e.key==='d')moveX=1;if(e.key==='ArrowUp'||e.key==='w')moveY=-1;if(e.key==='ArrowDown'||e.key==='s')moveY=1});
addEventListener('keyup',e=>{if(e.key==='Shift')sprinting=false;if(['ArrowLeft','ArrowRight','a','d'].includes(e.key))moveX=0;if(['ArrowUp','ArrowDown','w','s'].includes(e.key))moveY=0});
const clock=new THREE.Clock();
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.04);
 const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const dir=forward.multiplyScalar(-moveY).add(right.multiplyScalar(moveX));if(dir.lengthSq()>1)dir.normalize();
 const speed=sprinting?13:7.2;player.group.position.addScaledVector(dir,speed*dt);player.group.position.x=THREE.MathUtils.clamp(player.group.position.x,-210,210);player.group.position.z=THREE.MathUtils.clamp(player.group.position.z,-210,210);
 if(dir.lengthSq()>.01){player.group.rotation.y=Math.atan2(dir.x,dir.z);walkTime+=dt*(sprinting?13:8);player.legs[0].rotation.x=Math.sin(walkTime)*.65;player.legs[1].rotation.x=-Math.sin(walkTime)*.65;player.arms[0].rotation.x=-Math.sin(walkTime)*.4;player.arms[1].rotation.x=Math.sin(walkTime)*.4}else{player.legs.forEach(l=>l.rotation.x=THREE.MathUtils.damp(l.rotation.x,0,8,dt));player.arms.forEach(a=>a.rotation.x=THREE.MathUtils.damp(a.rotation.x,0,8,dt))}
 if(jumpQueued&&player.grounded){player.velocity.y=8.5;player.grounded=false}jumpQueued=false;player.velocity.y-=22*dt;player.group.position.y+=player.velocity.y*dt;if(player.group.position.y<=0){player.group.position.y=0;player.velocity.y=0;player.grounded=true}
 const target=player.group.position.clone().add(new THREE.Vector3(0,1.55,0));const distance=8.5;const offset=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch)*distance,Math.sin(pitch)*distance+2.2,Math.cos(yaw)*Math.cos(pitch)*distance);camera.position.lerp(target.clone().add(offset),1-Math.pow(.001,dt));camera.lookAt(target);
 renderer.render(scene,camera);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
frame();setTimeout(()=>document.querySelector('#loading').classList.add('hide'),900);
