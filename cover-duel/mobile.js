// Pointer capture allows movement and fire on separate fingers without scroll gestures.
export function setupMobile({input,playing,solo}) {
  const coarse=matchMedia('(pointer:coarse)').matches,stick=document.getElementById('stick'),knob=stick.querySelector('i');
  let pointer=null;
  const reset=()=>{pointer=null;input().moveX=0;input().moveZ=0;knob.style.transform='translate(0,0)';};
  const move=e=>{if(e.pointerId!==pointer)return;const r=stick.getBoundingClientRect(),radius=r.width*.36;let x=(e.clientX-r.left-r.width/2)/radius,z=(e.clientY-r.top-r.height/2)/radius;const length=Math.hypot(x,z);if(length>1){x/=length;z/=length}input().moveX=Math.abs(x)<.08?0:x;input().moveZ=Math.abs(z)<.08?0:z;knob.style.transform=`translate(${x*radius}px,${z*radius}px)`;};
  stick.onpointerdown=e=>{if(!playing()||!solo()||pointer!==null)return;e.preventDefault();pointer=e.pointerId;stick.setPointerCapture(pointer);move(e)};
  stick.onpointermove=move;stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=reset;
  for(const action of ['fire','hide','jump']){const button=document.getElementById('mobile-'+action);button.onpointerdown=e=>{if(!playing())return;e.preventDefault();button.setPointerCapture(e.pointerId);input()[action]=true};button.onpointerup=button.onpointercancel=button.onlostpointercapture=()=>input()[action]=false;}
  addEventListener('blur',reset);
  return {coarse,mode(bot){reset();document.body.classList.toggle('solo-mobile',coarse&&bot)}};
}
