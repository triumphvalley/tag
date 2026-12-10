/* ================= CLAUDE ULTRA CODE · build 2 =================
   Hangs onto the extension points of index.html (xMap, xTick, xWorld, xScreen, xMini, xLights)
   and wraps a few functions. index.html itself never loads this file. */
const U={shake:0,radarT:0,arrowsT:0,parts:[],rings:[],cc:0,zoom:1,portals:[],pcd:0,sonarK:-1,
 pads:[],padCd:0,air:0,tram:null,stun:0,bellT:0,clT:0,chT:0,heli:null,spotted:[],spMe:0,splats:[],itRef:null,splT:0,flies:[]};
function burst(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*180;U.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.6+Math.random()*.5,col})}if(U.parts.length>400)U.parts.splice(0,U.parts.length-400)}
const uFree=i=>reach[i]&&!grid[i]&&treeAt[i]<0&&belt[i]<0&&!carHome[i]&&ground[i]!==5&&ground[i]!==6;
const uRun=()=>AU.c&&AU.c.state==='running'&&me;
/* ---- per map: portals, jump pads, tram line, fireflies ---- */
xMap=()=>{const seed=MAPS[mapNo],r=rng(seed*31+7),pts=[];
 for(let a=0;a<600&&pts.length<4;a++){const x=1+Math.floor(r()*(GW-2)),y=1+Math.floor(r()*(GH-2));if(!uFree(y*GW+x))continue;if(pts.some(p=>Math.hypot(p.tx-x,p.ty-y)<(pts.length%2?14:9)))continue;pts.push({tx:x,ty:y,x:(x+.5)*T,y:(y+.5)*T})}
 U.portals=pts.map((p,k)=>({...p,to:k^1,col:k<2?'190,90,255':'60,220,255'}));for(const p of U.portals){p.rg=T*2;p.a=0;p.fov=6.283;p.p=beam(p)}
 // jump pads
 U.pads=[];for(let a=0;a<500&&U.pads.length<5;a++){const x=1+Math.floor(r()*(GW-2)),y=1+Math.floor(r()*(GH-2));if(!uFree(y*GW+x))continue;
  const P={x:(x+.5)*T,y:(y+.5)*T};if([...U.pads,...U.portals].some(q=>Math.hypot(q.x-P.x,q.y-P.y)<T*6))continue;U.pads.push(P)}
 // tram: longest straight road row
 let best=null;for(let y=1;y<GH-1;y++){let s=-1;for(let x=0;x<=GW;x++){const ok=x<GW&&ground[y*GW+x]===1&&!grid[y*GW+x];if(ok&&s<0)s=x;if(!ok&&s>=0){if(x-s>=12&&(!best||x-s>best.n))best={y,x0:s,n:x-s};s=-1}}}
 U.tram=best?{y:(best.y+.5)*T,x0:(best.x0+1.6)*T,x1:(best.x0+best.n-1.6)*T,x:0,dir:1,L:T*2.6,Wd:T*.42}:null;
 // fireflies around park trees
 U.flies=[];const pk=trees.filter(t=>ground[Math.floor(t.y/T)*GW+Math.floor(t.x/T)]===0);
 for(let i=0;i<Math.min(34,pk.length*3);i++){const t=pk[Math.floor(r()*pk.length)];U.flies.push({hx:t.x+(r()-.5)*T*2,hy:t.y+(r()-.5)*T*2,x:t.x,y:t.y,ox:0,oy:0,ph:r()*6.28})}};
/* ---- per round ---- */
const _wxRound=wxRound;wxRound=g=>{_wxRound(g);U.rings=[];U.sonarK=-1;U.splats=[];U.itRef=null;U.stun=0;U.air=0};
/* ---- shared, time-driven helicopter and tram (same on every phone) ---- */
function heliPos(now){const t=now/1000,hx=GW*T*(.5+.36*Math.sin(t*.07)),hy=GH*T*(.5+.34*Math.sin(t*.053+1.3)),a=t*.55;return{hx,hy,sx:hx+Math.cos(a)*T*2.6,sy:hy+Math.sin(a)*T*2.6,a:t*.07}}
function tramPos(now){const m=U.tram;if(!m)return null;const len=m.x1-m.x0,per=len/230+3,u=(now/1000)%(per*2);
 let f,dir;if(u<per){f=Math.min(1,Math.max(0,(u-1.5)/(per-3)));dir=1}else{f=1-Math.min(1,Math.max(0,(u-per-1.5)/(per-3)));dir=-1}
 const ease=f*f*(3-2*f);return{x:m.x0+len*ease,y:m.y,dir,mov:f>0&&f<1}}
