(function(doc){
'use strict';
const root=doc.getElementById('app-mini');if(!root)return;
const modes=[...root.querySelectorAll('[data-mini-mode]')],panels=[...root.querySelectorAll('[data-mini-panel]')],rooms=[...root.querySelectorAll('[data-mini-zone]')];
const output=doc.getElementById('app-mini-state'),lockButton=doc.getElementById('app-mini-lockbtn'),caseBox=root.querySelector('.app-mini-case');
if(modes.length!==2||panels.length!==2||rooms.length!==4||!output||!lockButton||!caseBox)return;
const lights=[true,false,true,false];let mode='lighting',locked=true;
function render(){
 modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.miniMode===mode)));
 panels.forEach(p=>{p.hidden=p.dataset.miniPanel!==mode});
 rooms.forEach((b,i)=>{b.classList.toggle('is-on',lights[i]);b.setAttribute('aria-pressed',String(lights[i]));b.setAttribute('aria-label','空間 '+String.fromCharCode(65+i)+(lights[i]?' 開啟':' 關閉'))});
 caseBox.classList.toggle('is-unlocked',!locked);lockButton.setAttribute('aria-pressed',String(!locked));lockButton.textContent=locked?'模擬解鎖':'模擬上鎖';
 output.textContent=mode==='lighting'?String(lights.filter(Boolean).length).padStart(2,'0')+' / 04 LIGHTS ON':locked?'STATUS / LOCKED':'STATUS / UNLOCKED';
}
modes.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.miniMode;render()}));
rooms.forEach((b,i)=>b.addEventListener('click',()=>{lights[i]=!lights[i];render()}));
lockButton.addEventListener('click',()=>{locked=!locked;render()});render();
})(document);
