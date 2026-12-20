import * as T from './vendor/three.module.js';

// Smooth, articulated geometry following the school's original mascot silhouettes.
const materials=new Map();
function material(color,roughness=.68){const key=color+roughness;if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness}));return materials.get(key)}
export function createMascot(kind,crestTexture){
 const root=new T.Group();root.name=kind==='nari'?'나리':'산이';const girl=kind==='nari',skin='#f5c7a5',hair=girl?'#984831':'#64402d',shirt=girl?'#eea0b6':'#b6cf7d';
 function put(geo,color,x,y,z,parent=root){const m=new T.Mesh(geo,typeof color==='string'?material(color):color);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
 function oval(x,y,z,rx,ry,rz,color,parent=root){const m=put(new T.SphereGeometry(1,32,24),color,x,y,z,parent);m.scale.set(rx,ry,rz);return m}
 function stroke(points,color,r=.012,parent=root){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));return put(new T.TubeGeometry(curve,24,r,8,false),color,0,0,0,parent)}
 function capsule(x,y,z,r,length,color,parent=root){return put(new T.CapsuleGeometry(r,length,8,24),color,x,y,z,parent)}
 function softShape(shape,depth,color,x,y,z){const geo=new T.ExtrudeGeometry(shape,{steps:1,depth,bevelEnabled:true,bevelSegments:6,bevelSize:.06,bevelThickness:.065,curveSegments:32});geo.translate(0,0,-depth/2);return put(geo,color,x,y,z)}
 const legs=[],arms=[];
 for(const x of [-.215,.215]){const leg=new T.Group();leg.position.set(x,.91,0);root.add(leg);capsule(0,-.34,0,.168,.43,'#477fae',leg);oval(0,-.74,.09,.205,.11,.32,'#f4e9d6',leg);oval(0,-.685,.08,.2,.13,.30,'#373951',leg);stroke([[-.12,-.6,.20],[0,-.58,.23],[.12,-.6,.20]],'#7a8198',.012,leg);legs.push(leg)}
 // Lathed tunic: softly rounded hem, shoulders and waist, elliptical cross-section.
 const profile=[new T.Vector2(0,0),new T.Vector2(.32,0),new T.Vector2(girl?.45:.39,.035),new T.Vector2(girl?.46:.40,.10),new T.Vector2(.36,.69),new T.Vector2(.29,.79),new T.Vector2(.17,.81),new T.Vector2(0,.81)];
 const torso=put(new T.LatheGeometry(profile,48),shirt,0,.90,0);torso.scale.z=.70;
 capsule(0,1.76,0,.135,.13,skin);
 for(const x of [-.43,.43]){const arm=new T.Group();arm.position.set(x,1.61,0);arm.rotation.z=x<0?-.18:.18;root.add(arm);capsule(0,-.25,0,.145,.31,girl?'#f6dc92':shirt,arm);oval(0,-.58,.015,.143,.163,.13,skin,arm);oval(x<0?.105:-.105,-.57,.085,.065,.085,.065,skin,arm);arms.push(arm)}
 // Rear head/hair volume and soft peach face. Face points toward +Z.
 oval(0,2.28,-.08,.565,.60,.47,hair);
 oval(0,2.22,.115,.535,.535,.455,skin);
 for(const x of [-.53,.53]){oval(x,2.19,.09,.14,.18,.115,skin);oval(x,2.19,.187,.075,.115,.025,'#e8aa8a')}
 for(const x of [-.205,.205]){
  oval(x,2.30,.528,.122,.151,.045,'#fff9ef');
  oval(x+.015,2.295,.569,.079,.112,.033,material('#613b26',.24));
  oval(x+.02,2.295,.595,.048,.081,.016,material('#251d19',.20));
  oval(x-.007,2.343,.61,.026,.032,.010,'#ffffff');
  oval(x+.044,2.263,.612,.011,.015,.007,'#fff4dc');
  stroke([[x-.105,2.43,.529],[x,2.465,.55],[x+.09,2.435,.529]],hair,.017);
  oval(x*1.54,2.09,.473,.075,.035,.008,new T.MeshBasicMaterial({color:'#eda29a',transparent:true,opacity:.65}));
 }
 oval(0,2.16,.574,.054,.052,.056,'#efb593');
 stroke([[-.118,2.055,.539],[-.055,2.018,.565],[.02,2.015,.567],[.105,2.052,.541]],'#894b37',.014);
 // Sculpted overlapping fringe locks instead of rectangular hair tiles.
 for(let i=0;i<5;i++){const x=(i-2)*.18;const lock=oval(x,2.62+(Math.abs(i-2)*-.025),.40,.13,.215+(i%2)*.025,.13,hair);lock.rotation.z=(i-2)*.17;}
 if(girl){
  for(const side of [-1,1]){for(let j=0;j<5;j++){const x=side*(.48+.035*Math.sin(j*1.9)),y=1.99-j*.14;const braid=oval(x,y,-.015,.115,.135,.125,hair);braid.rotation.z=side*(j%2?.48:-.35)}const tie=put(new T.TorusGeometry(.099,.034,10,24),'#f4c34f',side*.5,1.40,0);tie.rotation.x=Math.PI/2;oval(side*.51,1.27,0,.08,.15,.09,hair);}
  // Pointed curved petals radiate behind the head, with a raised central vein.
  for(let j=0;j<7;j++){const a=(j-3)*.80,px=Math.sin(a)*.50,py=2.32+Math.cos(a)*.48;const sh=new T.Shape();sh.moveTo(0,0);sh.bezierCurveTo(-.24,.17,-.18,.43,0,.69);sh.bezierCurveTo(.18,.43,.24,.17,0,0);const petal=softShape(sh,.105,j%2?'#f6ce54':'#f7d967',px,py,-.29);petal.rotation.z=-a;const vein=stroke([[0,.10,.075],[0,.32,.085],[0,.55,.075]],'#dfae40',.011,petal);}
 }else{
  // Mountain hood surrounds the entire face; it is not a small cone hat.
  const hood=new T.Shape();hood.moveTo(-.90,1.79);hood.quadraticCurveTo(-1.02,1.83,-.85,2.16);hood.lineTo(-.19,3.25);hood.quadraticCurveTo(0,3.50,.19,3.25);hood.lineTo(.85,2.16);hood.quadraticCurveTo(1.02,1.83,.90,1.79);hood.quadraticCurveTo(0,1.58,-.90,1.79);softShape(hood,.64,'#3d956c',0,0,-.23);
  const snow=new T.Shape();snow.moveTo(-.34,3.03);snow.quadraticCurveTo(-.13,3.43,0,3.40);snow.quadraticCurveTo(.13,3.43,.34,3.03);snow.quadraticCurveTo(.29,2.92,.20,3.03);snow.lineTo(.10,3.12);snow.quadraticCurveTo(.02,2.93,-.04,3.03);snow.lineTo(-.13,3.12);snow.quadraticCurveTo(-.27,2.90,-.34,3.03);softShape(snow,.025,'#fffbed',0,0,.17);
  softShape(snow,.025,'#fffbed',0,0,-.60);
 }
 if(crestTexture){const badge=put(new T.CircleGeometry(.235,48),new T.MeshBasicMaterial({map:crestTexture,side:T.FrontSide}),0,1.32,.335);badge.name='모덕초등학교 교표';}
 root.userData={arms,legs,mascotVersion:3};return root;
}
