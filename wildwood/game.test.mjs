import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import * as physics from './physics.js';
test('game flow: draw, fire, move, jump, pause, waves, defeat and restart',()=>{
 const elements=new Map();const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})});
 function el(id){if(!elements.has(id))elements.set(id,{style:{},classList:{add(){},remove(){},toggle(){}},events:{},addEventListener(k,f){this.events[k]=f},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture(){},focus(){}});return elements.get(id)}
 const sandbox={...physics,console,Math,innerWidth:1440,innerHeight:900,devicePixelRatio:1,document:{getElementById:el,addEventListener(){}},localStorage:{getItem(){return 0},setItem(){}},addEventListener(){},requestAnimationFrame(){}};vm.createContext(sandbox);
 const source=readFileSync(new URL('./game.js',import.meta.url),'utf8').replace(/^import[^\n]+\n/,'');vm.runInContext(source,sandbox);
 const run=s=>vm.runInContext(s,sandbox);run('render();start();render()');assert.equal(run('wave'),1);assert.equal(run('player.hp'),6);
 const canvas=el('scene');canvas.events.pointerdown({clientX:900,clientY:430,button:0,pointerId:1});run('step(.5);render()');assert.ok(run('draw')>0);canvas.events.pointerup({clientX:900,clientY:430,pointerId:1});assert.equal(run('arrows.length'),1);assert.equal(run('shots'),1);
 run('keys.KeyD=true;step(.1);keys.KeyD=false;jump();step(.1);render()');assert.ok(run('player.x')>235);assert.ok(run('player.y')<730);
 run('pause()');const x=run('player.x');run('step(.1)');assert.equal(run('mode'),'paused');assert.equal(run('player.x'),x);run('resume()');assert.equal(run('mode'),'playing');
 run('enemies.forEach(e=>e.hp=0); for(let i=0;i<400;i++)step(1/120);render()');assert.equal(run('wave'),2);
 run('player.hp=0;end();render()');assert.equal(run('mode'),'over');run('start();render()');assert.equal(run('wave'),1);assert.equal(run('score'),0);assert.equal(run('player.hp'),6);
 run('for(let i=0;i<120*45;i++){step(1/120);if(i%120===0)render()}');assert.equal(run('mode'),'over','enemy arrows should eventually defeat an idle player');
});
