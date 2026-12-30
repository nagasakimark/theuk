import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import data from './footprints.json'
// Local metres, east +x and south +z. See README.md for reconstruction limits.
export const lessons=[
 [29,37,'王さまの すまい','Royal Palace','ここは スコットランドの エディンバラ城（じょう）。1566年、メアリー女王は この 王宮（おうきゅう）で、ジェームズを うんだよ。','ここで 生まれたのは？',['ジェームズ','メアリー'],0,'ジェームズは 大きくなって 王さまに なったよ。','赤ちゃんの 名前は ジェームズだよ。'],
 [16,46,'大広間（おおひろま）','Great Hall','1511年に できた 大きな ホール。王さまは ここで おきゃくさんと ごちそうを 食べたよ。天じょうには 大きな 木の はりが あるよ。','天じょうを ささえるのは？',['ガラス','木'],1,'木は 英語で wood。500年以上 まえの わざだよ。','森に はえているよ。'],
 [17,24,'平和を ねがう 場所','War Memorial','ここは 戦争（せんそう）で なくなった 人たちを わすれない ための たてもの。中には 名前を 書いた 本が あるよ。','本に 書いてあるのは？',['人の 名前','料理の レシピ'],0,'ここでは しずかに 平和を ねがおう。','ひとりひとりを おぼえておく ための 本だよ。'],
 [-6,-16,'小さな チャペル','St Margaret’s Chapel','王さまの デイヴィッドは、お母さんの マーガレットを 思って この 教会（きょうかい）を たてたよ。エディンバラで いちばん 古い たてものだよ。','だれを 思って たてたのかな？',['お友だち','お母さん'],1,'お母さんは 英語で mother。小さな 教会に 大きな 思いが こもっているね。','マーガレットは 王さまの お母さんだよ。'],
 [-6,-30,'大きな 大ほう','Mons Meg','モンス・メグは 1457年に スコットランドの 王さまが もらった 大ほう。重さは なんと 6トン！ すぐ そばから 大きさを 見てみよう。','モンス・メグの 重さは？',['6キロ','6トン'],1,'6トンは 6000キロ。はこぶのも 大しごとだったよ。','車よりも ずっと 重いよ。']
]
const ground=[[-19,-34],[-7,-38],[14,-34],[46,-6],[61,8],[64,23],[50,35],[39,34],[36,53],[0,54],[-19,34],[-20,6],[-24,-14]]
const ids=[19,31,32,48,78,81,82,89,102,103,11,17,20,23,80]
function inside(x,z,p){
 let yes=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
 const [a,b]=p[i],[c,d]=p[j]
 if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)yes=!yes
 }
 return yes
}
// A covered passage at the west end connects the two courts.
const base=[[-15.5,26.3],[-11,63.8],[5.7,62.9],[3.3,37.6],[-5,25]]
const obstacles=ids.map(i=>{
 const p=i===81?base:data[i].p,x=p.map(a=>a[0]),z=p.map(a=>a[1])
 return [Math.min(...x),Math.max(...x),Math.min(...z),Math.max(...z),p]
})
function free(x,z){
 return inside(x,z,ground)&&Math.hypot(x+9.8,z+32)>2.6&&!obstacles.some(([l,r,t,b,p])=>x>=l&&x<=r&&z>=t&&z<=b&&inside(x,z,p))
}
export function canWalk(x,z){
 return free(x,z)&&free(x+.46,z)&&free(x-.46,z)&&free(x,z+.46)&&free(x,z-.46)
}
const key=(x,z)=>Math.round(x)+1000*Math.round(z)
const grid=new Set()
for(let x=-25;x<=65;x++)for(let z=-39;z<56;z++)if(canWalk(x,z))grid.add(key(x,z))
const fields=lessons.map(([x,z])=>{
 const q=[key(x,z)],field=new Map([[q[0],0]])
 for(let i=0;i<q.length;i++)for(const d of [1,-1,1000,-1000]){
 const b=q[i]+d
 if(grid.has(b)&&!field.has(b)){field.set(b,field.get(q[i])+1);q.push(b)}
 }
 return field
})
function point(k){let z=Math.round(k/1000);return [k-1000*z,z]}
export function guide(x,z,done){
 let k=key(x,z),i=-1,n=Infinity
 if(!grid.has(k)){
 let min=Infinity
 for(const v of grid){const [a,b]=point(v),d=Math.hypot(a-x,b-z);if(d<min){min=d;k=v}}
 }
 fields.forEach((f,j)=>{if(!done.has(j)&&f.get(k)<n){i=j;n=f.get(k)}})
 if(i<0)return null
 const clear=(a,b)=>{let steps=Math.ceil(Math.hypot(a-x,b-z)*3);for(let t=1;t<steps;t++)if(!canWalk(x+(a-x)*t/steps,z+(b-z)*t/steps))return false;return true}
 const [a,b]=lessons[i]
 if(clear(a,b))return [i,a,b,false]
 let target=point(k)
 for(let j=0;j<Math.min(n,18);j++){
 k=[k+1,k-1,k+1000,k-1000].find(v=>fields[i].get(v)===n-j-1)
 const p=point(k);if(clear(...p)||j===0)target=p
 }
 return [i,...target,true]
}
export function mini(m){
 m.fillStyle='#96b59e';m.fillRect(0,0,280,280);m.save();m.translate(140,140);m.scale(2.28,2.28);m.translate(-17,-9)
 function poly(p,c){m.beginPath();for(const [x,z] of p)m.lineTo(x,z);m.closePath();m.fillStyle=c;m.fill()}
 poly(ground,'#f5deb0');for(const id of ids)poly(data[id].p,'#76645c')
 poly([[-4,21],[-1,19],[8,33],[4,34]],'#f5deb0')
}
export function castle({scene,add,box,cyl,random}){
 const stone=0xb6a28b,trim=0xe3d2af,slate=0x475569,glass=0x243749,wood=0x69422e,iron=0x263340
 const masonry=[]
 function wall(g,colour,x=0,y=0,z=0,a=0,scale=1){
 g.rotateY(a);g.translate(x,y,z)
 if(g.index)g=g.toNonIndexed()
 const {position:p,normal:n}=g.attributes,uv=[],rgb=[],c=new T.Color(colour)
 for(let i=0;i<p.count;i++){
 const X=p.getX(i),Z=p.getZ(i)
 uv.push((Math.abs(n.getY(i))>.8?X:X*n.getZ(i)-Z*n.getX(i))/(5*scale),(Math.abs(n.getY(i))>.8?Z:p.getY(i))/(5*scale))
 rgb.push(c.r,c.g,c.b)
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));masonry.push(g)
 }
 function solid(p,h,c,y=0,s=1){
 const shape=new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z)))
 wall(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2),c,0,y,0,0,s)
 }
 solid(ground,10,0xc9bba3,-10,.7)
 for(let i=0;i<ground.length;i++){
 const [x,z]=ground[i],[u,v]=ground[(i+1)%ground.length],l=Math.hypot(x-u,z-v),a=Math.atan2(z-v,u-x)
 wall(new T.BoxGeometry(l,.92,.5),stone,(x+u)/2,.46,(z+v)/2,a)
 box((x+u)/2,.99,(z+v)/2,l,.15,.6,trim,a)
 }
 const heights={19:4,31:6,32:7,48:13,78:9,81:9,82:8,89:10,102:1.2,103:1.3,11:10,17:8,20:8,23:9,80:9}
 for(const i of ids){
 let p=data[i].p,h=heights[i],y=0
 if(i===81){
 solid(base,4,stone)
 y=4
 }
 solid(p,h-y,i===89?0xb3a38d:i===48?0xbca58b:stone,y)
 if(![19,82,102,103].includes(i))solid(p,.28,0x746b60,h)
 }
 // Gabled slate roofs with ridges aligned to the surveyed front walls.
 function roof(x,z,w,d,y,h,a,hip=0){
 const p=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w/2+hip,h,0],[w/2-hip,h,0]]
 for(const f of [[0,4,5,0,5,1],[2,5,4,2,4,3],[0,3,4],[1,5,2]]){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(f.flatMap(i=>p[i]),3));g.computeVertexNormals();g.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(f.length*2),2))
 add(g,f.length===3&&!hip?stone:slate,x,y,z,a)
 }
 }
 roof(18.2,55.9,26.6,13,8,5,.06)
 roof(-6.4,-22.1,9.7,5.15,4,4,.125,1.1)
 roof(43.3,43,37,15.7,13.25,5,1.67,5)
 roof(-5,45,35,15.4,9.25,4,1.68,5)
 roof(16,14,34,10,10.25,4,.12,4)
 roof(-27,-19,17,9,7.2,3,1.3,3)
 roof(-28,-3,11,11,6.2,3,.2,3)
 // Fixtures in a facade's own coordinate system, with +z pointing out.
 function face(x,z,a){
 const C=Math.cos(a),S=Math.sin(a)
 const b=(u,y,w,h,c,t=.08,d=.08)=>box(x+C*u+S*t,y,z-S*u+C*t,w,h,d,c,a)
 function window(u,y,w,h,panes=2){
 b(u,y,w+.34,h+.34,trim,.07,.22);b(u,y,w,h,glass,.2)
 for(let j=1;j<panes;j++)b(u-w/2+w*j/panes,y,.065,h,trim,.26)
 for(let j=1;j<=2;j++)b(u,y-h/2+h*j/3,w,.06,trim,.26)
 b(u,y-h/2-.13,w+.52,.18,trim,.23,.38)
 }
 function door(u,h=3,w=2){
 b(u,h/2,w+.55,h+.45,trim,.13,.32);b(u,h/2,w,h,wood,.33)
 for(let j=-3;j<=3;j++)b(u+j*w/8,h/2,.022,h,iron,.39)
 for(const v of [.22,.76])b(u,h*v,w,.09,iron,.41)
 b(u,.08,w+.75,.16,stone,.54,.95)
 }
 return {b,window,door}
 }
 const hall=face(17.6,49.6,Math.PI+.062)
 hall.door(10,3.4)
 for(const u of [-10,-5.3,-.6,4.1,8.8])hall.window(u,5.5,2.45,3.4,3)
 hall.b(0,7.9,26,.26,trim,.15,.45)
 const queen=face(3.3,37.6,Math.PI/2+.112)
 for(let u=-11;u<=5;u+=3.2){queen.window(u,6.3,1.32,2);if(u<-3||u>2)queen.window(u,2.3,1.32,2)}
 queen.door(-1.5)
 const palace=face(34.8,37,-Math.PI/2+.114)
 for(let u=-11;u<12;u+=3.65)for(let y of [2.1,6,10.1])if(Math.abs(u+4)>2&&!(y===2.1&&Math.abs(u-5)<2))palace.window(u,y,1.35,2.15)
 for(let h of [4.1,8.1,12.83])palace.b(0,h,24,.2,trim,.18,.4)
 palace.door(5,3.2)
 // Rubble-stone entrance surrounds and pediments.
 for(const [f,u,h] of [[palace,5,3.2],[hall,10,3.4],[face(16.9,20.1,.119),0,4.1],[face(-6.2,-19.7,.11),-2.9,2.1]]){
 const w=h*.32
 for(let i=0;i<9;i++){
 const t=i*Math.PI/8
 f.b(u+w*Math.cos(t),h-.2+w*.42*Math.sin(t),w*.37,.34,trim,.28,.3)
 }
 }
 for(const z of [27,44,48]){wall(new T.BoxGeometry(1.7,2.5,1.8),stone,36.5,14,z,.1);roof(36.5,z,1.95,2,15.25,.95,Math.PI/2)}

 for(const z of [26,39,46])wall(new T.BoxGeometry(1.6,7,1.35),stone,42,15.7,z,.1)
 // Octagonal stair tower, clock faces and parapet.
 const tx=33,tz=34
 wall(new T.CylinderGeometry(2.2,2.2,19,8),stone,tx,9.5,tz,Math.PI/8)
 for(let y of [4,9,14,17,18.9])cyl(y,.27,2.38,2.38,trim,tx,tz,8)
 for(let j=0;j<8;j++){
 let a=j*Math.PI/4,X=tx+2.06*Math.sin(a),Z=tz+2.06*Math.cos(a),f=face(X,Z,a)
 f.b(0,19.42,1.05,.75,stone,.05,.5)
 if(j%2===0){
 add(new T.CylinderGeometry(.98,.98,.13,32).rotateX(Math.PI/2),iron,X,15.56,Z,a)
 for(let k=0;k<12;k++)f.b(.78*Math.sin(k*Math.PI/6),15.56+.78*Math.cos(k*Math.PI/6),.06,.13,0xffcf56,.13)
 f.b(0,15.86,.075,.66,0xffcf56,.14);f.b(.24,15.56,.52,.09,0xffcf56,.14)
 }else for(let y of [5.7,11,15.6])f.window(0,y,.52,1.2,1)
 }
 const memorial=face(16.9,20.1,.119)
 for(let u of [-13,-10,-7,7,10,13])memorial.window(u,5.5,1.55,4.7,3)
 memorial.door(0,4.1,3)
 for(let u of [-3.7,3.7]){memorial.b(u,5.7,1.4,11.4,stone,.6,1.5);memorial.b(u,11.4,1.8,.5,trim,.6,1.9)}
 memorial.b(0,9.6,8,.45,trim,.22,.55)
 memorial.b(0,7,.42,3.2,trim,.32);memorial.b(0,7.5,2.1,.4,trim,.32)
 for(let u=-15;u<=15;u+=2)memorial.b(u,10.52,1,.8,stone,0,.55)
 const chapel=face(-6.2,-19.7,.11)
 chapel.door(-2.9,2.1,1.12);chapel.window(.35,2.35,.42,1.13,1);chapel.window(2.85,2.35,.42,1.13,1)
 for(let y of [7.7,8.2])box(-9.9,y,-21.6,y===7.7?.14:.79,y===7.7?1.9:.13,.15,stone)
 const [mx,mz]=data.meg
 for(const i of [-1,1]){
 box(mx+i*.62,.8,mz,.29,1.2,3.48,0x82472e)
 for(const j of [-1,1])add(new T.CylinderGeometry(.51,.51,.28,16).rotateZ(Math.PI/2),wood,mx+i*.85,.52,mz+j*1.22)
 }
 add(new T.CylinderGeometry(.44,.51,4,32).rotateX(-Math.PI/2+.115),iron,mx,1.59,mz)
 for(let j=-8;j<=8;j++)add(new T.TorusGeometry(.49,.05,8,28).rotateX(.115),0x39404a,mx,1.59-j*.027,mz+j*.24)
 add(new T.CircleGeometry(.36,28).rotateY(Math.PI),0x070c0e,mx,1.83,mz-2.02)
 // Small repeating masonry atlas generated offline in memory.
 const tile=document.createElement('canvas');tile.width=tile.height=512
 const ctx=tile.getContext('2d');ctx.fillStyle='#968978';ctx.fillRect(0,0,512,512)
 for(let j=0;j<16;j++)for(let i=0;i<8;i++){
 const u=i*64-(j%2)*32,v=j*32,l=65+random()*27
 ctx.fillStyle='hsl(36,16%,'+l+'%)'
 for(let dx of [0,512])ctx.fillRect(u+dx+1,v+1,62,30)
 }
 for(let i=0;i<55000;i++){ctx.fillStyle=random()<.5?'#532b141c':'#ffffff2a';ctx.fillRect(random()*512,random()*512,2,2)}
 const tex=new T.CanvasTexture(tile);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const mesh=new T.Mesh(mergeGeometries(masonry),new T.MeshStandardMaterial({map:tex,vertexColors:true}))
 mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 box(0,-18,0,650,1,650,0x789952)
 for(let i=0;i<180;i++){
 let a=random()*6.28,d=100+random()*125,h=random()*14+5
 box(d*Math.cos(a),h/2-18,d*Math.sin(a),7,h,11,i%2?0xb7a593:0xe3cbac,a)
 }
 for(let i=0;i<16;i++)add(new T.IcosahedronGeometry(1,1).scale(78,22+random()*26,60),0x759780,250*Math.cos(i),-20,250*Math.sin(i))
}


