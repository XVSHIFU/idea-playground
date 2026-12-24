// At each possible turn, change exactly one bit at the same canvas coordinate.
// Undo it in the only state where that operation is guaranteed to restore the print.
const {strict: assert} = require('node:assert');
const fs = require('node:fs');
const {Experiment, limit, count} = require('../src/sea.js');
const image = require('./print.cjs');
const sea = new Experiment(new WebAssembly.Module(fs.readFileSync('src/tide.wasm')),image);
const x=966, y=330;
const points=[];
for(let step=1;step<=limit;step++){
  sea.seek(step);
  sea.flip(x,y);
  const {before,after}=sea.pin;
  assert.equal(sea.delta(),1);
  sea.seek(0);
  const changed=sea.check(image);
  assert.equal(sea.delta(),changed);
  sea.seek(step);
  sea.undoFlip();
  sea.seek(0);
  assert.equal(sea.check(image),0);
  points.push({step,before,after,changed,percentage:100*changed/count});
  if (step%40===0) console.log('step',step,changed);
}
const pairs=points.slice(1).map((p,i)=>({left:points[i],right:p,delta:p.changed-points[i].changed}));
console.log('strict drops',pairs.filter(p=>p.delta<0).length);
console.log('largest decrease',pairs.reduce((u,v)=>u.delta<v.delta?u:v));
console.log('largest increase',pairs.reduce((u,v)=>u.delta>v.delta?u:v));
console.log('peak',points.reduce((u,v)=>u.changed>v.changed?u:v));
fs.mkdirSync('observation',{recursive:true});
const csv=points.map(p=>[p.step,p.before,p.after,p.changed,p.percentage.toFixed(6)].join(','));
fs.writeFileSync('observation/steps.csv',[
  'step,blue_before,blue_after,different_pixels,percentage', ...csv,''
].join('\n'));