/* ---- every frame ---- */
xTick=(dt,others,ents)=>{const now=sharedNow(),all=[...ents.map(e=>({e,x:e.x,y:e.y,it:e.it,cv:e.cv})),...others.map(r=>({e:r,x:r.x,y:r.y,it:r.q.it,cv:r.q.cv}))];
 // sonar every 15 s
 const sk=phase==='play'?Math.floor((now-gs-COUNT)/15000):-1;if(sk>=1&&sk!==U.sonarK){U.sonarK=sk;const itE=all.find(a=>a.it);
  if(itE){if(itE.e===me){U.arrowsT=1.8;flash('SONAR',false)}else U.rings.push({x:itE.x,y:itE.y,t:tm});
   if(uRun()){const d=pd(itE.x,itE.y,T*40)||AU.m;tone(AU.c.currentTime,1250,.9,'sine',.22,d,1180);tone(AU.c.currentTime+.25,1250,.6,'sine',.08,d,1180)}}}
 for(const k of ['radarT','arrowsT','pcd','padCd','air','stun'])if(U[k]>0)U[k]-=dt;U.shake*=Math.exp(-dt*9);
 // portals
 if(me.cv<0&&U.pcd<=0)for(const p of U.portals)if(Math.hypot(p.x-me.x,p.y-me.y)<20){const q=U.portals[p.to],sp=Math.hypot(me.vx,me.vy)||1;burst(me.x,me.y,p.col,24);
  me.x=q.x+me.vx/sp*30;me.y=q.y+me.vy/sp*30;collideWalls(me);cam.x=me.x;cam.y=me.y;U.pcd=1.4;sfx('portal');burst(me.x,me.y,q.col,24);U.shake=6;break}
 for(const b of bots){if((b.pcd=(b.pcd||0)-dt)>0)continue;for(const p of U.portals)if(Math.hypot(p.x-b.x,p.y-b.y)<20){const q=U.portals[p.to];b.x=q.x+20;b.y=q.y;collideWalls(b);b.pcd=3;b.next=null;break}}
 // jump pads: launch!
 if(me.cv<0&&U.padCd<=0&&phase!=='break')for(const p of U.pads)if(Math.hypot(p.x-me.x,p.y-me.y)<18){WX.dashT=.5;U.air=.5;U.padCd=1.2;sfx('pad');burst(p.x,p.y,'255,220,80',26);U.shake=Math.max(U.shake,5);break}
 // tram
 const tp=tramPos(now);if(tp&&U.tram){U.tram.x=tp.x;U.tram.dir=tp.dir;U.tram.mov=tp.mov;const m=U.tram;
  const hit=o=>Math.abs(o.x-tp.x)<m.L/2+R&&Math.abs(o.y-tp.y)<m.Wd+R;
  if(tp.mov&&hit(me)&&phase==='play'){const s=me.y<tp.y?-1:1;me.y=tp.y+s*(m.Wd+R+3);me.x+=tp.dir*20;collideWalls(me);if(me.cv<0){U.stun=.9;flash('TRAM!',true)}U.shake=14;sfx('tram');burst(me.x,me.y,'255,200,90',22)}
  for(const b of bots)if(tp.mov&&hit(b)){const s=b.y<tp.y?-1:1;b.y=tp.y+s*(m.Wd+R+3);collideWalls(b);b.next=null}
  const d=Math.hypot(tp.x-me.x,tp.y-me.y);if(tp.mov&&uRun()&&d<T*14){if((U.clT-=dt)<=0){U.clT=.32;const g=pd(tp.x,tp.y,T*14);if(g){noise(AU.c.currentTime,.07,.35,380,2,'bandpass',g);tone(AU.c.currentTime,55,.2,'sine',.15,g,45)}}
   if(d<T*6&&(tp.x-me.x)*tp.dir<0&&(U.bellT-=dt)<=0){U.bellT=1.6;const g=pd(tp.x,tp.y,T*14);if(g)for(let i=0;i<2;i++)tone(AU.c.currentTime+i*.18,1568,.35,'triangle',.12,g,1560)}}}
 // police helicopter
 const h=U.heli=heliPos(now);U.spotted=phase==='play'?all.filter(a=>Math.hypot(a.x-h.sx,a.y-h.sy)<T*2.2&&a.cv<0):[];
 const meSp=U.spotted.some(a=>a.e===me);if(meSp&&!U.spMe){flash('SPOTTED BY THE CHOPPER',true);sfx('spotted')}U.spMe=meSp;
 if(uRun()&&(U.chT-=dt)<=0){U.chT=.1;const g=pd(h.hx,h.hy,T*24);if(g)noise(AU.c.currentTime,.06,.5,160,1,'lowpass',g)}
 // graffiti where someone gets tagged
 const itE=all.find(a=>a.it);if(itE&&U.itRef&&itE.e!==U.itRef&&phase==='play'&&tm-U.splT>1){U.splT=tm;const cs=['255,79,216','60,220,255','182,255,92','255,211,80','160,110,255'];
  U.splats.push({x:itE.x,y:itE.y,col:cs[Math.floor(Math.random()*cs.length)],r:16+Math.random()*8,s:Math.random()*1e4,a:Math.random()*6.28,t:tm});if(U.splats.length>40)U.splats.shift();
  if(uRun()){const g=pd(itE.x,itE.y,T*20);if(g)noise(AU.c.currentTime,.5,.4,5000,.7,'highpass',g)}}
 if(itE)U.itRef=itE.e;
 // fireflies scatter when someone walks by
 for(const f of U.flies){f.ph+=dt;let tx=f.hx+Math.sin(f.ph*.7)*T*.8,ty=f.hy+Math.cos(f.ph*.53)*T*.8;for(const a of all){const dx=f.x-a.x,dy=f.y-a.y,d=Math.hypot(dx,dy);if(d<T*1.6){tx+=dx/d*T*2.2;ty+=dy/d*T*2.2}}
  f.x+=(tx-f.x)*Math.min(1,dt*1.8);f.y+=(ty-f.y)*Math.min(1,dt*1.8)}
 // close call
 const itX=all.find(a=>a.it);if(itX&&!me.it&&phase==='play'){const g=bodyGap(me,itX.e===me||!itX.e.q?itX.e:{x:itX.x,y:itX.y,a:itX.e.a,cv:itX.cv});
  if(g<22)U.cc=1;else if(U.cc&&g>110){U.cc=0;flash('CLOSE CALL!',false);sfx('close');burst(me.x,me.y,'125,255,176',20)}}else U.cc=0;
 for(const p of U.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-dt*3);p.vy*=Math.exp(-dt*3);p.l-=dt}U.parts=U.parts.filter(p=>p.l>0);
 // juice: shake + speed zoom
 CAMX=(Math.random()-.5)*U.shake;CAMY=(Math.random()-.5)*U.shake;const sp=Math.hypot(me.vx,me.vy);U.zoom+=((1-.16*Math.min(1,sp/CMAX))-U.zoom)*Math.min(1,dt*2);S=SB*U.zoom};
