import * as THREE from 'three';
export function createPlayer(scene){
 const group=new THREE.Group();const skin=new THREE.MeshStandardMaterial({color:'#d4a47f',roughness:.8}),shirt=new THREE.MeshStandardMaterial({color:'#b65d3e',roughness:.85}),pants=new THREE.MeshStandardMaterial({color:'#303c42',roughness:.9}),shoe=new THREE.MeshStandardMaterial({color:'#e4ddc9',roughness:.8});
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.72,5,10),shirt);torso.position.y=1.28;torso.castShadow=true;group.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.28,18,14),skin);head.position.y=2.05;head.castShadow=true;group.add(head);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),new THREE.MeshStandardMaterial({color:'#3b3028'}));hair.scale.set(1,.55,1);hair.position.set(0,2.2,0);group.add(hair);
 const legs=[];for(const x of [-.2,.2]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.55,4,8),pants);leg.position.set(x,.48,0);leg.castShadow=true;group.add(leg);legs.push(leg);const foot=new THREE.Mesh(new THREE.BoxGeometry(.27,.14,.42),shoe);foot.position.set(x,.12,.08);group.add(foot)}
 const arms=[];for(const x of [-.53,.53]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.58,4,8),shirt);arm.position.set(x,1.35,0);arm.rotation.z=x*.7;group.add(arm);arms.push(arm)}
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(.58,24),new THREE.MeshBasicMaterial({color:'#1d2822',transparent:true,opacity:.22}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.015;group.add(shadow);
 scene.add(group);return {group,legs,arms,velocity:new THREE.Vector3(),grounded:true};
}