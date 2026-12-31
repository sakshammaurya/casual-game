// Shared launch/flight math keeps the sight on the actual projectile path.
import {BULLET_SPEED,BULLET_GRAVITY,FLOOR,segmentAABB} from './engine.js';

export function launchState(p,covers=[]) {
  const b={x:p.x+p.aimX*49-p.aimZ*12,z:p.z+p.aimZ*49+p.aimX*12,y:p.y-88+p.crouch*50,
    vx:p.aimX*BULLET_SPEED,vz:p.aimZ*BULLET_SPEED,vy:p.aimVy};
  // A barrel pushed into cover must not spawn its bullet beyond that cover.
  const a=[p.x,b.y,p.z],end=[b.x,b.y,b.z];let first=1;
  for(const w of covers)if(w.hp>0){const t=segmentAABB(a,end,[w.x,w.y,w.z],[w.x+w.w,FLOOR,w.z+w.d]);if(t!==null)first=Math.min(first,Math.max(0,t-.001));}
  if(first<1){b.x=a[0]+(end[0]-a[0])*first;b.z=a[2]+(end[2]-a[2])*first;}
  return b;
}

export function flightEnd(b,dt) {
  return [b.x+b.vx*dt,b.y+b.vy*dt+.5*BULLET_GRAVITY*dt*dt,b.z+b.vz*dt];
}

export function aimPreview(game,side) {
  const b=launchState(game.players[side],game.covers),q=game.players[1-side];
  const points=[[b.x,b.y,b.z]],dt=1/120;
  for(let n=0;n<24;n++){
    const a=[b.x,b.y,b.z],end=flightEnd(b,dt),hits=[];
    for(const w of game.covers)if(w.hp>0){
      const t=segmentAABB(a,end,[w.x,w.y,w.z],[w.x+w.w,FLOOR,w.z+w.d]);
      if(t!==null)hits.push({t,kind:'cover',id:w.id});
    }
    const top=q.y-120+q.crouch*58;
    const t=segmentAABB(a,end,[q.x-15,top,q.z-15],[q.x+15,q.y,q.z+15]);
    if(t!==null)hits.push({t,kind:'target',id:q.side});
    hits.sort((a,b)=>a.t-b.t);
    if(hits.length){const hit=hits[0];const point=a.map((v,i)=>v+(end[i]-v)*hit.t);points.push(point);return {...hit,point,points};}
    points.push(end);[b.x,b.y,b.z]=end;b.vy+=BULLET_GRAVITY*dt;
  }
  return {kind:'range',point:points.at(-1),points};
}