/* stunned by the tram: no input for a moment */
const _input=input;input=()=>U.stun>0?[0,0]:_input();
/* ---- extra lights: portals, decoys, chopper searchlight, tram headlight, fireflies ---- */
xLights=()=>{if(!playing)return[];const L=U.portals.filter(l=>inView(l.x,l.y,l.rg));
 for(const f of effects)if(f.k==='d'&&age(f)<8000)L.push(mkLight({x:f.x,y:f.y,a:f.a0+tm*1.4,it:false},false,false));
 const h=U.heli;if(h&&inView(h.sx,h.sy,T*3))L.push({x:h.sx,y:h.sy,amb:T*2.3,p:null});
 const m=U.tram;if(m&&m.mov&&inView(m.x,m.y,RANGE)){const l={x:m.x+m.dir*m.L/2,y:m.y,a:m.dir>0?0:Math.PI,rg:T*4,fov:.7,col:'255,240,200'};l.p=beam(l);L.push(l)}
 let n=0;for(const f of U.flies)if(n<12&&inView(f.x,f.y,T)){n++;L.push({x:f.x,y:f.y,amb:T*.5*(.7+.3*Math.sin(f.ph*4)),p:null})}
 return L};
/* ---- world layer ---- */
xWorld=()=>{const n=tm;
 // graffiti
 for(const s of U.splats){if(!inView(s.x,s.y,40))continue;const r=rng(Math.floor(s.s)),k=Math.min(1,(n-s.t)*6);ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=`rgba(${s.col},.55)`;ctx.beginPath();for(let i=0;i<14;i++){const a=i/14*6.283,rr=s.r*k*(.6+r()*.7);ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();
  for(let i=0;i<6;i++){const a=r()*6.28,d=s.r*k*(1+r()*.8);ctx.beginPath();ctx.arc(Math.cos(a)*d,Math.sin(a)*d,1.5+r()*3,0,7);ctx.fill()}
  ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(${s.col},.9)`;ctx.font='12px "Rubik Mono One",sans-serif';ctx.textAlign='center';ctx.fillText('TAG!',0,4);ctx.restore()}
 // jump pads
 for(const p of U.pads){if(!inView(p.x,p.y,30))continue;const pu=.5+.5*Math.sin(n*5);ctx.fillStyle='rgba(40,30,0,.8)';ctx.beginPath();ctx.arc(p.x,p.y,16,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(255,220,80,${.5+.5*pu})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,13,0,7);ctx.stroke();ctx.fillStyle='#ffdc50';ctx.beginPath();ctx.moveTo(p.x,p.y-8);ctx.lineTo(p.x+6,p.y+1);ctx.lineTo(p.x-6,p.y+1);ctx.fill();ctx.fillRect(p.x-2,p.y,4,6)}
 // tram rails + tram
 const m=U.tram;if(m){ctx.strokeStyle='rgba(150,150,160,.5)';ctx.lineWidth=2;for(const o of [-9,9]){ctx.beginPath();ctx.moveTo(m.x0-T*1.5,m.y+o);ctx.lineTo(m.x1+T*1.5,m.y+o);ctx.stroke()}
  if(inView(m.x,m.y,m.L)){ctx.save();ctx.translate(m.x,m.y);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(-m.L/2+3,-m.Wd+5,m.L,m.Wd*2);ctx.fillStyle='#d8c13a';ctx.fillRect(-m.L/2,-m.Wd,m.L,m.Wd*2);
   ctx.fillStyle='#2a2a2a';ctx.fillRect(-m.L/2,-3,m.L,6);ctx.fillStyle='rgba(255,236,170,.85)';for(let i=0;i<5;i++)ctx.fillRect(-m.L/2+8+i*(m.L-16)/5,-m.Wd+4,(m.L-16)/5-6,m.Wd-8);
   ctx.fillStyle='#fff';ctx.font='bold 10px Rubik,sans-serif';ctx.textAlign='center';ctx.fillText('TRAM 7',0,m.Wd-4);ctx.restore()}}
 // fireflies
 ctx.globalCompositeOperation='lighter';for(const f of U.flies){if(!inView(f.x,f.y,10))continue;const b=.5+.5*Math.sin(f.ph*4);ctx.fillStyle=`rgba(210,255,120,${.35+.6*b})`;ctx.beginPath();ctx.arc(f.x,f.y,2.2,0,7);ctx.fill()}
 // portals
 for(const p of U.portals){if(!inView(p.x,p.y,60))continue;ctx.save();ctx.translate(p.x,p.y);for(let k=0;k<3;k++){ctx.rotate(n*(1.5+k*.7)*(k%2?-1:1));ctx.strokeStyle=`rgba(${p.col},${.8-k*.2})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,15+k*5,0,4.2);ctx.stroke()}
  ctx.fillStyle=`rgba(${p.col},.35)`;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.restore()}
 ctx.globalCompositeOperation='source-over';
 // decoys
 for(const f of effects)if(f.k==='d'&&age(f)<8000){const x=f.x,y=f.y,a=f.a0+tm*1.4;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x+2,y+5,R,R*.8,0,0,7);ctx.fill();
  ctx.fillStyle='#9a9a9a';ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='600 11px Rubik,sans-serif';ctx.textAlign='center';ctx.fillText('???',x,y-R-9);
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#1d1d1d';ctx.fillRect(R-5,-4,13,8);ctx.restore()}
 // airborne ring under me
 if(U.air>0&&me){const k=U.air/.5;ctx.strokeStyle=`rgba(255,220,80,${k})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(me.x,me.y,R+10*(1-k)+4,0,7);ctx.stroke()}
 // sonar rings
 for(const r of U.rings){const a=n-r.t;if(a>2.2||r.g)continue;for(let k=0;k<3;k++){const q=a-k*.25;if(q<0)continue;ctx.strokeStyle=`rgba(255,60,60,${Math.max(0,.9-q/2)})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(r.x,r.y,20+q*220,0,7);ctx.stroke()}
  ctx.fillStyle='#ff3b3b';ctx.beginPath();ctx.arc(r.x,r.y,8,0,7);ctx.fill()}U.rings=U.rings.filter(r=>n-r.t<2.2);
 // chopper: searchlight rim + body in the sky
 const h=U.heli;if(h){ctx.strokeStyle='rgba(200,230,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.sx,h.sy,T*2.2,0,7);ctx.stroke();
  if(inView(h.hx,h.hy,80)){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(h.hx+26,h.hy+34,26,11,h.a,0,7);ctx.fill();ctx.save();ctx.translate(h.hx,h.hy);ctx.rotate(h.a);
   ctx.fillStyle='#1b2333';ctx.beginPath();ctx.ellipse(0,0,24,11,0,0,7);ctx.fill();ctx.fillRect(-42,-3,22,6);ctx.fillStyle='#4a6fa5';ctx.beginPath();ctx.ellipse(10,0,9,7,0,0,7);ctx.fill();
   ctx.fillStyle=Math.sin(n*12)>0?'#ff3030':'#3070ff';ctx.beginPath();ctx.arc(-4,0,3,0,7);ctx.fill();
   ctx.rotate(n*28);ctx.strokeStyle='rgba(200,200,210,.45)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(40,0);ctx.moveTo(0,-40);ctx.lineTo(0,40);ctx.stroke();ctx.restore()}}
 ctx.globalCompositeOperation='lighter';for(const p of U.parts){ctx.fillStyle=`rgba(${p.col},${Math.min(1,p.l*1.6)})`;ctx.fillRect(p.x-2,p.y-2,4,4)}ctx.globalCompositeOperation='source-over'};
/* ---- screen layer: radar + sonar arrows ---- */
xScreen=view=>{if(!playing||!me)return;const tgt=U.radarT>0?view.filter(e=>e!==me):U.arrowsT>0?view.filter(e=>e!==me&&!e.it):[];
 for(const e of tgt){const dx=e.x-me.x,dy=e.y-me.y,a=Math.atan2(dy,dx),d=Math.hypot(dx,dy),rr=Math.min(W,H)*.36;ctx.save();ctx.translate(W/2+Math.cos(a)*rr,H/2+Math.sin(a)*rr);ctx.rotate(a);
  ctx.fillStyle=U.radarT>0?'rgba(125,255,176,.9)':'rgba(255,80,80,.9)';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-9);ctx.lineTo(-4,0);ctx.lineTo(-8,9);ctx.closePath();ctx.fill();
  ctx.rotate(-a);ctx.fillStyle='#fff';ctx.font='600 10px Rubik,sans-serif';ctx.textAlign='center';ctx.fillText(Math.round(d/T)+'m',0,22);ctx.restore()}
 if(U.stun>0){ctx.fillStyle=`rgba(255,200,90,${.25*U.stun})`;ctx.fillRect(0,0,W,H)}};
