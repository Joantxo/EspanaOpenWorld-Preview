import * as THREE from 'three';

export function buildWorld(scene) {
  let seed=81427;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const mat=(c,r=.85,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const add=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o};
  const grass=mat('#66785a'), hill=mat('#526b50'), asphalt=mat('#343b3c'), stone=mat('#aaa99a'), water=mat('#477f89',.2,.22), steel=mat('#aeb6b4',.32,.65), glass=mat('#547b80',.22,.25);
  // Raised green valley around the central urban basin.
  const geo=new THREE.PlaneGeometry(620,620,100,100),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getY(i),edge=Math.max(Math.abs(x),Math.abs(z));const wave=Math.sin(x*.025+z*.012)*2.1+Math.cos(z*.031-x*.018)*2.8+Math.sin((x+z)*.055);const rise=Math.max(0,(edge-115)/190);p.setZ(i,-.25+rise*rise*(13+wave)+wave*.16)}
  geo.computeVertexNormals();const land=new THREE.Mesh(geo,hill);land.rotation.x=-Math.PI/2;land.position.y=-.28;land.receiveShadow=true;scene.add(land);
  // Curving Nervión river, with stone embankments.
  const s=new THREE.Shape();s.moveTo(-26,-310);s.bezierCurveTo(-15,-190,18,-125,8,-40);s.bezierCurveTo(-2,55,-25,135,-7,310);s.lineTo(31,310);s.bezierCurveTo(10,135,35,55,42,-40);s.bezierCurveTo(52,-125,19,-190,16,-310);s.closePath();
  const rg=new THREE.ShapeGeometry(s,64);const rw=new THREE.Mesh(rg,water);rw.rotation.x=-Math.PI/2;rw.position.y=.02;scene.add(rw);
  for(const side of [-1,1]){add(new THREE.PlaneGeometry(8,620),stone,side*43,.04,0).rotation.x=-Math.PI/2;add(new THREE.PlaneGeometry(12,620),asphalt,side*57,.03,0).rotation.x=-Math.PI/2;add(new THREE.BoxGeometry(1,.9,620),stone,side*35,.15,0)}
  // Crossings over the river.
  for(const z of [-205,-105,8,118,225]){add(new THREE.BoxGeometry(94,.8,8),stone,4,.7,z);for(const side of [-1,1]){add(new THREE.BoxGeometry(94,.22,.25),steel,4,2.1,z+side*3.6);for(let x=-39;x<49;x+=5)add(new THREE.BoxGeometry(.2,1.2,.2),steel,x,1.5,z+side*3.6)}}
  // Reusable detailed apartment facade texture.
  function facade(base,n){const c=document.createElement('canvas');c.width=256;c.height=512;const q=c.getContext('2d');q.fillStyle=base;q.fillRect(0,0,256,512);for(let y=10;y<512;y+=54){q.fillStyle='rgba(55,48,42,.22)';q.fillRect(0,y,256,3);for(let x=14;x<256;x+=42){q.fillStyle='#594f49';q.fillRect(x,y+9,23,31);q.fillStyle=((x*7+y*13+n)%5)?'#78969a':'#34474b';q.fillRect(x+3,y+12,17,24);q.fillStyle='#d5c7b1';q.fillRect(x+10,y+9,2,31)}}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:.92})}
  const fac=['#cbbba5','#d1c7b5','#b9b9aa','#c9ad98','#b7c5bd','#d8cbb7'].map((c,i)=>facade(c,i*19)),roofs=['#6a6259','#7d6252','#77766d'].map(c=>mat(c));
  // Dense Bilbao-style riverside blocks: varied heights, shopfronts and balconies.
  for(const side of [-1,1])for(let row=0;row<11;row++)for(let col=0;col<4;col++){
    const z=-275+row*53+(rnd()-.5)*7,x=side*(78+col*20+(rnd()-.5)*5),w=14+rnd()*5,d=23+rnd()*10,h=17+rnd()*37;
    add(new THREE.BoxGeometry(w,h,d),fac[Math.floor(rnd()*fac.length)],x,h/2,z);
    add(new THREE.BoxGeometry(w+1,.7,d+1),roofs[Math.floor(rnd()*3)],x,h+.25,z);
    add(new THREE.BoxGeometry(w*.72,3,.18),glass,x,1.8,z-d/2-.12);
    for(let y=5;y<h-2;y+=4.2)for(let bx=-w/2+2;bx<w/2-1;bx+=5){add(new THREE.BoxGeometry(3.2,.16,1),stone,x+bx,y,z-d/2-1);add(new THREE.BoxGeometry(3.2,.65,.1),steel,x+bx,y+.36,z-d/2-1.48)}
    if(rnd()>.35)add(new THREE.BoxGeometry(3,2.4,3),stone,x+(rnd()-.5)*5,h+1.4,z);
  }
  // Old-town low-rise buildings around the starting plaza.
  for(let i=0;i<32;i++){const x=(rnd()-.5)*160,z=70+rnd()*175;if(Math.abs(x)<53)continue;const w=9+rnd()*7,h=9+rnd()*10,d=12+rnd()*9;add(new THREE.BoxGeometry(w,h,d),fac[i%fac.length],x,h/2,z);add(new THREE.BoxGeometry(w+1,.8,d+1),roofs[i%3],x,h+.3,z)}
  // Trees along the river and on the green hills.
  const bark=mat('#5a4938'),leaves=['#49684a','#5b7950','#6c8557'].map(c=>mat(c));
  function tree(x,z,k=1){add(new THREE.CylinderGeometry(.22*k,.38*k,3.8*k,9),bark,x,1.9*k,z);for(let j=0;j<3;j++){const c=add(new THREE.IcosahedronGeometry((2.1-j*.22)*k,2),leaves[(j+Math.floor(rnd()*3))%3],x+(rnd()-.5)*.4,4.1*k+j*.7*k,z+(rnd()-.5)*.4);c.scale.set(1,1.2,.95)}}
  for(const side of [-1,1])for(let z=-290;z<300;z+=11)tree(side*(48+rnd()*3),z,.75+rnd()*.45);
  for(let i=0;i<100;i++){const x=(rnd()-.5)*470,z=(rnd()-.5)*500;if(Math.abs(x)<125&&Math.abs(z)<260)continue;tree(x,z,.65+rnd()*.8)}
  // Guggenheim-inspired curved titanium volume.
  const verts=[],idx=[],rings=48,seg=80;
  for(let i=0;i<=rings;i++){const t=i/rings,y=1+t*17,rx=9+Math.sin(t*Math.PI)*15+Math.sin(t*7)*1.8,rz=7+Math.sin(t*Math.PI)*9;for(let j=0;j<=seg;j++){const a=j/seg*Math.PI*2,r=1+.035*Math.sin(a*7+t*16);verts.push(Math.cos(a)*rx*r,y,Math.sin(a)*rz*r)}}
  for(let i=0;i<rings;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));mg.setIndex(idx);mg.computeVertexNormals();
  const museum=new THREE.Group(),shell=new THREE.Mesh(mg,mat('#aeb9b8',.3,.78));shell.material.side=THREE.DoubleSide;shell.castShadow=true;museum.add(shell);const base=new THREE.Mesh(new THREE.BoxGeometry(36,2,23),mat('#b5aa98'));base.position.y=1;museum.add(base);museum.position.set(6,0,-135);scene.add(museum);
  // La Salve-inspired red arch beside the museum.
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-3,1,-1),new THREE.Vector3(-1,15,-1),new THREE.Vector3(5,23,-1),new THREE.Vector3(13,17,-1),new THREE.Vector3(16,1,-1)]);
  add(new THREE.TubeGeometry(curve,48,.85,12,false),mat('#a44f3d'),-24,0,-125);
  for(let i=0;i<12;i++)add(new THREE.CylinderGeometry(.035,.035,12,6),steel,-26+i*1.35,7,-126);
  add(new THREE.PlaneGeometry(48,38),stone,-18,.06,95).rotation.x=-Math.PI/2;
  return {spawn:new THREE.Vector3(-18,0,112)};
}