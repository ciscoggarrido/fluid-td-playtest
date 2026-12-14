import{$ as e,C as t,Ct as n,D as r,Gt as i,Kt as a,P as o,Tt as s,Wt as c,X as l,Z as u,d,g as f,h as p,it as m,l as h,n as g,pt as _,qt as v,tt as ee,vt as y,w as b}from"./three.module-DKPKJibr.js";import{a as te}from"./source-Bo-GVXua.js";import{C as ne,D as re,J as x,P as S,Y as C,a as ie,c as w,dt as ae,f as oe,o as se,t as ce,u as le}from"./lake-site-BNygLS3H.js";import{A as ue,T,_ as E,b as D,d as de,f as O,g as fe,j as pe,m as me,o as he,r as ge,s as _e,w as k,x as A}from"./indigo-grid-CA0KKNjT.js";var ve=e=>e===`electro`||e===`pyro`||e===`cryo`,ye=E?4:8,be=E?.036:.012,xe=E?800:0,Se=E?2:1,Ce=E?3:1,we=2.5,Te=E?2:1,Ee=E,j={cost:90,hp:5,capacity:36,energyPerSecond:2,reserve:12,productionPerSecond:4,waterPerUnit:1,unitsPerCrystal:36},De=1.267,Oe={lab:{w:3,d:3},levelling:{w:6,d:4},bazaar:{w:8,d:4}},ke={buildEnergy:140,hp:8,classThreshold:3,transferPerSecond:4,weighByRarity:!1},Ae=14.7,je=1.5,Me={siege:{cost:180,hp:9,capacity:12,energyPerShot:12,width:3,depth:3,walks:!0,blind:10,chargeSeconds:25,flightSeconds:1.5,crater:5,fling:7,settleSeconds:4,throwDistance:6,throwSeconds:.68,throwLift:2.8,turnSpeed:1.25},drift:{cost:60,hp:5,capacity:6,energyPerShot:2,width:1,depth:1,walks:!0,range:6,interval:3,flightSeconds:.68,mineLimit:6,lifeSeconds:90,turnSpeed:4,minDepth:.1,spacing:2.8,maxSpeed:6,touch:.62,radius:3.2,damage:36},bomber:{cost:320,hp:12,capacity:16,energyPerShot:16,width:9,depth:3,walks:!1,range:40,bombs:10,ringRadius:4,autoLength:18,clusterRadius:11,flySpeed:18,runSpeed:12,climbSeconds:1.35,landingSeconds:1.45,dropSeconds:.64,clearance:5,blastRadius:3.2,damage:24,gooDamage:18,scanSeconds:.42}},Ne={radius:3.4,damage:22,afterglow:.6},Pe={tesla:{cost:72,hp:5,capacity:12,energyPerShot:2,width:1,depth:1,walks:!0,range:5,blind:0,turn:0,interval:1.6,baseDamage:2,pool:12,wetDepth:.04},sprinkler:{cost:45,hp:4,capacity:1,energyPerShot:1,width:1,depth:1,walks:!1,range:4,blind:0,turn:0,interval:3.8,puddles:12,radius:1.7},laser:{cost:96,hp:4,capacity:16,energyPerShot:1,width:1,depth:1,walks:!0,range:11,blind:0,turn:42,interval:.38,baseDamage:1.6,heatDamage:7.2,heatSeconds:4,radius:1.25},rail:{cost:160,hp:6,capacity:16,energyPerShot:8,width:1,depth:1,walks:!0,range:60,blind:8,widthDegrees:16,turn:22,interval:12,damage:128,radius:3.2},missile:{cost:124,hp:5,capacity:15,energyPerShot:3,width:1,depth:1,walks:!0,range:36,blind:5,turn:96,interval:2.4,spot:4,hunt:10,damage:24,radius:2.8,flightSpeed:32}},Fe={electricResistance:.5,scanSeconds:.24,beamSeconds:.46,flashSeconds:.62,minDepth:.08},M={shield:{capacity:12,slices:12,hp:36,contactDps:1.4,contactDepth:.08,repairPerDelivery:.55,drain:1.2,meteorHit:18,recoverFraction:.3,shatterTime:1.2,flashTime:.38},swarm:{capacity:8,limit:2,production:9,speed:4.7,hp:4,gooDps:1.1,range:20,laserReach:6,laserDamage:1.65,laserDelay:.86,repairRate:.06,repairRange:80,patrolRadius:6,nanoLimit:4,nanoScale:.8,nanoSpeed:1.2},mech:{capacity:280,buildEnergy:400,crystals:10,waterTanks:10,reload:.7,hp:45,gooDps:1.4,speed:1.55,salvoReach:20,salvoDamage:4,salvoDelay:4,beamReach:12,beamHalfAngle:22,beamDamage:7,beamDelay:1.6,swordReach:4,swordDamage:9,swordDelay:1.2},hurricane:{capacity:12,speed:1.2,altitude:12,drain:1.6,waterPerSecond:5,radius:4,coldRainMultiplier:.5,rainInterval:.45,rainDamage:.7,rainPayload:2.4,thunderInterval:10,thunderDamage:10},solid:{capacity:48,ammo:24,waterTanks:4,crystals:4,range:20,voxelHp:10,gooDps:.45,maxLayers:16},scanInterval:.35,shotTime:.36},Ie={shield:{cost:220,hp:10,capacity:M.shield.capacity,energyPerShot:1,width:2,depth:2,walks:!1},swarm:{cost:120,hp:8,capacity:M.swarm.capacity,energyPerShot:8,width:3,depth:3,walks:!1},mech:{cost:M.mech.buildEnergy,hp:18,capacity:M.mech.capacity,energyPerShot:10,width:4,depth:4,walks:!1},hurricane:{cost:300,hp:14,capacity:M.hurricane.capacity,energyPerShot:1,width:4,depth:4,walks:!1},solid:{cost:150,hp:8,capacity:M.solid.capacity,energyPerShot:2,width:2,depth:2,walks:!1}},Le={shieldHpPct:50,radarRangePct:[10,20,30],radarRadiusBlocks:12},Re={artillerista:{cost:150,hp:8,width:2,depth:2,walks:!0,capacity:16,range:26,blind:6,energyPerShot:1,interval:.28,damage:3,radius:.65,missileEnergy:4,missileInterval:4,missileDamage:23,missileRadius:1.8,turnSpeed:7,minDepth:.16,scanSeconds:.22,flightSeconds:1.18,arc:7,beamSeconds:.14,impactSeconds:.58},teleporter:{cost:55,hp:3,width:1,depth:1,walks:!1,capacity:0,range:0,blind:0,energyPerShot:0}},ze={nest:{height:1.35,forward:.8,cost:60,hp:4,width:1,depth:1,walks:!0,capacity:12,energyPerShot:2,range:18,blind:0,angle:120,turn:42,interval:.9,damage:5,splash:1.7},blunder:{height:1.59,forward:.98,cost:54,hp:4,width:1,depth:1,walks:!0,capacity:9,energyPerShot:3,range:4.5,blind:0,angle:90,turn:48,interval:2.2,damage:18,spread:55,pellets:7},lane:{height:.93,forward:2.21,cost:96,hp:5,width:1,depth:1,walks:!0,capacity:12,energyPerShot:4,range:30,blind:0,angle:6,turn:0,interval:4.8,damage:22},gatling:{height:1.85,forward:1.07,cost:68,hp:4,width:1,depth:1,walks:!0,capacity:20,energyPerShot:1,range:5,blind:0,angle:360,turn:540,interval:.16,damage:2,splash:1.2,spinUp:1.4,spinDown:.8,idleRate:.24},carpet:{height:2.95,forward:.33,cost:108,hp:6,width:2,depth:2,walks:!0,capacity:12,energyPerShot:6,range:28,blind:9,angle:360,turn:80,interval:7,damage:10,splash:2.6,shells:5,stride:3.4,launchGap:.19,flight:1.25}},Be={refresh:.22,minDepth:.16,impactLife:.4,traceLife:.18};function Ve(e,t){return!t.every(([t])=>t<=e.x)&&!t.every(([t])=>t>=e.x+e.w)&&!t.every(([,t])=>t<=e.z)&&!t.every(([,t])=>t>=e.z+e.d)}function He(e,t){let{cols:n,rows:r}=ne(e),i=[{x:0,z:0,w:n,d:r,tier:0,radius:0},...e.stamps],a=i.map(e=>S(e)),o=[];for(let e=0;e<i.length;e++){let n=i[e];if(n.cut)continue;let r=t.filter(e=>Ve(n,e)).map(e=>[e]),s=[];for(let t=e+1;t<a.length;t++)Ve(n,a[t])&&(i[t].cut?i[t].tier<n.tier&&s.push(t):r.push([a[t]]));let c=a[e],l=r.length?x([c],...r):[[c.concat([c[0]])]];for(let e of s.sort((e,t)=>i[e].tier-i[t].tier)){if(!l.length)break;let t=C(l,[a[e]]);t.length&&(o.push({tier:i[e].tier,polygons:t}),l=x(l,[a[e]]))}l.length&&o.push({tier:n.tier,polygons:l})}return o}var{lake:Ue,shore:We}=ce(A,{quarryHeight:k,quarryShelf:T});function N(e,t,n=0){let r=Ue,i=(r?.halfBlocks??1)*2;return!!r&&e>=r.x-i-n&&e<r.x+i+n&&t>=r.z-i-n&&t<r.z+i+n}function Ge(e,t){let n=Math.floor(e/2)*2+1,r=Math.floor(t/2)*2+1;return We.some(e=>e.x===n&&e.z===r)}var Ke={width:3,depth:3,walks:!1,cost:j.cost,hp:j.hp,capacity:j.reserve,energyPerShot:1},P={electro:Ke,pyro:Ke,cryo:Ke,...ze,...Re,repair:Ie.swarm,...Ie,...Pe,...Me};function qe(e){return Object.hasOwn(P,e)}var Je=e=>qe(e)?P[e]:void 0,Ye={electro:`Electro-goo Reactor`,pyro:`Pyro-goo Reactor`,cryo:`Cryo-goo Reactor`,nest:`Autocannon Nest`,blunder:`Blunderbuss`,lane:`Lane Cannon`,gatling:`Gatling Post`,carpet:`Carpet Mortar`,artillerista:`Artillerista`,teleporter:`Packet Teleporter`,repair:`Repair drone station`,shield:`Shield generator`,swarm:`Swarm Bay`,mech:`Mech Bay`,hurricane:`Hurricane`,solid:`Solid Goo Gun`,tesla:`Tesla Coil`,sprinkler:`Sprinkler`,laser:`Laser Drill`,rail:`Railgun`,missile:`Missile Launcher`,siege:`Siege Cannon`,drift:`Drift Mines`,bomber:`Carpet Bomber`};function F(e){return Object.fromEntries(Object.keys(P).map(t=>[t,e(P[t],t)]))}var Xe={tesla:[`auto`,`hold`],sprinkler:[`auto`,`hold`],laser:[`auto`,`hold`],rail:[`auto`,`hold`],missile:[`hold`],shield:[`7`,`10`,`15`],swarm:[`auto`,`area`,`patrol`,`hold`],mech:[`auto`,`salvo`,`beam`,`sword`],solid:[`draw`,`wall`,`cube`],artillerista:[`auto`,`hold`],repair:[`auto`,`area`,`patrol`,`hold`],nest:[`auto`,`hold`],blunder:[`auto`,`hold`],lane:[`auto`,`hold`],gatling:[`auto`,`hold`],carpet:[`auto`,`hold`],siege:[`hold`],drift:[`auto`,`hold`],bomber:[`auto`,`carpet`,`ring`,`dive`,`hold`]},Ze=4,Qe=E?9:3,$e=2,I={slots:Ze,salvosPerCraft:Qe,energyPerSalvo:$e,ammoCapacity:Ze*Qe,capacity:Ze*Qe*$e,buildMultiplier:12.5,buildPackets:50,pulsesPerSalvo:6,ripple:.075,rayLife:.48,salvoSpacing:.63,blocksX:5,blocksZ:5,range:68,area:4.5,patrolArea:13,damage:5,fluidRadius:2.4,berth:2.5,deckHeight:1.2},et=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>({x:e*I.berth,z:t*I.berth})),tt=e=>et[e];function nt(e,t,n=0){switch(n){case 1:return{x:-t,z:e};case 2:return{x:-e,z:-t};case 3:return{x:t,z:-e};default:return{x:e,z:t}}}function rt(e=0){let{blocksX:t,blocksZ:n}=I;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function it(e,t,n=0){let r=[],i=rt(n);for(let n=-i.z+1;n<i.z;n+=2)for(let a=-i.x+1;a<i.x;a+=2)r.push({x:e+a,z:t+n});return r}function at(e,t){let n=rt(e.rotation),r=(e,t,n)=>e+Math.max(-n,Math.min(n,Math.round((t-e)/2)*2));return{x:r(e.x,t.x,n.x-1),z:r(e.z,t.z,n.z-1)}}function ot(e,t,n,r,i,a=0){let o=i(e,t),s=o.pad;if(!s||o.reason)return o;let c=e=>({pad:s,reason:e});for(let e of it(s.x,s.z,a)){let t=i(e.x,e.z);if(!t.pad||t.reason||Math.abs(t.pad.y-s.y)>=.08)return c(`Needs a clear, level ${I.blocksX} × ${I.blocksZ} deck`);let a=n.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(a)return c(a.pipe?`A pipe is in the way`:`Overlaps a structure`);if(r(e.x,e.z))return c(`Goo is in the way`)}return o}function st(e,t,n){return t>=0&&t<O.w&&n>=0&&n<O.d?(t-e.x)**2+(n-e.z)**2>I.range**2?`Out of range`:T(t,n)===`void`||N(t,n)?`Pick land or a ramp`:null:`Pick a point on the island`}var ct={x:3,z:4},L=e=>D&&e===`booster`,lt={x:1.5,z:2};function ut(e=0){let{x:t,z:n}=ct;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function dt(e,t,n=0){let r=e=>Math.floor(e/2)*2+1,i=e=>Math.round(e/2)*2;return n%2?{x:i(e),z:r(t)}:{x:r(e),z:i(t)}}function ft(e,t,n=0){let r=ut(n),i=[];for(let n=-r.z+1;n<r.z;n+=2)for(let a=-r.x+1;a<r.x;a+=2)i.push({x:e+a,z:t+n});return i}function pt(e,t,n=0){let r=nt(e,t,(4-n)%4),i=1.968*lt.x,a=1.968*lt.z,o=[{x:i,z:0},{x:-i,z:0},{x:0,z:a},{x:0,z:-a}],s=o[0],c=1/0;for(let e of o){let t=(r.x-e.x)**2+(r.z-e.z)**2;t<c&&(s=e,c=t)}return{...nt(s.x,s.z,n),y:.69}}var mt=e=>e===`bloom`||e===`mortar`||e===`powercell`||e===`booster`&&!L(e),ht=e=>Math.round(e/2)*2;function gt(e,t){return[{x:e-1,z:t-1},{x:e+1,z:t-1},{x:e-1,z:t+1},{x:e+1,z:t+1}]}var _t={...Oe,...F(({width:e,depth:t})=>({w:e,d:t}))};function vt(e){return Object.hasOwn(_t,e)}function yt(e,t=0){if(!vt(e))return null;let{w:n,d:r}=_t[e];return t%2?{w:r,d:n}:{w:n,d:r}}function bt(e,t,n,r=0){let{w:i,d:a}=yt(e,r),o=(e,t)=>t%2?Math.floor(e/2)*2+1:Math.round(e/2)*2;return{x:o(t,i),z:o(n,a)}}function xt(e,t=0){let{w:n,d:r}=yt(e,t);return{x:n*2/2,z:r*2/2}}function St(e,t,n,r=0){let{w:i,d:a}=yt(e,r);return Array.from({length:i*a},(e,r)=>({x:t+(r%i-(i-1)/2)*2,z:n+(Math.floor(r/i)-(a-1)/2)*2}))}var Ct=48,wt={...F(e=>e.cost),pylon:22.5,turret:Ct,water:48,extractor:30,connector:0,pole:12,heliport:Ct*I.buildMultiplier,mortar:Ct*1.5,powercell:60,booster:180,bloom:30,belt:0,lab:90,levelling:160,bazaar:ke.buildEnergy},Tt=e=>e===`water`||e===`mortar`||e===`sprinkler`||e===`mech`||e===`hurricane`||e===`solid`,Et=e=>e===`turret`||e===`water`||e===`mortar`,Dt=e=>qe(e)&&e!==`teleporter`&&!ve(e)||e===`heliport`||Et(e),Ot={quarryHeight:k,quarryShelf:T},kt=0,At=me.flatMap(e=>{if(e.kind===`Meteor`&&e.arrivalThreat!==void 0)return[];let t=oe(e.kind);return t?[{...e,...e.kind===`Evac pylon`?fe[kt++]:{},halfX:t[0],halfZ:t[1]}]:[]}),R=(e,t,n)=>At.some(r=>Math.abs(e-r.x)<r.halfX+n&&Math.abs(t-r.z)<r.halfZ+n),z=(e,t)=>Number.isFinite(e)&&Number.isFinite(t);function B(e,t,n=w,r=D,i=`turret`){if(!z(e,t))return{pad:null,reason:`Pick dry, flat ground`};let a=Math.floor(e/2)*2+1,o=Math.floor(t/2)*2+1;if(a<=0||o<=0||a>=O.w||o>=O.d)return{pad:null,reason:`Outside the map`};let s=k(a,o),c={x:a,y:s,z:o};if(N(a,o))return{pad:c,reason:`Build on the dry shore`};if(r){let e=H(i,a,o);return e?R(a,o,n)?{pad:c,reason:`Too close to HQ, a Gate or a meteor`}:{pad:{...c,y:e.base},reason:null}:{pad:c,reason:`Needs dry ground, no sharp drop`}}let l=T(a,o);return l===`void`?{pad:c,reason:`Build on top of the shelf`}:l===`ramp`||!le(Ot,a,o,s,n)?{pad:c,reason:`Too close to a ramp or drop`}:R(a,o,n)?{pad:c,reason:`Too close to HQ, a Gate or a meteor`}:{pad:c,reason:null}}var V=new Map;function jt(e,t){return N(e,t)?-1:k(e,t)}function Mt(e,t,n,r,i,a){let o=[e,t,n,r,i,a,pe].join(`:`);if(V.has(o))return V.get(o);let s=A.sculpt?.voxels,c=ue(e,t,n,r,jt),l=c===void 0?s?se(s,2,e,t,n,r,N):ie(jt,e,t,n,r,i,a):c;return V.size>=32e3&&V.clear(),V.set(o,l),l}var Nt={...F(e=>({relief:e.width===1?.63:.5,step:e.width===1?.22:.155})),pole:{half:.75,relief:.78,step:.255},pylon:{half:.86,relief:.74,step:.245},turret:{half:.85,relief:.63,step:.22},connector:{half:.81,relief:.56,step:.19},extractor:{half:.84,relief:.46,step:.17},water:{half:.85,relief:.54,step:.19},mortar:{relief:.54,step:.175},powercell:{relief:.62,step:.195},booster:{relief:.54,step:.17},lab:{relief:.5,step:.155},levelling:{relief:.5,step:.155},bazaar:{relief:.5,step:.155},bloom:{relief:.5,step:.155},belt:{half:.82,relief:1.6,step:.24},heliport:{relief:.5,step:.155}};function H(e,t,n,r=0){if(!D||e===`hq`)return null;let i=Nt[e],{x:a,z:o}=vt(e)?xt(e,r):e===`heliport`?rt(r):L(e)?ut(r):mt(e)?{x:1.94,z:1.94}:{x:i.half??.94,z:i.half??.94},s=Mt(t,n,a,o,i.relief,i.step);return s?{...s,hx:a,hz:o}:null}function Pt(e,t,n,r=0){return H(e,t,n,r)?.base??k(t,n)}var Ft=(e,t,n)=>t.some(t=>t.health>0&&t.x===e.x&&t.z===e.z)||n(e.x,e.z);function It(e,t,n,r,i=D,a=`turret`,o){let s=B(e,t,w,i,a),c=s.pad,l=i?s.reason===`Needs dry ground, no sharp drop`:s.reason===`Too close to a ramp or drop`||s.reason===`Build on top of the shelf`;if(!c||!l||Ft(c,n,r)||(i?k(e,t)<.08||T(e,t)===`void`||N(e,t):T(e,t)!==`shelf`))return s;let u=k(e,t),d=null,f=1/0;for(let s of[-2,0,2])for(let l of[-2,0,2]){if(!s&&!l)continue;let p=B(c.x+s,c.z+l,w,i,a),m=p.pad;if(!m||p.reason||Math.abs((i?k(m.x,m.z):m.y)-u)>=(i?.24:.08)||Ft(m,n,r)||a===`extractor`&&!Ge(m.x,m.z)&&!o?.(m.x,m.z))continue;let h=Math.max(0,Math.abs(m.x-e)-1),g=Math.max(0,Math.abs(m.z-t)-1);if(Math.hypot(h,g)>(i?.33:.22)||i&&[.25,.5,.75].some(n=>{let r=e+n*(m.x-e),i=t+n*(m.z-t);return N(r,i)||T(r,i)===`void`||Math.abs(k(r,i)-u)>.24}))continue;let _=(m.x-e)**2+(m.z-t)**2;_<f&&(f=_,d=m)}return d?{pad:d,reason:null,assisted:!0}:s}function Lt(e,t,n,r,i,a,o=0,s){if(ve(e)&&!ge)return{pad:null,reason:`Needs Indigo Bloom`};if(vt(e)){if(!z(t,n))return{pad:null,reason:`Pick dry, level ground`};({x:t,z:n}=bt(e,t,n,o));let r=H(e,t,n,o),s={x:t,z:n,y:r?.base??k(t,n)};if(D&&!r)return{pad:s,reason:`Needs a clear, level area`};for(let r of St(e,t,n,o)){if(r.x<=0||r.z<=0||r.x>=O.w||r.z>=O.d||N(r.x,r.z))return{pad:s,reason:`Needs dry ground inside the map`};if(!D){let e=B(r.x,r.z);if(!e.pad||e.reason||Math.abs(e.pad.y-s.y)>=.08)return{pad:s,reason:`Needs a clear, level area`}}if(R(r.x,r.z,.94))return{pad:s,reason:`Too close to HQ, a Gate or a meteor`};let e=i.find(e=>e.health>0&&e.x===r.x&&e.z===r.z);if(e)return{pad:s,reason:e.pipe?`A pipe is in the way`:`Overlaps a structure`};if(a(r.x,r.z))return{pad:s,reason:`Goo is in the way`}}return{pad:s,reason:null}}if((e===`bloom`||e===`belt`)&&!ge)return{pad:null,reason:`Indigo logistics are only available on voxel levels`};if(e===`belt`){if(!z(t,n))return{pad:null,reason:`Point at a dry build cell`};let e=Math.floor(t/2)*2+1,r=Math.floor(n/2)*2+1,s=B(e,r,w,!0,`belt`),c=s.pad;if(s.reason||!c)return s;if(i.some(t=>t.health>0&&!t.pipe&&t.x===e&&t.z===r))return{pad:c,reason:`Another conveyor or structure occupies this block`};let l=he({...c,rotation:o}),u=.98,d=k(c.x+(l.x-c.x)*u/2,c.z+(l.z-c.z)*u/2);return a(c.x,c.z)?{pad:c,reason:`Goo covers that belt cell`}:{pad:{...c,y:k(e,r)},reason:Math.abs(d-k(e,r))>1?`Turn the belt away from the cliff`:null}}if(D&&(e===`heliport`||mt(e)||L(e))){if(!z(t,n))return{pad:null,reason:`Pick dry, level ground`};let r=e===`heliport`,s=L(e);if(s?{x:t,z:n}=dt(t,n,o):(t=r?Math.floor(t/2)*2+1:ht(t),n=r?Math.floor(n/2)*2+1:ht(n)),t<=0||n<=0||t>=O.w||n>=O.d)return{pad:null,reason:`Outside the map`};let c=H(e,t,n,o),l={x:t,z:n,y:c?.base??k(t,n)};if(!c)return{pad:l,reason:r?`Needs a clear, level `+I.blocksX+` × `+I.blocksZ+` area`:s?`Needs a clear, level 3 × 4 area`:`Needs a clear, level 2 × 2 area`};for(let e of r?it(t,n,o):s?ft(t,n,o):gt(t,n)){if(e.x<=0||e.z<=0||e.x>=O.w||e.z>=O.d||N(e.x,e.z))return{pad:l,reason:`Needs dry ground inside the map`};if(R(e.x,e.z,.94))return{pad:l,reason:`Too close to HQ, a Gate or a meteor`};let t=i.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(t)return{pad:l,reason:t.pipe?`A pipe is in the way`:t.belt?`A conveyor is in the way`:`Overlaps a structure`};if(a(e.x,e.z))return{pad:l,reason:`Goo is in the way`}}return e===`bloom`&&_e({...l,rotation:o})===void 0?{pad:l,reason:`Face the Bubble Lift intake toward an adjacent Indigo Bloom vein (R to rotate)`}:{pad:l,reason:null}}if(mt(e)){if(!z(t,n))return{pad:null,reason:`Pick dry, flat ground`};if(t=ht(t),n=ht(n),t<=0||n<=0||t>=O.w||n>=O.d)return{pad:null,reason:`Outside the map`};let e={x:t,z:n,y:k(t,n)};for(let r of gt(t,n)){let t=B(r.x,r.z);if(!t.pad||t.reason||Math.abs(t.pad.y-e.y)>=.08)return{pad:e,reason:`Needs a clear, level 2 × 2 area`};let n=i.find(e=>e.health>0&&e.x===r.x&&e.z===r.z);if(n)return{pad:e,reason:n.pipe?`A pipe is in the way`:`Overlaps a structure`};if(a(r.x,r.z))return{pad:e,reason:`Goo is in the way`}}return{pad:e,reason:null}}if(e===`heliport`)return ot(t,n,i,a,B,o);let c=It(t,n,i,a,D,e,s),l=c.pad;if(c.reason||!l)return c;let u=e=>({pad:l,reason:e});return i.some(e=>e.belt&&e.x===l.x&&e.z===l.z)?u(`A conveyor is in the way`):i.some(e=>e.pipe&&e.x===l.x&&e.z===l.z)?u(`A pipe is in the way`):i.some(e=>e.health>0&&e.x===l.x&&e.z===l.z)?u(`That spot is taken`):a(l.x,l.z)?u(`Goo is in the way`):e===`extractor`&&!Ge(l.x,l.z)&&!s?.(l.x,l.z)?u(Ue?ge?`Place beside a pond or reactor`:`Place it next to the pond`:`No water on this map`):c}var U=de.cols,Rt=de.rows,zt=U*Rt,Bt=4,Vt=3/te,Ht=be*te,Ut=(e,t)=>Math.floor(t/2)*U+Math.floor(e/2),Wt=e=>(e%U+.5)*2,Gt=e=>(Math.floor(e/U)+.5)*2,Kt=new Uint8Array(zt),qt=A.sculpt?.voxels,Jt=qt&&Uint8Array.from(qt.cells,e=>{let t=0;for(let n=0;n<4;n++)ae(e,n,0)+ae(e,n,1)>0&&(t|=1<<n);return t});for(let e=0;e<zt;e++){let t=Wt(e),n=Gt(e);if(D){Kt[e]=Number(k(t,n)>=.08&&!N(t,n));continue}let r=re(A,[t/2,n/2]);Kt[e]=Number(r>=0&&A.stamps[r].tier>=0&&!N(t,n))}var Yt=new Map;function Xt(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||t<0||e>=U*2||t>=Rt*2)return[];let n=Ut(e,t);if(!Kt[n])return[];let r=Yt.get(n);if(r)return r;let i=new Set([n]),a=[n],o=n%U,s=Math.floor(n/U);for(let e=0;e<a.length;e++){let t=a[e],n=t%U;for(let e of[t-U,t+U,n>0?t-1:-1,n<U-1?t+1:-1])if(!(!Kt[e]||i.has(e)||Math.max(Math.abs(e%U-o),Math.abs(Math.floor(e/U)-s))>2)){if(Jt){let n=e===t-U?0:e===t+1?1:e===t+U?2:3;if(!(Jt[t]&1<<n)||!(Jt[e]&1<<(n^2)))continue}else if(D&&k((Wt(t)+Wt(e))/2,(Gt(t)+Gt(e))/2)<.08)continue;i.add(e),a.push(e)}}return Yt.set(n,a),a}var W=(e,t=e)=>e===`pole`||t===`pole`?18:12,Zt=e=>e.kind===`pole`?4:2,G=e=>e.kind!==`connector`&&e.kind!==`belt`&&e.health>0&&e.available!==!1&&Number.isFinite(e.x)&&Number.isFinite(e.z),Qt=e=>e.kind!==`connector`&&e.kind!==`belt`&&e.kind!==`booster`&&!e.motion,$t=e=>(e.progress>=1||K.foundationsRelay)&&Qt(e),en=(e,t)=>(e>0?2:0)+ +(t>0),tn=1.5,K={tidy:!0,minAngle:35,spares:!0,keep:.5,stickySpares:!0,foundationsHold:!0,foundationsRelay:Ee},q=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,nn=e=>K.keep<1&&e.stable&&(K.foundationsHold||e.to.progress>=1),J=e=>nn(e)?e.square*K.keep**2:e.square,rn=(e,t)=>!t||e.square<t.square||e.square===t.square&&(e.stable===t.stable?e.from.id===t.from.id?e.to.id<t.to.id:e.from.id<t.from.id:e.stable),an=(e,t)=>!t||J(e)<J(t)||J(e)===J(t)&&rn(e,t);function on(e){let t=new Map,n=e.filter(G).sort((e,t)=>e.id-t.id),r=n.find(e=>e.kind===`hq`);if(!r)return t;t.set(r.id,null);let i=n.filter(e=>e.kind!==`hq`&&$t(e)),a=new Map;function o(e){for(let n of i){if(t.has(n.id))continue;let r=q(e,n);if(r>W(e.kind,n.kind)**2)continue;let i={from:e,to:n,square:r,stable:n.parent===e.id||e.parent===n.id};an(i,a.get(n.id))&&a.set(n.id,i)}}if(r.hqPorts){let e=[0,0,0,0],a=e=>J({from:r,to:e,square:q(r,e),stable:e.parent===r.id}),s=n.filter(e=>e!==r&&q(r,e)<=W(`hq`,e.kind)**2).sort((e,t)=>a(e)-a(t)||Number(t.parent===r.id)-Number(e.parent===r.id)||e.id-t.id);for(let n of s){let i=en(n.x-r.x,n.z-r.z);e[i]>=2||(e[i]++,t.set(n.id,r.id))}for(let e of i)t.has(e.id)&&o(e)}for(o(r);a.size;){let e;for(let t of a.values())an(t,e)&&(e=t);if(!e)break;a.delete(e.to.id),t.set(e.to.id,e.from.id),o(e.to)}if(K.keep<1){let e=new Map(n.map(e=>[e.id,e])),r=(e,t)=>q(e,t)<=W(e.kind,t.kind)**2;for(let n of i){let a=t.get(n.id);if(a==null)continue;let o=e.get(a),s=q(n,o),c,l=tn**2;for(let e of i){let i=t.get(e.id);if(e===n||e===o||i!==n.id&&i!==a)continue;let u=((e.x-n.x)*(o.x-n.x)+(e.z-n.z)*(o.z-n.z))/s;if(u<=.1||u>=.9)continue;let d=(e.x-n.x-u*(o.x-n.x))**2+(e.z-n.z-u*(o.z-n.z))**2;d<l&&r(n,e)&&r(e,o)&&(c=e,l=d)}c&&(t.set(c.id,a),t.set(n.id,c.id))}}let s=[r,...i.filter(e=>t.has(e.id))];for(let e of n){if(e.kind===`hq`||$t(e)||t.has(e.id))continue;let n;for(let t of s){let r=q(t,e);if(r>W(t.kind,e.kind)**2)continue;let i={from:t,to:e,square:r,stable:e.parent===t.id};an(i,n)&&(n=i)}n&&t.set(e.id,n.from.id)}return t}var sn=(e,t,n)=>Math.sign((t.x-e.x)*(n.z-e.z)-(t.z-e.z)*(n.x-e.x));function cn(e,t,n,r){return e===n||e===r||t===n||t===r?!1:sn(e,t,n)*sn(e,t,r)<0&&sn(n,r,e)*sn(n,r,t)<0}function ln(e,t,n,r){let i=Math.cos(K.minAngle*Math.PI/180),a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o)||1;for(let t of n){let n=r.get(t);if(!n)continue;let c=n.x-e.x,l=n.z-e.z,u=Math.hypot(c,l)||1;if((a*c+o*l)/(s*u)>i)return!0}return!1}function un(e,t,n=[]){if(!K.spares)return[];let r=e.filter(e=>t.has(e.id)),i=r.filter($t),a=[],o=new Map(r.map(e=>[e.id,new Set]));function s(e,t){o.get(e).add(t),o.get(t).add(e)}for(let[e,n]of t)n!==null&&s(e,n);let c=[];for(let e of r){let t=o.get(e.id);if(!(t.size>=Zt(e)))for(let n of i){if(n===e||t.has(n.id))continue;let r=q(n,e);r<=W(n.kind,e.kind)**2&&c.push({from:n,to:e,square:r,stable:!1})}}let l=new Set(K.stickySpares?n.map(([e,t])=>Math.min(e,t)+`:`+Math.max(e,t)):[]),u=e=>l.has(Math.min(e.from.id,e.to.id)+`:`+Math.max(e.from.id,e.to.id));c.sort((e,t)=>Number(u(t))-Number(u(e))||e.square-t.square||e.from.id-t.from.id||e.to.id-t.to.id);let d=new Map(r.map(e=>[e.id,e])),f=[];for(let[e,n]of t)n!==null&&f.push([d.get(e),d.get(n)]);for(let{to:e,from:t}of c){let n=o.get(e.id);if(n.size>=Zt(e)||n.has(t.id))continue;let r=o.get(t.id);K.tidy&&([...n].some(e=>r.has(e))||f.some(([n,r])=>cn(e,t,n,r))||ln(e,t,n,d)||ln(t,e,r,d))||(f.push([e,t]),t.kind===`pole`&&o.get(t.id).size>=4||(s(e.id,t.id),a.push([e.id,t.id])))}return a}var dn=new WeakMap,fn={electro:37,pyro:38,cryo:39,nest:32,blunder:33,lane:34,gatling:35,carpet:36,artillerista:29,teleporter:30,repair:31,shield:24,swarm:25,mech:26,hurricane:27,solid:28,tesla:19,sprinkler:20,laser:21,rail:22,missile:23,hq:0,pylon:1,turret:2,water:3,extractor:4,connector:5,pole:6,heliport:7,mortar:8,powercell:9,booster:10,lab:11,levelling:12,bazaar:13,bloom:14,belt:15,siege:16,drift:17,bomber:18},pn=8;function mn(e,t){let n=0;for(let r of t)if(!r.motion){if(n>=e.length||e[n]!==r.id||e[n+1]!==fn[r.kind]||e[n+2]!==r.x||e[n+3]!==r.z||e[n+4]!==Number(r.progress>=1)||e[n+5]!==Number(G(r))||e[n+6]!==(r.parent??-1/0)||e[n+7]!==Number(!!r.hqPorts))return!1;n+=pn}return n===e.length}function hn(e){let t=e.filter(e=>!e.motion),n=new Float64Array(t.length*pn),r=0;for(let e of t)n[r++]=e.id,n[r++]=fn[e.kind],n[r++]=e.x,n[r++]=e.z,n[r++]=Number(e.progress>=1),n[r++]=Number(G(e)),n[r++]=e.parent??-1/0,n[r++]=Number(!!e.hqPorts);return{snapshot:n,parents:on(t)}}function gn(e){let t=dn.get(e);if(!t||!mn(t.snapshot,e)){let n=t?.spares??t?.before;t=hn(e),n&&(t.before=n),dn.set(e,t)}return t}function _n(e,t,n){let r,i;for(let a of e){if(!$t(a)||!n.has(a.id))continue;let e=q(a,t);if(e>W(a.kind,t.kind)**2)continue;let o={from:a,to:t,square:e,stable:t.parent===a.id};rn(o,r)?(i=r,r=o):rn(o,i)&&(i=o)}return[r?.from.id,i?.from.id]}function Y(e){return vn(e,gn(e)).parents}function vn(e,t,n=!1){let r=new Map(t.parents),i=[];for(let t of e){if(!t.motion||!G(t))continue;let[a,o]=_n(e,t,r);a!==void 0&&r.set(t.id,a),n&&o!==void 0&&i.push([t.id,o])}return{parents:r,movingLinks:i}}function yn(e){let t=gn(e);t.spares??=un(e.filter(e=>!e.motion),t.parents,t.before);let{parents:n,movingLinks:r}=vn(e,t,!0);return{parents:n,secondaryLinks:[...t.spares,...r]}}function bn(e){let t=e.filter(G).sort((e,t)=>e.id-t.id),n=t.find(e=>e.kind===`hq`),r=new Map;if(!n)return r;r.set(n.id,{wave:0,parent:null,span:0,retained:!1});let i=new Set,a=(e,t)=>!t||e.wave<t.wave||e.wave===t.wave&&(e.span<t.span||e.span===t.span&&(e.retained===t.retained?(e.parent??-1)<(t.parent??-1):e.retained));for(;;){let e,n;for(let o of t){let t=r.get(o.id);Qt(o)&&!i.has(o.id)&&t&&a(t,n)&&(e=o,n=t)}if(!e||!n)return r;i.add(e.id);for(let o of t){if(i.has(o.id)||o.kind===`hq`)continue;let t=q(e,o);if(t>W(e.kind,o.kind)**2)continue;let s={wave:n.wave+ +(o.progress<1),parent:e.id,span:t,retained:o.parent===e.id};a(s,r.get(o.id))&&r.set(o.id,s)}}}function xn(e){return e.map(e=>({...e,available:e.available??(e.online||e.kind!==`hq`)}))}function Sn(e,t,n,r){let i=xn(e),a=i.find(e=>e.id===t);if(!a)return[void 0,void 0];let o=i.filter(e=>e.id!==t&&!e.motion);return _n(o,{...a,x:n,z:r},Y(o))}function Cn(e,t,n,r,i,a){return{graph:xn(e).map(e=>({...e,progress:a?1:e.progress})),candidate:{id:t,kind:i,x:n,z:r,progress:0,online:!1,parent:null,health:1,available:!0}}}function wn(e,t){if(t.kind===`connector`)return{parent:null,buildWave:null,waitingOn:null,nearestReachable:null,missingReach:null,nearestReachBlocks:null};let n=xn(e),r=bn(n),i,a=1/0,o=1/0,s,c=1/0,l=1/0;for(let e of n){let n=r.get(e.id);if(!n||!Qt(e))continue;let u=q(e,t),d=W(e.kind,t.kind),f=Math.max(0,Math.sqrt(u)-d);(f<o||f===o&&(u<a||u===a&&e.id<(i?.id??1/0)))&&(i=e,a=u,o=f),u>d**2||(n.wave<c||n.wave===c&&(u<l||u===l&&e.id<(s?.id??1/0)))&&(s=e,c=n.wave,l=u)}let u=null,d=s?.id??null;for(;d!==null;){let e=n.find(e=>e.id===d);e&&e.kind!==`hq`&&e.progress<1&&(u=e.id),d=r.get(d)?.parent??null}return{parent:s?.id??null,buildWave:s?c+1:null,waitingOn:u,nearestReachable:i?.id??null,missingReach:Number.isFinite(o)?o:null,nearestReachBlocks:i?W(i.kind,t.kind)/2:null}}function Tn(e,t){let n=xn(e),r=Y(n).get(t);return r==null||n.some(e=>e.id===r&&e.kind===`hq`)?null:Y(n.filter(e=>e.id!==r)).get(t)??null}function En(e,t,n,r){let i=Math.max(0,...e.map(e=>e.id))+1,a=Cn(e,i,t,n,r,!1),o=Cn(e,i,t,n,r,!0),s=[...a.graph,a.candidate],c=yn(s),l=c.parents.get(i)??null,u=c.secondaryLinks.flatMap(([e,t])=>e===i?[t]:t===i?[e]:[]),d=wn(e,a.candidate),f=Y(o.graph),p=d.parent===null?f:Y([...o.graph,{...o.candidate,progress:1}]),m=e.filter(e=>p.has(e.id)&&!f.has(e.id)).map(e=>e.id).sort((e,t)=>e-t);return{liveParent:l,liveSecondary:u,plannedParent:l??d.parent,plannedBefore:f,plannedWithCandidate:p,newlyReachable:m,candidateId:i,buildWave:d.buildWave,waitingOn:d.waitingOn,nearestReachable:d.nearestReachable,missingReach:d.missingReach,nearestReachBlocks:d.nearestReachBlocks,backupParent:l===null?null:Tn(s,i)}}function Dn(e){let t=`
    uniform sampler2D uLiquid;
    uniform float uGoodClock;
    uniform float uGoodMotion;
    vec4 liquidWeights(vec2 xz,vec2 boxSize){return texture2D(uLiquid,xz/boxSize);}
    float goodBead(vec2 xz, float depth, vec2 boxSize){
      vec4 c=liquidWeights(xz,boxSize);
      return smoothstep(.18,.62,max(c.x,max(c.y,c.z))-c.w)
        * (sqrt(max(depth,0.)*(max(depth,0.)+.21)+.018)-.134-max(depth,0.));
    }
  `;e.vertexShader=t+e.vertexShader.replace(`f.r + bead(f.g)`,`f.r + bead(f.g) + goodBead(xz,f.g,uBox)`).replace(`fld.r + bead(fld.g)`,`fld.r + bead(fld.g) + goodBead(xz,fld.g,uBox)`),e.fragmentShader=t+e.fragmentShader.replace(`vec2 cHash`,`
      float ggHash(vec2 x){return fract(sin(dot(x,vec2(71.37,129.15)))*17251.13);}
      mat2 ggRot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      float fern(vec2 p){
        vec2 i=floor(p),f=fract(p)-.5;
        float id=ggHash(i);
        vec2 q=ggRot(id*6.283)*f;
        q.x-=.33*q.y*q.y;
        float tip=(1.-smoothstep(.23,.32,abs(q.y)));
        float crown=max(0.,.24*(.38-q.y));
        float spine=(1.-smoothstep(.005,.013,abs(q.x)));
        float barbs=(1.-smoothstep(.035,.19,abs(fract((q.y-abs(q.x)*1.03)*27.)-.5)));
        return tip*max(spine,barbs*(1.-smoothstep(crown*.66,crown+.0001,abs(q.x))))*step(.30,id);
      }
      vec2 cHash`).replace(`if (uFoam > 0.0) {`,`
      vec2 gPos=vBoxPos.xz;
      vec4 good=liquidWeights(gPos,uBox);
      float maxGood=max(good.r,max(good.g,good.b));
      bool activeGoo=maxGood>.055 && maxGood>good.a;
      vec3 goodGlow=vec3(0.);
      if(activeGoo){
        vec2 p=gPos*.31;
        float t=uGoodClock;
        // Nested curl in world space, not in solver sample space.
        vec2 wind=vec2(snoise(vec3(p*.40,.12*t)),snoise(vec3(p*.40+9.3,.14*t)));
        vec2 fold=vec2(snoise(vec3(p*.82+wind*.82,.09*t)),snoise(vec3(p*.76-wind*1.1,23.2-.08*t)));
        float sw=snoise(vec3(vec2(.88,1.31)*(p*.83+wind*.96+fold*.43),.055*t));
        float lace=sin(sw*15.+fold.x*2.1+.27*t)*.5+.5;
        float band=smoothstep(.12,.53,sw+lace*.075);
        float ink=smoothstep(.32,.68,sw+lace*.035);
        float rim=(1.-smoothstep(.056,.20,vDepth))*(.63+.37*lace);
        if(good.r>=good.g&&good.r>=good.b){
          vec3 pink=vec3(.91,.017,.127), orange=vec3(1.,.23,.022), honey=vec3(1.,.64,.019);
          diffuseColor.rgb=mix(mix(pink,orange,band),honey,ink);
          diffuseColor.rgb=mix(diffuseColor.rgb,orange,.27*rim);
          float heat=.08*uGoodMotion*sin(9.*sw+2.7*t)*smoothstep(.17,.65,ink);
          goodGlow=diffuseColor.rgb * (.07 + .10*ink + heat);
        }else if(good.g>=good.b){
          vec3 teal=vec3(.027,.37,.31), lime=vec3(.42,.70,.043), lemon=vec3(.9,.89,.075);
          diffuseColor.rgb=mix(mix(teal,lime,band),lemon,ink);
          goodGlow=diffuseColor.rgb*(.06+.12*ink);
        }else{
          vec3 pearl=vec3(.91,.935,.995), periwinkle=vec3(.31,.43,.81), ultramarine=vec3(.013,.029,.55);
          diffuseColor.rgb=mix(mix(pearl,periwinkle,smoothstep(.015,.39,sw)),ultramarine,ink);
          float frosted=fern(ggRot(.21)*gPos*.71)*smoothstep(.065,.17,vDepth);
          diffuseColor.rgb=mix(diffuseColor.rgb,pearl,.80*max(rim,frosted));
          goodGlow=diffuseColor.rgb*.05+frosted*.10;
        }
        diffuseColor.a=.98;
        sheen=1.+.42*lace;
      }else if (uFoam > 0.0) {`).replace(`float k = uRippleK * smoothstep(0.0, 0.25, vDepth);`,`float k = uRippleK * smoothstep(0.0, 0.25, vDepth) * (activeGoo ? .43 : 1.);`).replace(`totalEmissiveRadiance *= (1.0 - foamK) * glow;`,`if(activeGoo){
        vec3 viewDir=normalize(vViewPosition);
        vec3 lightDir=normalize((viewMatrix*vec4(.47,.81,.35,0.)).xyz);
        float highlight=pow(max(0.,dot(normal,normalize(viewDir+lightDir))),26.);
        float lip=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        totalEmissiveRadiance=goodGlow+vec3(.92,.97,1.)*(highlight*.31+lip*.12);
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}function On(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=g.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var kn=.36,An=.46,jn=.42,X=e.smoothstep,Mn=class{texture;field;surge={value:new i};w;d;spacing;waves=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;dirty=!1;lastDirty=!1;constructor(e,n,r){this.w=e,this.d=n,this.spacing=r,this.lip=new Uint8Array(e*n),this.displayedLip=new Float32Array(e*n),this.front=new Int32Array(e*n),this.field=new Uint8Array(e*n*4),this.texture=new t(this.field,e,n,y,c),this.texture.magFilter=this.texture.minFilter=l,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*X(Math.min(n[o],n[s]),.004,.045);t[s]=Math.max(t[s],e[s]+c*l)}}rollFront(e,t,n,r){if(this.depth=t,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=X(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-X(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-X(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*X(n,0,6))})}reset(){this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=X(s,.16,.89),l=X(s,0,.105),u=1-.27*X(o.dx**2+o.dz**2,.16,3.8),d=(1.03+.7*X(s,0,.13)-1.23*c)*u,f=.85-.36*c,p=255*o.amplitude*(1-X(s,.17,.92)),m=(o.x+o.dx*l)/r-.5,h=(o.z+o.dz*l)/r-.5,g=(d+f)/r,_=Math.max(0,Math.ceil(m-g)),v=Math.min(t-1,Math.floor(m+g)),ee=Math.max(0,Math.ceil(h-g)),y=Math.min(n-1,Math.floor(h+g));for(let e=ee;e<=y;e++)for(let n=_;n<=v;n++){let a=Math.sqrt((n-m)**2+(e-h)**2)*r;if(a>d+f)continue;let s=e*t+n,c=s*4;if(this.depth&&this.depth[s]<.003||this.terrain&&Math.abs(this.terrain[s]-o.floor)>.42)continue;let l=p*(1-X(Math.abs(a-d),0,f)),u=p*(1-X(a,0,d));i[c+1]=Math.max(i[c+1],l),i[c+2]=Math.max(i[c+2],u)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(t,n){let{spacing:r,w:i,d:a,field:o}=this,s=e.clamp(t/r-.5,0,i-1.001),c=e.clamp(n/r-.5,0,a-1.001),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((u+e)*i+l+t)*4;p+=(o[n+1]*An-o[n+2]*jn+o[n+3]*kn)*(t?d:1-d)*(e?f:1-f)}return p/255}};function Nn(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function Pn(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=X(Math.sqrt(i*i+a*a),.03,.62),u=1-X(n,.14,.45),d=X(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=Nn(e-p*h,t-m*h,r)*(1-_)+Nn(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*X(n,0,.15)}var Fn=`
  // Warp only the last fraction of a cell. Broad, slow curls break up grid
  // symmetry. Do not bend a cliff or move visible threats to another shelf.
  vec4 bodyAt(vec2 p) {
    vec4 f=field(p);
    if(f.g<=-.15||f.g>=.40)return f;
    vec2 shift=vec2(sin(p.y*1.02+sin(p.x*.62+uTime*.41)),
                    cos(p.x*.93+sin(p.y*.54-uTime*.37)));
    shift+=vec2(.33*sin(p.y*1.63-p.x*.83+uTime*.28),.38*cos(p.x*1.68+p.y*.63+uTime*.34));
    vec4 curled=field(p+shift*.36);
    float amount=smoothstep(-.15,-.02,f.g)*(1.-smoothstep(.13,.40,f.g));
    amount*=1.-smoothstep(.04,.24,abs(curled.r-f.r));
    return mix(f,curled,amount);
  }
`,In=`
  uniform sampler2D uResponse;
  uniform float uTime;
  uniform vec2 uSurge;
  varying vec3 vBoxPos, vEnvWorld;
  varying float vDepth;
  varying vec2 vFlow;
  float fold(vec2 p){
    float t=uTime+uSurge.y;
    float a=dot(p,vec2(.36,.29))+t*.21;
    float b=dot(p,vec2(-.17,.51))-t*.29;
    float lobe=sin(a+sin(b)*1.45);
    float wave=cos(b+.65*cos(a*1.3));
    float dip=sin(dot(p,vec2(.45,-.36))+lobe*1.38+wave*.72+t*.15);
    return lobe*.068+wave*.048+(sqrt(dip*dip+.0225)-.65)*.149;
  }
  float skin(vec2 p, vec4 f) {
    float depth=f.g;
    if(depth<=0.)return f.r+depth*4.;
    float speed=smoothstep(.03,.62,length(f.ba));
    float rim=1.-smoothstep(.14,.45,depth);
    float body=smoothstep(.07,.37,depth);
    float t=uTime+uSurge.y;
    float rolled=(1.-exp(-depth*16.))*(.11+rim*(.15+.055*sin(dot(p,vec2(.96,.72))+t*.41)+.045*speed));
    // Dual phased displacement follows the worker's real current. Each
    // advected fold wraps only when the other one is fully visible.
    vec2 shift=clamp(f.ba,vec2(-.58),vec2(.58))*3.8;
    float a=fract(t/3.8),b=fract(a+.5);
    float motion=mix(fold(p-shift*a),fold(p-shift*b),abs(2.*a-1.));
    vec4 hit=cubicField(uResponse,p);
    float response=dot(hit.gba,vec3(${An},-${jn},${kn}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${Fn}
`,Ln=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,Rn=`
  // Let the physical sky and cliffs reflect, but don't let a grass wall
  // turn the whole pool olive. Keep an inky body even in bright sunlight.
  vec3 refl=outgoingLight;
  float y=dot(refl,vec3(.25,.62,.13));
  refl=mix(refl,vec3(.69,.78,1.06)*y,.78);
  refl*=.43/(1.+y*.67);
  vec3 n=normalize(normal);
  vec3 viewDir=normalize(vViewPosition);
  vec3 ray=reflect(-viewDir,n);
  vec3 worldN=transpose(mat3(viewMatrix))*n;
  float fres=pow(1.-clamp(dot(n,viewDir),0.,1.),2.);
  float rim=1.-smoothstep(.06,.40,vDepth);
  // Long softboxes broken into arcs by the normals, not a glowing outline.
  float tilt=length(worldN.xz);
  float sweep=dot(ray,normalize(vec3(-.26,.90,.35)));
  float band=1.-smoothstep(.006,.072,abs(sweep-.64));
  // Filter the sharpest glint in screen space; at long range the
  // highlight spans less than a pixel and otherwise sparkles on camera pans.
  float width=min(.22,.047+.52*fwidth(sweep));
  float glint=(1.-smoothstep(.003,width,abs(sweep-.65)))*sqrt(.035/width);
  float side=dot(ray,normalize(vec3(.67,.53,.52)));
  float stripe=1.-smoothstep(.01,.085,abs(side-.83));
  vec3 body=vec3(.010,.009,.019)+vec3(.004,.004,.010)*smoothstep(.0,.28,tilt);
  body*=.65+.35*smoothstep(.008,.08,vDepth);
  vec3 shine=vec3(.105,.16,.34)*(.69*band+.36*stripe)+vec3(.42,.54,.91)*glint*glint*.65;
  shine*=.06+.94*smoothstep(.075,.35,tilt)*(.23+.77*smoothstep(-.4,.74,-n.x));
  shine+=vec3(.09,.12,.21)*fres;
  shine+=vec3(.055,.078,.15)*rim*smoothstep(.17,.55,tilt)*(.21+.79*max(0.,-n.x));
  float velvet=1.-smoothstep(.0,.12,abs(tilt-.25));
  shine+=vec3(.035,.045,.080)*velvet*(.5+.5*worldN.z);
  vec4 wake=texture2D(uResponse,vBoxPos.xz/uBox);
  // Light from the hot tips is caught in short broken pools in the folds;
  // never a circular red halo painted underneath every single thorn.
  float catchLight=smoothstep(.08,.35,tilt)*(.3+.7*max(0.,-n.x));
  vec3 glow=vec3(.58,.095,.006)*wake.r*(.075+.74*catchLight+.81*glint);
  // A cool pinprick inside the strike; white sky arcs along the rim.
  // This is on the displaced black surface, not a decal over cleared ground.
  float focal=wake.b*wake.b;
  glow+=vec3(.012,.68,.94)*focal*(.57+3.1*focal*focal);
  shine+=vec3(.12,.21,.39)*wake.g*(.12+band*.69+stripe+2.*glint);
  // Softboxes break across the convex, pressure-fed bead. Let its toe
  // roll back to black to seat it against the ground.
  float bead=smoothstep(.24,.75,wake.a)*smoothstep(.018,.19,vDepth);
  float rollArc=smoothstep(-.4,.62,dot(normalize(vec2(-.84,.5)),worldN.xz));
  float cut=1.-smoothstep(.20,.45,vDepth);
  // The grazing light travels over the broad shoulder; the very front
  // is a soft black turn, not an emissive hairline around the map.
  float gloss=cut*(1.-wake.g);
  shine*=1.-.975*gloss;
  refl*=1.-.79*gloss;
  float lobe=sin(dot(vBoxPos.xz,vec2(1.14,.91))+uTime*.29+
                 .65*cos(dot(vBoxPos.xz,vec2(.51,-.85))-uTime*.21));
  float arc=abs(vDepth-(.23+.065*lobe));
  float wash=1.-smoothstep(.0,.22,arc);
  float glimmer=1.-smoothstep(.0,.084,arc);
  vec3 shoulder=vec3(.037,.068,.14)*wash*(.83+.41*lobe);
  shoulder+=vec3(.34,.32,.38)*rollArc*smoothstep(.5,.99,lobe)*glimmer;
  shine+=bead*shoulder;
  shine*=.27+.73*smoothstep(.012,.13,vDepth);
  // Moving folds catch low, cool light. Surface detail follows flow and
  // slows with it; the centres of still pools are quiet.
  float speed=length(vFlow);
  vec2 flow=vFlow/max(speed,.001);
  float rib=sin(dot(vBoxPos.xz,vec2(.78,-.31))-uTime*.67+dot(flow,worldN.xz)*3.);
  shine+=vec3(.025,.037,.07)*smoothstep(.1,.75,speed)*smoothstep(.25,1.,rib)*(.3+tilt);
  outgoingLight=body+refl+shine+glow;
  #include <opaque_fragment>
`;function zn(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+In+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      vec2 p=position.xz;
      vec4 f=bodyAt(p);
      float h=skin(p,f);
      vDepth=f.g; vFlow=f.ba;
      vec3 objectNormal=vec3(0.,1.,0.);
      if(f.g>-.12){
        // A broad finite difference at the curved toe keeps the glint
        // from breaking up into the edges of individual grid triangles.
        vec2 e=vec2(.11+.13*(1.-smoothstep(.15,.43,f.g)),0.);
        float dx=skin(p+e.xy,bodyAt(p+e.xy))-skin(p-e.xy,bodyAt(p-e.xy));
        float dz=skin(p+e.yx,bodyAt(p+e.yx))-skin(p-e.yx,bodyAt(p-e.yx));
        objectNormal=normalize(vec3(-dx,2.*e.x,-dz));
      }`).replace(`#include <begin_vertex>`,`
      vec3 transformed=vec3(p.x,h,p.y);
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Ln+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,Rn),r&&On(e,r)}var Bn=e=>e-Math.floor(1/289*e)*289,Vn=e=>Bn((e*34+10)*e);function Z(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,ee=Math.min(p,v),y=Math.min(m,g),b=Math.min(h,_),te=Math.max(p,v),ne=Math.max(m,g),re=Math.max(h,_),x=[u,u-ee+r,u-te+i,u-.5],S=[d,d-y+r,d-ne+i,d-.5],C=[f,f-b+r,f-re+i,f-.5];o=Bn(o),s=Bn(s),c=Bn(c);let ie=[0,ee,te,1],w=[0,y,ne,1],ae=[0,b,re,1],oe=2/7,se=.5/7-1,ce=1/7,le=0;for(let e=0;e<4;e++){let t=Vn(Vn(Vn(c+ae[e])+s+w[e])+o+ie[e]),n=t-49*Math.floor(t*ce*ce),r=Math.floor(n*ce),i=Math.floor(n-7*r),a=r*oe+se,l=i*oe+se,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(x[e]*x[e]+S[e]*S[e]+C[e]*C[e]),0);g*=g,le+=g*g*(f*x[e]+p*S[e]+m*C[e])}return 105*le}var Hn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function Un(e,t,n,r,i){let a=i*Hn(n,.04,.6);return a===0?0:a*(Z(e*.2,t*.2,r*.16)+.25*Z(e*.55+7,t*.55+7,r*.27))}var Wn=e=>e-Math.floor(e),Gn=4;function Kn(e,t,n){let r=Z(e*.45,t*.45,n*.05),i=Z(e*.45+11,t*.45+11,n*.05);return Z(e+r*.35,t+i*.35,n*.07)}function qn(e,t,n,r,i,a=0,o=0){let s=i*Hn(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*Gn,d=u(a),f=u(o),p=Wn(r/Gn),m=Wn(r/Gn+.5),h=1-Math.abs(2*p-1),g=Kn(c-d*p,l-f*p,r)*h+Kn(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var Q=.07;function Jn(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+Q*Q)-Q:e*t/(2*Q)}var Yn=[1,-1,0,0,1,-1,1,-1],Xn=[0,0,1,-1,1,1,-1,-1],Zn=[7,3,6,1,0,5,2,4],Qn=[1,2,1,2,2,1,2,1],$n=new WeakMap;function er(e,t,n){let r=$n.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+Yn[s],m=u+Xn[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+Zn[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=Qn[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return $n.set(n,u),u}function tr(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var nr=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=er(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(i!==this.all&&!t&&(tr(e,this.table.w,i),u.set(this.dryBase??=this.terrain.map(e=>e-.2)),p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)),t){if(i!==this.all)for(let e=0;e<this.table.d;e++)i[e*2]=e*this.table.w,i[e*2+1]=(e+1)*this.table.w;h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+Jn(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*Qn[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+Jn(d[t],n));return g}};function rr(e,t,n,i){let a=e.index.array,o=new h(a.slice(),1).setUsage(r),s=new Int32Array(Math.ceil(n/8)*2).fill(-1);return e.setIndex(o),r=>{let c=!1;for(let e=0,i=0;e<n;e+=8,i+=2){let a=t,o=0;for(let i=Math.max(0,e-3);i<Math.min(n,e+8+3);i++)a=Math.min(a,r[i*2]-i*t),o=Math.max(o,r[i*2+1]-i*t);a>=o?a=o=0:(a=Math.max(0,Math.floor((a-3)/8)*8),o=Math.min(t,Math.ceil((o+3)/8)*8)),(a!==s[i]||o!==s[i+1])&&(c=!0),s[i]=a,s[i+1]=o}if(!c)return;let l=0;for(let e=0,r=0;e<n;e+=8,r+=2){let c=(s[r+1]-s[r])*i*6;if(c)for(let u=e*i;u<Math.min(n,e+8)*i;u++){let e=(u*t+s[r])*i*6;o.array.set(a.subarray(e,e+c),l),l+=c}}e.setDrawRange(0,l),l&&(o.clearUpdateRanges(),o.addUpdateRange(0,l),o.needsUpdate=!0)}}var ir=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,t,n,r,i,a,o){let s=e*t;this.terrain=i,this.out=a,this.skin=o,this.strips=rr(r,e,t,n),this.target={depth:new Float32Array(s),base:new Float32Array(s),signed:new Float32Array(s),height:a.height},this.rows=new Int32Array(t*2),this.visible=new Int32Array(t*2);for(let n=0;n<t;n++)this.visible[2*n]=(n+1)*e,this.visible[2*n+1]=n*e;let c=b.toHalfFloat;for(let e=0;e<s;e++)a.base[e]=i[e]-.2,a.signed[e]=-.2,a.data[4*e]=c(a.base[e]),a.data[4*e+1]=c(a.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let t=e+1e-8>=this.remaining,n=t?1:e/this.remaining;this.remaining=t?0:this.remaining-e;let{target:r,visible:i,velocity:a,out:o}=this,{base:s,signed:c,velX:l,velZ:u,data:d,depth:f}=o,p=b.toHalfFloat;for(let e=0;e<i.length;e+=2)for(let o=i[e],m=i[e+1];o<m;o++){let e=a?a[2*o]:0,i=a?a[2*o+1]:0;t?(s[o]=r.base[o],c[o]=r.signed[o],f[o]=r.depth[o],l[o]=e,u[o]=i):(s[o]+=(r.base[o]-s[o])*n,c[o]+=(r.signed[o]-c[o])*n,f[o]+=(r.depth[o]-f[o])*n,l[o]+=(e-l[o])*n,u[o]+=(i-u[o])*n),d[4*o]=p(s[o]),d[4*o+1]=p(c[o]),d[4*o+2]=p(l[o]),d[4*o+3]=p(u[o])}return this.skin.presentFront(i,n),t&&(i.set(this.rows),this.strips(i)),!0}},ar=`
vec3 _m289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _m289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _perm(vec4 x){return _m289(((x*34.0)+10.0)*x);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=_m289(i);
  vec4 p=_perm(_perm(_perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=inversesqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,or=`
         // Smooth (cubic B-spline) read of the field from 4 bilinear reads (Sigg and Hadwiger). A plain
         // bilinear read bends at every sample, which shows as jagged lines in a mirror-glossy surface.
         vec4 cubicField(sampler2D map,vec2 xz){
           vec2 tex = xz / uBox / uTexel - 0.5;
           vec2 i = floor(tex);
           vec2 f = tex - i;
           vec2 f2 = f * f, f3 = f2 * f;
           vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
           vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
           vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
           vec2 w3 = f3 / 6.0;
           vec2 g0 = w0 + w1, g1 = w2 + w3;
           vec2 h0 = (i - 0.5 + w1 / g0) * uTexel;
           vec2 h1 = (i + 1.5 + w3 / g1) * uTexel;
           return g0.y * (g0.x * texture2D(map, h0) + g1.x * texture2D(map, vec2(h1.x, h0.y)))
                + g1.y * (g0.x * texture2D(map, vec2(h0.x, h1.y)) + g1.x * texture2D(map, h1));
         }
         vec4 field(vec2 xz){return cubicField(uField,xz);}
`,sr={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},cr={color:1478896,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:2074879,emissiveIntensity:.12,shallow:2078962,deep:680664,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function lr(){if($)return $;let e=new Float32Array(65536),r=3,i=()=>(r=r*1664525+0x3c6ef35f>>>0)/4294967296,o=[];for(let e=0;e<24;e++){let e=Math.round((i()-.5)*14),t=Math.round((i()-.5)*14);(e!==0||t!==0)&&o.push([e,t,i()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=0;for(let[e,i,a,s]of o)r+=s*Math.sin((e*n+i*t)/256*Math.PI*2+a);e[t*256+n]=r}let s=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],i=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],o=new a(-r*2,1,-i*2).normalize(),c=(t*256+n)*4;s[c]=(o.x*.5+.5)*255,s[c+1]=(o.z*.5+.5)*255,s[c+2]=(o.y*.5+.5)*255,s[c+3]=255}return $=new t(s,256,256,y),$.wrapS=$.wrapT=n,$.magFilter=l,$.minFilter=u,$.generateMipmaps=!0,$.needsUpdate=!0,$}var ur=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;uniforms;pigment;liquidTexture;round;look;obsidian;envBox=null;constructor(e,n,r,a,s,c=null,u){this.obsidian=u,this.w=e,this.d=n,this.spacing=r,this.terrain=a,this.round=s.round,this.look=s,this.baker=new nr(e,n,a),this.velX=new Float32Array(e*n),this.velZ=new Float32Array(e*n),this.data=new Uint16Array(e*n*4),this.height=new Float32Array(e*n),this.depth=new Float32Array(e*n),this.base=new Float32Array(e*n),this.signed=new Float32Array(e*n),this.field=new t(this.data,e,n,y,o),this.field.magFilter=this.field.minFilter=l,this.field.wrapS=this.field.wrapT=p,this.field.needsUpdate=!0;let d=e*r,h=n*r,g=new _(d,h,e*s.res,n*s.res);g.rotateX(-Math.PI/2),g.translate(d/2,0,h/2),u&&(this.motion=new ir(e,n,s.res,g,a,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},u));let b=new m({color:s.color,roughness:s.roughness,metalness:0,clearcoat:s.clearcoat,clearcoatRoughness:.06,envMap:c,envMapIntensity:s.envMapIntensity,transparent:s.opacity<1,opacity:s.opacity,emissive:s.emissive,emissiveIntensity:s.emissiveIntensity});this.uniforms={uField:{value:this.field},uRipple:{value:lr()},uBox:{value:new i(d,h)},uTexel:{value:new i(1/e,1/n)},uTime:{value:0},uSwell:{value:s.swell},uFold:{value:s.fold},uRippleK:{value:s.ripple},uFlow:{value:s.flow},uVeins:{value:s.veins},uCut:{value:s.cut},uSunGlint:{value:s.sunGlint},uRound:{value:s.round},uShallow:{value:new f(s.shallow??s.color)},uDeep:{value:new f(s.deep??s.color)},uFoam:{value:s.foam??0},uJet:{value:new v(0,0,1.3,0)},uEmber:{value:new f(0xf2701f)},uEmberDeep:{value:new f(0xc2361b)}},b.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),u?zn(e,u,or,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${ar}
         float swellAt(vec2 xz, float depth){
           float a = uSwell * smoothstep(0.04, 0.6, depth);
           return a * (snoise(vec3(xz * 0.2, uTime * 0.16)) + 0.25 * snoise(vec3(xz * 0.55 + 7.0, uTime * 0.27)));
         }
         // Rolling folds: round pillows split by creases (noise.ts has the same on the CPU). They ride
         // the goo's flow: two copies drift with it, each restarting while it is faded out (a flow map).
         float foldNoise(vec2 p){
           vec2 w = vec2(snoise(vec3(p * 0.45, uTime * 0.05)), snoise(vec3(p * 0.45 + 11.0, uTime * 0.05)));
           return snoise(vec3(p + w * 0.35, uTime * 0.07));
         }
         const float FOLD_T = 4.0;
         float foldAt(vec2 xz, float depth, vec2 vel){
           if (uFold <= 0.0) return 0.0;
           float a = uFold * smoothstep(0.1, 0.65, depth);
           vec2 p = xz * 0.22;
           vec2 v = clamp(vel, vec2(-1.5), vec2(1.5)) * 0.22 * FOLD_T;
           float ph0 = fract(uTime / FOLD_T);
           float ph1 = fract(uTime / FOLD_T + 0.5);
           float w0 = 1.0 - abs(2.0 * ph0 - 1.0);
           float n = foldNoise(p - v * ph0) * w0 + foldNoise(p - v * ph1) * (1.0 - w0);
           float b = 1.0 - sqrt(n * n + 0.05); // a rounded crease, not a cusp (a cusp ruffles the normals)
           return a * (1.0 - b * b - 0.45);
         }
         const float BEAD_FOOT = ${Q.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${or}
         float surfAt(vec2 xz){ vec4 f = field(xz); return f.r + bead(f.g) + swellAt(xz, f.g) + foldAt(xz, f.g, f.ba); }
        `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 xz = position.xz;
             vec4 fld = field(xz);
             vDepth = fld.g; vVel = fld.ba; vBoxPos = vec3(xz.x, 0.0, xz.y);
             float e = 0.1;
             float h0 = fld.r + bead(fld.g) + swellAt(xz, fld.g) + foldAt(xz, fld.g, fld.ba);
             float hx = surfAt(xz + vec2(e, 0.0)) - h0;
             float hz = surfAt(xz + vec2(0.0, e)) - h0;
             vec3 objectNormal = normalize(vec3(-hx, e, -hz));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z);
             vBoxPos.y = transformed.y;
             vEnvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uRipple; uniform sampler2D uField; uniform vec2 uBox; uniform float uTime; uniform float uRippleK; uniform float uFlow; uniform float uVeins; uniform float uCut; uniform float uSunGlint;
         uniform vec3 uEmber; uniform vec3 uEmberDeep; uniform vec3 uShallow; uniform vec3 uDeep; uniform float uFoam; uniform vec4 uJet;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel;
         ${ar}
         // Caustics: the light net on the bed of clear water (concept 01's stream). Two drifting cell
         // networks (the edges between Voronoi cells), warped so the cells are rounded, not polygons;
         // faint alone and brightest where they cross, like sunlight focused by a rippling surface.
         vec2 cHash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
         float cellEdge(vec2 p, float t){
           vec2 i = floor(p), f = fract(p);
           float d1 = 8.0, d2 = 8.0;
           for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
             vec2 g = vec2(float(x), float(y));
             vec2 o = 0.5 + 0.42 * sin(t + 6.2831 * cHash(i + g));
             vec2 r = g + o - f;
             float d = dot(r, r);
             if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
           }
           return sqrt(d2) - sqrt(d1);
         }
         float causticAt(vec2 p, float t){
           // two octaves of warp bend the straight Voronoi edges into rounded, wobbly cells
           vec2 w = vec2(snoise(vec3(p * 0.35, t * 0.15)), snoise(vec3(p * 0.35 + 7.7, t * 0.15))) * 0.6
                  + vec2(snoise(vec3(p * 0.9 + 2.0, t * 0.25)), snoise(vec3(p * 0.9 + 5.3, t * 0.25))) * 0.22;
           float e1 = cellEdge(p * 1.25 + w, t * 0.8);
           float e2 = cellEdge(p * 1.65 - w * 0.9 + 3.1, t * 1.0 + 2.0);
           // a sharp bright core with a soft glow round it
           float l1 = exp(-e1 * 16.0) * 0.8 + exp(-e1 * 5.0) * 0.25;
           float l2 = exp(-e2 * 18.0) * 0.7 + exp(-e2 * 5.0) * 0.2;
           return l1 * 0.55 + l2 * 0.4 + l1 * l2 * 1.2;
         }
        `+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if (texture2D(uField, vBoxPos.xz / uBox).g < uCut) discard;`).replace(`#include <color_fragment>`,`#include <color_fragment>
             float foamK = 0.0;
             float glow = 1.0;
             float sheen = 1.0;
             float caus = 0.0;
             if (uFoam > 0.0) {
               // clear where shallow (the ground shows through, tinted), saturated and less see-through where deep
               float dk = smoothstep(0.03, 0.45, vDepth);
               diffuseColor.rgb = mix(uShallow, uDeep, dk);
               diffuseColor.a = mix(0.38, 0.88, dk) + caus * 0.2;
               glow = mix(0.25, 1.0, dk);
               // light lines on the bed where the water is clear enough to see it
               // drawn on the bed, not the surface: look down through the water to where the light lands
               vec3 toCam = transpose(mat3(viewMatrix)) * normalize(vViewPosition);
               vec2 bed = vBoxPos.xz - toCam.xz / max(toCam.y, 0.3) * max(vDepth, 0.0) * 0.75;
               caus = causticAt(bed * 0.9, uTime) * smoothstep(0.02, 0.12, vDepth) * (1.0 - smoothstep(0.5, 1.3, vDepth));
               // a thin film mirrors less of the sky than a pool, or a spill reads as milky plastic
               sheen = mix(0.4, 1.0, dk);
               // Foam only on the true edge: dry ground within a short reach. Testing thin water instead
               // turned a whole shallow spill into a white sheet with blue speckles (Cisco, 11 Dec).
               float m1 = 1e3, m2 = 1e3;
               for (int i = 0; i < 6; i++) {
                 float a = float(i) * 1.0472 + 0.3;
                 vec2 d = vec2(cos(a), sin(a));
                 m1 = min(m1, texture2D(uField, (vBoxPos.xz + d * 0.12) / uBox).g);
                 m2 = min(m2, texture2D(uField, (vBoxPos.xz + d * 0.3) / uBox).g);
               }
               float line = 1.0 - smoothstep(uCut, uCut + 0.03, m1);
               float band = 1.0 - smoothstep(uCut, uCut + 0.03, m2);
               float n = snoise(vec3(vBoxPos.xz * 3.2, uTime * 0.6)) * 0.5 + 0.5;
               // a thin bright meniscus, and a broken lace of foam just inside it
               foamK = uFoam * max(line * 0.7, band * smoothstep(0.5, 0.75, n) * 0.8);
               // white water where the jet lands (concept 02): churning foam, thickest in the middle
               if (uJet.w > 0.0) {
                 float jd = length(vBoxPos.xz - uJet.xy) / uJet.z;
                 float churn = snoise(vec3(vBoxPos.xz * 2.6, uTime * 2.2)) * 0.5 + 0.5;
                 float churn2 = snoise(vec3(vBoxPos.xz * 5.5 + 3.0, uTime * 3.1)) * 0.5 + 0.5;
                 float core = 1.0 - smoothstep(0.15, 1.0, jd);
                 float jetFoam = core * smoothstep(0.25, 0.6, churn * 0.65 + churn2 * 0.35 + core * 0.35);
                 foamK = max(foamK, uJet.w * jetFoam * 0.95);
                 caus *= 1.0 - core;
               }
               diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.99, 1.0), foamK);
               diffuseColor.a = max(diffuseColor.a, foamK * 0.9);
             }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
             // the sun on a mirror-smooth swell is hundreds of times brighter than the screen; keep a few glints, not a carpet
             reflectedLight.directSpecular *= uSunGlint;
             reflectedLight.indirectSpecular *= sheen;
             #ifdef USE_CLEARCOAT
               clearcoatSpecularDirect *= uSunGlint;
               clearcoatSpecularIndirect *= sheen;
             #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
             {
               // ripples that drift with the flow (two phases, cross-faded)
               vec2 vel = clamp(vVel, vec2(-3.0), vec2(3.0)) * uFlow;
               float t = uTime * 0.35;
               float p0 = fract(t), p1 = fract(t + 0.5);
               vec2 uv = vBoxPos.xz * 0.12;
               vec3 r0 = texture2D(uRipple, uv - vel * p0 * 0.35).xzy * 2.0 - 1.0;
               vec3 r1 = texture2D(uRipple, uv * 1.0 + 0.37 - vel * p1 * 0.35).xzy * 2.0 - 1.0;
               vec3 r = mix(r0, r1, abs(p0 * 2.0 - 1.0));
               vec3 r2 = texture2D(uRipple, vBoxPos.xz * 0.3 + vec2(uTime * 0.013, -uTime * 0.009)).xzy * 2.0 - 1.0;
               float k = uRippleK * smoothstep(0.0, 0.25, vDepth);
               vec3 dW = vec3(r.x + r2.x * 0.4, 0.0, r.z + r2.z * 0.4) * k;
               normal = normalize(normal + (viewMatrix * vec4(dW, 0.0)).xyz);
             }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
             totalEmissiveRadiance *= (1.0 - foamK) * glow;
             totalEmissiveRadiance += vec3(0.85, 0.97, 1.0) * caus * (1.0 - foamK) * 0.62;
             if (uVeins > 0.0) {
               // faint ember veins under the surface of deep goo
               float n = snoise(vec3(vBoxPos.xz * 0.21, uTime * 0.04));
               float vein = pow(1.0 - abs(n), 40.0);
               float patchy = smoothstep(0.25, 0.7, snoise(vec3(vBoxPos.xz * 0.11 + 5.0, uTime * 0.02)));
               float deep = smoothstep(0.45, 1.2, vDepth);
               totalEmissiveRadiance += mix(uEmberDeep, uEmber, vein) * vein * patchy * deep * 0.5 * uVeins;
             }`),this.pigment&&Dn(e),this.envBox&&On(e,this.envBox))},b.customProgramCacheKey=()=>`fluid-surface-${u?`obsidian`:s.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new ee(g,b),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=s.opacity<1?2:0}colorLiquids(e,n,r,i){if(!e&&!this.pigment)return;this.pigment||(this.pigment=new Uint8Array(this.w*this.d*4),this.liquidTexture=new t(this.pigment,this.w,this.d),this.liquidTexture.magFilter=this.liquidTexture.minFilter=l,this.uniforms.uLiquid={value:this.liquidTexture},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0);let a=this.pigment;if(a.fill(0),e)for(let t=0;t<e.length;t++){let r=e[t];n[t]>.001&&(a[4*t+(r===0?3:r-1)]=255)}this.liquidTexture.needsUpdate=!0,this.uniforms.uGoodClock.value=i?0:r,this.uniforms.uGoodMotion.value=+!i}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}setJet(e,t,n){let r=this.uniforms.uJet.value;r.set(t,n,r.z,+!!e)}set time(e){this.uniforms.uTime.value=e}bake(e,t,n,r=!1){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,t,n,this.round,r),r&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:i,d:a,base:o,signed:s,data:c}=this;this.hasDepth=this.baker.bake(e,t,this.round,{depth:this.depth,base:o,signed:s,height:this.height});let l=b.toHalfFloat;for(let e=0;e<i*a;e++){let t=e*4;c[t]=l(o[e]),c[t+1]=l(s[e]),this.velX[e]=n?n[e*2]:0,this.velZ[e]=n?n[e*2+1]:0,c[t+2]=l(this.velX[e]),c[t+3]=l(this.velZ[e])}this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?this.height[t]-this.terrain[t]:0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+Pn(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+Un(e,t,r,n,this.look.swell)+qn(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:qn(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a;return e[l]*(1-s)*(1-c)+e[l+1]*s*(1-c)+e[l+this.w]*(1-s)*c+e[l+this.w+1]*s*c}},dr=new a(-.45,1.25,-.55).normalize();function fr(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function pr(e=dr){let t=2048,n=1024,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#01030a`),a.addColorStop(.25,`#020a22`),a.addColorStop(.38,`#0a2f78`),a.addColorStop(.46,`#3a7fd6`),a.addColorStop(.5,`#cfe6ff`),a.addColorStop(.52,`#3a3f47`),a.addColorStop(1,`#16181c`),i.fillStyle=a,i.fillRect(0,0,t,n);let o=fr(11),c=(e,t,n,r)=>{let a=i.createRadialGradient(e,t-n*.25,n*.1,e,t,n);a.addColorStop(0,`rgba(255,255,255,${r})`),a.addColorStop(.6,`rgba(250,252,255,${r*.85})`),a.addColorStop(1,`rgba(235,243,255,0)`),i.fillStyle=a,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()};for(let e=0;e<38;e++){let e=8+o()**1.2*67,r=n*(.5-e/180),a=o()*t,s=(1-e/90)*(22+o()*40),l=5+Math.floor(o()*7);for(let e=0;e<l;e++){let e=(o()-.5)*s*3.2,n=-o()*s*.8,i=s*(.5+o()*.7);for(let o of[0,t,-2048])c(a+e+o,r+n,i,.95)}i.fillStyle=`rgba(160,185,215,0.18)`,i.fillRect(a-s*1.6,r-s*.15,s*3.2,s*.2)}let l=Math.atan2(e.z,e.x),u=Math.asin(e.y),f=t*(.5+l/(2*Math.PI)),p=n*(.5-u/Math.PI),m=i.createRadialGradient(f,p,0,f,p,60);m.addColorStop(0,`rgba(255,255,250,1)`),m.addColorStop(.12,`rgba(255,253,240,0.9)`),m.addColorStop(.4,`rgba(255,250,225,0.2)`),m.addColorStop(1,`rgba(255,250,225,0)`),i.fillStyle=m,i.fillRect(f-70,p-70,140,140);let h=new d(r);return h.mapping=303,h.colorSpace=s,h}export{st as $,Dt as A,je as At,St as B,Ut as C,j as Ct,Pt as D,Ne as Dt,wt as E,De as Et,H as F,ut as G,gt as H,yt as I,I as J,ft as K,vt as L,Tt as M,ve as Mt,R as N,Lt as O,Me as Ot,At as P,it as Q,bt as R,Xt as S,Ae as St,Gt as T,Oe as Tt,lt as U,mt as V,L as W,tt as X,at as Y,rt as Z,Vt as _,ye as _t,sr as a,Je as at,U as b,Be as bt,Fn as c,N as ct,bn as d,Te as dt,nt as et,en as f,ke as ft,Bt as g,Se as gt,En as h,xe as ht,ur as i,Ye as it,Et as j,Le as jt,B as k,M as kt,In as l,Ge as lt,Sn as m,Pe as mt,pr as n,qe as nt,cr as o,We as ot,yn as p,Fe as pt,pt as q,or as r,Xe as rt,Mn as s,Ue as st,dr as t,F as tt,W as u,He as ut,zt as v,we as vt,Wt as w,Re as wt,Ht as x,ze as xt,Rt as y,Ce as yt,xt as z};