/* ---- minimap: portals, pads, tram, chopper, players it spots ---- */
xMini=x=>{for(const p of U.portals){x.fillStyle=`rgb(${p.col})`;x.fillRect(p.x/16-2,p.y/16-2,4,4)}x.fillStyle='#ffdc50';for(const p of U.pads)x.fillRect(p.x/16-1.5,p.y/16-1.5,3,3);
 const m=U.tram;if(m){x.fillStyle='#d8c13a';x.fillRect(m.x/16-4,m.y/16-1.5,8,3)}
 const h=U.heli;if(h){x.strokeStyle='rgba(200,230,255,.8)';x.beginPath();x.arc(h.sx/16,h.sy/16,T*2.2/16,0,7);x.stroke();
  x.fillStyle='#ff3b3b';for(const a of U.spotted)if(a.e!==me){x.beginPath();x.arc(a.x/16,a.y/16,2.6,0,7);x.fill()}}};
/* ---- items, effects, sounds ---- */
FXK.push('d');
const _startFx=startFx;startFx=(k,x,y)=>{_startFx(k,x,y);const f=effects[effects.length-1];if(f)f.a0=Math.random()*6.28;if(k==='d'){sfx('decoy');burst(x,y,'255,122,217',18)}};
const _tagFx=tagFx;tagFx=(o,isMe)=>{U.shake=Math.max(U.shake,isMe?16:8);if(isMe)burst(me.x,me.y,'255,70,60',30);_tagFx(o,isMe)};
const _sfx=sfx;sfx=k=>{const c=AU.c;if(!c)return;const t=c.currentTime;
 if(k==='portal'){tone(t,220,.5,'sine',.15,null,1300);tone(t+.05,660,.45,'triangle',.06,null,110);noise(t,.4,.12,3000,4);return}
 if(k==='radar'){for(let i=0;i<3;i++)tone(t+i*.12,1400+i*300,.1,'sine',.08);return}
 if(k==='decoy'){tone(t,500,.3,'square',.05,null,250);noise(t,.2,.12,2000,2);return}
 if(k==='close'){tone(t,880,.12,'square',.07);tone(t+.1,1320,.2,'square',.07);return}
 if(k==='pad'){tone(t,180,.35,'square',.1,null,900);tone(t+.04,360,.3,'sine',.1,null,1500);noise(t,.25,.2,1800,1);return}
 if(k==='tram'){noise(t,.5,.6,500,1);tone(t,90,.5,'sawtooth',.2,null,40);tone(t,1568,.4,'triangle',.1);return}
 if(k==='spotted'){for(let i=0;i<4;i++)tone(t+i*.22,i%2?650:950,.2,'square',.06);return}
 if(k==='crash')U.shake=Math.max(U.shake,10);_sfx(k)};
