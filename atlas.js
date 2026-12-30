import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s),canvas=$('#world'),r=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.4,550)
const white=0xfff9eb,red=0xd32326,dark=0x203944,parts=[]
function add(g,c,x,y,z,a=0){
 g.rotateY(a);g.translate(x,y,z)
 if(g.index)g=g.toNonIndexed()
 const colors=new Float32Array(g.attributes.position.count*3),color=new T.Color(c)
 for(let i=0;i<colors.length;i+=3)color.toArray(colors,i)
 g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)
}
function cyl(y,h,b,t,c,x=0,z=0,n=64){add(new T.CylinderGeometry(t,b,h,n),c,x,y+h/2,z)}
function box(x,y,z,w,h,d,c,a=0){add(new T.BoxGeometry(w,h,d),c,x,y,z,a)}
const radius=y=>4.85-.058*y
for(const [y,e,c] of [[0,12.6,white],[12.6,22.8,red],[22.8,32.1,white]])cyl(y,e-y,radius(y),radius(e),c)
cyl(0,.6,5.05,4.99,0xe7e1d3)
for(let i=0;i<8;i++){
 let y=1.55+i*4.12,a=i*1.63,big=i===0,w=big?1.55:.84,h=big?2.9:1.36
 function panel(d,u,v,c,dy=0){box(Math.sin(a)*(radius(y)+d),y+dy,Math.cos(a)*(radius(y)+d),u,v,.22,c,a)}
 panel(0,w+.32,h+.32,y>13&&y<22?0xa51f24:white);panel(.08,w,h,dark)
 panel(.18,w+.35,.14,white,-h/2)
 if(!big){panel(.1,.05,h,white);panel(.1,w,.06,white)}
}
for(const args of [[32.1,.76,3,3.65],[32.86,.26,3.78,3.78],[33.12,1.68,2.39,2.39],[34.8,.18,2.6,2.6],[34.98,2.94,2.31,2.31,0x397084],[37.92,.22,2.59,2.59],[38.14,.18,2.45,2.38]]){args[4]??=white;cyl(...args)}
for(let i=0;i<24;i++){
 const a=i*Math.PI/12
 cyl(33.1,1.15,.045,.045,dark,3.6*Math.sin(a),3.6*Math.cos(a),6)
 if(i%2===0)box(2.32*Math.sin(a),36.45,2.32*Math.cos(a),.095,3,.12,white,a)
}
for(let y of [33.48,33.84,34.23,36.44])add(new T.TorusGeometry(y>35?2.33:3.6,.04,5,64).rotateX(Math.PI/2),dark,0,y,0)
add(new T.SphereGeometry(2.39,40,12,0,Math.PI*2,0,Math.PI/2).scale(1,.65,1),white,0,38.32,0)
cyl(39.8,.44,.55,.39,dark);cyl(40.24,.76,.07,.055,dark)
let seed=34;const random=()=>((seed=seed*16807%2147483647)/2147483647)
const stops=[
 [0,35,'灯台（とうだい）','Lighthouse','ここは イギリスの ドーセット。1906年から、この 灯台の 光が 海を てらしているよ。','光は だれの ためかな？',['海を はしる 船','空を とぶ 鳥'],0,'船に あぶない ところを おしえるよ。'],
 [12,5,'赤い おび','Red stripe','白い 灯台に、ぐるっと 赤い おびが あるね。昼でも 海から 見つけやすいよ。','赤は 英語で なんという？',['Blue','Red'],1,'Red は 赤。White は 白だよ。'],
 [-12,-4,'光の あいず','Light','夜、ここの 灯台は 20びょうごとに 4かい 光るよ。船の 人は 光りかたで どの 灯台か わかるんだ。','20びょうに なんかい 光る？',['4かい','2かい'],0,'4かいだね。英語では Four！']
]
const grass=0x92c952,sand=0xecd399
add(new T.CylinderGeometry(1,1.04,5,88).scale(25,1,47),grass,0,-2.5,20)
box(0,.024,39,5,.04,52,sand)
add(new T.RingGeometry(10.5,15.5,80).rotateX(-Math.PI/2),sand,0,.064,0)
box(0,.023,8,3,.014,8,sand)
for(let i=0;i<96;i++){
 const a=i*Math.PI/48,x=22*Math.sin(a),z=43*Math.cos(a)+20
 box(x,.56,z,.19,1.12,.19,0x916240,a)
 const b=a+Math.PI/48,dx=22*Math.sin(b)-x,dz=43*Math.cos(b)+20-z
 for(const y of [.43,.92])box(x+dx/2,y,z+dz/2,Math.hypot(dx,dz)+.06,.12,.12,0xca935d,-Math.atan2(dz,dx))
 add(new T.DodecahedronGeometry(1).scale(3.4,2.4,3.3),[0xc5aa88,0xac9881,0xe0c89c][i%3],x*1.2,-2.6,(z-20)*1.14+20,a)
}
for(let i=0;i<2000;i++){
 const x=random()*46-23,z=random()*88-24,d=Math.hypot(x,z)
 if((x/23)**2+((z-20)/44)**2>1||d<5)continue
 if((d>10.5&&d<15.5)||(Math.abs(x)<2.5&&z>0)){
 box(x,.08,z,.05+random()*.28,.01,.08,i%2?0xdcbf86:0xf7e4b5,random()*3);continue
 }
 const h=.11+random()*.38
 cyl(0,h,.09,0,i%2?0x669f40:0xb7df55,x,z,4)
 if(i%4===0)add(new T.IcosahedronGeometry(.095),i%8?0xffcd34:white,x,h,z)
 if(i%17===0)add(new T.DodecahedronGeometry(.25+random()*.65).scale(1,.66,1),i%2?0x5ca44a:0x6dab42,x,.07,z)
}
scene.fog=new T.FogExp2(0xc9efff,.006)
scene.add(new T.Mesh(new T.SphereGeometry(430,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying float h;void main(){h=position.y/430.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(mix(vec3(.91,.98,1.),vec3(.18,.64,.96),smoothstep(-.05,.66,h)),1.);}' })))
box(0,-3.9,0,700,.3,700,0x138fbc)
for(let i=0;i<550;i++)box(random()*240-120,-3.74,random()*240-120,random()*4,.02,.24,0x8ee5ed)
for(let i=0;i<26;i++){
 let x=Math.sin(i*2.4)*108,z=Math.cos(i*2.4)*108,h=9+random()*54
 for(let j=-3;j<=3;j++)add(new T.DodecahedronGeometry(1).scale(7,3+random()*6,6),0xffffff,x+j*4,h-Math.abs(j)*1.5,z)
}
for(let i=0;i<9;i++){
 const x=Math.sin(i*2.4)*80,z=Math.cos(i*2.4)*80
 cyl(-4,1,1,2.5,dark,x,z,6);cyl(-3,10,.1,.1,dark,x,z,6)
 for(const k of [-1,1])add(new T.ConeGeometry(2,8,3).scale(1,1,.2),k===1?white:red,x+k*1.4,1,z,i)
}
const model=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.85}))
parts.forEach(g=>g.dispose());parts.length=0;scene.add(model)
scene.add(new T.HemisphereLight(0xfffaff,0xc1cbd7,1.65))
const sun=new T.DirectionalLight(0xffefd7,2.1);sun.position.set(-45,67,45);scene.add(sun)
sun.castShadow=model.castShadow=model.receiveShadow=r.shadowMap.enabled=true
r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.045
Object.assign(sun.shadow.camera,{left:-60,right:60,top:45,bottom:-55})
const shape=new T.Shape()
for(let i=0;i<10;i++){
 const a=i*Math.PI/5,l=i%2?.54:1.1
 shape[i?'lineTo':'moveTo'](Math.sin(a)*l,Math.cos(a)*l)
}
shape.closePath()
const stars=stops.map(([x,z])=>{
 const group=new T.Group()
 const star=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.18,bevelSize:.07,bevelThickness:.08,bevelSegments:1}),new T.MeshStandardMaterial({color:0xffc20d,emissive:0xb75b00}))
 star.position.y=2;group.add(star)
 const halo=new T.Mesh(new T.RingGeometry(1.8,2,48),new T.MeshBasicMaterial({color:0xfff186}))
 halo.rotation.x=-Math.PI/2;halo.position.y=.09;group.add(halo);scene.add(group);group.position.set(x,0,z);return group
})
const dlg=$('dialog'),keys=new Set(),done=new Set(),map=$('#map').getContext('2d')
let x=0,z=56,yaw=0,pitch=.245,drag=null,dirty=true,waiting=-1,finished=false
function release(){keys.clear();drag=null;document.querySelectorAll('.down').forEach(b=>b.classList.remove('down'))}
function modal(html,...actions){
 release();dlg.innerHTML=html;dlg.querySelectorAll('button').forEach((b,i)=>b.onclick=actions[i])
 if(!dlg.open)dlg.showModal()
 dlg.querySelector('button').focus()
}
function resume(){dlg.close();dirty=true}
function reset(){x=0;z=56;yaw=0;pitch=.245;done.clear();waiting=-1;finished=false;stars.forEach(s=>s.visible=true);resume()}
$('#help').onclick=()=>modal('<small>UK EXPLORERS · DORSET</small><h2>星を ３つ あつめよう！</h2><p>↑ ↓ で あるく。← → で むきを かえる。<br>ドラッグで まわりを 見よう。<br>星に ちかづくと クイズが はじまるよ。</p><p>WASD で いどう ・ Q / E で 上下を 見る</p><p>灯台の 高さは 41 m。形は 写真を もとに したよ。まわりは ゲーム用に つくったよ。</p><p><a href="https://www.trinityhouse.co.uk/lighthouses-and-lightvessels/portland-bill-lighthouse" target="_blank">Trinity House</a> · <a href="https://www.portlandbilllighthouse.co.uk/about/" target="_blank">Visitor Centre</a></p><button>もどる</button><button>スタートに もどる</button>',resume,()=>{x=0;z=56;yaw=0;pitch=.245;resume()})
function quiz(i){
 waiting=i
 const [,,jp,en,fact,q,opts,right,why]=stops[i]
 const check=k=>()=>{
 if(k!==right){$('#feedback').textContent='' + ['海を はしる のりものだよ。','Blue は 青だよ。','いち、に、さん、し！'][i] + ' もう一度！';return}
 done.add(i);stars[i].visible=false;dirty=true
 modal('<div id="stars">★</div><h2>せいかい！</h2><small>'+en+'</small><p>'+why+'</p><button>'+(done.size===3?'ゴール！':'つぎの 星へ')+'</button>',done.size===3?victory:resume)
 }
 modal('<small>'+en+'</small><h2>'+jp+'</h2><p>'+fact+'</p><h3>'+q+'</h3><button>'+opts[0]+'</button><button>'+opts[1]+'</button><div id="feedback" role="status"></div>',check(0),check(1))
}
function victory(){
 finished=true
 modal('<div id="stars">★★★</div><small>PORTLAND BILL · ENGLAND</small><h2>たんけん 大せいこう！</h2><p>きみは 灯台はかせ！<br>おぼえた 英語を 言ってみよう。</p><p>Lighthouse　灯台<br>Red stripe　赤い おび<br>Light　光</p><button>もっと あるく</button><button>もう一度</button>',resume,reset)
}
dlg.oncancel=e=>{e.preventDefault();if(done.size===3&&!finished)victory();else resume()}
window.onblur=release
const aliases={arrowup:'w',arrowdown:'s',arrowleft:'left',arrowright:'right'}
const code=e=>aliases[e.key.toLowerCase()]||e.key.toLowerCase()
window.onkeydown=e=>{if(!dlg.open&&['w','a','s','d','q','e','left','right'].includes(code(e))){e.preventDefault();keys.add(code(e))}}
window.onkeyup=e=>keys.delete(code(e))
document.querySelectorAll('[data-k]').forEach(b=>{
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.k);b.classList.add('down')}
 b.onlostpointercapture=()=>{keys.delete(b.dataset.k);b.classList.remove('down')}
})
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{
 if(drag&&drag.pointerId===e.pointerId){yaw-=(e.clientX-drag.clientX)*.005;pitch+=(e.clientY-drag.clientY)*.005;drag=e;dirty=true}
}
function circle(a,b,l,c){
 map.fillStyle=c;map.beginPath();map.arc(a,b,l,0,7);map.fill()
}
function hud(){
 map.fillStyle='#60c4e2';map.fillRect(0,0,280,280)
 map.save();map.translate(140,140);map.scale(2.8,2.8);map.translate(0,-20)
 map.fillStyle='#acd87a';map.beginPath();map.ellipse(0,20,25,47,0,0,7);map.fill()
 map.fillStyle='#ffe5ab';map.fillRect(-2.5,13,5,52);circle(0,0,15.5,'#ffe5ab');circle(0,0,10.5,'#acd87a');circle(0,0,5,'#d93c3c');circle(0,0,3,'white')
 let goal=-1,dist=Infinity
 stops.forEach(([a,b],i)=>{
 if(done.has(i))return
 const d=Math.hypot(a-x,b-z)
 if(d<dist){dist=d;goal=i}
 map.font='bold 12px Arial';map.lineWidth=1.25;map.strokeStyle='#9d5900';map.fillStyle='#ffde22';map.strokeText('★',a-5,b+4);map.fillText('★',a-5,b+4)
 })
 map.translate(x,z);map.rotate(yaw);map.beginPath();map.moveTo(0,-5);map.lineTo(3.6,4);map.lineTo(0,2.5);map.lineTo(-3.6,4);map.closePath();map.strokeStyle='white';map.lineWidth=1.4;map.stroke();map.fillStyle='#073965';map.fill();map.restore()
 $('#score').textContent='★'.repeat(done.size)+'☆'.repeat(3-done.size)
 if(goal>=0){
 let [a,b]=stops[goal]
 // Follow a tangent around the tower when it blocks the direct route.
 const dx=a-x,dz=b-z,k=T.MathUtils.clamp(-(x*dx+z*dz)/(dist*dist||1),0,1)
 const detour=Math.hypot(x+k*dx,z+k*dz)<5.95
 if(detour){
   const side=x*b-z*a>=0?1:-1,angle=Math.atan2(z,x)+side*.64
   a=10*Math.cos(angle);b=10*Math.sin(angle)
 }
 $('#arrow').innerHTML='<span style="transform:rotate('+(Math.atan2(a-x,z-b)-yaw)+'rad)">↑</span> '+(detour?'まわり道':'星まで '+Math.ceil(dist)+' m')
 if(dist<3.2&&waiting!==goal&&!dlg.open)quiz(goal)
 if(dist>3.5)waiting=-1
 }else $('#arrow').textContent='たんけん クリア！'
 $('#hint').innerHTML=(goal<0?'じゆうに あるこう！':waiting===goal?'少し はなれて もう一度！':'★ 星を '+(3-done.size)+'つ あつめよう！')+'<small>↑ ↓ あるく　 ← → むきを かえる　 ドラッグで 見る</small>'
}
function walk(a,b){
 if((a/21.3)**2+((b-20)/42.2)**2<1&&Math.hypot(a,b)>5.55){x=a;z=b}
}
let last=0
function tick(t){
 requestAnimationFrame(tick)
 const dt=Math.min(.06,(t-last)/1000)
 if(dt<.031)return
 last=t
 if(dlg.open||(!keys.size&&!dirty))return
 const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
 yaw+=axis('right','left')*dt*1.8;pitch=T.MathUtils.clamp(pitch+axis('q','e')*dt*1.3,-1.18,1.48)
 const f=axis('w','s'),s=axis('d','a'),step=dt*6/Math.max(1,Math.hypot(f,s))
 walk(x+step*(f*Math.sin(yaw)+s*Math.cos(yaw)),z)
 walk(x,z+step*(s*Math.sin(yaw)-f*Math.cos(yaw)))
 cam.position.set(x,1.55,z);cam.rotation.set(pitch,-yaw,0,'YXZ')
 stars.forEach(g=>g.rotation.y=Math.atan2(x-g.position.x,z-g.position.z))
 dirty=false;hud();r.render(scene,cam)
}
window.onresize=()=>{
 const w=innerWidth,h=innerHeight
 r.setPixelRatio(Math.min(1.4,devicePixelRatio,Math.sqrt(1050000/(w*h))))
 r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true
}
window.onresize();requestAnimationFrame(tick)

