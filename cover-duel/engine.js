export const FLOOR=600, TURN=7, MAX_STAMINA=2.6;
export const FIELD={minX:80,maxX:1120,minZ:-300,maxZ:300};
export const WALLS=[{x:340,z:-105,w:24,d:210,h:125},{x:836,z:-105,w:24,d:210,h:125},{x:530,z:-245,w:140,d:22,h:100},{x:530,z:223,w:140,d:22,h:100}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function segmentAABB(a,b,min,max){let lo=0,hi=1;for(let i=0;i<a.length;i++){const d=b[i]-a[i];if(Math.abs(d)<1e-10){if(a[i]<min[i]||a[i]>max[i])return null}else{let u=(min[i]-a[i])/d,v=(max[i]-a[i])/d;if(u>v)[u,v]=[v,u];lo=Math.max(lo,u);hi=Math.min(hi,v);if(lo>hi)return null}}return lo}
export function segmentBox(x,y,nx,ny,r){return segmentAABB([x,y],[nx,ny],[r.x,r.y],[r.x+r.w,r.y+r.h])}
export class Duel{
 constructor(){this.wins=[0,0];this.round=0;this.events=[];this.resetRound()}
 resetRound(){this.round++;this.players=[180,1020].map((x,side)=>({x,z:0,y:FLOOR,vx:0,vz:0,vy:0,hp:4,stamina:MAX_STAMINA,crouch:0,hiding:false,exhausted:false,side,travel:0}));this.covers=WALLS.map((w,id)=>({...w,id,y:FLOOR-w.h,hp:4,maxHp:4,holes:[]}));this.active=(this.round-1)%2;this.phase='ready';this.delay=1.5;this.time=TURN;this.ammo=3;this.cool=0;this.bullets=[];this.events=[];this.winner=null;this.turnCount=1;this.aim()}
 emit(type,data={}){this.events.push({type,...data})}
 aim(){for(const p of this.players){const q=this.players[1-p.side],dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;p.facing=Math.atan2(-dx,-dz);p.aimX=dx/d;p.aimZ=dz/d;const flight=Math.max(.04,(d-29)/720);p.aimVy=((q.y-92+q.crouch*50)-(p.y-88)-60*flight*flight)/flight}}
 fire(i){const p=this.players[i];if(this.phase!=='attack'||this.active!==i||this.ammo<=0||this.cool>0)return false;this.aim();const b={x:p.x+p.aimX*29,z:p.z+p.aimZ*29,y:p.y-88,vx:p.aimX*720,vz:p.aimZ*720,vy:p.aimVy,owner:i,life:0,damage:1,passed:new Set()};this.bullets.push(b);this.ammo--;this.cool=.58;this.emit('shot',{x:b.x,y:b.y,z:b.z,side:i});if(!this.ammo){this.phase='resolve';this.delay=1.7}return true}
 blocked(x,z,p){if(x<FIELD.minX||x>FIELD.maxX||z<FIELD.minZ||z>FIELD.maxZ)return true;for(const w of this.covers)if(w.hp>0&&p.y>w.y&&x>w.x-32&&x<w.x+w.w+32&&z>w.z-32&&z<w.z+w.d+32)return true;const q=this.players[1-p.side];return Math.hypot(x-q.x,z-q.z)<36&&Math.abs(p.y-q.y)<110}
 step(dt,inputs=[{},{}]){if(this.phase==='roundover'||this.phase==='matchover')return;this.cool=Math.max(0,this.cool-dt);
 for(let i=0;i<2;i++){const p=this.players[i],k=inputs[i]||{},defender=i!==this.active;const wants=!!k.hide&&defender&&p.y>=FLOOR-.1;if(!k.hide&&p.stamina>.9)p.exhausted=false;p.hiding=wants&&!p.exhausted&&p.stamina>0;if(p.hiding){p.stamina=Math.max(0,p.stamina-dt);if(!p.stamina){p.exhausted=true;p.hiding=false;this.emit('exhausted',{side:i})}}else p.stamina=Math.min(MAX_STAMINA,p.stamina+dt*.65);p.crouch+=clamp((p.hiding?1:0)-p.crouch,-dt*7,dt*7);
 const dx=(k.right?1:0)-(k.left?1:0),dz=(k.back?1:0)-(k.forward?1:0),len=Math.hypot(dx,dz)||1,speed=p.hiding?65:180;const oldX=p.x,oldZ=p.z;const count=Math.max(1,Math.ceil(speed*dt/8));for(let n=0;n<count;n++){const x=clamp(p.x+dx/len*speed*dt/count,FIELD.minX,FIELD.maxX);if(!this.blocked(x,p.z,p))p.x=x;const z=clamp(p.z+dz/len*speed*dt/count,FIELD.minZ,FIELD.maxZ);if(!this.blocked(p.x,z,p))p.z=z}p.vx=(p.x-oldX)/dt;p.vz=(p.z-oldZ)/dt;p.travel+=Math.hypot(p.x-oldX,p.z-oldZ);
 if(k.jump&&p.y>=FLOOR-.1&&!p.hiding){p.vy=-350;this.emit('jump',{side:i})}p.y+=p.vy*dt+420*dt*dt;p.vy+=840*dt;if(p.y>=FLOOR){p.y=FLOOR;p.vy=0}}
 this.aim();if(this.phase==='ready'){this.delay-=dt;if(this.delay<=0){this.phase='attack';this.emit('turn',{side:this.active})}return}
 if(this.phase==='attack'){this.time=Math.max(0,this.time-dt);if(!this.time){this.phase='resolve';this.delay=1.7}else if(inputs[this.active]?.fire)this.fire(this.active)}
 for(const b of this.bullets){const a=[b.x,b.y,b.z],end=[b.x+b.vx*dt,b.y+b.vy*dt+60*dt*dt,b.z+b.vz*dt];b.vy+=120*dt;b.life+=dt;const collisions=[];
 for(const w of this.covers){if(w.hp<=0||b.passed.has(w.id))continue;const t=segmentAABB(a,end,[w.x,w.y,w.z],[w.x+w.w,FLOOR,w.z+w.d]);if(t!==null)collisions.push({t,wall:w})}
 const p=this.players[1-b.owner],top=p.y-120+p.crouch*58;const t=segmentAABB(a,end,[p.x-15,top,p.z-15],[p.x+15,p.y,p.z+15]);if(t!==null)collisions.push({t,player:p});collisions.sort((a,b)=>a.t-b.t);
 for(const c of collisions){const point=a.map((v,i)=>v+(end[i]-v)*c.t);if(c.wall){const w=c.wall;w.hp--;w.holes.push({x:point[0],y:point[1],z:point[2]});b.passed.add(w.id);b.damage*=.6;this.emit('cover',{x:point[0],y:point[1],z:point[2],wall:w.id,broken:w.hp===0,penetrated:true});}else{p.hp=Math.max(0,Math.round((p.hp-b.damage)*100)/100);b.dead=true;this.emit('hit',{x:point[0],y:point[1],z:point[2],side:p.side,damage:b.damage});if(p.hp<=0){this.winner=b.owner;this.wins[b.owner]++;this.phase=this.wins[b.owner]>=2?'matchover':'roundover';this.emit('win',{side:b.owner})}break}}
 [b.x,b.y,b.z]=end;if(b.x<-100||b.x>1300||Math.abs(b.z)>500||b.y>FLOOR||b.life>3)b.dead=true;if(this.winner!==null)break}
 this.bullets=this.bullets.filter(b=>!b.dead);if(this.phase==='resolve'){this.delay-=dt;if(this.delay<=0&&!this.bullets.length){this.active=1-this.active;this.turnCount++;this.ammo=3;this.time=TURN;this.phase='ready';this.delay=1.1;this.emit('switch',{side:this.active})}}
 }
}