/* ---- build 3: the wild side (boar, skunks, swan, pigeon bombs, dog finds goodies) ---- */
U.zoo=[];U.stink=new Map();U.poop=0;
const _xMap3=xMap;xMap=()=>{_xMap3();U.zoo=[];const r=rng(MAPS[mapNo]*71+3);
 const tl=f=>{const o=[];for(let i=0;i<GW*GH;i++)if(!grid[i]&&reach[i]&&f(i))o.push(i);return o},pick=a=>a.length?a[Math.floor(r()*a.length)]:-1;
 const put=(k,z,i,o)=>{if(i<0)return;const x=(i%GW+.5)*T,y=(Math.floor(i/GW)+.5)*T;U.zoo.push({k,z,x,y,hx:x,hy:y,tx:x,ty:y,a:r()*6.28,t:0,ph:r()*6,mv:0,cd:0,...o})};
 const grass=tl(i=>ground[i]===0&&!carHome[i]),water=[];for(let i=0;i<GW*GH;i++)if(ground[i]===5&&!grid[i])water.push(i);
 put('boar','boar',pick(grass));put('skunk','skunk',pick(grass));put('skunk','skunk',pick(grass));if(water.length>8)put('duck','swan',pick(water))};
function uPeople(others){return [me,...bots].map(e=>({x:e.x,y:e.y,e,car:e.cv>=0})).concat(others.map(r=>({x:r.x,y:r.y,e:r,car:r.q.cv>=0})))}
function uKnock(p,fx,fy,why){const q=Math.hypot(fx,fy)||1;if(p.e===me){if(me.cv>=0)return;me.x+=fx/q*40;me.y+=fy/q*40;collideWalls(me);U.stun=Math.max(U.stun,1);U.shake=14;flash(why,true);burst(me.x,me.y,'255,200,120',20)}
 else if(p.e.bot){p.e.x+=fx/q*40;p.e.y+=fy/q*40;collideWalls(p.e);p.e.next=null}}
