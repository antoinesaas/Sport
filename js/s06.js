"use strict";
/* ---------- graphiques ---------- */
function lineChart(box,series,yMax,y0=0){const svg=box.querySelector('svg');
 const draw=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W)return;const pts=series.flatMap(s=>s.pts);
  if(!pts.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" class="ax">Pas encore de données</text>`;return}
  let x0=Math.min(...pts.map(p=>p.x)),x1=Math.max(...pts.map(p=>p.x));if(x0===x1){x0-=1;x1+=1}
  const y1=yMax||Math.max(...pts.map(p=>p.y))*1.15||1,L=30,R=34,T=10,Bm=22;
  const X=x=>L+(x-x0)/(x1-x0)*(W-L-R),Y=y=>T+(1-(y-y0)/(y1-y0))*(H-T-Bm);
  let g='';for(let i=0;i<=3;i++){const v=y0+(y1-y0)*i/3,y=Y(v);g+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" style="stroke:var(--line)"/><text x="${L-6}" y="${y+4}" text-anchor="end" class="ax">${Math.round(v)}</text>`}
  for(const s of series){if(!s.pts.length)continue;const d=s.pts.map((p,i)=>(i?'L':'M')+X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join(' ');const lp=s.pts[s.pts.length-1];
   g+=`<path d="${d}" fill="none" style="stroke:${s.c}" stroke-width="2.5" stroke-linejoin="round"/>`+s.pts.map(p=>`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" style="fill:${s.c}"/>`).join('')+`<text x="${X(lp.x)+7}" y="${Y(lp.y)+4}" class="ax" style="fill:${s.c};font-weight:600">${s.df?nf(lp.y,s.df):Math.round(lp.y)}${s.u||''}</text>`}
  const f=series[0].fx;if(f){g+=`<text x="${L}" y="${H-4}" class="ax">${esc(f(x0))}</text><text x="${W-R}" y="${H-4}" text-anchor="end" class="ax">${esc(f(x1))}</text>`}
  svg.innerHTML=g};
 const ro=new ResizeObserver(draw);ro.observe(box);ROs.push(ro)}
function drawCharts(){const st=S.set.start,T=logs('test').sort((a,b)=>a.date<b.date?-1:1),fx=x=>fmt(addD(st,Math.round(x)));
 const pts=k=>[{x:0,y:S.set.init[k]},...T.filter(t=>t[k]).map(t=>({x:diffD(st,t.date),y:t[k]}))];
 const c1=$('#ch1');if(c1)lineChart(c1,[{c:'var(--ink)',pts:pts('push'),fx},{c:'var(--sig)',pts:pts('pull')}]);
 const q=logs('quiz').sort((a,b)=>(a.at||0)-(b.at||0)).slice(-15).map((x,i)=>({x:i,y:x.score/x.total*100}));
 const c2=$('#ch2');if(c2)lineChart(c2,[{c:'var(--k)',pts:q,u:' %'}],100)}

/* ---------- feuille (bas d'écran) ---------- */
let F={};
function openSheet(h){$('#sb').innerHTML=h;$('#sh').classList.add('open')}
function closeSheet(){$('#sh').classList.remove('open');$('#sb').innerHTML=''}
const runForm=v=>`<div><label class="btn sig file">Ajouter la capture Apple Watch<input type="file" accept="image/*" data-cap></label><p class="s m" id="capst">Dans l'app Forme : ouvre l'entraînement, fais une capture du résumé. Les chiffres sont lus sur ton téléphone.</p><img id="cappv" hidden alt="" style="width:100%;max-height:260px;object-fit:contain;border-radius:12px"><div class="g2"><label class="fl"><span>Distance (km)</span><input inputmode="decimal" data-f="km" value="${esc(v.km??'')}"></label><label class="fl"><span>Durée (min)</span><input inputmode="decimal" data-f="min" value="${esc(v.min??'')}"></label><label class="fl"><span>FC moyenne</span><input inputmode="numeric" data-f="hr" value="${esc(v.hr??'')}"></label><label class="fl"><span>Dénivelé (m)</span><input inputmode="numeric" data-f="elev" value="${esc(v.elev??'')}"></label></div></div>`;
function sheetRun(d){F={km:'',min:'',hr:'',kind:'run',date:d||today()};
 openSheet(`<h2>Course ou marche</h2><p class="m s">Depuis ton Apple Watch : une capture ou les chiffres à la main.</p><label class="fl"><span>Date</span><input type="date" data-f="date" value="${F.date}"></label><div class="seg" id="kinds">${Object.entries(KIND).map(([k,l])=>`<button data-a="kind" data-v="${k}" aria-pressed="${F.kind===k}">${l}</button>`).join('')}</div>${runForm(F)}<button class="btn sig" data-a="saverun">Enregistrer</button>`)}
function sheetFree(d){F={text:'',min:'',rpe:'ok',date:d};
 openSheet(`<h2>Séance libre</h2><p class="m s">${esc(cap(fmt(d)))} · en dehors du programme</p><label class="fl"><span>Ce que tu as fait</span><textarea data-f="text" rows="3" placeholder="Ex. 4 × 5 tractions, 4 × 10 pompes, 4 × 1 min de gainage"></textarea></label><label class="fl"><span>Durée (min)</span><input inputmode="numeric" data-f="min"></label><p class="s m">Ressenti</p><div class="seg" id="frpe">${Object.entries(RPE).map(([k,v])=>`<button data-a="frpe" data-v="${k}" aria-pressed="${k==='ok'}">${cap(v)}</button>`).join('')}</div><button class="btn sig" data-a="savefree">Enregistrer</button>`)}
