const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('../public/app.js'),'utf8');
function environment(){
 const properties={},classes=new Map(),events=new Map();let frame,frames=0;
 const field={top:200,bottom:244,matches:()=>true,getBoundingClientRect(){return {top:this.top-sheet.scrollTop,bottom:this.bottom-sheet.scrollTop}}};
 const sheet={open:true,scrollTop:0,contains:el=>el===field,getBoundingClientRect:()=>({top:40,bottom:540})};
 const document={activeElement:field,documentElement:{style:{setProperty:(k,v)=>properties[k]=v},classList:{toggle:(k,v)=>classes.set(k,v)}}};
 const viewport={height:900,offsetTop:0,addEventListener:(k,v)=>events.set(k,v)};
 const context={document,sheet,heightFrame:null,lastViewportHeight:null,lastKeyboardOffset:null,innerHeight:900,window:{visualViewport:viewport,addEventListener(){},requestAnimationFrame(fn){frame=fn;return ++frames}}};
 const start=source.indexOf('function keepSheetFocusVisible('),end=source.indexOf('\n\nconst botanical',start);
 vm.runInNewContext(source.slice(start,end),context);
 return {context,viewport,sheet,field,properties,classes,events,flush(){frame()},get frames(){return frames}};
}
test('keyboard resize lifts the bottom sheet to the visible bottom, including Safari viewport panning',()=>{
 const e=environment();e.viewport.height=540;e.events.get('resize')();e.events.get('scroll')();assert.equal(e.frames,1);e.flush();
 assert.equal(e.properties['--keyboard-offset'],'360px');assert.equal(e.properties['--app-height'],'540px');assert(e.classes.get('keyboard-open'));
 e.viewport.offsetTop=40;e.events.get('scroll')();e.flush();assert.equal(e.properties['--keyboard-offset'],'320px');
 assert.equal(900-parseFloat(e.properties['--keyboard-offset']),e.viewport.offsetTop+e.viewport.height);
 e.viewport.height=900;e.viewport.offsetTop=0;e.events.get('resize')();e.flush();assert.equal(e.properties['--keyboard-offset'],'0px');assert.equal(e.classes.get('keyboard-open'),false);
});
test('only the sheet scrolls enough to keep a focused amount or note above the keyboard',()=>{
 const e=environment();e.viewport.height=540;e.field.top=600;e.field.bottom=644;e.context.updateHeight();assert.equal(e.sheet.scrollTop,120);
 e.context.updateHeight();assert.equal(e.sheet.scrollTop,120,'an already visible field must not keep jumping');
 e.field.top=140;e.field.bottom=184;e.context.updateHeight();assert.equal(e.sheet.scrollTop,84);
});
test('keyboard changes leave unfocused fields, outside controls and closed sheets alone',()=>{
 for(const kind of ['no-focus','outside','closed']){
  const e=environment();e.field.top=600;e.field.bottom=644;e.viewport.height=540;
  if(kind==='no-focus')e.context.document.activeElement=null;if(kind==='outside')e.sheet.contains=()=>false;if(kind==='closed')e.sheet.open=false;
  e.context.updateHeight();assert.equal(e.sheet.scrollTop,0,kind);
 }
});
test('mobile sheet uses the keyboard inset as well as the visual viewport height',()=>{
 const css=fs.readFileSync(require.resolve('../public/styles.css'),'utf8');assert.match(css,/#sheet\{top:auto;bottom:var\(--keyboard-offset,0px\);max-height:calc\(var\(--app-height,100dvh\)/);assert.match(css,/html\.keyboard-open #sheet\{padding-bottom:16px\}/);
});
