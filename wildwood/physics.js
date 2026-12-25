export const GRAVITY=600;
export function integrate(b,dt,wind=0){b.x+=b.vx*dt+wind*dt*dt/2;b.y+=b.vy*dt+GRAVITY*dt*dt/2;b.vx+=wind*dt;b.vy+=GRAVITY*dt;}
export function segmentCircle(ax,ay,bx,by,cx,cy,r){const dx=bx-ax,dy=by-ay;const t=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(ax+dx*t-cx,ay+dy*t-cy)<=r;}
export function ballisticAngle(dx,dy,speed){const d=speed**4-GRAVITY*(GRAVITY*dx*dx-2*dy*speed*speed);if(d<0)return -Math.PI/4;return Math.atan2(-speed*speed+Math.sqrt(d),GRAVITY*dx);}
