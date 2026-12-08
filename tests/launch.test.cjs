const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('../public/launch.js'),'utf8');
function environment(reduce=false){
 let now=0,sequence=0;const timers=new Map(),keys=new Map(),motionListeners=new Map();
 function element(){const classes=new Set(),listeners=new Map();return {hidden:true,inert:false,style:{},remove(){this.removed=true},classList:{add(...s){s.forEach(x=>classes.add(x))},remove(...s){s.forEach(x=>classes.delete(x))},contains:s=>classes.has(s)},addEventListener:(n,f)=>listeners.set(n,f),removeEventListener:n=>listeners.delete(n),click(){listeners.get('click')?.()}}}
 const ids=Object.fromEntries(['launch-screen','launch-skip','launch-content','app','assistant-dock','update-notice'].map(id=>[id,element()]));
 ids['launch-screen'].querySelector=()=>ids['launch-content'];
 ids['launch-screen'].getBoundingClientRect=()=>({left:10,top:20,width:390,height:844});
 ids['launch-content'].getBoundingClientRect=()=>({left:58,top:145,width:292,height:549});
 const root=element();ids['assistant-dock'].inert=true;
 const motion={matches:reduce,addEventListener:(n,f)=>motionListeners.set(n,f),removeEventListener:n=>motionListeners.delete(n)};
 const document={getElementById:id=>ids[id],documentElement:root,addEventListener:(n,f)=>keys.set(n,f),removeEventListener:n=>keys.delete(n)};
 const ctx={document,window:{},matchMedia:()=>motion,Promise,setTimeout:(fn,ms)=>{timers.set(++sequence,{fn,time:now+ms});return sequence},clearTimeout:id=>timers.delete(id)};
 vm.runInNewContext(source,ctx);
 function advance(ms){const end=now+ms;for(;;){const next=[...timers].filter(([,v])=>v.time<=end).sort((a,b)=>a[1].time-b[1].time)[0];if(!next)break;now=next[1].time;timers.delete(next[0]);next[1].fn()}now=end}
 return {api:ctx.window.GharsLaunch,ids,root,motion,advance,keys,timers,motionListeners};
}
test('opening completes in 3.4 seconds and reveals the real screen during its final fade',async()=>{
 const e=environment();let done=false;e.api.finished.then(()=>done=true);
 assert(e.api.active);assert(e.ids.app.inert);assert(!e.ids['launch-screen'].hidden);
 e.advance(3049);assert(!e.root.classList.contains('ghars-launch-revealing'));
 e.advance(1);assert(e.root.classList.contains('ghars-launch-revealing'));assert(e.api.active);
 e.advance(349);assert(!e.ids['launch-screen'].hidden);e.advance(1);await e.api.finished;
 assert(done);assert(!e.api.active);assert(e.ids['launch-screen'].hidden);assert(!e.ids.app.inert);
 assert(e.ids['assistant-dock'].inert);assert(!e.root.classList.contains('ghars-launching'));assert.equal(e.timers.size,0);
});
test('skip and Escape immediately release startup and clean up timers and listeners',async()=>{
 for(const method of ['skip','escape']){const e=environment();e.advance(500);if(method==='skip')e.ids['launch-skip'].click();else e.keys.get('keydown')({key:'Escape'});await e.api.finished;assert(!e.api.active);assert.equal(e.timers.size,0);assert.equal(e.keys.size,0);assert.equal(e.motionListeners.size,0);e.advance(10000);assert(e.ids['launch-screen'].hidden)}
});
test('reduced motion shows a still opening and dismisses without an exit animation',async()=>{
 const e=environment(true);assert(e.ids['launch-screen'].classList.contains('is-still'));e.advance(3399);assert(e.api.active);e.advance(1);await e.api.finished;assert(!e.ids['launch-screen'].classList.contains('is-leaving'));
});
test('enabling reduced motion mid-opening stops movement; lock or errors can dismiss twice safely',async()=>{
 const e=environment();e.motion.matches=true;e.motionListeners.get('change')();assert(e.ids['launch-screen'].classList.contains('is-still'));e.api.dismiss();e.api.dismiss();await e.api.finished;assert(!e.api.active);assert.equal(e.timers.size,0);assert(!e.ids.app.inert);
});
test('opening is outside financial app markup and loads before financial initialization',()=>{
 const html=fs.readFileSync(require.resolve('../public/index.html'),'utf8');assert(html.indexOf('id="launch-screen"')<html.indexOf('id="app"'));assert(html.indexOf('src="launch.js"')<html.indexOf('src="app.js"'));assert.match(html,/ما غرسناه بالأمس/);assert.match(html,/بدأ اليوم يؤتي ثماره/);assert.match(html,/translate="no"/);assert(!/DirhayaStorage|localStorage|indexedDB/.test(source));
});

test('final fade keeps content at its measured coordinates until the whole layer is removed',async()=>{
 const e=environment(),screen=e.ids['launch-screen'],content=e.ids['launch-content'];
 const release=e.root.classList.remove;e.root.classList.remove=(...names)=>{assert(screen.removed,'remove the layer before restoring page layout');release(...names)};
 e.advance(3050);assert.equal(content.style.position,'absolute');assert.equal(content.style.left,'48px');assert.equal(content.style.top,'125px');assert.equal(content.style.width,'292px');assert.equal(content.style.height,'549px');assert.equal(content.style.margin,'0');assert(!screen.removed);
 e.advance(349);assert(!screen.removed);e.advance(1);await e.api.finished;assert(screen.removed);assert(screen.classList.contains('is-playing'),'do not reset entrance transforms during handoff');
 const css=fs.readFileSync(require.resolve('../public/launch.css'),'utf8'),exit=css.match(/#launch-screen\.is-leaving\{([^}]+)\}/)[1];
 assert.match(exit,/opacity:0/);assert(!/transform|position|inset|margin|display/.test(exit));assert(!css.includes('@keyframes ghars-depart'));
});
