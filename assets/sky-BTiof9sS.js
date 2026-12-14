import{$ as e,C as t,Ct as n,E as r,Gt as i,Ht as a,J as o,N as s,S as c,Ut as l,Wt as u,Y as d,Z as f,d as p,dt as m,g as h,gt as g,h as _,l as v,n as y,nt as b,xt as x}from"./three.module-Bz5WhOuD.js";import{a as S}from"./source-Bo-GVXua.js";import{E as ee,J as te,N as ne,S as C,a as w,c as T,d as re,o as ie,ot as ae,q as oe,t as se,u as ce}from"./lake-site-B1BBjHuv.js";import{i as le,l as E,m as D,n as O,o as ue,p as k,t as de,u as A}from"./world-Vpkv65J-.js";var{lake:fe,shore:pe}=se(A,{quarryHeight:k,quarryShelf:D});function j(e,t,n=0){let r=fe,i=(r?.halfBlocks??1)*2;return!!r&&e>=r.x-i-n&&e<r.x+i+n&&t>=r.z-i-n&&t<r.z+i+n}function me(e,t){let n=Math.floor(e/2)*2+1,r=Math.floor(t/2)*2+1;return pe.some(e=>e.x===n&&e.z===r)}var he=3,ge=ue?9:3,_e=2,M={slots:he,salvosPerCraft:ge,energyPerSalvo:_e,ammoCapacity:he*ge,capacity:he*ge*_e,buildMultiplier:8,buildPackets:32,pulsesPerSalvo:6,ripple:.075,rayLife:.48,salvoSpacing:.63,blocksX:9,blocksZ:3,range:68,area:4.5,patrolArea:13,damage:5,fluidRadius:2.4,padSpacing:6,padZ:0,deckHeight:1.2};function ve(e,t,n=0){switch(n){case 1:return{x:-t,z:e};case 2:return{x:-e,z:-t};case 3:return{x:t,z:-e};default:return{x:e,z:t}}}function N(e=0){let{blocksX:t,blocksZ:n}=M;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function ye(e,t,n=0){let r=[],i=N(n);for(let n=-i.z+1;n<i.z;n+=2)for(let a=-i.x+1;a<i.x;a+=2)r.push({x:e+a,z:t+n});return r}function be(e,t){let n=N(e.rotation),r=(e,t,n)=>e+Math.max(-n,Math.min(n,Math.round((t-e)/2)*2));return{x:r(e.x,t.x,n.x-1),z:r(e.z,t.z,n.z-1)}}function xe(e,t,n,r,i,a=0){let o=i(e,t),s=o.pad;if(!s||o.reason)return o;let c=e=>({pad:s,reason:e});for(let e of ye(s.x,s.z,a)){let t=i(e.x,e.z);if(!t.pad||t.reason||Math.abs(t.pad.y-s.y)>=.08)return c(`Needs a clear, level 9 × 3 deck`);let a=n.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(a)return c(a.pipe?`Water pipe under deck`:`Deck overlaps another structure`);if(r(e.x,e.z))return c(`Goo covers part of the deck`)}return o}function Se(e,t,n){return t>=0&&t<O.w&&n>=0&&n<O.d?(t-e.x)**2+(n-e.z)**2>M.range**2?`Outside heliport range`:D(t,n)===`void`||j(t,n)?`Pick land or a ramp`:null:`Pick a point on the island`}var Ce={x:3,z:4},P=e=>E&&e===`booster`,we={x:1.5,z:2};function Te(e=0){let{x:t,z:n}=Ce;return e%2?{x:n*2/2,z:t*2/2}:{x:t*2/2,z:n*2/2}}function Ee(e,t,n=0){let r=e=>Math.floor(e/2)*2+1,i=e=>Math.round(e/2)*2;return n%2?{x:i(e),z:r(t)}:{x:r(e),z:i(t)}}function De(e,t,n=0){let r=Te(n),i=[];for(let n=-r.z+1;n<r.z;n+=2)for(let a=-r.x+1;a<r.x;a+=2)i.push({x:e+a,z:t+n});return i}function Oe(e,t,n=0){let r=ve(e,t,(4-n)%4),i=1.968*we.x,a=1.968*we.z,o=[{x:i,z:0},{x:-i,z:0},{x:0,z:a},{x:0,z:-a}],s=o[0],c=1/0;for(let e of o){let t=(r.x-e.x)**2+(r.z-e.z)**2;t<c&&(s=e,c=t)}return{...ve(s.x,s.z,n),y:.69}}var F=e=>e===`mortar`||e===`powercell`||e===`booster`&&!P(e),ke=e=>Math.round(e/2)*2;function Ae(e,t){return[{x:e-1,z:t-1},{x:e+1,z:t-1},{x:e-1,z:t+1},{x:e+1,z:t+1}]}function je(e,t){return!t.every(([t])=>t<=e.x)&&!t.every(([t])=>t>=e.x+e.w)&&!t.every(([,t])=>t<=e.z)&&!t.every(([,t])=>t>=e.z+e.d)}function Me(e,t){let{cols:n,rows:r}=C(e),i=[{x:0,z:0,w:n,d:r,tier:0,radius:0},...e.stamps],a=i.map(e=>ne(e)),o=[];for(let e=0;e<i.length;e++){let n=i[e];if(n.cut)continue;let r=t.filter(e=>je(n,e)).map(e=>[e]),s=[];for(let t=e+1;t<a.length;t++)je(n,a[t])&&(i[t].cut?i[t].tier<n.tier&&s.push(t):r.push([a[t]]));let c=a[e],l=r.length?oe([c],...r):[[c.concat([c[0]])]];for(let e of s.sort((e,t)=>i[e].tier-i[t].tier)){if(!l.length)break;let t=te(l,[a[e]]);t.length&&(o.push({tier:i[e].tier,polygons:t}),l=oe(l,[a[e]]))}l.length&&o.push({tier:n.tier,polygons:l})}return o}var I=de.cols,Ne=de.rows,Pe=I*Ne,Fe=4,Ie=3/S,Le=.012*S,Re=(e,t)=>Math.floor(t/2)*I+Math.floor(e/2),ze=e=>(e%I+.5)*2,L=e=>(Math.floor(e/I)+.5)*2,R=new Uint8Array(Pe),Be=A.sculpt?.voxels,Ve=Be&&Uint8Array.from(Be.cells,e=>{let t=0;for(let n=0;n<4;n++)ae(e,n,0)+ae(e,n,1)>0&&(t|=1<<n);return t});for(let e=0;e<Pe;e++){let t=ze(e),n=L(e);if(E){R[e]=Number(k(t,n)>=.08&&!j(t,n));continue}let r=ee(A,[t/2,n/2]);R[e]=Number(r>=0&&A.stamps[r].tier>=0&&!j(t,n))}var He=new Map;function Ue(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||t<0||e>=I*2||t>=Ne*2)return[];let n=Re(e,t);if(!R[n])return[];let r=He.get(n);if(r)return r;let i=new Set([n]),a=[n],o=n%I,s=Math.floor(n/I);for(let e=0;e<a.length;e++){let t=a[e],n=t%I;for(let e of[t-I,t+I,n>0?t-1:-1,n<I-1?t+1:-1])if(!(!R[e]||i.has(e)||Math.max(Math.abs(e%I-o),Math.abs(Math.floor(e/I)-s))>2)){if(Ve){let n=e===t-I?0:e===t+1?1:e===t+I?2:3;if(!(Ve[t]&1<<n)||!(Ve[e]&1<<(n^2)))continue}else if(E&&k((ze(t)+ze(e))/2,(L(t)+L(e))/2)<.08)continue;i.add(e),a.push(e)}}return He.set(n,a),a}var We=48,Ge={pylon:22.5,turret:We,water:48,extractor:30,connector:0,pole:12,heliport:We*M.buildMultiplier,mortar:We*1.5,powercell:60,booster:180},Ke=e=>e===`water`||e===`mortar`,qe=e=>e===`turret`||Ke(e),Je=e=>e===`heliport`||qe(e),Ye={quarryHeight:k,quarryShelf:D},Xe=le.flatMap(e=>{if(e.kind===`Meteor`&&e.arrivalThreat!==void 0)return[];let t=re(e.kind);return t?[{...e,halfX:t[0],halfZ:t[1]}]:[]}),z=(e,t,n)=>Xe.some(r=>Math.abs(e-r.x)<r.halfX+n&&Math.abs(t-r.z)<r.halfZ+n),Ze=(e,t)=>Number.isFinite(e)&&Number.isFinite(t);function B(e,t,n=T,r=E,i=`turret`){if(!Ze(e,t))return{pad:null,reason:`Point at a dry, flat shelf`};let a=Math.floor(e/2)*2+1,o=Math.floor(t/2)*2+1;if(a<=0||o<=0||a>=O.w||o>=O.d)return{pad:null,reason:`Outside the build area`};let s=k(a,o),c={x:a,y:s,z:o};if(j(a,o))return{pad:c,reason:`Water source · build on dry shore`};if(r){let e=H(i,a,o);return e?z(a,o,n)?{pad:c,reason:`Too close to a Gate, HQ, or meteor`}:{pad:{...c,y:e.base},reason:null}:{pad:c,reason:`Footing needs dry ground without a sharp drop`}}let l=D(a,o);return l===`void`?{pad:c,reason:`Build on top of a dry shelf`}:l===`ramp`||!ce(Ye,a,o,s,n)?{pad:c,reason:`Too close to a ramp or drop`}:z(a,o,n)?{pad:c,reason:`Too close to a Gate, HQ, or meteor`}:{pad:c,reason:null}}var V=new Map;function Qe(e,t){return j(e,t)?-1:k(e,t)}function $e(e,t,n,r,i,a){let o=[e,t,n,r,i,a].join(`:`);if(V.has(o))return V.get(o);let s=A.sculpt?.voxels,c=s?ie(s,2,e,t,n,r,j):w(Qe,e,t,n,r,i,a);return V.size>=32e3&&V.clear(),V.set(o,c),c}var et={pole:{half:.75,relief:.78,step:.255},pylon:{half:.86,relief:.74,step:.245},turret:{half:.85,relief:.63,step:.22},connector:{half:.81,relief:.56,step:.19},extractor:{half:.84,relief:.46,step:.17},water:{half:.85,relief:.54,step:.19},mortar:{relief:.54,step:.175},powercell:{relief:.62,step:.195},booster:{relief:.54,step:.17},heliport:{relief:.5,step:.155}};function H(e,t,n,r=0){if(!E||e===`hq`)return null;let i=et[e],{x:a,z:o}=e===`heliport`?N(r):P(e)?Te(r):F(e)?{x:1.94,z:1.94}:{x:i.half??.94,z:i.half??.94},s=$e(t,n,a,o,i.relief,i.step);return s?{...s,hx:a,hz:o}:null}function tt(e,t,n,r=0){return H(e,t,n,r)?.base??k(t,n)}var nt=(e,t,n)=>t.some(t=>t.health>0&&t.x===e.x&&t.z===e.z)||n(e.x,e.z);function rt(e,t,n,r,i=E,a=`turret`){let o=B(e,t,T,i,a),s=o.pad,c=i?o.reason===`Footing needs dry ground without a sharp drop`:o.reason===`Too close to a ramp or drop`||o.reason===`Build on top of a dry shelf`;if(!s||!c||nt(s,n,r)||(i?k(e,t)<.08||D(e,t)===`void`||j(e,t):D(e,t)!==`shelf`))return o;let l=k(e,t),u=null,d=1/0;for(let o of[-2,0,2])for(let c of[-2,0,2]){if(!o&&!c)continue;let f=B(s.x+o,s.z+c,T,i,a),p=f.pad;if(!p||f.reason||Math.abs((i?k(p.x,p.z):p.y)-l)>=(i?.24:.08)||nt(p,n,r)||a===`extractor`&&!me(p.x,p.z))continue;let m=Math.max(0,Math.abs(p.x-e)-1),h=Math.max(0,Math.abs(p.z-t)-1);if(Math.hypot(m,h)>(i?.33:.22)||i&&[.25,.5,.75].some(n=>{let r=e+n*(p.x-e),i=t+n*(p.z-t);return j(r,i)||D(r,i)===`void`||Math.abs(k(r,i)-l)>.24}))continue;let g=(p.x-e)**2+(p.z-t)**2;g<d&&(d=g,u=p)}return u?{pad:u,reason:null,assisted:!0}:o}function it(e,t,n,r,i,a,o=0){if(E&&(e===`heliport`||F(e)||P(e))){if(!Ze(t,n))return{pad:null,reason:`Point at a dry, level foundation`};let r=e===`heliport`,s=P(e);if(s?{x:t,z:n}=Ee(t,n,o):(t=r?Math.floor(t/2)*2+1:ke(t),n=r?Math.floor(n/2)*2+1:ke(n)),t<=0||n<=0||t>=O.w||n>=O.d)return{pad:null,reason:`Outside the build area`};let c=H(e,t,n,o),l={x:t,z:n,y:c?.base??k(t,n)};if(!c)return{pad:l,reason:r?`Needs a clear, mostly level 9 x 3 deck`:s?`Needs twelve clear, mostly level blocks (3 x 4)`:`Needs four clear, mostly level blocks (2 x 2)`};for(let e of r?ye(t,n,o):s?De(t,n,o):Ae(t,n)){if(e.x<=0||e.z<=0||e.x>=O.w||e.z>=O.d||j(e.x,e.z))return{pad:l,reason:`Requires an entirely dry footprint inside the map`};if(z(e.x,e.z,.94))return{pad:l,reason:`Too close to a Gate, HQ, or meteor`};let t=i.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(t)return{pad:l,reason:t.pipe?`Water pipe under foundation`:`Overlaps another structure`};if(a(e.x,e.z))return{pad:l,reason:`Goo covers part of the foundation`}}return{pad:l,reason:null}}if(F(e)){if(!Ze(t,n))return{pad:null,reason:`Point at a dry, flat shelf`};if(t=ke(t),n=ke(n),t<=0||n<=0||t>=O.w||n>=O.d)return{pad:null,reason:`Outside the build area`};let r={x:t,z:n,y:k(t,n)},o=e===`mortar`?`Mortar`:e===`booster`?`Transformer`:`Powercell`;for(let e of Ae(t,n)){let t=B(e.x,e.z);if(!t.pad||t.reason||Math.abs(t.pad.y-r.y)>=.08)return{pad:r,reason:`Needs four clear, level blocks (2 × 2)`};let n=i.find(t=>t.health>0&&t.x===e.x&&t.z===e.z);if(n)return{pad:r,reason:n.pipe?`Water pipe under `+o.toLowerCase():o+` overlaps another structure`};if(a(e.x,e.z))return{pad:r,reason:`Goo covers part of the foundation`}}return{pad:r,reason:null}}if(e===`heliport`)return xe(t,n,i,a,B,o);let s=rt(t,n,i,a,E,e),c=s.pad;if(s.reason||!c)return s;let l=e=>({pad:c,reason:e});return i.some(e=>e.pipe&&e.x===c.x&&e.z===c.z)?l(`Water pipe occupies this block`):i.some(e=>e.health>0&&e.x===c.x&&e.z===c.z)?l(`This build block is already occupied`):a(c.x,c.z)?l(`Goo covers that pad`):e===`extractor`&&!me(c.x,c.z)?l(fe?`Place next to the lake · share a shore edge`:`No water source on this map · use Pulse defense`):s}var U=(e,t=e)=>e===`pole`||t===`pole`?18:12,at=e=>e.kind===`pole`?4:2,W=e=>e.kind!==`connector`&&e.health>0&&e.available!==!1&&Number.isFinite(e.x)&&Number.isFinite(e.z),ot=e=>e.kind!==`connector`&&e.kind!==`booster`&&!e.motion,G=e=>e.progress>=1&&ot(e),st=(e,t)=>(e>0?2:0)+ +(t>0),K=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,q=(e,t)=>!t||e.square<t.square||e.square===t.square&&(e.stable===t.stable?e.from.id===t.from.id?e.to.id<t.to.id:e.from.id<t.from.id:e.stable);function ct(e){let t=new Map,n=e.filter(W).sort((e,t)=>e.id-t.id),r=n.find(e=>e.kind===`hq`);if(!r)return t;t.set(r.id,null);let i=n.filter(e=>e.kind!==`hq`&&G(e)),a=new Map;function o(e){for(let n of i){if(t.has(n.id))continue;let r=K(e,n);if(r>U(e.kind,n.kind)**2)continue;let i={from:e,to:n,square:r,stable:n.parent===e.id||e.parent===n.id};q(i,a.get(n.id))&&a.set(n.id,i)}}if(r.hqPorts){let e=[0,0,0,0],a=n.filter(e=>e!==r&&K(r,e)<=U(`hq`,e.kind)**2).sort((e,t)=>K(r,e)-K(r,t)||Number(t.parent===r.id)-Number(e.parent===r.id)||e.id-t.id);for(let n of a){let i=st(n.x-r.x,n.z-r.z);e[i]>=2||(e[i]++,t.set(n.id,r.id))}for(let e of i)t.has(e.id)&&o(e)}for(o(r);a.size;){let e;for(let t of a.values())q(t,e)&&(e=t);if(!e)break;a.delete(e.to.id),t.set(e.to.id,e.from.id),o(e.to)}let s=[r,...i.filter(e=>t.has(e.id))];for(let e of n){if(e.kind===`hq`||G(e)||t.has(e.id))continue;let n;for(let t of s){let r=K(t,e);if(r>U(t.kind,e.kind)**2)continue;let i={from:t,to:e,square:r,stable:e.parent===t.id};q(i,n)&&(n=i)}n&&t.set(e.id,n.from.id)}return t}function lt(e,t){let n=e.filter(e=>t.has(e.id)),r=n.filter(G),i=[],a=new Map(n.map(e=>[e.id,new Set]));function o(e,t){a.get(e).add(t),a.get(t).add(e)}for(let[e,n]of t)n!==null&&o(e,n);let s=[];for(let e of n){let t=a.get(e.id);if(!(t.size>=at(e)))for(let n of r){if(n===e||t.has(n.id))continue;let r=K(n,e);r<=U(n.kind,e.kind)**2&&s.push({from:n,to:e,square:r,stable:!1})}}s.sort((e,t)=>e.square-t.square||e.from.id-t.from.id||e.to.id-t.to.id);for(let{to:e,from:t}of s){let n=a.get(e.id);n.size>=at(e)||n.has(t.id)||t.kind===`pole`&&a.get(t.id).size>=4||(o(e.id,t.id),i.push([e.id,t.id]))}return i}var ut=new WeakMap,dt={hq:0,pylon:1,turret:2,water:3,extractor:4,connector:5,pole:6,heliport:7,mortar:8,powercell:9,booster:10},ft=8;function pt(e,t){let n=0;for(let r of t)if(!r.motion){if(n>=e.length||e[n]!==r.id||e[n+1]!==dt[r.kind]||e[n+2]!==r.x||e[n+3]!==r.z||e[n+4]!==Number(r.progress>=1)||e[n+5]!==Number(W(r))||e[n+6]!==(r.parent??-1/0)||e[n+7]!==Number(!!r.hqPorts))return!1;n+=ft}return n===e.length}function mt(e){let t=e.filter(e=>!e.motion),n=new Float64Array(t.length*ft),r=0;for(let e of t)n[r++]=e.id,n[r++]=dt[e.kind],n[r++]=e.x,n[r++]=e.z,n[r++]=Number(e.progress>=1),n[r++]=Number(W(e)),n[r++]=e.parent??-1/0,n[r++]=Number(!!e.hqPorts);return{snapshot:n,parents:ct(t)}}function ht(e){let t=ut.get(e);return t&&pt(t.snapshot,e)||(t=mt(e),ut.set(e,t)),t}function gt(e,t,n){let r,i;for(let a of e){if(!G(a)||!n.has(a.id))continue;let e=K(a,t);if(e>U(a.kind,t.kind)**2)continue;let o={from:a,to:t,square:e,stable:t.parent===a.id};q(o,r)?(i=r,r=o):q(o,i)&&(i=o)}return[r?.from.id,i?.from.id]}function J(e){return _t(e,ht(e)).parents}function _t(e,t,n=!1){let r=new Map(t.parents),i=[];for(let t of e){if(!t.motion||!W(t))continue;let[a,o]=gt(e,t,r);a!==void 0&&r.set(t.id,a),n&&o!==void 0&&i.push([t.id,o])}return{parents:r,movingLinks:i}}function vt(e){let t=ht(e);t.spares??=lt(e.filter(e=>!e.motion),t.parents);let{parents:n,movingLinks:r}=_t(e,t,!0);return{parents:n,secondaryLinks:[...t.spares,...r]}}function yt(e){let t=e.filter(W).sort((e,t)=>e.id-t.id),n=t.find(e=>e.kind===`hq`),r=new Map;if(!n)return r;r.set(n.id,{wave:0,parent:null,span:0,retained:!1});let i=new Set,a=(e,t)=>!t||e.wave<t.wave||e.wave===t.wave&&(e.span<t.span||e.span===t.span&&(e.retained===t.retained?(e.parent??-1)<(t.parent??-1):e.retained));for(;;){let e,n;for(let o of t){let t=r.get(o.id);ot(o)&&!i.has(o.id)&&t&&a(t,n)&&(e=o,n=t)}if(!e||!n)return r;i.add(e.id);for(let o of t){if(i.has(o.id)||o.kind===`hq`)continue;let t=K(e,o);if(t>U(e.kind,o.kind)**2)continue;let s={wave:n.wave+ +(o.progress<1),parent:e.id,span:t,retained:o.parent===e.id};a(s,r.get(o.id))&&r.set(o.id,s)}}}function bt(e){return e.map(e=>({...e,available:e.available??(e.online||e.kind!==`hq`)}))}function xt(e,t,n,r){let i=bt(e),a=i.find(e=>e.id===t);if(!a)return[void 0,void 0];let o=i.filter(e=>e.id!==t&&!e.motion);return gt(o,{...a,x:n,z:r},J(o))}function St(e,t,n,r,i,a){return{graph:bt(e).map(e=>({...e,progress:a?1:e.progress})),candidate:{id:t,kind:i,x:n,z:r,progress:0,online:!1,parent:null,health:1,available:!0}}}function Ct(e,t){if(t.kind===`connector`)return{parent:null,buildWave:null,waitingOn:null,nearestReachable:null,missingReach:null,nearestReachBlocks:null};let n=bt(e),r=yt(n),i,a=1/0,o=1/0,s,c=1/0,l=1/0;for(let e of n){let n=r.get(e.id);if(!n||!ot(e))continue;let u=K(e,t),d=U(e.kind,t.kind),f=Math.max(0,Math.sqrt(u)-d);(f<o||f===o&&(u<a||u===a&&e.id<(i?.id??1/0)))&&(i=e,a=u,o=f),u>d**2||(n.wave<c||n.wave===c&&(u<l||u===l&&e.id<(s?.id??1/0)))&&(s=e,c=n.wave,l=u)}let u=null,d=s?.id??null;for(;d!==null;){let e=n.find(e=>e.id===d);e&&e.kind!==`hq`&&e.progress<1&&(u=e.id),d=r.get(d)?.parent??null}return{parent:s?.id??null,buildWave:s?c+1:null,waitingOn:u,nearestReachable:i?.id??null,missingReach:Number.isFinite(o)?o:null,nearestReachBlocks:i?U(i.kind,t.kind)/2:null}}function wt(e,t){let n=bt(e),r=J(n).get(t);return r==null||n.some(e=>e.id===r&&e.kind===`hq`)?null:J(n.filter(e=>e.id!==r)).get(t)??null}function Tt(e,t,n,r){let i=Math.max(0,...e.map(e=>e.id))+1,a=St(e,i,t,n,r,!1),o=St(e,i,t,n,r,!0),s=[...a.graph,a.candidate],c=vt(s),l=c.parents.get(i)??null,u=c.secondaryLinks.flatMap(([e,t])=>e===i?[t]:t===i?[e]:[]),d=Ct(e,a.candidate),f=J(o.graph),p=d.parent===null?f:J([...o.graph,{...o.candidate,progress:1}]),m=e.filter(e=>p.has(e.id)&&!f.has(e.id)).map(e=>e.id).sort((e,t)=>e-t);return{liveParent:l,liveSecondary:u,plannedParent:l??d.parent,plannedBefore:f,plannedWithCandidate:p,newlyReachable:m,candidateId:i,buildWave:d.buildWave,waitingOn:d.waitingOn,nearestReachable:d.nearestReachable,missingReach:d.missingReach,nearestReachBlocks:d.nearestReachBlocks,backupParent:l===null?null:wt(s,i)}}function Et(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=y.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var Dt=.36,Ot=.46,kt=.42,Y=f.smoothstep,At=class{texture;field;surge={value:new l};w;d;spacing;waves=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;dirty=!1;lastDirty=!1;constructor(e,t,n){this.w=e,this.d=t,this.spacing=n,this.lip=new Uint8Array(e*t),this.displayedLip=new Float32Array(e*t),this.front=new Int32Array(e*t),this.field=new Uint8Array(e*t*4),this.texture=new c(this.field,e,t,g,a),this.texture.magFilter=this.texture.minFilter=o,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*Y(Math.min(n[o],n[s]),.004,.045);t[s]=Math.max(t[s],e[s]+c*l)}}rollFront(e,t,n,r){if(this.depth=t,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=Y(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-Y(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-Y(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*Y(n,0,6))})}reset(){this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=Y(s,.16,.89),l=Y(s,0,.105),u=1-.27*Y(o.dx**2+o.dz**2,.16,3.8),d=(1.03+.7*Y(s,0,.13)-1.23*c)*u,f=.85-.36*c,p=255*o.amplitude*(1-Y(s,.17,.92)),m=(o.x+o.dx*l)/r-.5,h=(o.z+o.dz*l)/r-.5,g=(d+f)/r,_=Math.max(0,Math.ceil(m-g)),v=Math.min(t-1,Math.floor(m+g)),y=Math.max(0,Math.ceil(h-g)),b=Math.min(n-1,Math.floor(h+g));for(let e=y;e<=b;e++)for(let n=_;n<=v;n++){let a=Math.sqrt((n-m)**2+(e-h)**2)*r;if(a>d+f)continue;let s=e*t+n,c=s*4;if(this.depth&&this.depth[s]<.003||this.terrain&&Math.abs(this.terrain[s]-o.floor)>.42)continue;let l=p*(1-Y(Math.abs(a-d),0,f)),u=p*(1-Y(a,0,d));i[c+1]=Math.max(i[c+1],l),i[c+2]=Math.max(i[c+2],u)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i,field:a}=this,o=f.clamp(e/n-.5,0,r-1.001),s=f.clamp(t/n-.5,0,i-1.001),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,p=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((l+e)*r+c+t)*4;p+=(a[n+1]*Ot-a[n+2]*kt+a[n+3]*Dt)*(t?u:1-u)*(e?d:1-d)}return p/255}};function jt(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function Mt(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=Y(Math.sqrt(i*i+a*a),.03,.62),u=1-Y(n,.14,.45),d=Y(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=jt(e-p*h,t-m*h,r)*(1-_)+jt(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*Y(n,0,.15)}var Nt=`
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
`,Pt=`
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
    float response=dot(hit.gba,vec3(${Ot},-${kt},${Dt}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${Nt}
`,Ft=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,It=`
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
`;function Lt(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+Pt+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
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
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Ft+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,It),r&&Et(e,r)}var X=e=>e-Math.floor(1/289*e)*289,Rt=e=>X((e*34+10)*e);function Z(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),ee=Math.max(m,g),te=Math.max(h,_),ne=[u,u-y+r,u-S+i,u-.5],C=[d,d-b+r,d-ee+i,d-.5],w=[f,f-x+r,f-te+i,f-.5];o=X(o),s=X(s),c=X(c);let T=[0,y,S,1],re=[0,b,ee,1],ie=[0,x,te,1],ae=2/7,oe=.5/7-1,se=1/7,ce=0;for(let e=0;e<4;e++){let t=Rt(Rt(Rt(c+ie[e])+s+re[e])+o+T[e]),n=t-49*Math.floor(t*se*se),r=Math.floor(n*se),i=Math.floor(n-7*r),a=r*ae+oe,l=i*ae+oe,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(ne[e]*ne[e]+C[e]*C[e]+w[e]*w[e]),0);g*=g,ce+=g*g*(f*ne[e]+p*C[e]+m*w[e])}return 105*ce}var zt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function Bt(e,t,n,r,i){let a=i*zt(n,.04,.6);return a===0?0:a*(Z(e*.2,t*.2,r*.16)+.25*Z(e*.55+7,t*.55+7,r*.27))}var Vt=e=>e-Math.floor(e),Ht=4;function Ut(e,t,n){let r=Z(e*.45,t*.45,n*.05),i=Z(e*.45+11,t*.45+11,n*.05);return Z(e+r*.35,t+i*.35,n*.07)}function Wt(e,t,n,r,i,a=0,o=0){let s=i*zt(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*Ht,d=u(a),f=u(o),p=Vt(r/Ht),m=Vt(r/Ht+.5),h=1-Math.abs(2*p-1),g=Ut(c-d*p,l-f*p,r)*h+Ut(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var Q=.07;function Gt(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+Q*Q)-Q:e*t/(2*Q)}var Kt=[1,-1,0,0,1,-1,1,-1],qt=[0,0,1,-1,1,1,-1,-1],Jt=[7,3,6,1,0,5,2,4],Yt=[1,2,1,2,2,1,2,1],Xt=new WeakMap;function Zt(e,t,n){let r=Xt.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+Kt[s],m=u+qt[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+Jt[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=Yt[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return Xt.set(n,u),u}function Qt(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var $t=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=Zt(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(i!==this.all&&!t&&(Qt(e,this.table.w,i),u.set(this.dryBase??=this.terrain.map(e=>e-.2)),p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)),t){if(i!==this.all)for(let e=0;e<this.table.d;e++)i[e*2]=e*this.table.w,i[e*2+1]=(e+1)*this.table.w;h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+Gt(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*Yt[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+Gt(d[t],n));return g}};function en(e,t,n,i){let a=e.index.array,o=new v(a.slice(),1).setUsage(r),s=new Int32Array(Math.ceil(n/8)*2).fill(-1);return e.setIndex(o),r=>{let c=!1;for(let e=0,i=0;e<n;e+=8,i+=2){let a=t,o=0;for(let i=Math.max(0,e-3);i<Math.min(n,e+8+3);i++)a=Math.min(a,r[i*2]-i*t),o=Math.max(o,r[i*2+1]-i*t);a>=o?a=o=0:(a=Math.max(0,Math.floor((a-3)/8)*8),o=Math.min(t,Math.ceil((o+3)/8)*8)),(a!==s[i]||o!==s[i+1])&&(c=!0),s[i]=a,s[i+1]=o}if(!c)return;let l=0;for(let e=0,r=0;e<n;e+=8,r+=2){let c=(s[r+1]-s[r])*i*6;if(c)for(let u=e*i;u<Math.min(n,e+8)*i;u++){let e=(u*t+s[r])*i*6;o.array.set(a.subarray(e,e+c),l),l+=c}}e.setDrawRange(0,l),l&&(o.clearUpdateRanges(),o.addUpdateRange(0,l),o.needsUpdate=!0)}}var tn=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,n,r,i,a,o,s){let c=e*n;this.terrain=a,this.out=o,this.skin=s,this.strips=en(i,e,n,r),this.target={depth:new Float32Array(c),base:new Float32Array(c),signed:new Float32Array(c),height:o.height},this.rows=new Int32Array(n*2),this.visible=new Int32Array(n*2);for(let t=0;t<n;t++)this.visible[2*t]=(t+1)*e,this.visible[2*t+1]=t*e;let l=t.toHalfFloat;for(let e=0;e<c;e++)o.base[e]=a[e]-.2,o.signed[e]=-.2,o.data[4*e]=l(o.base[e]),o.data[4*e+1]=l(o.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let n=e+1e-8>=this.remaining,r=n?1:e/this.remaining;this.remaining=n?0:this.remaining-e;let{target:i,visible:a,velocity:o,out:s}=this,{base:c,signed:l,velX:u,velZ:d,data:f,depth:p}=s,m=t.toHalfFloat;for(let e=0;e<a.length;e+=2)for(let t=a[e],s=a[e+1];t<s;t++){let e=o?o[2*t]:0,a=o?o[2*t+1]:0;n?(c[t]=i.base[t],l[t]=i.signed[t],p[t]=i.depth[t],u[t]=e,d[t]=a):(c[t]+=(i.base[t]-c[t])*r,l[t]+=(i.signed[t]-l[t])*r,p[t]+=(i.depth[t]-p[t])*r,u[t]+=(e-u[t])*r,d[t]+=(a-d[t])*r),f[4*t]=m(c[t]),f[4*t+1]=m(l[t]),f[4*t+2]=m(u[t]),f[4*t+3]=m(d[t])}return this.skin.presentFront(a,r),n&&(a.set(this.rows),this.strips(a)),!0}},nn=`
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
`,rn=`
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
`,an={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},on={color:1478896,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:2074879,emissiveIntensity:.12,shallow:2078962,deep:680664,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function sn(){if($)return $;let e=new Float32Array(65536),t=3,n=()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296,r=[];for(let e=0;e<24;e++){let e=Math.round((n()-.5)*14),t=Math.round((n()-.5)*14);(e!==0||t!==0)&&r.push([e,t,n()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let i=0;for(let[e,a,o,s]of r)i+=s*Math.sin((e*n+a*t)/256*Math.PI*2+o);e[t*256+n]=i}let i=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],a=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],o=new u(-r*2,1,-a*2).normalize(),s=(t*256+n)*4;i[s]=(o.x*.5+.5)*255,i[s+1]=(o.z*.5+.5)*255,i[s+2]=(o.y*.5+.5)*255,i[s+3]=255}return $=new c(i,256,256,g),$.wrapS=$.wrapT=x,$.magFilter=o,$.minFilter=d,$.generateMipmaps=!0,$.needsUpdate=!0,$}var cn=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;uniforms;round;look;obsidian;envBox=null;constructor(t,n,r,a,u,d=null,f){this.obsidian=f,this.w=t,this.d=n,this.spacing=r,this.terrain=a,this.round=u.round,this.look=u,this.baker=new $t(t,n,a),this.velX=new Float32Array(t*n),this.velZ=new Float32Array(t*n),this.data=new Uint16Array(t*n*4),this.height=new Float32Array(t*n),this.depth=new Float32Array(t*n),this.base=new Float32Array(t*n),this.signed=new Float32Array(t*n),this.field=new c(this.data,t,n,g,s),this.field.magFilter=this.field.minFilter=o,this.field.wrapS=this.field.wrapT=_,this.field.needsUpdate=!0;let p=t*r,v=n*r,y=new m(p,v,t*u.res,n*u.res);y.rotateX(-Math.PI/2),y.translate(p/2,0,v/2),f&&(this.motion=new tn(t,n,u.res,y,a,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},f));let x=new b({color:u.color,roughness:u.roughness,metalness:0,clearcoat:u.clearcoat,clearcoatRoughness:.06,envMap:d,envMapIntensity:u.envMapIntensity,transparent:u.opacity<1,opacity:u.opacity,emissive:u.emissive,emissiveIntensity:u.emissiveIntensity});this.uniforms={uField:{value:this.field},uRipple:{value:sn()},uBox:{value:new l(p,v)},uTexel:{value:new l(1/t,1/n)},uTime:{value:0},uSwell:{value:u.swell},uFold:{value:u.fold},uRippleK:{value:u.ripple},uFlow:{value:u.flow},uVeins:{value:u.veins},uCut:{value:u.cut},uSunGlint:{value:u.sunGlint},uRound:{value:u.round},uShallow:{value:new h(u.shallow??u.color)},uDeep:{value:new h(u.deep??u.color)},uFoam:{value:u.foam??0},uJet:{value:new i(0,0,1.3,0)},uEmber:{value:new h(0xf2701f)},uEmberDeep:{value:new h(0xc2361b)}},x.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),f?Lt(e,f,rn,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${nn}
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
         ${rn}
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
         ${nn}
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
             }`),this.envBox&&Et(e,this.envBox))},x.customProgramCacheKey=()=>`fluid-surface-${f?`obsidian`:u.veins>0?`goo`:`water`}${this.envBox?`-box`:``}`,this.mesh=new e(y,x),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=u.opacity<1?2:0}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}setJet(e,t,n){let r=this.uniforms.uJet.value;r.set(t,n,r.z,+!!e)}set time(e){this.uniforms.uTime.value=e}bake(e,n,r,i=!1){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,n,r,this.round,i),i&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:a,d:o,base:s,signed:c,data:l}=this;this.hasDepth=this.baker.bake(e,n,this.round,{depth:this.depth,base:s,signed:c,height:this.height});let u=t.toHalfFloat;for(let e=0;e<a*o;e++){let t=e*4;l[t]=u(s[e]),l[t+1]=u(c[e]),this.velX[e]=r?r[e*2]:0,this.velZ[e]=r?r[e*2+1]:0,l[t+2]=u(this.velX[e]),l[t+3]=u(this.velZ[e])}this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?this.height[t]-this.terrain[t]:0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+Mt(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+Bt(e,t,r,n,this.look.swell)+Wt(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:Wt(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a;return e[l]*(1-s)*(1-c)+e[l+1]*s*(1-c)+e[l+this.w]*(1-s)*c+e[l+this.w+1]*s*c}},ln=new u(-.45,1.25,-.55).normalize();function un(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function dn(e=ln){let t=2048,r=1024,i=document.createElement(`canvas`);i.width=t,i.height=r;let a=i.getContext(`2d`),o=a.createLinearGradient(0,0,0,r);o.addColorStop(0,`#01030a`),o.addColorStop(.25,`#020a22`),o.addColorStop(.38,`#0a2f78`),o.addColorStop(.46,`#3a7fd6`),o.addColorStop(.5,`#cfe6ff`),o.addColorStop(.52,`#3a3f47`),o.addColorStop(1,`#16181c`),a.fillStyle=o,a.fillRect(0,0,t,r);let s=un(11),c=(e,t,n,r)=>{let i=a.createRadialGradient(e,t-n*.25,n*.1,e,t,n);i.addColorStop(0,`rgba(255,255,255,${r})`),i.addColorStop(.6,`rgba(250,252,255,${r*.85})`),i.addColorStop(1,`rgba(235,243,255,0)`),a.fillStyle=i,a.beginPath(),a.arc(e,t,n,0,Math.PI*2),a.fill()};for(let e=0;e<38;e++){let e=8+s()**1.2*67,n=r*(.5-e/180),i=s()*t,o=(1-e/90)*(22+s()*40),l=5+Math.floor(s()*7);for(let e=0;e<l;e++){let e=(s()-.5)*o*3.2,r=-s()*o*.8,a=o*(.5+s()*.7);for(let o of[0,t,-2048])c(i+e+o,n+r,a,.95)}a.fillStyle=`rgba(160,185,215,0.18)`,a.fillRect(i-o*1.6,n-o*.15,o*3.2,o*.2)}let l=Math.atan2(e.z,e.x),u=Math.asin(e.y),d=t*(.5+l/(2*Math.PI)),f=r*(.5-u/Math.PI),m=a.createRadialGradient(d,f,0,d,f,60);m.addColorStop(0,`rgba(255,255,250,1)`),m.addColorStop(.12,`rgba(255,253,240,0.9)`),m.addColorStop(.4,`rgba(255,250,225,0.2)`),m.addColorStop(1,`rgba(255,250,225,0)`),a.fillStyle=m,a.fillRect(d-70,f-70,140,140);let h=new p(i);return h.mapping=303,h.colorSpace=n,h}export{me as $,I as A,P as B,z as C,Ie as D,Fe as E,L as F,be as G,De as H,Me as I,Se as J,N as K,F as L,Ue as M,Re as N,Pe as O,ze as P,j as Q,Ae as R,Ke as S,H as T,Oe as U,Te as V,M as W,pe as X,ve as Y,fe as Z,tt as _,an as a,Je as b,Nt as c,yt as d,st as f,Ge as g,Tt as h,cn as i,Le as j,Ne as k,Pt as l,xt as m,dn as n,on as o,vt as p,ye as q,rn as r,At as s,ln as t,U as u,it as v,Xe as w,qe as x,B as y,we as z};