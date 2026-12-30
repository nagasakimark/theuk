import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),r=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,350),orbit=new OrbitControls(cam,canvas)
orbit.enablePan=false;orbit.minZoom=.75;orbit.maxZoom=5;orbit.maxPolarAngle=1.63;orbit.minPolarAngle=.14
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
cyl(-4.8,1,17,17,0x398e98);cyl(-3.8,.17,17,17,0x69bec0)
cyl(-3.63,3.45,12.7,11,0x968371,0,0,19);cyl(-.18,.18,11,11,0x989b56)
for(let i=0;i<140;i++){
 const a=random()*6.28,l=10+random()*4,y=-.09-(l-10)*.87
 add(new T.DodecahedronGeometry(1).scale(1+random()*1.5,.6+random(),1+random()).rotateZ(random()*.32),[0xb59e80,0xd3bc98,0x968879,0xa69b83,0xc4b399][i%5],l*Math.sin(a),y-.84,l*Math.cos(a),a)
}
for(let i=0;i<220;i++){
 let a=random()*6.28,l=5.4+random()*5.4
 cyl(0,.12+random()*.45,.12,0,i%2?0x737b37:0xbab459,l*Math.sin(a),l*Math.cos(a),4)
}
for(let i=0;i<100;i++){
 let a=random()*6.28,l=13+random()*3.6
 box(l*Math.sin(a),-3.62,l*Math.cos(a),.4+random()*1.4,.02,.09,0xdbffff,a)
}
const model=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.85}))
parts.forEach(g=>g.dispose());parts.length=0;scene.add(model)
scene.add(new T.HemisphereLight(0xfffaff,0xc1cbd7,1.72))
const sun=new T.DirectionalLight(0xffefd7,2.25);sun.position.set(-30,52,28);scene.add(sun)
sun.castShadow=model.castShadow=model.receiveShadow=r.shadowMap.enabled=true
r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.055
Object.assign(sun.shadow.camera,{left:-32,right:32,top:39,bottom:-32})
const stops=[
 ['The lantern','How could sailors recognise this lighthouse in the dark? Its signal is a group of four white flashes every 20 seconds. Count how many groups you would see in one minute.',36.5,2.4],
 ['The red band','Look at the broad stripe around the tower. It helps sailors recognise the lighthouse in daylight. Rotate the model. Can you find a direction where the stripe disappears?',17.7,4],
 ['The rocky coast','Tidal currents meet near the Shambles sandbank, creating the rough waters of the Portland Race. Why might a ship need a warning even when the sea looks calm from shore?',0,8]]
let current=-1
const pins=stops.map(([title],i)=>{let b=document.createElement('button');b.className='pin';b.textContent=i+1;b.title=title;b.setAttribute('aria-label',title);b.onclick=()=>show(i);$('section').append(b);return b})
function draw(){
 r.render(scene,cam)
 const v=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0)
 pins.forEach((b,i)=>{
 const p=v.clone().multiplyScalar(stops[i][3]+2.6).add(new T.Vector3(0,stops[i][2],0)).project(cam)
 b.style.left=(1+p.x)*50+'%';b.style.top=(1-p.y)*50+'%';b.hidden=false;b.style.display=Math.abs(p.x)>.91||Math.abs(p.y)>.93?'none':'flex'
 })
}
function show(i){
 current=i
 $('article').innerHTML=i<0?'<small>Dorset &nbsp; / &nbsp; England</small><h1>Portland Bill<br>Lighthouse</h1><p>Explore the red and white tower that guides ships past the southern tip of the Isle of Portland.</p><div class="row"><div><b>1906</b><small>First lit</small></div><div><b>41 m</b><small>Height</small></div></div>':'<small>Field stop &nbsp; 0'+(i+1)+' / 03</small><h2>'+stops[i][0]+'</h2><p>'+stops[i][1]+'</p>'
 $('article').innerHTML+='<button id="go">'+(i<0?'Explore 3 stops':i===2?'Finish tour':'Next stop')+' <span>→</span></button>'+(i>=0?'<button id="back">Overview</button>':'')
 $('#go').onclick=()=>show(i===2?-1:i+1);if(i>=0)$('#back').onclick=()=>show(-1)
 pins.forEach((b,j)=>b.classList.toggle('active',i===j))
 orbit.target.set(0,i<0?17:stops[i][2],0);cam.position.copy(orbit.target).add(new T.Vector3(42,i===0?12:38,100));cam.zoom=[3.4,2.1,1.4][i]||1;resize()
}
function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight,s=Math.max(27,23*h/w)
 r.setSize(w,h,false);Object.assign(cam,{top:s,bottom:-s,left:-s*w/h,right:s*w/h});cam.updateProjectionMatrix();orbit.update();draw()
}
function zoom(k){cam.zoom=T.MathUtils.clamp(cam.zoom*k,.75,5);cam.updateProjectionMatrix();draw()}
for(const [name,path,fn] of [['Zoom in','M4 12h16M12 4v16',()=>zoom(1.24)],['Zoom out','M4 12h16',()=>zoom(1/1.24)],['Reset view','M4 10a8 8 0 1 1 1 7M4 4v6h6',()=>show(current)]]){
 const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+path+'"/></svg>';b.onclick=fn;$('nav').append(b)
}
canvas.onkeydown=e=>{
 if(e.key.startsWith('Arrow')){e.preventDefault();cam.position.sub(orbit.target).applyAxisAngle(new T.Vector3(0,1,0),e.key==='ArrowLeft'?-.18:e.key==='ArrowRight'?.18:0);cam.position.y+=e.key==='ArrowUp'?10:e.key==='ArrowDown'?-10:0;cam.position.add(orbit.target);orbit.update()}
 if(e.key==='Home')show(-1);if('+-='.includes(e.key))zoom(e.key==='-'?.8:1.25)
}
orbit.addEventListener('change',draw);window.onresize=resize;show(-1)
