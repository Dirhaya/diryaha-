/* Ghars opening: presentation only; never reads or writes device records. */
'use strict';
(() => {
 const screen=document.getElementById('launch-screen');
 if(!screen)return;
 const root=document.documentElement,skip=document.getElementById('launch-skip');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let resolve,holdTimer,exitTimer,finished=false;
 const ready=new Promise(done=>{resolve=done});
 const protectedElements=['app','assistant-dock','update-notice'].map(id=>document.getElementById(id)).filter(Boolean);
 const previousInert=protectedElements.map(el=>el.inert);
 function dismiss(){
  if(finished)return;
  finished=true;clearTimeout(holdTimer);clearTimeout(exitTimer);
  // Remove the whole layer before releasing scroll/layout or entrance styles.
  // In particular, do not reset animated children in a visible WebKit frame.
  screen.hidden=true;screen.remove();
  root.classList.remove('ghars-launching','ghars-launch-revealing');
  protectedElements.forEach((el,i)=>{el.inert=previousInert[i]});
  skip.removeEventListener('click',dismiss);
  document.removeEventListener('keydown',onKey);
  reduced.removeEventListener?.('change',onMotion);
  resolve();
 }
 function onKey(event){if(event.key==='Escape')dismiss()}
 function onMotion(){if(reduced.matches)screen.classList.add('is-still')}
 window.GharsLaunch={finished:ready,dismiss,get active(){return !finished}};
 protectedElements.forEach(el=>{el.inert=true});
 root.classList.add('ghars-launching');
 screen.hidden=false;
 if(reduced.matches)screen.classList.add('is-still');
 screen.classList.add('is-playing');
 skip.addEventListener('click',dismiss);
 document.addEventListener('keydown',onKey);
 reduced.addEventListener?.('change',onMotion);
 holdTimer=setTimeout(()=>{
  if(reduced.matches){dismiss();return}
  const content=screen.querySelector('.launch-content');
  if(content){
   const bounds=content.getBoundingClientRect(),frame=screen.getBoundingClientRect();
   Object.assign(content.style,{position:'absolute',left:(bounds.left-frame.left)+'px',top:(bounds.top-frame.top)+'px',width:bounds.width+'px',height:bounds.height+'px',margin:'0'});
  }
  root.classList.add('ghars-launch-revealing');
  screen.classList.add('is-leaving');
  exitTimer=setTimeout(dismiss,350);
 },reduced.matches?3400:3050);
})();
