import{$ as e,C as t,D as n,Dt as r,F as i,Jt as a,Kt as o,Tt as s,X as c,Yt as l,Z as u,at as d,bt as f,d as p,g as m,h,l as g,mt as _,n as v,qt as y,tt as ee,w as b}from"./three.module-CsR5_zU9.js";import{a as te,i as x}from"./source-Bo-GVXua.js";import{C as ne,D as S,J as C,P as w,Y as re,a as ie,c as T,dt as E,f as ae,o as oe,t as se,u as ce}from"./lake-site-BNygLS3H.js";import{A as le,T as D,_ as O,b as k,d as ue,f as A,g as de,j as fe,m as pe,o as me,r as he,s as ge,w as j,x as M}from"./indigo-grid-CA0KKNjT.js";var _e=e=>e===`electro`||e===`pyro`||e===`cryo`,ve=O?4:8,ye=O?.036:.012,be=O?800:0,xe=O?2:1,Se=O?3:1,Ce=2.5,we=O?2:1,Te=O,Ee=.25,De={cost:90,hp:5,capacity:36,energyPerSecond:2,reserve:12,productionPerSecond:4,waterPerUnit:1,unitsPerCrystal:36},Oe=1.28,ke=[35,70],Ae={perMaxHp:.4,bossPerMaxHp:.1,damagePerXp:19,damageXpPerSecond:.5,damageBurstSeconds:10},je={lab:{w:3,d:3},levelling:{w:6,d:4},bazaar:{w:8,d:4}},Me={buildEnergy:140,hp:8,classThreshold:3,firstPick:90,pickGrowth:1.18,fillSeconds:20,freePicks:1,weighByRarity:!1},Ne=14.7,Pe=1.5,Fe={siege:{cost:180,hp:9,capacity:12,energyPerShot:12,width:3,depth:3,walks:!0,blind:10,chargeSeconds:25,flightSeconds:1.5,crater:5,fling:7,settleSeconds:4,throwDistance:6,throwSeconds:.68,throwLift:2.8,turnSpeed:1.25},drift:{cost:60,hp:5,capacity:6,energyPerShot:2,width:1,depth:1,walks:!0,range:6,interval:3,flightSeconds:.68,mineLimit:6,lifeSeconds:90,turnSpeed:4,minDepth:.1,spacing:2.8,maxSpeed:6,touch:.62,radius:3.2,damage:36},bomber:{cost:320,hp:12,capacity:16,energyPerShot:16,width:9,depth:3,walks:!1,range:40,bombs:10,ringRadius:4,autoLength:18,clusterRadius:11,flySpeed:18,runSpeed:12,climbSeconds:1.35,landingSeconds:1.45,dropSeconds:.64,clearance:5,blastRadius:3.2,damage:24,gooDamage:18,scanSeconds:.42}},Ie={radius:3.4,damage:22,afterglow:.6},Le={tesla:{cost:72,hp:5,capacity:12,energyPerShot:2,width:1,depth:1,walks:!0,range:5,blind:0,turn:0,interval:1.6,baseDamage:2,pool:12,wetDepth:.04},sprinkler:{cost:45,hp:4,capacity:1,energyPerShot:1,width:1,depth:1,walks:!1,range:4,blind:0,turn:0,interval:3.8,puddles:12,radius:1.7},laser:{cost:96,hp:4,capacity:16,energyPerShot:1,width:1,depth:1,walks:!0,range:11,blind:0,turn:42,interval:.38,baseDamage:1.6,heatDamage:7.2,heatSeconds:4,radius:1.25},rail:{cost:160,hp:6,capacity:16,energyPerShot:8,width:1,depth:1,walks:!0,range:60,blind:8,widthDegrees:16,turn:22,interval:12,damage:128,radius:3.2},missile:{cost:124,hp:5,capacity:15,energyPerShot:3,width:1,depth:1,walks:!0,range:36,blind:5,turn:96,interval:2.4,spot:4,hunt:10,damage:24,radius:2.8,flightSpeed:32}},Re={electricResistance:.5,scanSeconds:.24,beamSeconds:.46,flashSeconds:.62,minDepth:.08},N={shield:{capacity:12,slices:12,hp:36,contactDps:1.4,contactDepth:.08,repairPerDelivery:.55,drain:1.2,meteorHit:18,recoverFraction:.3,shatterTime:1.2,flashTime:.38},swarm:{capacity:8,limit:2,production:9,speed:4.7,hp:4,gooDps:1.1,range:20,laserReach:6,laserDamage:1.65,laserDelay:.86,repairRate:.06,repairRange:80,patrolRadius:6,nanoLimit:4,nanoScale:.8,nanoSpeed:1.2},mech:{capacity:280,buildEnergy:400,crystals:10,waterTanks:10,reload:.7,hp:45,gooDps:1.4,speed:1.55,salvoReach:20,salvoDamage:4,salvoDelay:4,beamReach:12,beamHalfAngle:22,beamDamage:7,beamDelay:1.6,swordReach:4,swordDamage:9,swordDelay:1.2},hurricane:{capacity:12,speed:1.2,altitude:12,drain:1.6,waterPerSecond:5,radius:4,coldRainMultiplier:.5,rainInterval:.45,rainDamage:.7,rainPayload:2.4,thunderInterval:10,thunderDamage:10},solid:{capacity:48,ammo:24,waterTanks:4,crystals:4,range:20,voxelHp:10,gooDps:.45,maxLayers:16},scanInterval:.35,shotTime:.36},ze={shield:{cost:220,hp:10,capacity:N.shield.capacity,energyPerShot:1,width:2,depth:2,walks:!1},swarm:{cost:120,hp:8,capacity:N.swarm.capacity,energyPerShot:8,width:3,depth:3,walks:!1},mech:{cost:N.mech.buildEnergy,hp:18,capacity:N.mech.capacity,energyPerShot:10,width:4,depth:4,walks:!1},hurricane:{cost:300,hp:14,capacity:N.hurricane.capacity,energyPerShot:1,width:4,depth:4,walks:!1},solid:{cost:150,hp:8,capacity:N.solid.capacity,energyPerShot:2,width:2,depth:2,walks:!1}},Be={shieldHpPct:50,radarRangePct:[10,20,30],radarRadiusBlocks:12},Ve={artillerista:{cost:150,hp:8,width:2,depth:2,walks:!0,capacity:16,range:26,blind:6,energyPerShot:1,interval:.28,damage:3,radius:.65,missileEnergy:4,missileInterval:4,missileDamage:23,missileRadius:1.8,turnSpeed:7,minDepth:.16,scanSeconds:.22,flightSeconds:1.18,arc:7,beamSeconds:.14,impactSeconds:.58},teleporter:{cost:55,hp:3,width:1,depth:1,walks:!1,capacity:0,range:0,blind:0,energyPerShot:0}},He={nest:{height:1.35,forward:.8,cost:60,hp:4,width:1,depth:1,walks:!0,capacity:12,energyPerShot:2,range:18,blind:0,angle:120,turn:42,interval:.9,damage:5,splash:1.7},blunder:{height:1.59,forward:.98,cost:54,hp:4,width:1,depth:1,walks:!0,capacity:9,energyPerShot:3,range:4.5,blind:0,angle:90,turn:48,interval:2.2,damage:18,spread:55,pellets:7},lane:{height:.93,forward:2.21,cost:96,hp:5,width:1,depth:1,walks:!0,capacity:12,energyPerShot:4,range:30,blind:0,angle:6,turn:0,interval:4.8,damage:22},gatling:{height:1.85,forward:1.07,cost:68,hp:4,width:1,depth:1,walks:!0,capacity:20,energyPerShot:1,range:5,blind:0,angle:360,turn:540,interval:.16,damage:2,splash:1.2,spinUp:1.4,spinDown:.8,idleRate:.24},carpet:{height:2.95,forward:.33,cost:108,hp:6,width:2,depth:2,walks:!0,capacity:12,energyPerShot:6,range:28,blind:9,angle:360,turn:80,interval:7,damage:10,splash:2.6,shells:5,stride:3.4,launchGap:.19,flight:1.25}},Ue={refresh:.22,minDepth:.16,impactLife:.4,traceLife:.18};function We(e,t){return!t.every(([t])=>t<=e.x)&&!t.every(([t])=>t>=e.x+e.w)&&!t.every(([,t])=>t<=e.z)&&!t.every(([,t])=>t>=e.z+e.d)}function Ge(e,t){let{cols:n,rows:r}=ne(e),i=[{x:0,z:0,w:n,d:r,tier:0,radius:0},...e.stamps],a=i.map(e=>w(e)),o=[];for(let e=0;e<i.length;e++){let n=i[e];if(n.cut)continue;let r=t.filter(e=>We(n,e)).map(e=>[e]),s=[];for(let t=e+1;t<a.length;t++)We(n,a[t])&&(i[t].cut?i[t].tier<n.tier&&s.push(t):r.push([a[t]]));let c=a[e],l=r.length?C([c],...r):[[c.concat([c[0]])]];for(let e of s.sort((e,t)=>i[e].tier-i[t].tier)){if(!l.length)break;let t=re(l,[a[e]]);t.length&&(o.push({tier:i[e].tier,polygons:t}),l=C(l,[a[e]]))}l.length&&o.push({tier:n.tier,polygons:l})}return o}var Ke=13*.85*x,qe=52*x*x,P=1e-8,Je=2*Math.PI;function F(e){return e>=-Math.PI&&e<Math.PI?e:((e+Math.PI)%Je+Je)%Je-Math.PI}function Ye(e,t,n){let r=qe,i=Ke,a=n,o=(t,n)=>{e.yaw=F(e.yaw+(e.turnVelocity+n*t*.5)*t),e.turnVelocity+=n*t,a-=t};if(t===null)return o(Math.min(a,Math.abs(e.turnVelocity)/r),-Math.sign(e.turnVelocity)*r),Math.abs(e.turnVelocity)<P&&(e.turnVelocity=0),!1;for(let n=0;n<8;n++){let n=F(t-e.yaw);if(Math.abs(n)<P&&Math.abs(e.turnVelocity)<P)return e.yaw=F(t),e.turnVelocity=0,!0;if(a<P)break;let s=Math.sign(n)||Math.sign(e.turnVelocity),c=Math.abs(n),l=e.turnVelocity*s;if(l<-1e-8)o(Math.min(a,-l/r),s*r);else if(l>P&&c<=l*l/(2*r)+P)o(Math.min(a,l/r),-s*r);else if(l>=i-P)o(Math.min(a,(c-l*l/(2*r))/l),0);else{let e=Math.min(i,Math.sqrt(r*c+l*l*.5));o(Math.min(a,(e-l)/r),s*r)}Math.abs(e.turnVelocity)<P&&(e.turnVelocity=0)}return!1}var I=Math.PI/180,Xe=(e,t)=>F(e+t*15*I),Ze=e=>e?.type===`spot`||e?.type===`roam`&&e.spot!==void 0;function Qe(e,t,n,r){return Math.abs(F(Math.atan2(n,r)-e))<=t*I*.5+1e-9}function $e(e,t,n,r){if(!(n>=0&&r>=0&&n<A.w&&r<A.d))return`Pick a point on the island`;let i=n-e.x,a=r-e.z,o=Math.hypot(i,a);return o<t.blind?`Too close`:o>t.reach?`Out of range`:t.type===`cone`&&!Qe(e.facing??0,t.width??0,i,a)?`Outside cone`:Ze(t)&&D(n,r)===`void`?`Pick land or goo`:null}function et(e,t,n,r){if(`facing`in n){if(t.type!==`cone`||!Number.isFinite(n.facing))return`Pick a direction`;if(e.packing)return`Packing up`;let i=F(n.facing);return Math.abs(F(i-(e.facing??e.yaw)))<1e-8&&e.facing!==void 0||(e.facing=i,r?t.locked?e.packing=3:e.turning=!0:e.yaw=i),null}if(!Ze(t))return`Pick a direction`;if(e.landing)return`Already launched`;let i=$e(e,t,n.spot.x,n.spot.z);if(i)return i;if(e.mode===`carpet`){let r=n.lineEnd;if(!r||Math.hypot(r.x-n.spot.x,r.z-n.spot.z)<.01)return`Pick the other end`;let i=$e(e,t,r.x,r.z);if(i)return i;e.lineEnd={...r}}else e.lineEnd=void 0;return e.spot={...n.spot},(e.mode===`auto`||e.mode===`hold`)&&(e.mode=`aim`),null}function tt(e,t){if(!e.packing)return;let n=Math.min(t,e.packing);e.yaw=F(e.yaw+F((e.facing??e.yaw)-e.yaw)*n/e.packing),e.packing=e.packing-n<1e-8?void 0:e.packing-n}function nt(e,t,n,r,i){if(e.packing||$e(e,t,n,r))return!1;let a=Math.atan2(n-e.x,r-e.z);if(t.turn===0)return t.type===`cone`;let o=F(a-e.yaw),s=t.turn===void 0?1/0:t.turn*I*Math.max(0,i);return e.turning=Math.abs(o)>s+1e-9,e.yaw=e.turning?F(e.yaw+Math.sign(o)*s):a,!e.turning}var{lake:rt,shore:it}=se(M,{quarryHeight:j,quarryShelf:D});function L(e,t,n=0){let r=rt,i=(r?.halfBlocks??1)*2;return!!r&&e>=r.x-i-n&&e<r.x+i+n&&t>=r.z-i-n&&t<r.z+i+n}function at(e,t){let n=Math.floor(e/2)*2+1,r=Math.floor(t/2)*2+1;return it.some(e=>e.x===n&&e.z===r)}var ot={width:3,depth:3,walks:!1,cost:De.cost,hp:De.hp,capacity:De.reserve,energyPerShot:1},st={electro:ot,pyro:ot,cryo:ot,...He,...Ve,repair:ze.swarm,...ze,...Le,...Fe};function ct(e){return Object.hasOwn(st,e)}var lt=e=>ct(e)?st[e]:void 0,ut={electro:`Electro-goo Reactor`,pyro:`Pyro-goo Reactor`,cryo:`Cryo-goo Reactor`,nest:`Autocannon Nest`,blunder:`Blunderbuss`,lane:`Lane Cannon`,gatling:`Gatling Post`,carpet:`Carpet Mortar`,artillerista:`Artillerista`,teleporter:`Packet Teleporter`,repair:`Repair drone station`,shield:`Shield generator`,swarm:`Swarm Bay`,mech:`Mech Bay`,hurricane:`Hurricane`,solid:`Solid Goo Gun`,tesla:`Tesla Coil`,sprinkler:`Sprinkler`,laser:`Laser Drill`,rail:`Railgun`,missile:`Missile Launcher`,siege:`Siege Cannon`,drift:`Drift Mines`,bomber:`Carpet Bomber`};function dt(e){return Object.fromEntries(Object.keys(st).map(t=>[t,e(st[t],t)]))}var ft={tesla:[`auto`,`hold`],sprinkler:[`auto`,`hold`],laser:[`auto`,`hold`],rail:[`auto`,`hold`],missile:[`hold`],shield:[`7`,`10`,`15`],swarm:[`auto`,`area`,`patrol`,`hold`],mech:[`auto`,`salvo`,`beam`,`sword`],solid:[`draw`,`wall`,`cube`],artillerista:[`auto`,`hold`],repair:[`auto`,`area`,`patrol`,`hold`],nest:[`auto`,`hold`],blunder:[`auto`,`hold`],lane:[`auto`,`hold`],gatling:[`auto`,`hold`],carpet:[`auto`,`hold`],siege:[`hold`],drift:[`auto`,`hold`],bomber:[`auto`,`carpet`,`ring`,`dive`,`hold`]},pt=4,mt=O?9:3,ht=2,R={slots:pt,salvosPerCraft:mt,energyPerSalvo:ht,ammoCapacity:pt*mt,capacity:pt*mt*ht,buildMultiplier:12.5,buildPackets:50,pulsesPerSalvo:6,ripple:.075,rayLife:.48,salvoSpacing:.63,blocksX:5,blocksZ:5,range:68,area:4.5,patrolArea:13,damage:5,fluidRadius:2.4,berth:2.5,deckHeight:1.2},gt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>({x:e*R.berth,z:t*R.berth})),_t=e=>gt[e];function vt(e,t,n=0){switch(n){case 1:return{x:-t,z:e};case 2:return{x:-e,z:-t};case 3:return{x:t,z:-e};default:return{x:e,z:t}}}function yt(e=0){let{blocksX:t,blocksZ:n}=R;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function bt(e,t,n=0){let r=[],i=yt(n);for(let n=-i.z+1;n<i.z;n+=2)for(let a=-i.x+1;a<i.x;a+=2)r.push({x:e+a,z:t+n});return r}function xt(e,t){let n=yt(e.rotation),r=(e,t,n)=>e+Math.max(-n,Math.min(n,Math.round((t-e)/2)*2));return{x:r(e.x,t.x,n.x-1),z:r(e.z,t.z,n.z-1)}}function St(e,t,n,r,i,a=0){let o=i(e,t),s=o.pad;if(!s||o.reason)return o;let c=e=>({pad:s,reason:e});for(let e of bt(s.x,s.z,a)){let t=i(e.x,e.z);if(!t.pad||t.reason||Math.abs(t.pad.y-s.y)>=.08)return c(`Needs a clear, level ${R.blocksX} × ${R.blocksZ} deck`);let a=n.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(a)return c(a.pipe?`A pipe is in the way`:`Overlaps a structure`);if(r(e.x,e.z))return c(`Goo is in the way`)}return o}function Ct(e,t,n){return t>=0&&t<A.w&&n>=0&&n<A.d?(t-e.x)**2+(n-e.z)**2>R.range**2?`Out of range`:D(t,n)===`void`||L(t,n)?`Pick land or a ramp`:null:`Pick a point on the island`}var wt={x:3,z:4},z=e=>k&&e===`booster`,Tt={x:1.5,z:2};function Et(e=0){let{x:t,z:n}=wt;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function Dt(e,t,n=0){let r=e=>Math.floor(e/2)*2+1,i=e=>Math.round(e/2)*2;return n%2?{x:i(e),z:r(t)}:{x:r(e),z:i(t)}}function Ot(e,t,n=0){let r=Et(n),i=[];for(let n=-r.z+1;n<r.z;n+=2)for(let a=-r.x+1;a<r.x;a+=2)i.push({x:e+a,z:t+n});return i}function kt(e,t,n=0){let r=vt(e,t,(4-n)%4),i=1.968*Tt.x,a=1.968*Tt.z,o=[{x:i,z:0},{x:-i,z:0},{x:0,z:a},{x:0,z:-a}],s=o[0],c=1/0;for(let e of o){let t=(r.x-e.x)**2+(r.z-e.z)**2;t<c&&(s=e,c=t)}return{...vt(s.x,s.z,n),y:.69}}var B=e=>e===`bloom`||e===`mortar`||e===`powercell`||e===`booster`&&!z(e),V=e=>Math.round(e/2)*2;function At(e,t){return[{x:e-1,z:t-1},{x:e+1,z:t-1},{x:e-1,z:t+1},{x:e+1,z:t+1}]}var jt={...je,...dt(({width:e,depth:t})=>({w:e,d:t}))};function H(e){return Object.hasOwn(jt,e)}function U(e,t=0){if(!H(e))return null;let{w:n,d:r}=jt[e];return t%2?{w:r,d:n}:{w:n,d:r}}function Mt(e,t,n,r=0){let{w:i,d:a}=U(e,r),o=(e,t)=>t%2?Math.floor(e/2)*2+1:Math.round(e/2)*2;return{x:o(t,i),z:o(n,a)}}function Nt(e,t=0){let{w:n,d:r}=U(e,t);return{x:n*2/2,z:r*2/2}}function Pt(e,t,n,r=0){let{w:i,d:a}=U(e,r);return Array.from({length:i*a},(e,r)=>({x:t+(r%i-(i-1)/2)*2,z:n+(Math.floor(r/i)-(a-1)/2)*2}))}var Ft=48,It={...dt(e=>e.cost),pylon:22.5,turret:Ft,water:48,extractor:30,connector:0,pole:12,heliport:Ft*R.buildMultiplier,mortar:Ft*1.5,powercell:60,booster:180,bloom:30,belt:0,lab:90,levelling:160,bazaar:Me.buildEnergy},Lt=e=>e===`water`||e===`mortar`||e===`sprinkler`||e===`mech`||e===`hurricane`||e===`solid`,Rt=e=>e===`turret`||e===`water`||e===`mortar`,zt=e=>ct(e)&&e!==`teleporter`&&!_e(e)||e===`heliport`||Rt(e),Bt={quarryHeight:j,quarryShelf:D},Vt=0,Ht=pe.flatMap(e=>{if(e.kind===`Meteor`&&e.arrivalThreat!==void 0)return[];let t=ae(e.kind);return t?[{...e,...e.kind===`Evac pylon`?de[Vt++]:{},halfX:t[0],halfZ:t[1]}]:[]}),W=(e,t,n)=>Ht.some(r=>Math.abs(e-r.x)<r.halfX+n&&Math.abs(t-r.z)<r.halfZ+n),G=(e,t)=>Number.isFinite(e)&&Number.isFinite(t);function K(e,t,n=T,r=k,i=`turret`){if(!G(e,t))return{pad:null,reason:`Pick dry, flat ground`};let a=Math.floor(e/2)*2+1,o=Math.floor(t/2)*2+1;if(a<=0||o<=0||a>=A.w||o>=A.d)return{pad:null,reason:`Outside the map`};let s=j(a,o),c={x:a,y:s,z:o};if(L(a,o))return{pad:c,reason:`Build on the dry shore`};if(r){let e=J(i,a,o);return e?W(a,o,n)?{pad:c,reason:`Too close to HQ, a Gate or a meteor`}:{pad:{...c,y:e.base},reason:null}:{pad:c,reason:`Needs dry ground, no sharp drop`}}let l=D(a,o);return l===`void`?{pad:c,reason:`Build on top of the shelf`}:l===`ramp`||!ce(Bt,a,o,s,n)?{pad:c,reason:`Too close to a ramp or drop`}:W(a,o,n)?{pad:c,reason:`Too close to HQ, a Gate or a meteor`}:{pad:c,reason:null}}var q=new Map;function Ut(e,t){return L(e,t)?-1:j(e,t)}function Wt(e,t,n,r,i,a){let o=[e,t,n,r,i,a,fe].join(`:`);if(q.has(o))return q.get(o);let s=M.sculpt?.voxels,c=le(e,t,n,r,Ut),l=c===void 0?s?oe(s,2,e,t,n,r,L):ie(Ut,e,t,n,r,i,a):c;return q.size>=32e3&&q.clear(),q.set(o,l),l}var Gt={...dt(e=>({relief:e.width===1?.63:.5,step:e.width===1?.22:.155})),pole:{half:.75,relief:.78,step:.255},pylon:{half:.86,relief:.74,step:.245},turret:{half:.85,relief:.63,step:.22},connector:{half:.81,relief:.56,step:.19},extractor:{half:.84,relief:.46,step:.17},water:{half:.85,relief:.54,step:.19},mortar:{relief:.54,step:.175},powercell:{relief:.62,step:.195},booster:{relief:.54,step:.17},lab:{relief:.5,step:.155},levelling:{relief:.5,step:.155},bazaar:{relief:.5,step:.155},bloom:{relief:.5,step:.155},belt:{half:.82,relief:1.6,step:.24},heliport:{relief:.5,step:.155}};function J(e,t,n,r=0){if(!k||e===`hq`)return null;let i=Gt[e],{x:a,z:o}=H(e)?Nt(e,r):e===`heliport`?yt(r):z(e)?Et(r):B(e)?{x:1.94,z:1.94}:{x:i.half??.94,z:i.half??.94},s=Wt(t,n,a,o,i.relief,i.step);return s?{...s,hx:a,hz:o}:null}function Kt(e,t,n,r=0){return J(e,t,n,r)?.base??j(t,n)}var qt=(e,t,n)=>t.some(t=>t.health>0&&t.x===e.x&&t.z===e.z)||n(e.x,e.z);function Jt(e,t,n,r,i=k,a=`turret`,o){let s=K(e,t,T,i,a),c=s.pad,l=i?s.reason===`Needs dry ground, no sharp drop`:s.reason===`Too close to a ramp or drop`||s.reason===`Build on top of the shelf`;if(!c||!l||qt(c,n,r)||(i?j(e,t)<.08||D(e,t)===`void`||L(e,t):D(e,t)!==`shelf`))return s;let u=j(e,t),d=null,f=1/0;for(let s of[-2,0,2])for(let l of[-2,0,2]){if(!s&&!l)continue;let p=K(c.x+s,c.z+l,T,i,a),m=p.pad;if(!m||p.reason||Math.abs((i?j(m.x,m.z):m.y)-u)>=(i?.24:.08)||qt(m,n,r)||a===`extractor`&&!at(m.x,m.z)&&!o?.(m.x,m.z))continue;let h=Math.max(0,Math.abs(m.x-e)-1),g=Math.max(0,Math.abs(m.z-t)-1);if(Math.hypot(h,g)>(i?.33:.22)||i&&[.25,.5,.75].some(n=>{let r=e+n*(m.x-e),i=t+n*(m.z-t);return L(r,i)||D(r,i)===`void`||Math.abs(j(r,i)-u)>.24}))continue;let _=(m.x-e)**2+(m.z-t)**2;_<f&&(f=_,d=m)}return d?{pad:d,reason:null,assisted:!0}:s}function Yt(e,t,n,r,i,a,o=0,s){if(_e(e)&&!he)return{pad:null,reason:`Needs Indigo Bloom`};if(H(e)){if(!G(t,n))return{pad:null,reason:`Pick dry, level ground`};({x:t,z:n}=Mt(e,t,n,o));let r=J(e,t,n,o),s={x:t,z:n,y:r?.base??j(t,n)};if(k&&!r)return{pad:s,reason:`Needs a clear, level area`};for(let r of Pt(e,t,n,o)){if(r.x<=0||r.z<=0||r.x>=A.w||r.z>=A.d||L(r.x,r.z))return{pad:s,reason:`Needs dry ground inside the map`};if(!k){let e=K(r.x,r.z);if(!e.pad||e.reason||Math.abs(e.pad.y-s.y)>=.08)return{pad:s,reason:`Needs a clear, level area`}}if(W(r.x,r.z,.94))return{pad:s,reason:`Too close to HQ, a Gate or a meteor`};let e=i.find(e=>e.health>0&&e.x===r.x&&e.z===r.z);if(e)return{pad:s,reason:e.pipe?`A pipe is in the way`:`Overlaps a structure`};if(a(r.x,r.z))return{pad:s,reason:`Goo is in the way`}}return{pad:s,reason:null}}if((e===`bloom`||e===`belt`)&&!he)return{pad:null,reason:`Indigo logistics are only available on voxel levels`};if(e===`belt`){if(!G(t,n))return{pad:null,reason:`Point at a dry build cell`};let e=Math.floor(t/2)*2+1,r=Math.floor(n/2)*2+1,s=K(e,r,T,!0,`belt`),c=s.pad;if(s.reason||!c)return s;if(i.some(t=>t.health>0&&!t.pipe&&t.x===e&&t.z===r))return{pad:c,reason:`Another conveyor or structure occupies this block`};let l=me({...c,rotation:o}),u=.98,d=j(c.x+(l.x-c.x)*u/2,c.z+(l.z-c.z)*u/2);return a(c.x,c.z)?{pad:c,reason:`Goo covers that belt cell`}:{pad:{...c,y:j(e,r)},reason:Math.abs(d-j(e,r))>1?`Turn the belt away from the cliff`:null}}if(k&&(e===`heliport`||B(e)||z(e))){if(!G(t,n))return{pad:null,reason:`Pick dry, level ground`};let r=e===`heliport`,s=z(e);if(s?{x:t,z:n}=Dt(t,n,o):(t=r?Math.floor(t/2)*2+1:V(t),n=r?Math.floor(n/2)*2+1:V(n)),t<=0||n<=0||t>=A.w||n>=A.d)return{pad:null,reason:`Outside the map`};let c=J(e,t,n,o),l={x:t,z:n,y:c?.base??j(t,n)};if(!c)return{pad:l,reason:r?`Needs a clear, level `+R.blocksX+` × `+R.blocksZ+` area`:s?`Needs a clear, level 3 × 4 area`:`Needs a clear, level 2 × 2 area`};for(let e of r?bt(t,n,o):s?Ot(t,n,o):At(t,n)){if(e.x<=0||e.z<=0||e.x>=A.w||e.z>=A.d||L(e.x,e.z))return{pad:l,reason:`Needs dry ground inside the map`};if(W(e.x,e.z,.94))return{pad:l,reason:`Too close to HQ, a Gate or a meteor`};let t=i.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(t)return{pad:l,reason:t.pipe?`A pipe is in the way`:t.belt?`A conveyor is in the way`:`Overlaps a structure`};if(a(e.x,e.z))return{pad:l,reason:`Goo is in the way`}}return e===`bloom`&&ge({...l,rotation:o})===void 0?{pad:l,reason:`Face the Bubble Lift intake toward an adjacent Indigo Bloom vein (R to rotate)`}:{pad:l,reason:null}}if(B(e)){if(!G(t,n))return{pad:null,reason:`Pick dry, flat ground`};if(t=V(t),n=V(n),t<=0||n<=0||t>=A.w||n>=A.d)return{pad:null,reason:`Outside the map`};let e={x:t,z:n,y:j(t,n)};for(let r of At(t,n)){let t=K(r.x,r.z);if(!t.pad||t.reason||Math.abs(t.pad.y-e.y)>=.08)return{pad:e,reason:`Needs a clear, level 2 × 2 area`};let n=i.find(e=>e.health>0&&e.x===r.x&&e.z===r.z);if(n)return{pad:e,reason:n.pipe?`A pipe is in the way`:`Overlaps a structure`};if(a(r.x,r.z))return{pad:e,reason:`Goo is in the way`}}return{pad:e,reason:null}}if(e===`heliport`)return St(t,n,i,a,K,o);let c=Jt(t,n,i,a,k,e,s),l=c.pad;if(c.reason||!l)return c;let u=e=>({pad:l,reason:e});return i.some(e=>e.belt&&e.x===l.x&&e.z===l.z)?u(`A conveyor is in the way`):i.some(e=>e.pipe&&e.x===l.x&&e.z===l.z)?u(`A pipe is in the way`):i.some(e=>e.health>0&&e.x===l.x&&e.z===l.z)?u(`That spot is taken`):a(l.x,l.z)?u(`Goo is in the way`):e===`extractor`&&!at(l.x,l.z)&&!s?.(l.x,l.z)?u(rt?he?`Place beside a pond or reactor`:`Place it next to the pond`:`No water on this map`):c}var Y=ue.cols,Xt=ue.rows,Zt=Y*Xt,Qt=4,$t=3/te,en=ye*te,tn=(e,t)=>Math.floor(t/2)*Y+Math.floor(e/2),nn=e=>(e%Y+.5)*2,rn=e=>(Math.floor(e/Y)+.5)*2,an=new Uint8Array(Zt),on=M.sculpt?.voxels,sn=on&&Uint8Array.from(on.cells,e=>{let t=0;for(let n=0;n<4;n++)E(e,n,0)+E(e,n,1)>0&&(t|=1<<n);return t});for(let e=0;e<Zt;e++){let t=nn(e),n=rn(e);if(k){an[e]=Number(j(t,n)>=.08&&!L(t,n));continue}let r=S(M,[t/2,n/2]);an[e]=Number(r>=0&&M.stamps[r].tier>=0&&!L(t,n))}var cn=new Map;function ln(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||t<0||e>=Y*2||t>=Xt*2)return[];let n=tn(e,t);if(!an[n])return[];let r=cn.get(n);if(r)return r;let i=new Set([n]),a=[n],o=n%Y,s=Math.floor(n/Y);for(let e=0;e<a.length;e++){let t=a[e],n=t%Y;for(let e of[t-Y,t+Y,n>0?t-1:-1,n<Y-1?t+1:-1])if(!(!an[e]||i.has(e)||Math.max(Math.abs(e%Y-o),Math.abs(Math.floor(e/Y)-s))>2)){if(sn){let n=e===t-Y?0:e===t+1?1:e===t+Y?2:3;if(!(sn[t]&1<<n)||!(sn[e]&1<<(n^2)))continue}else if(k&&j((nn(t)+nn(e))/2,(rn(t)+rn(e))/2)<.08)continue;i.add(e),a.push(e)}}return cn.set(n,a),a}function un(e){let t=`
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
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}function dn(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=v.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var fn=.36,pn=.46,mn=.42,X=e.smoothstep,hn=class{texture;field;surge={value:new y};w;d;spacing;waves=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;dirty=!1;lastDirty=!1;constructor(e,n,r){this.w=e,this.d=n,this.spacing=r,this.lip=new Uint8Array(e*n),this.displayedLip=new Float32Array(e*n),this.front=new Int32Array(e*n),this.field=new Uint8Array(e*n*4),this.texture=new t(this.field,e,n,f,o),this.texture.magFilter=this.texture.minFilter=c,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*X(Math.min(n[o],n[s]),.004,.045);t[s]=Math.max(t[s],e[s]+c*l)}}rollFront(e,t,n,r){if(this.depth=t,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=X(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-X(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-X(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*X(n,0,6))})}reset(){this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=X(s,.16,.89),l=X(s,0,.105),u=1-.27*X(o.dx**2+o.dz**2,.16,3.8),d=(1.03+.7*X(s,0,.13)-1.23*c)*u,f=.85-.36*c,p=255*o.amplitude*(1-X(s,.17,.92)),m=(o.x+o.dx*l)/r-.5,h=(o.z+o.dz*l)/r-.5,g=(d+f)/r,_=Math.max(0,Math.ceil(m-g)),v=Math.min(t-1,Math.floor(m+g)),y=Math.max(0,Math.ceil(h-g)),ee=Math.min(n-1,Math.floor(h+g));for(let e=y;e<=ee;e++)for(let n=_;n<=v;n++){let a=Math.sqrt((n-m)**2+(e-h)**2)*r;if(a>d+f)continue;let s=e*t+n,c=s*4;if(this.depth&&this.depth[s]<.003||this.terrain&&Math.abs(this.terrain[s]-o.floor)>.42)continue;let l=p*(1-X(Math.abs(a-d),0,f)),u=p*(1-X(a,0,d));i[c+1]=Math.max(i[c+1],l),i[c+2]=Math.max(i[c+2],u)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(t,n){let{spacing:r,w:i,d:a,field:o}=this,s=e.clamp(t/r-.5,0,i-1.001),c=e.clamp(n/r-.5,0,a-1.001),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((u+e)*i+l+t)*4;p+=(o[n+1]*pn-o[n+2]*mn+o[n+3]*fn)*(t?d:1-d)*(e?f:1-f)}return p/255}};function gn(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function _n(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=X(Math.sqrt(i*i+a*a),.03,.62),u=1-X(n,.14,.45),d=X(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=gn(e-p*h,t-m*h,r)*(1-_)+gn(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*X(n,0,.15)}var vn=`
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
`,yn=`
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
    float response=dot(hit.gba,vec3(${pn},-${mn},${fn}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${vn}
`,bn=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,xn=`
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
`;function Sn(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+yn+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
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
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=bn+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,xn),r&&dn(e,r)}var Cn=e=>e-Math.floor(1/289*e)*289,wn=e=>Cn((e*34+10)*e);function Z(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),ee=Math.min(m,g),b=Math.min(h,_),te=Math.max(p,v),x=Math.max(m,g),ne=Math.max(h,_),S=[u,u-y+r,u-te+i,u-.5],C=[d,d-ee+r,d-x+i,d-.5],w=[f,f-b+r,f-ne+i,f-.5];o=Cn(o),s=Cn(s),c=Cn(c);let re=[0,y,te,1],ie=[0,ee,x,1],T=[0,b,ne,1],E=2/7,ae=.5/7-1,oe=1/7,se=0;for(let e=0;e<4;e++){let t=wn(wn(wn(c+T[e])+s+ie[e])+o+re[e]),n=t-49*Math.floor(t*oe*oe),r=Math.floor(n*oe),i=Math.floor(n-7*r),a=r*E+ae,l=i*E+ae,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(S[e]*S[e]+C[e]*C[e]+w[e]*w[e]),0);g*=g,se+=g*g*(f*S[e]+p*C[e]+m*w[e])}return 105*se}var Tn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function En(e,t,n,r,i){let a=i*Tn(n,.04,.6);return a===0?0:a*(Z(e*.2,t*.2,r*.16)+.25*Z(e*.55+7,t*.55+7,r*.27))}var Dn=e=>e-Math.floor(e),On=4;function kn(e,t,n){let r=Z(e*.45,t*.45,n*.05),i=Z(e*.45+11,t*.45+11,n*.05);return Z(e+r*.35,t+i*.35,n*.07)}function An(e,t,n,r,i,a=0,o=0){let s=i*Tn(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*On,d=u(a),f=u(o),p=Dn(r/On),m=Dn(r/On+.5),h=1-Math.abs(2*p-1),g=kn(c-d*p,l-f*p,r)*h+kn(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var Q=.07;function jn(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+Q*Q)-Q:e*t/(2*Q)}var Mn=[1,-1,0,0,1,-1,1,-1],Nn=[0,0,1,-1,1,1,-1,-1],Pn=[7,3,6,1,0,5,2,4],Fn=[1,2,1,2,2,1,2,1],In=new WeakMap;function Ln(e,t,n){let r=In.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+Mn[s],m=u+Nn[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+Pn[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=Fn[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return In.set(n,u),u}function Rn(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var zn=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=Ln(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(i!==this.all&&!t&&(Rn(e,this.table.w,i),u.set(this.dryBase??=this.terrain.map(e=>e-.2)),p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)),t){if(i!==this.all)for(let e=0;e<this.table.d;e++)i[e*2]=e*this.table.w,i[e*2+1]=(e+1)*this.table.w;h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+jn(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*Fn[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+jn(d[t],n));return g}};function Bn(e,t,r,i){let a=e.index.array,o=new g(a.slice(),1).setUsage(n),s=new Int32Array(Math.ceil(r/8)*2).fill(-1);return e.setIndex(o),n=>{let c=!1;for(let e=0,i=0;e<r;e+=8,i+=2){let a=t,o=0;for(let i=Math.max(0,e-3);i<Math.min(r,e+8+3);i++)a=Math.min(a,n[i*2]-i*t),o=Math.max(o,n[i*2+1]-i*t);a>=o?a=o=0:(a=Math.max(0,Math.floor((a-3)/8)*8),o=Math.min(t,Math.ceil((o+3)/8)*8)),(a!==s[i]||o!==s[i+1])&&(c=!0),s[i]=a,s[i+1]=o}if(!c)return;let l=0;for(let e=0,n=0;e<r;e+=8,n+=2){let c=(s[n+1]-s[n])*i*6;if(c)for(let u=e*i;u<Math.min(r,e+8)*i;u++){let e=(u*t+s[n])*i*6;o.array.set(a.subarray(e,e+c),l),l+=c}}e.setDrawRange(0,l),l&&(o.clearUpdateRanges(),o.addUpdateRange(0,l),o.needsUpdate=!0)}}var Vn=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,t,n,r,i,a,o){let s=e*t;this.terrain=i,this.out=a,this.skin=o,this.strips=Bn(r,e,t,n),this.target={depth:new Float32Array(s),base:new Float32Array(s),signed:new Float32Array(s),height:a.height},this.rows=new Int32Array(t*2),this.visible=new Int32Array(t*2);for(let n=0;n<t;n++)this.visible[2*n]=(n+1)*e,this.visible[2*n+1]=n*e;let c=b.toHalfFloat;for(let e=0;e<s;e++)a.base[e]=i[e]-.2,a.signed[e]=-.2,a.data[4*e]=c(a.base[e]),a.data[4*e+1]=c(a.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let t=e+1e-8>=this.remaining,n=t?1:e/this.remaining;this.remaining=t?0:this.remaining-e;let{target:r,visible:i,velocity:a,out:o}=this,{base:s,signed:c,velX:l,velZ:u,data:d,depth:f}=o,p=b.toHalfFloat;for(let e=0;e<i.length;e+=2)for(let o=i[e],m=i[e+1];o<m;o++){let e=a?a[2*o]:0,i=a?a[2*o+1]:0;t?(s[o]=r.base[o],c[o]=r.signed[o],f[o]=r.depth[o],l[o]=e,u[o]=i):(s[o]+=(r.base[o]-s[o])*n,c[o]+=(r.signed[o]-c[o])*n,f[o]+=(r.depth[o]-f[o])*n,l[o]+=(e-l[o])*n,u[o]+=(i-u[o])*n),d[4*o]=p(s[o]),d[4*o+1]=p(c[o]),d[4*o+2]=p(l[o]),d[4*o+3]=p(u[o])}return this.skin.presentFront(i,n),t&&(i.set(this.rows),this.strips(i)),!0}},Hn=`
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
`,Un=`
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
`,Wn={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},Gn={color:1478896,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:2074879,emissiveIntensity:.12,shallow:2078962,deep:680664,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function Kn(){if($)return $;let e=new Float32Array(65536),n=3,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,i=[];for(let e=0;e<24;e++){let e=Math.round((r()-.5)*14),t=Math.round((r()-.5)*14);(e!==0||t!==0)&&i.push([e,t,r()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=0;for(let[e,a,o,s]of i)r+=s*Math.sin((e*n+a*t)/256*Math.PI*2+o);e[t*256+n]=r}let o=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],i=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],s=new a(-r*2,1,-i*2).normalize(),c=(t*256+n)*4;o[c]=(s.x*.5+.5)*255,o[c+1]=(s.z*.5+.5)*255,o[c+2]=(s.y*.5+.5)*255,o[c+3]=255}return $=new t(o,256,256,f),$.wrapS=$.wrapT=s,$.magFilter=c,$.minFilter=u,$.generateMipmaps=!0,$.needsUpdate=!0,$}var qn=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;uniforms;pigment;liquidTexture;round;look;obsidian;envBox=null;constructor(e,n,r,a,o,s=null,u){this.obsidian=u,this.w=e,this.d=n,this.spacing=r,this.terrain=a,this.round=o.round,this.look=o,this.baker=new zn(e,n,a),this.velX=new Float32Array(e*n),this.velZ=new Float32Array(e*n),this.data=new Uint16Array(e*n*4),this.height=new Float32Array(e*n),this.depth=new Float32Array(e*n),this.base=new Float32Array(e*n),this.signed=new Float32Array(e*n),this.field=new t(this.data,e,n,f,i),this.field.magFilter=this.field.minFilter=c,this.field.wrapS=this.field.wrapT=h,this.field.needsUpdate=!0;let p=e*r,g=n*r,v=new _(p,g,e*o.res,n*o.res);v.rotateX(-Math.PI/2),v.translate(p/2,0,g/2),u&&(this.motion=new Vn(e,n,o.res,v,a,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},u));let b=new d({color:o.color,roughness:o.roughness,metalness:0,clearcoat:o.clearcoat,clearcoatRoughness:.06,envMap:s,envMapIntensity:o.envMapIntensity,transparent:o.opacity<1,opacity:o.opacity,emissive:o.emissive,emissiveIntensity:o.emissiveIntensity});this.uniforms={uField:{value:this.field},uRipple:{value:Kn()},uBox:{value:new y(p,g)},uTexel:{value:new y(1/e,1/n)},uTime:{value:0},uSwell:{value:o.swell},uFold:{value:o.fold},uRippleK:{value:o.ripple},uFlow:{value:o.flow},uVeins:{value:o.veins},uCut:{value:o.cut},uSunGlint:{value:o.sunGlint},uRound:{value:o.round},uShallow:{value:new m(o.shallow??o.color)},uDeep:{value:new m(o.deep??o.color)},uFoam:{value:o.foam??0},uJet:{value:new l(0,0,1.3,0)},uEmber:{value:new m(0xf2701f)},uEmberDeep:{value:new m(0xc2361b)}},b.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),u?Sn(e,u,Un,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${Hn}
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
         ${Un}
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
         ${Hn}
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
             }`),this.pigment&&un(e),this.envBox&&dn(e,this.envBox))},b.customProgramCacheKey=()=>`fluid-surface-${u?`obsidian`:o.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new ee(v,b),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=o.opacity<1?2:0}colorLiquids(e,n,r,i){if(!e&&!this.pigment)return;this.pigment||(this.pigment=new Uint8Array(this.w*this.d*4),this.liquidTexture=new t(this.pigment,this.w,this.d),this.liquidTexture.magFilter=this.liquidTexture.minFilter=c,this.uniforms.uLiquid={value:this.liquidTexture},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0);let a=this.pigment;if(a.fill(0),e)for(let t=0;t<e.length;t++){let r=e[t];n[t]>.001&&(a[4*t+(r===0?3:r-1)]=255)}this.liquidTexture.needsUpdate=!0,this.uniforms.uGoodClock.value=i?0:r,this.uniforms.uGoodMotion.value=+!i}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}setJet(e,t,n){let r=this.uniforms.uJet.value;r.set(t,n,r.z,+!!e)}set time(e){this.uniforms.uTime.value=e}bake(e,t,n,r=!1){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,t,n,this.round,r),r&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:i,d:a,base:o,signed:s,data:c}=this;this.hasDepth=this.baker.bake(e,t,this.round,{depth:this.depth,base:o,signed:s,height:this.height});let l=b.toHalfFloat;for(let e=0;e<i*a;e++){let t=e*4;c[t]=l(o[e]),c[t+1]=l(s[e]),this.velX[e]=n?n[e*2]:0,this.velZ[e]=n?n[e*2+1]:0,c[t+2]=l(this.velX[e]),c[t+3]=l(this.velZ[e])}this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?this.height[t]-this.terrain[t]:0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+_n(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+En(e,t,r,n,this.look.swell)+An(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:An(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a;return e[l]*(1-s)*(1-c)+e[l+1]*s*(1-c)+e[l+this.w]*(1-s)*c+e[l+this.w+1]*s*c}},Jn=new a(-.45,1.25,-.55).normalize();function Yn(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function Xn(e=Jn){let t=2048,n=1024,i=document.createElement(`canvas`);i.width=t,i.height=n;let a=i.getContext(`2d`),o=a.createLinearGradient(0,0,0,n);o.addColorStop(0,`#01030a`),o.addColorStop(.25,`#020a22`),o.addColorStop(.38,`#0a2f78`),o.addColorStop(.46,`#3a7fd6`),o.addColorStop(.5,`#cfe6ff`),o.addColorStop(.52,`#3a3f47`),o.addColorStop(1,`#16181c`),a.fillStyle=o,a.fillRect(0,0,t,n);let s=Yn(11),c=(e,t,n,r)=>{let i=a.createRadialGradient(e,t-n*.25,n*.1,e,t,n);i.addColorStop(0,`rgba(255,255,255,${r})`),i.addColorStop(.6,`rgba(250,252,255,${r*.85})`),i.addColorStop(1,`rgba(235,243,255,0)`),a.fillStyle=i,a.beginPath(),a.arc(e,t,n,0,Math.PI*2),a.fill()};for(let e=0;e<38;e++){let e=8+s()**1.2*67,r=n*(.5-e/180),i=s()*t,o=(1-e/90)*(22+s()*40),l=5+Math.floor(s()*7);for(let e=0;e<l;e++){let e=(s()-.5)*o*3.2,n=-s()*o*.8,a=o*(.5+s()*.7);for(let o of[0,t,-2048])c(i+e+o,r+n,a,.95)}a.fillStyle=`rgba(160,185,215,0.18)`,a.fillRect(i-o*1.6,r-o*.15,o*3.2,o*.2)}let l=Math.atan2(e.z,e.x),u=Math.asin(e.y),d=t*(.5+l/(2*Math.PI)),f=n*(.5-u/Math.PI),m=a.createRadialGradient(d,f,0,d,f,60);m.addColorStop(0,`rgba(255,255,250,1)`),m.addColorStop(.12,`rgba(255,253,240,0.9)`),m.addColorStop(.4,`rgba(255,250,225,0.2)`),m.addColorStop(1,`rgba(255,250,225,0)`),a.fillStyle=m,a.fillRect(d-70,f-70,140,140);let h=new p(i);return h.mapping=303,h.colorSpace=r,h}export{lt as $,U as A,Ae as At,Ot as B,Be as Bt,K as C,ve as Ct,W as D,He as Dt,Lt as E,Ue as Et,B as F,Oe as Ft,yt as G,R as H,At as I,Ie as It,vt as J,bt as K,Tt as L,Fe as Lt,Mt as M,ke as Mt,Nt as N,je as Nt,Ht as O,Ne as Ot,Pt as P,Ee as Pt,ut as Q,z as R,N as Rt,Yt as S,xe as St,Rt as T,Se as Tt,xt as U,kt as V,_e as Vt,_t as W,ct as X,dt as Y,ft as Z,tn as _,Me as _t,Wn as a,I as at,It as b,Te as bt,vn as c,et as ct,$t as d,nt as dt,it as et,Zt as f,Ke as ft,ln as g,we as gt,en as h,Ge as ht,qn as i,$e as it,H as j,Ve as jt,J as k,De as kt,yn as l,Ze as lt,Y as m,F as mt,Xn as n,L as nt,Gn as o,Qe as ot,Xt as p,Ye as pt,Ct as q,Un as r,at as rt,hn as s,Xe as st,Jn as t,rt as tt,Qt as u,tt as ut,nn as v,Re as vt,zt as w,Ce as wt,Kt as x,be as xt,rn as y,Le as yt,Et as z,Pe as zt};