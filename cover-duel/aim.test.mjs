import test from 'node:test';
import assert from 'node:assert/strict';
import {Duel} from './engine.js';
import {aimPreview} from './aim.js';
test('sight matches the first actual bullet impact from both sides',()=>{
 for(const side of [0,1])for(const walls of [true,false]){
  const g=new Duel();g.phase='attack';g.active=side;if(!walls)g.covers.forEach(w=>w.hp=0);
  g.players[1].z=walls?0:190;g.players[1].crouch=.7;g.aim();
  const before=JSON.stringify(g),sight=aimPreview(g,side);assert.equal(JSON.stringify(g),before);
  assert.equal(sight.kind,walls?'cover':'target');g.fire(side);for(let i=0;i<16;i++)g.step(1/120);
  const hit=g.events.find(e=>e.type===(walls?'cover':'hit'));
  for(const [i,key] of ['x','y','z'].entries())assert.ok(Math.abs(sight.point[i]-hit[key])<.01);
 }
});
test('a muzzle pressed through a wall still hits that wall',()=>{
 const g=new Duel();g.phase='attack';g.players[0].x=308;g.aim();
 const sight=aimPreview(g,0);assert.equal(sight.kind,'cover');assert.equal(sight.id,0);
 g.fire(0);for(let i=0;i<16;i++)g.step(1/120);
 assert.equal(g.covers[0].hp,3);assert.equal(g.players[1].hp,3.64);
});