const _xTick3=xTick;xTick=(dt,others,ents)=>{_xTick3(dt,others,ents);const ppl=uPeople(others),au=uRun();
 for(const a of U.zoo){a.ph+=dt;a.cd-=dt;let near=null,nd=1e9;for(const p of ppl){if(p.car)continue;const d=Math.hypot(p.x-a.x,p.y-a.y);if(d<nd){nd=d;near=p}}
  if(a.z==='boar'){if(a.ch>0){a.ch-=dt;const nx=a.x+Math.cos(a.a)*330*dt,ny=a.y+Math.sin(a.a)*330*dt;if(aniOk('boar',nx,ny)){a.x=nx;a.y=ny}else a.ch=0;a.mv=1;
    for(const p of ppl)if(!p.car&&Math.hypot(p.x-a.x,p.y-a.y)<R+12&&!(p.hitT>0)){uKnock(p,Math.cos(a.a),Math.sin(a.a),'BOAR!');a.ch=0;a.cd=4}continue}
   if(near&&nd<T*3.2&&a.cd<=0){a.a=Math.atan2(near.y-a.y,near.x-a.x);a.ch=1.1;a.cd=3;if(au){const g=pd(a.x,a.y,T*14);if(g){noise(AU.c.currentTime,.4,.4,300,1.5,'bandpass',g);tone(AU.c.currentTime,110,.4,'sawtooth',.12,g,70)}}continue}}
  if(a.z==='skunk'&&near&&nd<T*1.3&&a.cd<=0){a.cd=9;U.rings.push({x:a.x,y:a.y,t:tm,g:1});for(const p of ppl)if(Math.hypot(p.x-a.x,p.y-a.y)<T*1.9){U.stink.set(p.e,tm+10);if(p.e===me)flash('YOU STINK! Everyone can see you',true)}
   if(au){const g=pd(a.x,a.y,T*12);if(g)noise(AU.c.currentTime,.8,.35,2500,.5,'highpass',g)}}
  if(a.z==='swan'&&near&&nd<T*4&&groundAt(near.x,near.y)===5){aniMove(a,near.x,near.y,150,dt,false);if(nd<R+10&&a.cd<=0){a.cd=2.5;uKnock(near,near.x-a.x,near.y-a.y,'HONK!');if(au){const g=pd(a.x,a.y,T*12);if(g)for(const o of [0,.2])tone(AU.c.currentTime+o,420,.18,'sawtooth',.14,g,300)}}continue}
  if((a.t-=dt)<=0)aniWander(a,T*3);aniMove(a,a.tx,a.ty,a.z==='boar'?50:a.z==='skunk'?30:40,dt,false)}
 // stink trail, visible in the dark
 for(const [e,t] of U.stink){if(tm>t){U.stink.delete(e);continue}if(Math.random()<dt*14)U.parts.push({x:e.x+(Math.random()-.5)*16,y:e.y+(Math.random()-.5)*16,vx:(Math.random()-.5)*20,vy:-20,l:1.2,col:'140,255,80'})}
 // pigeons bomb you from above
 if(U.poop>0)U.poop-=dt;for(const a of ANI.a)if(a.k==='pigeon'&&a.fly>0&&Math.hypot(a.x-me.x,a.y-me.y)<22&&U.poop<=0&&Math.random()<.35){U.poop=3;flash('Pigeon got you!',false);if(au)tone(AU.c.currentTime,900,.1,'sine',.08,null,300)}
 // a companion dog sometimes digs up a goodie
 const d=ANI.mine>=0?ANI.dogs[ANI.mine]:null;if(d&&phase==='play'){d.dig=(d.dig||14)-dt;if(d.dig<=0){d.dig=22+Math.random()*10;if(!item){const ks=Object.keys(ITEMS);item=ks[Math.floor(Math.random()*ks.length)];updItem();flash(d.name+' dug up '+ITEMS[item].n+'!',false);burst(d.x,d.y,'255,211,107',16);aniSnd('happy')}}}};
const _aniDraw3=aniDraw;aniDraw=()=>{_aniDraw3();for(const a of U.zoo){if(!inView(a.x,a.y,30))continue;ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.a);
  const E=(x,y,rx,ry,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill()};ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(2,3,12,7,0,0,7);ctx.fill();
  if(a.z==='boar'){E(0,0,13,7.5,'#4a3426');E(11,0,6,5,'#5a4030');E(16,0,2.6,3,'#c99');ctx.fillStyle='#eee';for(const s of [-1,1])ctx.fillRect(14,s*3.5-.7,4,1.4);if(a.ch>0){ctx.fillStyle='#ff3b3b';ctx.font='bold 14px Rubik';ctx.textAlign='center';ctx.rotate(-a.a);ctx.fillText('!',0,-14)}}
  else if(a.z==='skunk'){E(-10,0,7,5,'#111');E(-12,0,5,1.6,'#f2f2f2');E(0,0,7,4.5,'#1a1a1a');ctx.fillStyle='#f2f2f2';ctx.fillRect(-6,-1,12,2);E(6,0,3.5,3.2,'#1a1a1a')}
  else{E(0,0,10,6.5,'#f4f4f0');ctx.strokeStyle='#f4f4f0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(6,0);ctx.quadraticCurveTo(12,-6,14,0);ctx.stroke();E(15,0,1.8,1.2,'#e07020')}
  ctx.restore()}};
