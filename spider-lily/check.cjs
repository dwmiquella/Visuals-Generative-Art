// Exercise the built player without a browser. The mask stands in for font rasterization.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(__dirname + '/' + name, 'utf8').replaceAll('\r\n','\n');
const html = read('spider-lily.html');
assert.equal(html.replace(/const \{lines,cycle,fps,source\}=.*;/, 'const {lines,cycle,fps,source}=/*DATA*/;'),
             read('player.html'), 'Rebuild with python lily.py');
const payload=JSON.parse(html.match(/const \{lines,cycle,fps,source\}=(.*);/)[1]);
assert(payload.source.length>20 && read('lily.py').includes(payload.source.join('\n')));
const context = {
  createImageData: (w,h) => ({data:new Uint8ClampedArray(w*h*4)}),
  getImageData: () => ({data:new Uint8Array(450*52*4).fill(24)}),
  clearRect(){}, fillText(){}, putImageData(){}, drawImage(){}, save(){}, restore(){}
};
const canvas = {getContext:()=>context, style:{}};
const elements = {canvas, '#speed':{}, '#play':{}, '#reset':{}};
const player = vm.createContext({
  document:{querySelector:key=>elements[key],createElement:()=>({getContext:()=>context})},
  matchMedia:()=>({matches:false,addEventListener(){}}), performance, requestAnimationFrame(){}, assert
});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],player);
vm.runInContext(`
  assert.deepEqual([canvas.width,canvas.height],[810,1440]);
  const paint=draw;
  draw=()=>{};
  last=0;
  for(const multiple of [1,2,3,4]){
    assert.equal(speed,multiple);
    const before=elapsed, orbit=phase;
    tick(last+250);
    assert.equal(elapsed-before,multiple/4);
    assert.equal(phase-orbit,fps*multiple/4);
    rate.onclick();
  }
  assert.equal(speed,1);
  play.onclick();rate.onclick();tick(last+250);
  assert.equal(elapsed,2.5);
  document.querySelector('#reset').onclick();
  assert.equal(elapsed,0);assert.equal(speed,2);assert.equal(paused,false);
  speed=1;draw=paint;
  desktop.matches=true;fitScene();
  assert.deepEqual([canvas.width,canvas.height],[1600,1080]);
  assert.equal(image.data.length,1600*1080*4);
  desktop.matches=false;fitScene();
  assert.equal(canvas.style.height,'');
  const visited = new Set();
  for(const b of bands){
    assert(b.start+b.flight+.295 < 4.65);
    for(let j=0;j<b.count;j++) visited.add(petals.indexOf(b.petal)*2600+b.offset+j);
  }
  assert.equal(visited.size,109200);
  for(const {petal,stem,delay} of surfaces){
    assert.equal(ease(bloomProgress(4.69,petal,stem,delay)-.32),1);
  }
  assert(bands.filter(b=>b.start+b.flight+.295<=2.3).length>=24);
  assert(bands.some(b=>snap((3.2-b.start)/b.flight)<.05));
  assert.equal(snap(0),0);
  assert.equal(snap(.8),1.06);
  assert.equal(snap(1),1);
  assert.deepEqual(sweep(1,2,3,4,0),[1,2]);
  assert.deepEqual(sweep(1,2,3,4,1),[3,4]);
  let count;
  dust=(x,y,l,g,b)=>{
    if(!Number.isFinite(x+y+l+g+b))throw Error('Invalid particle at '+elapsed);
    count++;
  };
  for(const time of [0,2.3,3.2,4.69,9.92,13.1,15.8,duration-.001]){
    elapsed=time;phase=time*fps;count=0;draw();
    if(time===2.3||time===3.2||time===13.1)assert(count>157070);
    else assert.equal(count,157070);
  }
  // At these boundaries there are no transient trails. Compare the same grains.
  const xy=new Float32Array(109200*2);
  let index;
  const original=lettering;
  lettering=(...args)=>{index=0;original(...args)};
  for(const wideMode of [false,true])for(const cue of [4.65,7.4,14.44,duration]){
    wide=wideMode;
    for(const dt of [-.0001,.0001]){
      elapsed=cue+dt;phase=201.5+dt*fps;
      index=xy.length;
      dust=(x,y)=>{
        if(index>=2*109200)return;
        if(dt<0){xy[index]=x;xy[index+1]=y}
        else if(Math.hypot(x-xy[index],y-xy[index+1])>2)throw Error('Jump at '+cue);
        index+=2;
      };
      draw();
      assert.equal(index,xy.length);
    }
  }
`,player);
console.log('Passed: 1×–4× playback, pause, replay, layouts, particle coverage, timing, paths and loop continuity.');
