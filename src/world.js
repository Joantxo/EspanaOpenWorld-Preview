import * as THREE from 'three';
export function buildWorld(scene){
  const mat=(color,roughness=.9)=>new THREE.MeshStandardMaterial({color,roughness});
  const grass=mat('#71865a'), hill=mat('#667d50'), road=mat('#555b57'), sidewalk=mat('#aaa99a'), wall=mat('#d4c7aa'), roof=mat('#8d6652'), glass=new THREE.MeshStandardMaterial({color:'#8ca9a5',roughness:.25,metalness:.15}), water=new THREE.MeshStandardMaterial({color:'#477e87',roughness:.22,metalness:.12});
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(520,520,80,80),grass);ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
  // Sculpted green hills frame the Nervión valley.
  for(let i=0;i<34;i++){const x=(Math.random()-.5)*430,z=(Math.random()-.5)*430;if(Math.abs(x)<65&&Math.abs(z)<95)continue;const r=18+Math.random()*34;const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),hill);m.scale.set(r*.95,5+Math.random()*13,r*1.1);m.position.set(x,-2+Math.random()*2,z);m.receiveShadow=true;scene.add(m)}
  const river=new THREE.Mesh(new THREE.PlaneGeometry(48,420),water);river.rotation.x=-Math.PI/2;river.position.set(0,.05,0);scene.add(river);
  // Broad riverside roads and walkways.
  for(const x of [-38,38]){const r=new THREE.Mesh(new THREE.PlaneGeometry(13,420),road);r.rotation.x=-Math.PI/2;r.position.set(x,.03,0);scene.add(r);const p=new THREE.Mesh(new THREE.PlaneGeometry(4,420),sidewalk);p.rotation.x=-Math.PI/2;p.position.set(x+(x<0?8.5:-8.5),.045,0);scene.add(p)}
  // Cross streets and bridges.
  for(let z=-165;z<=165;z+=55){const m=new THREE.Mesh(new THREE.BoxGeometry(115,.18,8),road);m.position.set(0,.08,z);scene.add(m);const bridge=new THREE.Mesh(new THREE.BoxGeometry(54,.7,3),sidewalk);bridge.position.set(0,.4,z);scene.add(bridge);for(let x=-25;x<=25;x+=5){const post=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,2,8),mat('#d6d3c4'));post.position.set(x,1.35,z);scene.add(post)}}
  // Compact Basque city blocks, with varied facades and pitched roofs.
  const palettes=['#d8c6a7','#c8b7a5','#b9c6bb','#d6d0c0','#b9a58f','#d9bda7'];
  for(let side of [-1,1])for(let row=0;row<7;row++)for(let col=0;col<4;col++){
    const x=side*(55+col*20+(Math.random()*3)),z=-170+row*52+(Math.random()*8);const w=13+Math.random()*4,d=18+Math.random()*7,h=12+Math.random()*24;
    const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(palettes[Math.floor(Math.random()*palettes.length)]));b.position.set(x,h/2,z);b.castShadow=true;b.receiveShadow=true;scene.add(b);
    const roofMesh=new THREE.Mesh(new THREE.ConeGeometry(w*.78,4,4),roof);roofMesh.rotation.y=Math.PI/4;roofMesh.position.set(x,h+1.5,z);roofMesh.castShadow=true;scene.add(roofMesh);
    for(let fy=3;fy<h-2;fy+=4)for(let fx=-w/2+2;fx<w/2-1;fx+=4){const win=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.7,.12),glass);win.position.set(x+fx,fy,z-d/2-.08);scene.add(win);const win2=win.clone();win2.position.z=z+d/2+.08;scene.add(win2)}
  }
  // Tree-lined promenades.
  const trunk=mat('#65503a'),leaf=mat('#55734d');
  for(let side of [-1,1])for(let z=-190;z<200;z+=15){const x=side*30;const t=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,4,7),trunk);t.position.set(x,2,z);t.castShadow=true;scene.add(t);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(3.2,1),leaf);c.position.set(x,5,z);c.scale.y=1.15;c.castShadow=true;scene.add(c)}
  // Landmark-inspired riverside museum silhouette and an arched bridge.
  const landmark=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(25,5,16),mat('#b4b1a3'));base.position.y=2.5;landmark.add(base);for(let i=0;i<3;i++){const wing=new THREE.Mesh(new THREE.BoxGeometry(8,10+i*2,8),mat(i===1?'#a6aaa2':'#c6c1b2'));wing.position.set(-7+i*7,8+i*1.2,0);landmark.add(wing)}landmark.position.set(0,0,-125);scene.add(landmark);
  // Spawn plaza and a simple sign.
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(17,48),sidewalk);plaza.rotation.x=-Math.PI/2;plaza.position.set(0,.12,80);scene.add(plaza);
  return {spawn:new THREE.Vector3(-18,0,100)};
}