const _xWorld3=xWorld;xWorld=v=>{_xWorld3(v);for(const r of U.rings)if(r.g){const a=tm-r.t;if(a<2){ctx.fillStyle=`rgba(140,255,80,${.35*(1-a/2)})`;ctx.beginPath();ctx.arc(r.x,r.y,T*1.9*Math.min(1,a*3),0,7);ctx.fill()}}};
const _xScreen3=xScreen;xScreen=v=>{_xScreen3(v);if(U.poop>1.2){ctx.fillStyle=`rgba(240,240,230,${Math.min(.9,(U.poop-1.2)*.6)})`;ctx.beginPath();ctx.ellipse(W*.7,H*.3,38,28,.4,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(W*.7+28,H*.3+30,9,7,0,0,7);ctx.fill()}};
/* ---- build 4: banana peels, disco fountains, fireworks finale, ice-cream truck, raccoon thieves ---- */
U.disco=[];U.truck=null;U.spin=0;U.icCd=0;U.jT=0;U.fwK=-1;
FXK.push('b');
const _startFx4=startFx;startFx=(k,x,y)=>{_startFx4(k,x,y);if(k==='b'&&uRun())tone(AU.c.currentTime,700,.12,'triangle',.06,null,400)};
const _xMap4=xMap;xMap=()=>{_xMap4();U.disco=[];for(let i=0;i<GW*GH;i++)if(grid[i]===5)U.disco.push({x:(i%GW+.5)*T,y:(Math.floor(i/GW)+.5)*T});
 let best=null;for(let x=1;x<GW-1;x++){let s=-1;for(let y=0;y<=GH;y++){const ok=y<GH&&ground[y*GW+x]===1&&!grid[y*GW+x];if(ok&&s<0)s=y;if(!ok&&s>=0){if(y-s>=10&&(!best||y-s>best.n))best={x,y0:s,n:y-s};s=-1}}}
 U.truck=best?{x:(best.x+.5)*T,y0:(best.y0+1.5)*T,y1:(best.y0+best.n-1.5)*T,y:0,dir:1}:null};
const discoOn=now=>playing&&phase==='play'&&((now-gs-COUNT)%40000)>30000;
const fwOn=now=>playing&&phase==='play'&&re-now<25000&&re-now>4000;
function fwBursts(now){const o=[];if(!fwOn(now))return o;const k=Math.floor(now/1500);for(let j=k-1;j<=k;j++){const r=rng(j*7+11);for(let n=0;n<2;n++){const t0=j*1500+r()*700,a=now-t0;
  if(a>=0&&a<1600)o.push({x:(2+r()*(GW-4))*T,y:(2+r()*(GH-4))*T,a,col:['255,80,200','80,230,255','255,211,80','160,255,120','255,90,70'][Math.floor(r()*5)],id:j*2+n})}}return o}
function truckPos(now){const m=U.truck;if(!m)return null;const len=m.y1-m.y0,per=len/85,u=(now/1000)%(per*2);return u<per?{y:m.y0+len*u/per,dir:1}:{y:m.y1-len*(u-per)/per,dir:-1}}
const JING=[784,880,784,659,698,784,880,0,880,988,1047,988,880,784,0,0];
const _xTick4=xTick;xTick=(dt,others,ents)=>{_xTick4(dt,others,ents);const now=sharedNow(),au=uRun();
 // banana peels
 if(U.spin>0){U.spin-=dt;me.a+=dt*16}
 for(const f of effects){if(f.k!=='b'||f.used||age(f)<1200||age(f)>40000)continue;
  if(me.cv<0&&Math.hypot(me.x-f.x,me.y-f.y)<16){f.used=1;U.stun=Math.max(U.stun,1.2);U.spin=1.1;U.shake=10;flash('SLIPPED!',true);if(au){noise(AU.c.currentTime,.3,.3,2500,1);tone(AU.c.currentTime,900,.6,'sine',.1,null,200)}continue}
  for(const b of bots)if(Math.hypot(b.x-f.x,b.y-f.y)<16){f.used=1;b.frz=Math.max(b.frz,b.it?b.frz:0);b.x+=30;collideWalls(b);b.next=null;break}}
 // disco beat
 if(discoOn(now)&&au){const k=Math.floor(now/500);if(k!==U.dk){U.dk=k;for(const d of U.disco){const g=pd(d.x,d.y,T*16);if(g){tone(AU.c.currentTime,60,.25,'sine',.5,g,40);if(k%2)noise(AU.c.currentTime,.05,.2,8000,1,'highpass',g)}}}}
 // fireworks
 for(const b of fwBursts(now))if(b.a<60&&U.fwK!==b.id){U.fwK=b.id;if(au){const g=pd(b.x,b.y,T*30);if(g){noise(AU.c.currentTime,1.2,.6,180,.8,'lowpass',g);noise(AU.c.currentTime+.05,.8,.25,3000,.5,'highpass',g)}}}
 // ice-cream truck
 const tp=truckPos(now);if(tp&&U.truck){U.truck.y=tp.y;U.truck.dir=tp.dir;const m=U.truck;if(U.icCd>0)U.icCd-=dt;
  if(au&&(U.jT-=dt)<=0){U.jT=.2;const n=JING[Math.floor(now/200)%JING.length],g=n&&pd(m.x,m.y,T*16);if(g)tone(AU.c.currentTime,n,.17,'triangle',.12,g,n)}
  if(me.cv<0&&U.icCd<=0&&Math.abs(me.x-m.x)<34&&Math.abs(me.y-m.y)<44&&phase==='play'){U.icCd=25;if(!item){item='speed';updItem()}else me.spT=Math.max(me.spT,4);flash('Free ice cream! TURBO',false);burst(me.x,me.y,'255,170,220',20);sfx('pick')}}};
// raccoon thieves: taken out of the normal animal brain while they are on a job
const _aniTick4=aniTick;aniTick=(dt,others)=>{const all=ANI.a;ANI.a=all.filter(a=>!a.job);_aniTick4(dt,others);ANI.a=all;if(!me)return;
 for(const a of all){if(a.k!=='raccoon')continue;a.jc=(a.jc||0)-dt;
  if(!a.job&&item&&phase==='play'&&a.jc<=0&&me.cv<0&&Math.hypot(a.x-me.x,a.y-me.y)<T*5){a.job='steal';a.jt=6}
  if(!a.job)continue;a.ph+=dt;a.jt-=dt;const d=Math.hypot(me.x-a.x,me.y-a.y);
  if(a.job==='steal'){if(!item||a.jt<=0){a.job=null;a.jc=15;continue}aniMove(a,me.x,me.y,190,dt,false);
   if(d<20){a.loot=item;item=null;updItem();a.job='run';a.jt=8;flash('A raccoon stole your '+ITEMS[a.loot].n+'!',true);aniSnd('chatter',a.x,a.y)}}
  else{const q=d||1;aniMove(a,a.x+(a.x-me.x)/q*T,a.y+(a.y-me.y)/q*T,a.jt>7.1?260:165,dt,false);
   if(d<22&&me.cv<0&&a.jt<7.1){if(!item){item=a.loot;updItem()}flash('Got it back!',false);burst(a.x,a.y,'255,211,107',16);a.loot=null;a.job=null;a.jc=30}
   else if(a.jt<=0){a.loot=null;a.job=null;a.jc=30;a.hx=a.x;a.hy=a.y}}}};
// drawn in the dynamic layer: only visible in light
const _aniDraw4=aniDraw;aniDraw=()=>{_aniDraw4();
 for(const f of effects){if(f.k!=='b'||f.used||age(f)>40000||!inView(f.x,f.y,20))continue;ctx.save();ctx.translate(f.x,f.y);ctx.rotate((f.a0||0));ctx.strokeStyle='#f5d63a';ctx.lineWidth=5;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(0,-6,9,.4,2.7);ctx.stroke();ctx.strokeStyle='#6b4a1a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,-2);ctx.lineTo(-11,3);ctx.moveTo(8,-2);ctx.lineTo(11,3);ctx.stroke();ctx.restore()}
 for(const a of ANI.a)if(a.loot&&inView(a.x,a.y,20)){ctx.fillStyle=ITEMS[a.loot].c;ctx.beginPath();ctx.arc(a.x,a.y-12,5,0,7);ctx.fill()}
 const m=U.truck;if(m&&inView(m.x,m.y,60)){ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.dir>0?Math.PI/2:-Math.PI/2);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(-30,-15,64,34);
  ctx.fillStyle='#ffd0e6';ctx.fillRect(-32,-17,64,34);ctx.fillStyle='#ff6fae';ctx.fillRect(-32,-17,64,7);ctx.fillRect(-32,10,64,7);ctx.fillStyle='#9fd8ff';ctx.fillRect(18,-13,10,26);
  ctx.fillStyle='#e8b060';ctx.beginPath();ctx.moveTo(-14,4);ctx.lineTo(-8,-10);ctx.lineTo(-2,4);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-8,-10,6,0,7);ctx.fill();ctx.fillStyle='#ff6fae';ctx.beginPath();ctx.arc(-8,-14,3.5,0,7);ctx.fill();ctx.restore()}};
