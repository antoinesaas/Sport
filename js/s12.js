"use strict";
document.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){TAB=t.dataset.tab;try{localStorage.setItem(KEY+'-tab',TAB)}catch(x){}render();window.scrollTo(0,0);return}
 const a=e.target.closest('[data-a]');if(a&&ACT[a.dataset.a]){ACT[a.dataset.a](a,e)}});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.f;if(k)F[k]=e.target.value});
document.addEventListener('change',e=>{if(e.target.matches('[data-import]'))importFile(e.target)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#sh').classList.contains('open'))closeSheet()}});

render();
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
if('serviceWorker' in navigator&&(location.protocol==='https:'))window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!R&&!Q)render()});
