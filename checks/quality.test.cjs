const test = require("node:test");
const assert = require("node:assert/strict");
const source = require("node:fs").readFileSync("renderer.js","utf8");
const create = require("node:vm").runInNewContext(source+"\ncreateSceneQuality");
function scene(w=3840,h=2160,dpr=1,save=false) {
  const q = create();
  q.configure(w,h,dpr,save);
  const read = (still=false)=>q.settings(w,h,dpr,save,still);
  function run(n,goal=60,ms=1000/goal) {
    for(let i=0;i<n;i++) q.sample(ms,goal);
    return read();
  }
  return {run,read,q};
}
test("4K requires sustained headroom and steps through QHD",()=>{
  const {run,read}=scene();
  assert.equal(read().density,.5);
  assert.equal(read().aa,2);
  assert.equal(run(300).density,2/3);
  assert.equal(read().aa,4);
  assert.equal(run(660).name,"Ultra");
  assert.equal(read().density,1);
});
test("Slow interaction lowers quality and idle cannot undo it",()=>{
  const {run}=scene();
  run(500,30);
  assert.equal(run(22,60,33).name,"High");
  assert.equal(run(1200,30).name,"High");
  assert.equal(run(600).name,"Ultra");
});
test("An isolated hitch, pause or throttled background does not lower quality",()=>{
  const {run,q}=scene();
  run(30);
  assert.equal(run(1,60,700).name,"Medium");
  q.suspend();
  assert.equal(run(1,60,6000).misses,1);
  assert.equal(run(60,12,120).name,"Medium");
});
test("Persistent overload reaches the floor and recovery has a cooldown",()=>{
  const {run}=scene();
  assert.equal(run(4,60,80).name,"Low");
  assert.equal(run(300).name,"Low");
  assert.equal(run(360).name,"Medium");
});
test("Mobile, data saver and ultrawide use pixel budgets",()=>{
  assert.equal(scene(390,844,3).read(true).name,"High");
  assert.equal(scene(3840,2160,1,true).read(true).name,"Low");
  assert.equal(scene(2560,1440).read(true).density,1);
  const {run}=scene(3440,1440);
  assert.equal(run(500,30).density,1);
});
test("75 Hz pacing can reach 60 fps with alternating intervals",()=>{
  const {run,read}=scene();
  for(let i=0;i<100;i++){run(3,60,1000/75);run(1,60,2000/75);}
  assert.equal(read().name,"High");
});