// lights: disco spots and fireworks
const _xLights4=xLights;xLights=()=>{const L=_xLights4(),now=sharedNow();
 if(discoOn(now))for(const d of U.disco)if(inView(d.x,d.y,T*4))for(let k=0;k<3;k++){const a=tm*2.2+k*2.09;L.push({x:d.x+Math.cos(a)*T*1.8,y:d.y+Math.sin(a)*T*1.8,amb:T*1.3,p:null})}
 for(const b of fwBursts(now))if(b.a<900&&inView(b.x,b.y,T*4))L.push({x:b.x,y:b.y,amb:T*3.6*(1-b.a/900),p:null});return L};
const _xWorld4=xWorld;xWorld=v=>{_xWorld4(v);const now=sharedNow();ctx.globalCompositeOperation='lighter';
 if(discoOn(now))for(const d of U.disco){if(!inView(d.x,d.y,T*4))continue;const cs=['255,60,200','60,220,255','255,220,60'];for(let k=0;k<3;k++){const a=tm*2.2+k*2.09,x=d.x+Math.cos(a)*T*1.8,y=d.y+Math.sin(a)*T*1.8,g=ctx.createRadialGradient(x,y,0,x,y,T*1.3);
  g.addColorStop(0,`rgba(${cs[k]},.35)`);g.addColorStop(1,`rgba(${cs[k]},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,T*1.3,0,7);ctx.fill()}}
 for(const b of fwBursts(now)){if(!inView(b.x,b.y,T*4))continue;const r=rng(b.id),k=b.a/1600;for(let i=0;i<28;i++){const an=i/28*6.283+r()*.2,d=T*3*(1-Math.pow(1-Math.min(1,b.a/700),2))*(.8+r()*.3);
  ctx.fillStyle=`rgba(${b.col},${1-k})`;ctx.fillRect(b.x+Math.cos(an)*d-2,b.y+Math.sin(an)*d+k*20-2,4,4)}}
 ctx.globalCompositeOperation='source-over'};
const _xMini4=xMini;xMini=x=>{_xMini4(x);if(discoOn(sharedNow())){x.fillStyle=`hsl(${(tm*200)%360},100%,60%)`;for(const d of U.disco)x.fillRect(d.x/16-2,d.y/16-2,4,4)}};
