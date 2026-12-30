import {canWalk,guide,lessons} from './castle'
let done=new Set(),x=6,z=35
for(let n=0;n<1500;n++){
 let r=guide(x,z,done)
 if(!r){console.log('ended',x,z,[...done]);break}
 let [i,a,b,detour]=r,d=Math.hypot(x-a,z-b)
 if(!detour&&d<3.2){done.add(i);console.log(n,i,x,z);continue}
 let u=x+(a-x)*.2/d,v=z+(b-z)*.2/d
 if(canWalk(u,z))x=u
 if(canWalk(x,v))z=v
 if(n===1499)console.log('stuck',r,x,z)
}


if(done.size!==lessons.length)throw Error('Some stops could not be reached')
